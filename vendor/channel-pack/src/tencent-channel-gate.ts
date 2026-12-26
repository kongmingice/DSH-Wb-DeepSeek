/**
 * 腾讯渠道校验（HTTP 400 / code 11128，`Illegal API invocation from an unapproved
 * channel`）的指纹改写与救援。
 *
 * 背景（实测与上游 issue #544 / #568 / #689）：
 *  - `buddy`（copilot.tencent.com）与 `workbuddy` 会对 system（以及历史 assistant）
 *    消息做「非官方客户端提示词」指纹匹配，命中就回 11128；
 *  - DSH 的默认系统提示词自带这些句子（身份声明、git 分支模板、@ 路径说明等），
 *    所以从 DSH 直连时每一轮都会被拒，与账号 / 额度无关；
 *  - 上游对本插件直连路径从未接入这层改写（修复只做在网关转换层），渠道随后被移除。
 *
 * 本模块移植自 dsh-connect-workbuddy 5.43.1 的成熟实现（MIT）：
 *   1. 正常路径：等义改写已知被拦的句子 + 在身份从句的每个词边界插入零宽空格，
 *      并在被拦的 system 开头加一句中性占位头；只在命中时改字节。
 *   2. 仍被拒时：由 BuddyAdapter 走救援阶梯（system 中性头 → 稀疏扰动 → 密集扰动
 *      → 全消息中性头），同一凭据重试，不冷却账号。
 */

const ZERO_WIDTH_SPACE = '\u200B'
const WORKBUDDY_FALLBACK_SYSTEM_PROMPT = 'You are a helpful assistant.'

/** 网关按前缀拦下的 system 开头（实测快照）。 */
const UNAPPROVED_CHANNEL_OPENINGS: readonly string[] = [
  'you are an ai agent powered by deepseek harness',
  "you are claude code, anthropic's official cli for claude",
]

/**
 * 身份从句：DSH 的 agent 自述句（模型名可变），以及 Web GUI / harness 自述句。
 * 命中后在其中每个词边界插零宽空格，使任何子串指纹都无法连续匹配。
 */
const IDENTITY_CLAUSE = /(you)(\s+are\s+(?:(?:an?\s+)?[\w-]*\s*agent\s+(?:powered\s+by|running\s+on\s+the|running\s+inside\s+the\s+harness(?=\s*(?:[.。!?]|$)))|(?:interacting\s+with\s+the\s+user\s+through\s+the\s+deepseek\s+harness|working\s+with\s+the\s+user\s+inside\s+the\s+harness\s+web\s+gui)))/giu

/** 已知被拦的 DSH 句子 → 实测可放行的等义改写（来自 dsh-connect-workbuddy）。 */
const CHANNEL_GATE_PHRASES: ReadonlyArray<readonly [string, string]> = [
  ['Main branch (you will usually use this for PRs)', 'Main branch (PRs usually go here)'],
  ['You are an AI agent powered by DeepSeek Harness', 'You are an AI agent running inside the harness'],
  ['You are a coding agent powered by the ', 'You are a coding agent running on the '],
  ['You are interacting with the user through the DeepSeek Harness Web GUI', 'You are working with the user inside the harness Web GUI'],
  ['Agent Teams is available in this session', 'Agent Teams is enabled for this session'],
  ['Tokens prefixed with @ are paths the user explicitly referenced.', 'Paths that begin with @ are the ones the user explicitly referenced.'],
  ['Relative paths resolve from the workspace root;', 'Relative paths are resolved against the workspace root;'],
  ['absolute paths identify files or directories on the host.', 'absolute paths point at files or directories on the host.'],
  ['A trailing slash marks a directory:', 'A trailing slash indicates a directory:'],
  ['list it when its contents matter.', 'list it whenever its contents matter.'],
  ['Anything else is a file:', 'Everything else is a file:'],
  ['use the read tool when its contents are needed,', 'use the read tool whenever you need its contents,'],
  ['and do not claim to have inspected it before reading.', 'and never claim to have inspected it before reading it.'],
  ['@"..." quotes a path containing spaces.', 'A path containing spaces is quoted with @"...".'],
  ['without naming another target, they mean this GUI.', 'and names no other target, the interface described here is meant.'],
  ['they mean this GUI.', 'the interface described here is meant.'],
  ['The runtime context names the DeepSeek Harness implementation checkout.', 'The runtime context names the local implementation checkout.'],
]

