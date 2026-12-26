/**
 * Buddy（腾讯 CodeBuddy / WorkBuddy）出站请求兼容处理。
 *
 * 全部移植自 dsh-connect-workbuddy 5.43.1（MIT，Copyright (c) 2026 LaoDing）
 * 的 `prepareChatBody` 及其工具函数，针对本插件 BuddyAdapter 走 /v2/chat/completions
 * 的直连形态改写为独立模块：
 *
 *  1. `developer` 角色 → `system`：上游只认 system/user/assistant/tool。
 *  2. `ensureBuddySystemHead`：首条不是 system 时补一句中性 system（WorkBuddy 要求）。
 *  3. `mirrorBuddyReasoningContent`：把非空 `reasoning_content` 镜像到缺失的
 *     `reasoning`。实测（上游 #390，CN 网关）：模型只从 `reasoning` 里回忆历史思考，
 *     只发 `reasoning_content` 时历史 thinking 静默消失。
 *  4. `normalizeBuddyToolSchemas`：按上游实测拒绝过的形状纠正工具 JSON Schema
 *     （draft-4 布尔 exclusiveMinimum/Maximum、tuple items、字符串/重复 required、
 *     外部 $ref、含代理对的 pattern、非法 type 及元 schema 关键字类型）。
 *     只做"能明确推导的等价转换"或"去掉上游读不懂的约束"，绝不发明调用方没写过的约束。
 *  5. `dropBuddyRefusedOffEffort`：已知拒绝 `reasoning_effort: "off"` 的模型去掉该字段。
 *
 * 正常对话不含任何指纹或异常 schema 时，本模块不改动请求体任何字节。
 */

/** WorkBuddy 兜底中性 system（与 tencent-channel-gate 的同值）。 */
const FALLBACK_SYSTEM_PROMPT = 'You are a helpful assistant.'

/** `developer` 角色改写为 `system`（就地）。 */
export function normalizeBuddyDeveloperRole(obj: Record<string, unknown>): void {
  const messages = obj['messages']
  if (!Array.isArray(messages)) return
  for (const value of messages) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) continue
    const message = value as Record<string, unknown>
    if (message['role'] === 'developer') message['role'] = 'system'
  }
}

/** 首条消息不是 system 时在最前面补一条中性 system（就地）。 */
export function ensureBuddySystemHead(obj: Record<string, unknown>): void {
  const messages = obj['messages']
  if (!Array.isArray(messages) || messages.length === 0) return
  const head = messages[0]
  if (typeof head !== 'object' || head === null || Array.isArray(head)) return
  const role = (head as Record<string, unknown>)['role']
  if (typeof role === 'string' && role.trim().toLowerCase() === 'system') return
  messages.unshift({ role: 'system', content: FALLBACK_SYSTEM_PROMPT })
}

/**
 * 把 assistant 历史消息的非空 `reasoning_content` 镜像到缺失的 `reasoning`。
 * 只在 `reasoning` 完全缺失（undefined）时写入；已有值（包括空串、null）一律不动。
 */
export function mirrorBuddyReasoningContent(obj: Record<string, unknown>): void {
  const messages = obj['messages']
  if (!Array.isArray(messages)) return
  for (const value of messages) {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) continue
    const message = value as Record<string, unknown>
    if (message['role'] !== 'assistant') continue
    const rc = message['reasoning_content']
    if (typeof rc !== 'string' || rc === '') continue
    if (message['reasoning'] !== undefined) continue
    message['reasoning'] = rc
  }
}

// ───────────────────────── 工具 Schema 纠偏（上游 #253 / #274 / #11129） ─────────────────────────

const MAX_SCHEMA_DEPTH = 64
/** 值是 schema 映射的关键字（每个值递归）。 */
const SCHEMA_CHILD_MAPS = ['properties', 'patternProperties', 'dependentSchemas', '$defs', 'definitions']
/** 值是 schema 列表的关键字。 */
const SCHEMA_CHILD_LISTS = ['allOf', 'anyOf', 'oneOf', 'prefixItems']
/** 值是单个 schema 的关键字。 */
const SCHEMA_CHILD_SINGLE = [
  'items', 'additionalItems', 'additionalProperties', 'not', 'contains', 'if', 'then', 'else', 'propertyNames',
]
const SCHEMA_CHILD_DEPENDENCIES = ['dependencies']
const SURROGATE_ESCAPE_RE = /\\u[dD][89aAbBfF][0-9a-fA-F]{2}/u
const JSON_SCHEMA_TYPES = new Set(['array', 'boolean', 'integer', 'null', 'number', 'object', 'string'])
const SCHEMA_STRING_KEYWORDS = [
  'title', 'description', 'pattern', 'format', '$comment', 'contentMediaType', 'contentEncoding', '$id', '$schema',
  '$anchor', '$dynamicAnchor', '$dynamicRef',
]
const SCHEMA_NUMBER_KEYWORDS = [
  'minimum', 'maximum', 'exclusiveMinimum', 'exclusiveMaximum', 'multipleOf', 'minLength', 'maxLength', 'minItems',
  'maxItems', 'minProperties', 'maxProperties', 'minContains', 'maxContains',
]
const SCHEMA_BOOLEAN_KEYWORDS = ['uniqueItems', 'readOnly', 'writeOnly', 'deprecated']
const SCHEMA_LIST_KEYWORDS = ['allOf', 'anyOf', 'oneOf', 'prefixItems']
const SCHEMA_STRING_LIST_KEYWORDS = ['required', 'enum', 'examples']