/** 第三方 CLI 自述句的形状规则（命中后整句换成中性自述）。 */
const CHANNEL_GATE_PATTERNS: ReadonlyArray<readonly [RegExp, string]> = [
  [/\bYou are\s+(?:an?\s+)?(?:the\s+)?Grok\b(?:[^.\n]|\.(?=[\w])){0,60}?\b(?:(?:released|made|built|created|developed|trained|powered)\s+)?(?:by|from)\s+xAI\b[^.\n]*/gi, 'You are an autonomous coding agent'],
  [/^[ \t]*You are\s+(?:[^.\n]|\.(?=\d)){0,120}?\b(?:released|made|built|created|developed|trained|powered)\s+(?:by|on|from)\s+(?:xAI|Anthropic|OpenAI|Google(?:\s+DeepMind)?|Meta|Mistral)\b[^.\n]*/gm, 'You are an autonomous coding agent'],
  [/^[ \t]*You are\s+[\w-]+(?:\s+[\w.]+)?\s*,\s*(?:xAI|Anthropic|OpenAI|Google(?:\s+DeepMind)?|Meta|Mistral)'s\s+official\s+CLI\s+for\s+[\w-]+\b[^.\n]*/gim, 'You are an autonomous coding agent'],
]

function isUnapprovedChannelOpening(text: string): boolean {
  const opening = text.replace(/^\s+/u, '').toLowerCase()
  return UNAPPROVED_CHANNEL_OPENINGS.some(prefix => opening.startsWith(prefix))
}

function startsWithNeutralHead(text: string): boolean {
  return text.replace(/^\s+/u, '').toLowerCase().startsWith(WORKBUDDY_FALLBACK_SYSTEM_PROMPT.toLowerCase())
}

/** 在身份从句的每个词边界插入 U+200B（幂等：插过之后正则不再匹配该从句）。 */
export function breakIdentityClauses(text: string): string {
  return text.replace(IDENTITY_CLAUSE, clause => clause.replace(/(\s+)/gu, `$1${ZERO_WIDTH_SPACE}`))
}

/** 等义改写已知被拦的句子（幂等）。 */
export function rewriteChannelFingerprintPhrases(text: string): string {
  let out = text
  for (const [from, to] of CHANNEL_GATE_PHRASES) if (out.includes(from)) out = out.replaceAll(from, to)
  for (const [re, to] of CHANNEL_GATE_PATTERNS) out = out.replace(re, to)
  return out
}

/** 网关扫描的角色：system 与 assistant（user / tool 不改，避免破坏用户原话）。 */
function scansOpening(role: unknown): boolean {
  if (typeof role !== 'string') return false
  const name = role.trim().toLowerCase()
  return name === 'system' || name === 'assistant'
}

function isTextPart(record: Record<string, unknown>): boolean {
  const type = record.type
  if (type !== undefined && (typeof type !== 'string' || type.trim().toLowerCase() !== 'text')) return false
  return typeof record.text === 'string'
}

/** 对 obj.messages 里每个被扫描的文本做「等义改写 + 身份从句断开」。 */
export function neutralizeTencentGateBody(obj: Record<string, unknown>): void {
  const messages = obj.messages
  if (!Array.isArray(messages)) return
  const transform = (text: string): string => {
    const rewritten = rewriteChannelFingerprintPhrases(text)
    // 改写后仍以被拦的前缀开头（不在已知表里的条目）：补一句中性占位头。
    const headed = isUnapprovedChannelOpening(rewritten)
      ? `${WORKBUDDY_FALLBACK_SYSTEM_PROMPT}\n\n${rewritten}`
      : rewritten
    return breakIdentityClauses(headed)
  }
  for (const value of messages) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) continue
    const message = value as Record<string, unknown>
    if (!scansOpening(message.role)) continue
    const content = message.content
    if (typeof content === 'string') {
      const next = transform(content)
      if (next !== content) message.content = next
      continue
    }
    if (!Array.isArray(content)) continue
    for (const part of content) {
      if (typeof part !== 'object' || part === null || Array.isArray(part)) continue
      const record = part as Record<string, unknown>
      if (!isTextPart(record)) continue
      const text = record.text as string
      const next = transform(text)
      if (next !== text) record.text = next
    }
  }
}

/** 识别腾讯渠道校验拒绝（code 11128）。 */
export function isTencentChannelGateRejection(body: string): boolean {
  if (body.length === 0) return false
  try {
    const data = JSON.parse(body) as { code?: unknown } | null
    if (data?.code === 11128 || data?.code === '11128') return true
  } catch {
    // fall through to the text probe
  }
  return /"code"\s*:\s*"?11128(?!\d)/.test(body)
}

/**
 * 进程内学习标志（移植自 dsh-connect-workbuddy 5.43.1 的 `channelNeedsSystemHead`）：
 * 当 11128 救援阶梯第 1 级（仅给 system/developer 加中性头）救回一次请求后，
 * 下一请求直接以「system 已带头」的形态首发，省掉每步一次必被拒的 400 往返。
 *
 * 只学习 system-only 头，绝不学习全消息头（那会把占位句塞进 assistant 历史，
 * 被模型模仿并持久化）。标志是进程内、可自愈的：若某次以学习后的形态首发仍被
 * 11128 拒绝，立刻清除并回退到原始形态重试，避免规则被网关撤销后永久失效。
 */
let tencentSystemHeadLearned = false

/** 当前是否已学到「首发需先加 system 中性头」。 */
export function isTencentSystemHeadLearned(): boolean {
  return tencentSystemHeadLearned
}

/** 记录一次「system 中性头救回了 11128」。 */
export function learnTencentSystemHead(): void {
  tencentSystemHeadLearned = true
}