/** 对 obj.tools / obj.functions 的每个 schema 就地纠偏。 */
export function normalizeBuddyToolSchemas(obj: Record<string, unknown>): void {
  normalizeBuddyToolArray(obj['tools'])
  normalizeBuddyToolArray(obj['functions'])
}

function normalizeBuddyToolArray(value: unknown): void {
  if (!Array.isArray(value)) return
  for (const entry of value) {
    if (typeof entry !== 'object' || entry === null || Array.isArray(entry)) continue
    const tool = entry as Record<string, unknown>
    const fn = tool['function']
    if (typeof fn === 'object' && fn !== null && !Array.isArray(fn)) {
      normalizeBuddySchemaNode((fn as Record<string, unknown>)['parameters'])
    }
    if (tool['function'] === undefined) normalizeBuddySchemaNode(tool['parameters'])
  }
}

/** 递归纠正一个 schema 节点（就地，深度上限 64 防病态输入）。 */
export function normalizeBuddySchemaNode(node: unknown, depth = 0): void {
  if (typeof node !== 'object' || node === null || Array.isArray(node)) return
  if (depth > MAX_SCHEMA_DEPTH) return
  const schema = node as Record<string, unknown>
  normalizeItems(schema)
  normalizeExclusiveBound(schema, 'exclusiveMinimum', 'minimum')
  normalizeExclusiveBound(schema, 'exclusiveMaximum', 'maximum')
  normalizeRequired(schema)
  dropExternalRef(schema)
  normalizeMetaSchemaTypes(schema)
  normalizePatternSurrogates(schema)
  for (const key of SCHEMA_CHILD_MAPS) {
    const child = schema[key]
    if (typeof child !== 'object' || child === null || Array.isArray(child)) continue
    for (const nested of Object.values(child as Record<string, unknown>)) normalizeBuddySchemaNode(nested, depth + 1)
  }
  for (const key of SCHEMA_CHILD_LISTS) {
    const list = schema[key]
    if (!Array.isArray(list)) continue
    for (const nested of list) normalizeBuddySchemaNode(nested, depth + 1)
  }
  for (const key of SCHEMA_CHILD_DEPENDENCIES) {
    const child = schema[key]
    if (typeof child !== 'object' || child === null || Array.isArray(child)) continue
    for (const nested of Object.values(child as Record<string, unknown>)) normalizeBuddySchemaNode(nested, depth + 1)
  }
  for (const key of SCHEMA_CHILD_SINGLE) normalizeBuddySchemaNode(schema[key], depth + 1)
}

/** 把 draft-4 元组 `items` 迁移为 2020-12 的 `prefixItems` + 单一尾部 schema。 */
function normalizeItems(schema: Record<string, unknown>): void {
  const items = schema['items']
  if (!Array.isArray(items)) return
  if (items.length === 0) {
    const userPrefix = schema['prefixItems']
    if (Array.isArray(userPrefix) && userPrefix.length > 0) schema['prefixItems'] = userPrefix
    else delete schema['prefixItems']
  } else if (schema['prefixItems'] === undefined) schema['prefixItems'] = items
  const tail = schema['additionalItems']
  schema['items'] = typeof tail === 'boolean' || (typeof tail === 'object' && tail !== null && !Array.isArray(tail)) ? tail : {}
  delete schema['additionalItems']
}

/**
 * draft-4 布尔排他边界 → 2020-12 数值形式。
 * `{minimum: 0, exclusiveMinimum: true}` 语义是「大于 0」→ `exclusiveMinimum: 0`。
 * 无同级有限数值可推导时删键（宁可弱化上游本来就读不懂的约束，也不发明 0）。
 */
function normalizeExclusiveBound(schema: Record<string, unknown>, exclusiveKey: string, boundKey: string): void {
  if (schema[exclusiveKey] !== true) {
    if (schema[exclusiveKey] === false) delete schema[exclusiveKey]
    return
  }
  const bound = schema[boundKey]
  if (typeof bound === 'number' && Number.isFinite(bound)) {
    schema[exclusiveKey] = bound
    delete schema[boundKey]
    return
  }
  delete schema[exclusiveKey]
}

/** `required` 强制为去重字符串数组：字符串视为单元素数组，其他非法类型删除。 */
function normalizeRequired(schema: Record<string, unknown>): void {
  const required = schema['required']
  if (required === undefined) return
  if (typeof required === 'string') {
    schema['required'] = required === '' ? [] : [required]
    return
  }
  if (!Array.isArray(required)) {
    delete schema['required']
    return
  }
  const names: string[] = []
  for (const entry of required) {
    if (typeof entry !== 'string' || names.includes(entry)) continue
    names.push(entry)
  }
  if (names.length === required.length) return
  schema['required'] = names
}

/** 删除外部 `$ref`（含 URI 部分，上游无法解析）；内部 `#/...` 保留，同级 description 等保留。 */
function dropExternalRef(schema: Record<string, unknown>): void {
  const ref = schema['$ref']
  if (typeof ref !== 'string' || ref === '') return
  if (ref.startsWith('#')) return
  delete schema['$ref']
}

/** 修复关键字取值类型错误（上游实测拒绝的非法类型）。 */
function normalizeMetaSchemaTypes(schema: Record<string, unknown>): void {
  for (const key of SCHEMA_STRING_KEYWORDS) {
    const value = schema[key]
    if (value !== undefined && typeof value !== 'string') delete schema[key]
  }
  for (const key of SCHEMA_NUMBER_KEYWORDS) {
    const value = schema[key]
    if (value !== undefined && (typeof value !== 'number' || !Number.isFinite(value))) delete schema[key]
  }
  for (const key of SCHEMA_BOOLEAN_KEYWORDS) {
    const value = schema[key]
    if (value !== undefined && typeof value !== 'boolean') delete schema[key]
  }
  for (const key of SCHEMA_LIST_KEYWORDS) {
    const value = schema[key]
    if (value === undefined) continue
    if (!Array.isArray(value) || value.length === 0) delete schema[key]
  }
  for (const key of SCHEMA_STRING_LIST_KEYWORDS) {
    const value = schema[key]
    if (value !== undefined && !Array.isArray(value)) delete schema[key]
  }
  for (const key of SCHEMA_CHILD_SINGLE) {
    const value = schema[key]
    if (value === undefined) continue
    if (typeof value === 'boolean') continue
    if (typeof value !== 'object' || value === null || Array.isArray(value)) delete schema[key]
  }
  normalizeTypeKeyword(schema)
}

/** 去掉含 UTF-16 代理对转义的 `pattern`（上游正则编译拒绝）。 */
function normalizePatternSurrogates(schema: Record<string, unknown>): void {
  const pattern = schema['pattern']
  if (typeof pattern !== 'string' || !SURROGATE_ESCAPE_RE.test(pattern)) return
  delete schema['pattern']
}

/** 修复 `type`：保留合法成员，去掉未知成员；结果为空则删键，单成员降为字符串。 */
function normalizeTypeKeyword(schema: Record<string, unknown>): void {
  const type = schema['type']
  if (type === undefined) return
  const valid = (entry: unknown): entry is string => typeof entry === 'string' && JSON_SCHEMA_TYPES.has(entry)
  if (typeof type === 'string') {
    if (!valid(type)) delete schema['type']
    return
  }
  if (!Array.isArray(type)) {
    delete schema['type']
    return
  }
  const kept = type.filter(valid)
  if (kept.length === 0) {
    delete schema['type']
    return
  }
  if (kept.length === type.length) return
  schema['type'] = kept.length === 1 ? kept[0] : kept
}

/** 实测拒绝 `reasoning_effort: "off"` 的模型 id（上游 #34）。 */
const REFUSES_OFF_MODEL_IDS = new Set([
  'deepseek-v4.1-flash', 'deepseek-v4.1-flash-sg', 'deepseek-v4-pro', 'primary-model', 'gpt-6-astra',
  'gpt-5.6-sol', 'gpt-5.6-terra', 'gpt-5.6-luna', 'gemini-3.5-flash',
])

/** 对已知拒绝 "off" 的模型去掉 `reasoning_effort: "off"`（上游 #34/#83）。 */
export function dropBuddyRefusedOffEffort(obj: Record<string, unknown>): void {
  const effort = obj['reasoning_effort']
  if (typeof effort !== 'string' || effort.trim().toLowerCase() !== 'off') return
  const model = obj['model']
  if (typeof model !== 'string' || !REFUSES_OFF_MODEL_IDS.has(model)) return
  delete obj['reasoning_effort']
}