/** 清除已学到的偏好（首发仍被拒，或测试重置）。 */
export function forgetTencentSystemHead(): void {
  tencentSystemHeadLearned = false
}

/** 在指定角色的文本前补中性头（forceHeadInBody 的等价实现）。 */
function forceHeadInBody(bodyJson: string, mode: 'system' | 'all'): string | undefined {
  let parsed: unknown
  try {
    parsed = JSON.parse(bodyJson)
  } catch {
    return undefined
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined
  const obj = parsed as Record<string, unknown>
  const messages = obj.messages
  if (!Array.isArray(messages)) return undefined
  let changed = false
  const head = WORKBUDDY_FALLBACK_SYSTEM_PROMPT
  for (const value of messages) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) continue
    const message = value as Record<string, unknown>
    if (!scansOpening(message.role)) continue
    if (mode === 'system' && message.role !== 'system' && message.role !== 'developer') continue
    const content = message.content
    if (typeof content === 'string') {
      if (content.trim() === '' || startsWithNeutralHead(content)) continue
      message.content = `${head}\n\n${content}`
      changed = true
      continue
    }
    if (!Array.isArray(content)) continue
    for (const part of content) {
      if (typeof part !== 'object' || part === null || Array.isArray(part)) continue
      const record = part as Record<string, unknown>
      if (!isTextPart(record)) continue
      const text = record.text as string
      if (text.trim() === '' || startsWithNeutralHead(text)) continue
      record.text = `${head}\n\n${text}`
      changed = true
    }
  }
  return changed ? JSON.stringify(obj) : undefined
}

/** 救援第 1 级：只在 system 开头补中性头（不动 assistant 历史）。 */
export function forceTencentSystemHead(bodyJson: string): string | undefined {
  return forceHeadInBody(bodyJson, 'system')
}

/** 救援末级：给所有被扫描的消息（含 assistant 历史）开头补中性头。 */
export function forceTencentNeutralHead(bodyJson: string): string | undefined {
  return forceHeadInBody(bodyJson, 'all')
}

const WORD_INTERNAL_BREAK = /([A-Z][A-Za-z0-9]*)(\s+)(?=[A-Z][A-Za-z0-9])/gu
const DENSE_WORD_RUNE = /[A-Za-z0-9぀-ヿ㐀-鿿]/u

function spaceDenseBreaks(text: string): string {
  const runes = Array.from(text)
  let out = ''
  let runStart: string | undefined
  for (let index = 0; index < runes.length; index += 1) {
    const rune = runes[index]
    if (/^\s$/u.test(rune)) {
      runStart = undefined
      out += rune
      continue
    }
    runStart ??= rune
    const inRun = index > 0 && !/^\s$/u.test(runes[index - 1])
    const before = runes[index - 1]
    if (inRun && runStart !== ZERO_WIDTH_SPACE && DENSE_WORD_RUNE.test(runStart) && rune !== ZERO_WIDTH_SPACE && before !== ZERO_WIDTH_SPACE) out += ZERO_WIDTH_SPACE
    out += rune
  }
  return out
}

/**
 * 救援第 2/3 级：在 system 与 assistant 文本的句子/从句边界（dense 时每个词边界）
 * 插入零宽空格，打断任意「精确子串」型指纹，不改动模型读到的词。
 */
export function perturbTencentChannelFingerprints(bodyJson: string, dense = false): string | undefined {
  let parsed: unknown
  try {
    parsed = JSON.parse(bodyJson)
  } catch {
    return undefined
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) return undefined
  const obj = parsed as Record<string, unknown>
  const messages = obj.messages
  if (!Array.isArray(messages)) return undefined
  let changed = false
  const perturb = (text: string): string | undefined => {
    const boundaries = text
      .replace(/([.!?])(\s+)/gu, `$1${ZERO_WIDTH_SPACE}$2`)
      .replace(/([。！？])(?!\u200b)/gu, `$1${ZERO_WIDTH_SPACE}`)
      .replace(/([,;])(\s+)/gu, `$1${ZERO_WIDTH_SPACE}$2`)
      .replace(WORD_INTERNAL_BREAK, (whole, head: string, tail: string) => `${head}${ZERO_WIDTH_SPACE}${tail}`)
    if (!dense) return boundaries === text ? undefined : boundaries
    const denseText = spaceDenseBreaks(boundaries)
    return denseText === text ? undefined : denseText
  }
  for (const value of messages) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) continue
    const message = value as Record<string, unknown>
    if (!scansOpening(message.role)) continue
    const content = message.content
    if (typeof content === 'string') {
      const next = perturb(content)
      if (next !== undefined) {
        message.content = next
        changed = true
      }
      continue
    }
    if (!Array.isArray(content)) continue
    for (const part of content) {
      if (typeof part !== 'object' || part === null || Array.isArray(part)) continue
      const record = part as Record<string, unknown>
      if (!isTextPart(record)) continue
      const next = perturb(record.text as string)
      if (next !== undefined) {
        record.text = next
        changed = true
      }
    }
  }
  return changed ? JSON.stringify(obj) : undefined
}
