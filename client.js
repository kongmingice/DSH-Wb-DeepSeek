// GENERATED from client/parts.json; edit client/src/ and run node scripts/build-client.mjs.
/**
 * Wb-DeepSeek — browser half.
 *
 * Contributes three things to the web shell:
 *   1. a settings section (`settings.section` id `wb-deepseek`) holding the
 *      model roster with live availability, the usage dashboard, the OpenAI
 *      forward listener and the plugin's own switches;
 *   2. a first-run announcement (`settings.onboarding`) that is versioned, so
 *      bumping the copy re-announces once and never nags again;
 *   3. nothing else — no shadowing of the stock model picker, whose grouping by
 *      provider route is exactly the mechanism this plugin uses for its tag.
 *
 * Data is read over the plugin's own same-origin `/api/wb-deepseek/*` routes
 * rather than a typed Remote binding, because those routes are served by the same
 * host process on every kernel line this plugin targets.
 *
 * Generated ModuleLoader bundle: no runtime dependency beyond the
 * `react` the shell already provides. All colour comes from theme variables so
 * the page survives a scheme switch.
 */
window.__ModuleLoader__.load({
  id: 'DSH-Wb-DeepSeek',
  factory: require => {
    const module = { exports: {} }
    const exports = module.exports
    const React = require('react')
    const ReactDOM = require('react-dom')
    const { createElement: h, Fragment, useState, useEffect, useMemo, useRef, useCallback } = React

    const NS = 'settings.wbDeepSeek'
    const inject = ['slots', 'locale']


    // ── copy ──────────────────────────────────────────────────────────────────
    const DICT = {
      zh: {
        'plugins.stats.counts': '喜欢 {likes} · 下载 {downloads} · 周下载 {weekDownloads} · 周使用 {weekUses} · 推荐 {recommended} · 更新 {updated} · 外部 Magpie 热度 {magpie} · {freshness}',
        'plugins.stats.cached': '缓存数据',
        'plugins.stats.live': '实时数据',
        'plugins.stats.unknown': '市场统计未知',
        'plugins.stats.like': '喜欢',
        'plugins.stats.unlike': '取消喜欢',
        'plugins.market.cachedTitle': '正在显示缓存的市场统计',
        'plugins.market.connectedTitle': '市场统计已连接',
        'plugins.market.unconfiguredTitle': '尚未配置市场统计服务',
        'plugins.market.unknownTitle': '市场统计状态未知',
        'plugins.sort.likes': '喜欢数',
        'plugins.sort.downloads': '下载数',
        'plugins.sort.weekDownloads': '本周下载',
        'plugins.sort.weekUses': '本周使用',
        'meta.title': 'Wb-DeepSeek',
        'meta.description': '在 DeepSeek Harness 内直连免密免费模型：清单随上游更新、地区可用性按需探测、思考强度真实生效，并附 Token 看板与 OpenAI 兼容转发端口。',
        'ann.pitch': '你只需在 dsh 里装上这个插件，无需登录、注册、填 API Key 或任何其它操作，就能用上包括 Muse Spark 1.3、MiMo V2.6 在内的前沿模型——完全免费，不限量。',
        nav: 'Wb-DeepSeek',
        'mdl.discovery.checking': '正在检查授权…',
        'mdl.discovery.verified': '已确认 GitHub 登录和 Star。若模型仍不可用，请检查提供商的 API Key。',
        'mdl.discovery.loginRequired': '请先使用 GitHub 登录，再检查授权。',
        'mdl.discovery.needStar': '请给仓库点 Star，然后重新检查授权。',
        'mdl.discovery.noLane': '当前未配置 EAC 授权通道，请前往 EAC 查看设置。',
        'mdl.discovery.unreachable': '无法连接授权服务。请检查网络，或前往 EAC 运行诊断。',
        'mdl.discovery.unverified': '授权未能通过校验，请重试或前往 EAC 重新登录。',
        'mdl.discovery.title': '模型目录',
        'mdl.discovery.count': '{shown} / {total} 家提供商',
        'mdl.discovery.catalogNote': '可直接浏览预置模型。配置并启用提供商后，可用模型会出现在选择器中。',
        'mdl.discovery.studio': '本地工坊',
        'mdl.discovery.openEac': 'GitHub 登录',
        'mdl.discovery.checkEac': '检查授权',
        'mdl.discovery.openProviders': '配置提供商',
        'mdl.discovery.search': '搜索提供商、模型名称或 ID',
        'mdl.discovery.empty': '没有匹配的提供商或模型',
        'mdl.discovery.starRequired': '需登录并 Star',
        'mdl.discovery.browse': '浏览 {n} 个模型',
        'mdl.discovery.available': '可用',
        'mdl.discovery.disabled': '已停用',
        'mdl.discovery.configured': '已配置，待启用',
        'mdl.discovery.setup': '需配置',
        'mdl.discovery.nimHelp': '使用该渠道前，请完成所需授权，并配置对应的访问密钥。',
        'mdl.discovery.setupHelp': '在提供商页面完成连接。',
        title: 'Wb-DeepSeek',
        refresh: '刷新清单',
        reprobe: '重新探测可用性',
        probing: '探测中…',
        loading: '正在加载…',
        loadFailed: '无法连接插件后端',
        retry: '重试',
        'effects.enabled': '视觉特效',
        'effects.hint': '控制背景光晕、毛玻璃和装饰动画；鱼缸和模型功能始终保留。',
        'state.available': '可用',
        'state.region-blocked': '地区受限',
        'state.unavailable': '暂不可用',
        'state.throttled': '限流',
        'state.unknown': '未探测',
        'state.listed': '已列出 · 未实测',
        'roster.selectable': '可选模型',
        'roster.all': '全部模型',
        'roster.search': '搜索已接入的模型、ID 或渠道',
        'roster.empty': '没有匹配的已接入模型',
        'hint.listed': '来自渠道目录，未做逐模型推理测试；不代表对话或工具调用成功。',
        'hint.region': '该模型按出口地区放行。开启网络代理后，插件会在下一次探测自动把它移入可用分组。',
        'hint.unknown': '尚未探测，默认保持可达。',
        'hint.transportUnavailable': '本机传输未就绪；这不等于上游模型拒绝。安装或修复本机传输后重新测试。',
        'hint.hidden': '探测显示网关点名了它却不路由它，因此已从模型选择器中移除；某一次探测重新通过，它会自己回来。',
        'hint.sharedBudget': '该模型思考不可关闭：思考与可见回答共用同一份额度，档位越低留给正文的越少。',
        'tag.vision': '视觉',
        'tag.text': '纯文本',
        'tag.thinking': '可调思考',
        'tag.thinkingShared': '思考不可关',
        'tag.rung': '默认档上限',
        'tag.rungTitle': '各档位实际发出的输出上限：{ladder}。档位是思考与回答共用的额度，且不会超过上面的最长输出与设置里的单次上限。',
        'tag.levels': '思考档',
        'tag.levelsTitle': '该模型自己声明的思考档位，选中后按原值下发到上游的 reasoning_effort 字段；档位之外的取值会被上游拒绝。',
        'tag.longContext': '长文本',
        'tag.longContextTitle': '上下文窗口 ≥ 200K：能装下整个仓库或一本书。',
        'tag.longOutput': '长输出',
        'tag.longOutputTitle': '单次最长输出 ≥ 64K：适合整文件重写与长文生成。',
        'tag.thinkingLevels': '多档思考',
        'tag.thinkingLevelsTitle': '声明了 4 档以上思考强度，可以在延迟与深度之间按请求切换。',
        'tag.eac': 'EAC',
        'tag.eacTitle': '走 EAC 协付车道。',
        'tag.capabilities': '擅长',
        'tag.visionTitle': '支持图片输入。',
        'tag.thinkingTitle': '可以开关或调节思考强度。',
        'effort.off': '关闭',
        'effort.minimal': '最小',
        'effort.low': '低',
        'effort.medium': '中',
        'effort.high': '高',
        'effort.xhigh': '极高',
        'effort.max': '最大',
        'tag.context': '上下文',
        'tag.output': '最长输出',
        'tag.latency': '首字',
        'perf.more': '详情',
        'perf.less': '收起',
        'perf.rate': '状态',
        'perf.rateTitle': '成功率排除业务拒绝，统计包含当前尚未结束的小时。',
        'perf.barsTitle': '近期成功率采样；灰色条表示暂无数据。',
        'perf.latency': '延迟',
        'perf.speed': '吞吐',
        'perf.windowNote': '最近 {h} 小时的性能指标，来自本站统计。',
        'perf.latencyTrend': '延迟趋势（最近 24 小时）',
        'perf.latencySub': '平均 Token 延迟',
        'perf.rateTrend': '可用率（最近 24 小时）',
        'perf.rateSub': '成功率排除业务拒绝，统计包含当前尚未结束的小时。',
        'perf.loading': '正在读取性能数据…',
        'perf.noSeries': '本站暂无该模型的逐小时数据。',
        'tag.eacChannel': 'EAC 渠道 · 协付',
        'tag.new': 'NEW',
        'tag.newTitle': '新上线的模型。',
        'tag.hot': '爆',
        'tag.hotTitle': '热门模型。',
        'tag.fast': '高速',
        'tag.fastTitle': '响应快、吞吐高，适合长对话与连续调用。',
        'tag.kiloChannel': 'Kilo 渠道 · 免费池（prompt 可能被上游记录用于改进服务，勿发送敏感内容）',
        'roster.noLane': 'EAC 协付模型在当前运行环境不可用：宿主未提供可识别的桌面 / Web 配置，因此不加载该渠道。',
        'section.models': '模型清单',
        'section.modelsHint': '名称与能力来自上游清单与公开能力表，可用性由本机出口实测得出。',
        'section.dash': '用量看板',
        'section.dashHint': '数据只写入本机，不会上传。',
        'pool.levelOk': '畅通',
        'pool.levelBusy': '繁忙',
        'pool.capacity': '号池容量',
        'pool.levelOver': '过载',
        'pool.reach': '容量占用',
        'pool.formula': 'Star {stars} × 1.5',
        'pool.configured': '按实际配号数',
        'pool.active': '24h 活跃',
        'pool.live': '进行中',
        'pool.unavailable': '号池数据暂不可用 · {reason}',
        'pool.reasonNoLane': '当前运行环境未解锁协付车道',
        'pool.reasonGateway': '网关应答异常',
        'pool.reasonMalformed': '网关数据异常',
        'pool.reasonUnreachable': '网关暂不可达',
        'pool.reasonUnknown': '原因未知',
        'pool.capacityUnknown': 'Star 数据暂不可用',
        'section.eac': 'EAC 渠道授权',
        'section.eacHint': 'EAC（协付）模型需要 GitHub 登录并 star 仓库；免费车道的模型不受影响。',
        'eac.pillOk': '已授权',
        'eac.pillLocked': '未授权',
        'eac.pillRequired': '已开启强制',
        'eac.pillCompat': '兼容期',
        'eac.pillUnknown': '授权策略未确认',
        'eac.pollFailed': '领取授权失败（{reason}），正在自动重试；无需重新授权。',
        'eac.saveFailed': '授权已完成，但本机无法保存登录记录。请检查 DSH_HOME 目录权限；修复后将自动重试。',
        'eac.cancel': '取消此次登录',
        'eac.cancelFailed': '无法确认取消登录，请稍后重试。',
        'eac.pillUnverified': '暂时无法核验',
        'eac.pillUnreachable': '网关不可达',
        'eac.regionUnavailable': '此网络连不上 EAC 网关',
        'eac.intro': 'EAC 渠道的对话在服务器侧校验授权：用 GitHub 登录，并给 {repo} 点一个 Star，即可解锁。登录在浏览器里完成，无需复制粘贴；取消 Star 后授权会自动失效。',
        'eac.requestBodyNotice': '使用 EAC 协付渠道时，整形后的完整请求体会发送到 EAC 网关，包含提示词、上下文、工具结果与附件。网关运营方可以看到请求正文；其留存、训练使用和删除政策仍待运营方说明。',
        'eac.requestBodyAck': '我理解 EAC 会看到请求正文',
        'eac.requestBodyRecorded': '已在此浏览器记录知悉；此记录不会发送到网关。',
        'eac.requestBodySaveFailed': '浏览器无法保存知悉记录，可稍后重试。',
        'eac.login': '使用 GitHub 登录',
        'eac.starting': '正在打开浏览器…',
        'eac.waiting': '已打开浏览器授权页；若没有自动打开，请手动访问下面的地址完成授权。完成后本页会自动确认。',
        'eac.copy': '复制链接',
        'eac.copied': '已复制',
        'eac.done': '授权成功：@{login}，现在可以使用 EAC 模型了。',
        'eac.needStar': '已用 @{login} 登录，但还没有 star 仓库；请先 Star，再在授权页点「我已 star，重新检查」。',
        'eac.expired': '这次登录等待超时了，请重新发起。',
        'eac.sessionExpired': '登录链接已失效（服务器不再认识它），请重新发起 GitHub 登录。',
        'eac.openManually': '浏览器没有自动打开，请手动访问下面的地址完成授权。',
        'eac.startFailed': '无法发起登录（{reason}）。',
        'eac.bindingUnavailable': '登录网关不支持或未确认安全绑定。请让管理员先升级网关；若已升级，请检查反向代理是否保留绑定响应头。',
        'eac.loggedIn': '已授权：@{login} · 上次复查 {when}',
        'eac.recheck': '重新检查',
        'eac.logout': '退出登录',
        'eac.starUnknown': 'Star 状态未核验',
        'eac.starred': 'GitHub Star 已确认',
        'eac.notStarred': '尚未给仓库点 Star',
        'eac.network.title': 'EAC 网络诊断',
        'eac.network.open': '打开诊断',
        'eac.network.retry': '重试诊断',
        'eac.network.gateway': '网关可达性',
        'eac.network.reachable': '网关可达',
        'eac.network.unreachable': '网关不可达。请配置系统代理或自定义出口，再重试或打开诊断。',
        'eac.network.unknown': '尚未确认',
        'eac.network.unconfigured': '未配置 EAC 车道',
        'eac.network.egress': '自定义出口',
        'eac.network.enabled': '已启用且运行中',
        'eac.network.disabledLabel': '未启用（可使用系统代理）',
        'eac.network.disabled': '出口未启用。请启用自定义出口或配置系统代理，再重试或打开诊断。',
        'eac.network.egressFailedLabel': '出口无响应',
        'eac.network.egressFailed': '出口无响应。请检查代理是否运行及出口设置，再重试或打开诊断。',
        'eac.network.egressAuth': '代理要求认证或拒绝了凭据。请检查保存的代理地址与认证信息。',
        'eac.network.egressInactive': '订阅出口尚未运行。请检查订阅地址、Mihomo 设置和出口状态。',
        'eac.network.egressInvalid': '出口地址格式无效。请检查协议、主机和代理地址。',
        'eac.network.mode': '当前模式',
        'eac.network.source': '实际选择',
        'eac.network.source.custom': 'EAC 出口代理',
        'eac.network.source.environment': '环境代理',
        'eac.network.source.system': '系统代理',
        'eac.network.source.direct': '直连',
        'eac.network.mode.client': '自定义代理',
        'eac.network.mode.subscription': '订阅出口',
        'eac.network.mode.system': '系统代理 / 直连',
        'eac.network.lastError': '最近出口错误',
        'eac.network.noError': '未记录错误',
        'eac.network.region': 'Issue #1237 报告了部分网络下的连接问题。本机登录成功或网关可达不等于上游模型请求成功；请结合模型调用的实际错误诊断出口。',
        'eac.network.proxyHelp': '可开启代理软件的系统代理，或在免费模型页「出口代理」中配置自定义代理 / 订阅。修改后重试诊断；此处仅显示安全状态，不显示代理地址或凭据。',
        'eac.network.authRequired': '需要重新授权。请重新发起 GitHub 登录。',
        'eac.network.forbidden': '网关拒绝访问（HTTP 403）。请检查授权状态和当前出口，打开诊断后重试。',
        'eac.network.invalid': '网关响应格式无效。请重试；持续失败时让管理员检查网关与反向代理。',
        'eac.error.openCurrent': '打开当前授权页',
        'eac.network.http': '网关返回 HTTP {status}。请稍后重试或打开诊断。',
        'eac.noLane': '当前运行环境未解锁 EAC 协付车道，无法进行 GitHub 授权。',
        'eac.lockedTitle': '需要 GitHub 授权并 star 仓库后使用',
        'eac.lockedNote': '未授权：点下方按钮用 GitHub 登录并 star 仓库，或到「EAC 渠道授权」区完成。',
        'eacModels.lockedTitle': 'EAC 模型需要 GitHub 登录和 Star 核验',
        'eacModels.lockedNote': '请先在 EAC 登录 GitHub、给仓库点 Star 并重新核验。',
        'eacModels.maintenance': 'EAC 模型服务升级中，暂时不可用',
        'section.forward': '本地转发（OpenAI 兼容）',
        'section.forwardHint': '让其它本地工具用一个 base URL 调用这些模型。',
        'section.egress': '出口代理（订阅分流）',
        'section.egressHint': '把推理与探测请求从代理出口发出，缓解按 IP 的频率限制。',
        'section.laneExits': '免费车道专属出口',
        'section.laneExitsHint': '只让 OpenCode 免费车道走这些出口，其它流量不受影响。免费额度按出口 IP 计数——一个出口被限流时，车道会在同一回合里换下一个。',
        'laneLock.title': '免费车道被本地锁住',
        'laneLock.quota': '这个出口在 {since} 收到过一次 429，插件正在本地拒绝所有免费车道请求，直到 {until}。',
        'laneLock.locked': '这个出口在 {since} 收到过一次客户端闸门拒绝（403），插件会一直本地拒绝，直到出口改变或你手动解除。',
        'laneLock.stale': '上游可能早就恢复了。上面那次判定只代表当时那一刻——解除后下一回合会重新真实请求，若墙还在会立刻重新锁上，不会白烧配额。',
        'laneLock.release': '解除车道锁定',
        'laneLock.releasing': '解除中…',
        'laneLock.released': '已解除。下一次请求会重新真实打向上游。',
        'laneLock.failed': '解除失败：{message}',
        'laneLock.hint': '这一层是本插件自己的保护，不是上游返回的错误。它存在的理由是：真的撞墙时不必每回合都等一轮超时。',
        'laneExits.list': '出口地址（一行一条）',
        'laneExits.placeholder': 'http://127.0.0.1:7890\nsocks5://127.0.0.1:1080\nhttp://127.0.0.1:7891#pool',
        'laneExits.hint': '支持 http / https / socks5 / socks5h。地址后加 #pool（或前缀 pool+）表示轮换池端点：每次连接都换 IP，因此不会被冷却。留空则依次回落到全局出口、系统 HTTP(S)_PROXY、直连。',
        'laneExits.maxTries': '每回合最多换几个出口',
        'laneExits.maxTriesHint': '1–8。只在出口被限流（429）或 IP 被标记滥用（403）时才换——请求本身有问题时不会白跑其它出口。',
        'laneExits.apply': '应用出口',
        'laneExits.none': '未配置专属出口',
        'laneExits.status': '状态',
        'laneExits.ok': '可用',
        'laneExits.cooling': '冷却中（{seconds}s）',
        'laneExits.pool': '轮换池',
        'laneExits.test': '测试',
        'laneExits.testing': '测试中…',
        'laneExits.testOk': '出口 IP：{ip}',
        'laneExits.testFail': '测试失败：{message}',
        'laneExits.clear': '清除冷却',
        'laneExits.cleared': '已清除 {count} 个出口的冷却',
        'laneExits.never': '地址按凭据对待：只存在本机设置里，面板不回显已保存的值，改动请整段重新粘贴。',
        'egress.enabled': '启用出口',
        'egress.modeSubscription': '订阅模式（本地 mihomo 自动测速分流）',
        'egress.url': '订阅 / 代理 URL',
        'egress.urlNew': '替换订阅地址',
        'egress.urlPlaceholder': '粘贴新的订阅 / 代理地址（留空则保持当前不变）',
        'egress.urlNone': '未设置',
        'egress.urlClear': '清除',
        'egress.urlClearWarn': '清除本机保存的订阅 / 代理地址，并关闭出口',
        'egress.mihomoPath': 'mihomo 路径',
        'egress.mihomoHint': '订阅模式留空则自动查找本机 mihomo（如 Clash Verge）。',
        'egress.subscriptionInterval': '订阅刷新间隔（秒）',
        'egress.subscriptionIntervalHint': '60–604800 秒，默认 86400 秒（24 小时）；不改变节点健康检查间隔。',
        'egress.apply': '应用',
        'egress.active': '出口生效中',
        'egress.inactive': '未启用',
        'egress.outlet': '当前出口',
        'egress.node': '当前最佳节点',
        'egress.latency': '访问 opencode',
        'egress.measuring': '测量中…',
        'egress.direct': '关闭时请求直连发出；订阅地址按密钥对待——只存在本机设置里，不随常规接口数据下发，仅点「显示」时读取，面板默认打码。',
        'egress.error': '出口启动失败：{message}',
        'section.prefs': '插件设置',
        'section.prefsHint': '改动在下一次加载完全生效。',
        'heat.title': 'Token 热力图',
        'heat.legend': '少',
        'heat.legendMore': '多',
        'heat.empty': '还没有用量记录。用一次对话后回来看看。',
        'curve.title': '总量曲线',
        'curve.tokens': 'Token',
        'curve.requests': '请求数',
        'curve.total': '总计',
        'stat.output': '输出 Token',
        'stat.reasoning': '推理 Token',
        'col.reason': '推理',
        'col.output': '输出',
        'last.title': '最近一回合',
        'last.justNow': '刚刚',
        'last.minAgo': '{n} 分钟前',
        'last.hourAgo': '{n} 小时前',
        'last.dayAgo': '{n} 天前',
        'last.input': '输入',
        'last.originChat': '对话',
        'last.originHarness': '桌面',
        'last.originForward': '转发',
        'last.originBench': '测速',
        'speed.title': '速度',
        'speed.tps': '输出速度',
        'speed.ttft': '首帧延迟',
        'speed.model': '模型',
        'speed.calls': '上游请求',
        'speed.failed': '请求失败',
        'speed.turns': '对话回合',
        'speed.turnFailed': '回合失败',
        'speed.recovered': '已恢复',
        'speed.estimated': '升级前历史按上游请求估算；升级后回合按最终结果精确记录。',
        'speed.scope': '请求、回合和 Token 为累计；速度和首帧按最近 40 次调用计算，热力图按天汇总。',
        'speed.none': '暂无样本',
        'speed.note': '输出速度只统计 {n}/{total} 次可测的调用：那些没流式送出的思考 token 不计入分子，解码窗口短到测不出的也不算。',
        'unit.tokPerSec': 'tok/s',
        'unit.ms': 'ms',
        'forward.enabled': '启用转发端口',
        'forward.host': '监听地址',
        'forward.port': '端口',
        'forward.apply': '应用',
        'settings.failed': '设置未保存',
        'forward.running': '正在监听',
        'forward.stopped': '未启用',
        'forward.baseUrl': 'Base URL',
        'forward.key': 'API Key',
        'forward.show': '显示',
        'forward.hide': '隐藏',
        'forward.rotate': '重新生成',
        'forward.rotateWarn': '重新生成后，所有使用旧 Key 的工具都会失效。',
        'forward.copy': '复制',
        'forward.copied': '已复制',
        'forward.example': '调用示例',
        'forward.error': '启动失败：{message}',
        'forward.notice': '端口提示：{message}',
        'forward.lanTitle': '局域网访问',
        'forward.lanHint': '让同一网络里的其它设备也用这个转发端口。默认关闭；开启后中继需要一把单独的 Key。',
        'forward.lanEnabled': '允许局域网访问',
        'forward.lanPort': '局域网端口',
        'forward.lanAuto': '0 = 自动分配',
        'forward.lanApply': '应用局域网设置',
        'forward.lanRunning': '局域网中继已监听',
        'forward.lanStopped': '局域网中继未启用',
        'forward.lanError': '局域网中继启动失败：{message}',
        'forward.lanKey': '局域网 Key',
        'forward.lanRotateWarn': '重新生成后，局域网里的设备都要换新 Key；本机工具不受影响。',
        'forward.lanWarn': '开启后，能连到这台机器的任何人都可以用这个 Key 花掉本机的免费额度。请只在信任的网络里开启，必要时用防火墙限制来源。',
        'forward.lanUrl': '局域网地址',
        'forward.lanNoAddress': '没有检测到局域网 IPv4 地址',
        'forward.lanAlso': '其它地址：{list}',
        'pref.enabled': '启用免费模型',
        'pref.exposeRegion': '展示地区受限模型',
        'pref.hideFreeModels': '隐藏匿名与 Kilo 免费模型',
        'pref.hideEacModels': '隐藏 EAC 模型',
        'visibility.showModel': '在模型选择器中显示',
        'visibility.hidden': '已隐藏',
        'visibility.unlisted': '未公开模型',
        'visibility.groupHidden': '整组已隐藏，请先关闭上方的整组隐藏开关。',
        'visibility.hint': '隐藏仅影响模型选择器和网关清单，不影响历史会话；仍可在这里恢复显示。',
        'visibility.policyTitle': '批量可见性',
        'visibility.policySummary': '{hidden} 个车道被隐藏；白名单模式只展示已选模型。',
        'visibility.blocklist': '全部展示，仅排除已隐藏项',
        'visibility.allowlist': '只展示已选模型',
        'visibility.allowlistConfirm': '把当前可见的 {n} 个模型设为白名单？之后新发现的模型会保持隐藏，直到你在卡片上主动选中。',
        'visibility.allowlistOn': '已切换到白名单：当前可见的 {n} 个模型将成为初始白名单。',
        'visibility.allowlistLimit': '当前目录超过 1000 项，不能安全创建白名单。请先使用车道隐藏缩小范围。',
        'visibility.onlyLane': '只展示此车道',
        'visibility.onlyLaneConfirm': '只展示“{lane}”的 {n} 个模型，并隐藏其它车道？历史精确隐藏项仍会保持隐藏。',
        'visibility.hideLane': '隐藏此车道',
        'visibility.showLane': '恢复此车道',
        'visibility.laneHidden': '按车道隐藏',
        'visibility.notSelected': '不在白名单',
        'visibility.selectedBlocked': '已选入白名单，但仍被精确隐藏或其它规则阻止。',
        'visibility.lane.free': '匿名免费',
        'visibility.lane.kilo': 'Kilo',
        'visibility.lane.eac': 'EAC',
        'visibility.lane.aggregate': '聚合',
        'visibility.lane.subscription': '订阅账号',
        'visibility.lane.combo': '组合链',
        'visibility.lane.account': '渠道账号',
        'visibility.lane.extension': '扩展',
        'effect.live': '即时',
        'effect.live.hint': '保存后立即刷新模型目录和选择器。',
        'effect.nextRequest': '下一次请求',
        'effect.nextRequest.hint': '从下一次推理或探测开始使用；正在进行的请求保持旧值。',
        'effect.nextCycle': '下一周期',
        'effect.nextCycle.hint': '现有定时器在下一次运行时读取新值。',
        'effect.reconnect': '需重新连接',
        'effect.reconnect.hint': '保存后会重建监听器；已连接客户端可能需要重新连接。',
        'effect.nextConnection': '新连接生效',
        'effect.nextConnection.hint': '新建连接会使用新线路；已经建立的流不会被迁移。',
        'effect.futureAction': '后续操作生效',
        'effect.futureAction.hint': '影响之后的安装、检查或自动处理；当前已运行内容保持不变。',
        'effect.hostDefined': '由宿主决定',
        'effect.hostDefined.hint': '宿主会说明更新可热重载还是必须重启；以页面当前提示为准。',
        'routing.capacity': '链路能力交集',
        'routing.order': '预计候选顺序',
        'routing.capacityUnavailable': '暂时无法读取链路能力交集，请重试。',
        'pref.interval': '自动刷新间隔（分钟）',
        'pref.maxTokens': '单次输出上限（token）',
        'pref.egress': '当前出口',
        'pref.probedAt': '最近探测',
        'pref.measuredAt': '最近测量',
        'bench.run': '测一次',
        'bench.running': '测量中…',
        'bench.cancel': '取消测试',
        'bench.cancelled': '测试已取消',
        'bench.timeout': '测试超时，请稍后重试。',
        'bench.notSaved': '结果未能保存，请检查数据目录；刷新后可能丢失。',
        'bench.result': '文本响应通过 · 首帧 {ttft}ms · 输出 {tps} tok/s · 推理 {reasoning} tok',
        'ann.performance': 'EAC 最新渠道毫秒级首字 91 缓存',
        'ann.shot0': '请求用量与延迟，缓存词元 252.3K',
        'ann.shot1': '请求用量与延迟，缓存词元 697.0K',
        'ann.preamble': '前言',
        'ann.models': '模型清单',
        'ann.newlane': '新模型上线',
        'ann.steps': '使用步骤',
        'ann.features': '功能介绍',
        'ann.later': '稍后再说',
        'ann.page': '第 {n} / {total} 页',
        'ann.openSettings': '打开设置页',
        'disclaimer.version': '免责声明版本 v{n}',
        'disclaimer.saving': '保存中…',
        'disclaimer.reopen': '使用须知与免责声明',
        'ann.p1': '免密：安装即可用，不需要注册、不需要填任何 API Key。',
        'ann.p2': '清单跟随上游：模型集合、上下文长度与能力每次刷新都重新拉取。',
        'ann.p3': '诚实的能力声明：探测不出来的能力不会显示，思考强度档位是真实生效的输出上限。',
        'ann.n1': '两个新模型已通过 EAC 渠道上线，由 OpenCode 免费车道转发：DeepSeek V4.1 Flash Free 与 GLM 5.3 Flash Free。',
        'ann.n2': '它们排在 EAC 模型页最前面，带红色 NEW / 爆 徽标和「高速」标签，一眼就能找到。',
        'ann.n3': '两个模型都真实支持思考档位（低 / 高 / 最大），DeepSeek 还能关闭思考；档位直接下发到上游，不是提示词。',
        'ann.s1': '在输入框的模型选择器里选 “Wb-DeepSeek” 分组下的任意模型。',
        'ann.s2': '需要更强推理时点开 Effort 档位；它是真实下发的输出预算，不是提示词。',
        'ann.s3': '想被其它本地工具调用：设置页 → 本地转发 → 启用，把 Base URL 和 Key 填进去。',
        'ann.s4': '地区受限模型会在你切换网络出口后自动重新归类，无需手动操作。',
        'ann.f1': '模型清单：可用性、上下文长度、是否支持视觉、是否可调思考。',
        'ann.f2': 'Token 热力图与总量曲线，支持总计与按模型分别查看。',
        'ann.f3': '输出速度（tok/s）与首字延迟（TTFT）逐次采样。',
        'ann.f4': 'OpenAI 兼容转发端口 + 可生成的 API Key。',
        'ann.f5': '全部数据留在本机，不上传任何遥测。',
        'ann.updates': '公告与升级',
        'ann.u1': '公告中心：更新版本后，这里会显示从 GitHub 发布产物拉取的版本介绍。',
        'ann.u2': '系统通知：开启后，版本公告与插件更新会弹出系统级通知。',
        'ann.u3': '应用内升级：自主管理的安装可在设置页升级；宿主管理的安装请通过原安装方式更新。',
        'ann.u4': '自主管理的安装可尝试应用内升级与热重载；宿主管理的安装请通过原安装方式更新，按宿主提示重新加载。',
        'section.news': '公告中心',
        'section.newsHint': '公告由仓库主人推送，本页实时接收。',
        'section.upgrade': '插件升级',
        'section.upgradeHint': '更新方式取决于安装来源；由宿主管理的安装请通过原安装方式更新。',
        'upgrade.managed': '此安装由安装它的宿主管理，请通过原安装方式更新；插件内检查、升级和热重载不可用。',
        'news.unread': '{n} 条未读',
        'news.allRead': '全部已读',
        'news.markRead': '标记已读',
        'news.expand': '展开更新说明',
        'news.collapse': '收起更新说明',
        'news.refresh': '重新获取更新说明',
        'news.refreshing': '获取中…',
        'news.empty': '暂无更新说明。更新到新版本后，这里会显示从 GitHub 发布产物拉取的版本介绍。',
        'news.emptyHint': '不再推送手工公告；只有版本更新说明会作为公告出现。',
        'news.osEnable': '开启系统通知',
        'news.osOn': '系统通知已开启',
        'news.osOff': '系统通知未开启',
        'news.osDenied': '浏览器拒绝了通知权限；需要在系统/浏览器设置里手动恢复。',
        'news.link': '查看详情',
        'news.urgentTitle': '重要更新',
        'news.holdHint': '为确保读完，{s} 秒后可关闭',
        'news.gotIt': '知道了',
        'news.lastFetch': '最近获取',
        'news.fetchFailed': '版本说明暂不可达',
        'level.info': '通知',
        'level.update': '更新',
        'level.warn': '注意',
        'level.urgent': '紧急',
        'upgrade.current': '运行版本',
        'upgrade.installed': '磁盘版本',
        'upgrade.mismatch': '运行版本与磁盘版本不一致，请先确认安装状态，再重载或重启。',
        'upgrade.restartHint': '当前宿主不能安全地热重载插件。升级文件会先安全安装，之后需要重启宿主应用才能生效。',
        'upgrade.recovery': '上次升级未完整恢复。请关闭应用，使用保留的备份恢复安装目录，重新启动后检查更新。',
        'upgrade.backup': '恢复备份',
        'upgrade.latest': '最新版本',
        'upgrade.checkedAt': '上次检查',
        'upgrade.never': '从未检查',
        'upgrade.check': '检查更新',
        'upgrade.star': '去 GitHub 点 Star',
        'upgrade.checking': '检查中…',
        'upgrade.upToDate': '已是最新版本',
        'upgrade.available': '可升级到 {version}',
        'upgrade.apply': '立即升级',
        'upgrade.applying': '升级中…',
        'upgrade.phase.download': '正在下载新版本…',
        'upgrade.phase.install': '正在安装文件…',
        'upgrade.phase.reload': '正在热重载…',
        'upgrade.done': '已升级到 {version}，插件已热重载生效。',
        'upgrade.doneRefresh': '已升级到 {version}。点击刷新页面加载新界面。',
        'upgrade.restart': '已升级到 {version}。文件已安全安装，请重启宿主应用后生效。',
        'upgrade.checkFailed': '检查更新失败。请检查网络或代理设置，然后重试。',
        'upgrade.busyFile': '安装文件正在使用。请关闭其他宿主窗口，重启应用后重试。',
        'upgrade.integrity': '更新包校验失败。请重新下载官方发布包。',
        'upgrade.network': '下载中断。请检查网络或代理设置，然后重试。',
        'upgrade.retryHint': '请重启应用后重试，或从官方发布页获取安装包。',
        'upgrade.official': '前往官方发布页',
        'upgrade.details': '查看诊断代码',
        'upgrade.failed': '升级失败：{message}',
        'upgrade.history': '最近一次升级',
        'upgrade.from': '由 {from} 升级',
        'upgrade.notes': '更新说明',
        'upgrade.expand': '展开更新内容',
        'upgrade.less': '收起更新内容',
        'upgrade.release': '在 GitHub 查看此版本',
        'upgrade.auto': '自动检查：每 {n} 小时',
        'upgrade.autoOff': '自动检查已关闭',
        'reload.now': '热重载插件',
        'reload.reloading': '重载中…',
        'reload.done': '插件已热重载（第 {n} 次）。',
        'reload.refresh': '刷新页面',
        'reload.auto': '文件变化自动热重载',
        'toast.annTitle': '版本更新公告',
        'toast.updateTitle': '插件可升级',
        'toast.updateBody': '发现新版本 {latest}（当前 {current}）。点击查看更新内容并下载。',
        'updatePrompt.eyebrow': 'WB-DEEPSEEK · 新版本',
        'updatePrompt.title': '发现新版本',
        'updatePrompt.subtitle': '当前 v{current}，最新 v{latest}。查看更新内容后可直接升级。',
        'updatePrompt.current': '当前版本',
        'updatePrompt.latest': '新版本',
        'updatePrompt.notesTitle': '这个版本更新了什么',
        'updatePrompt.notesEmpty': '此版本暂未附带文字更新说明，仍可直接下载并安装。',
        'updatePrompt.source': '说明来自 GitHub 正式发布',
        'updatePrompt.release': '在 GitHub 查看此版本',
        'updatePrompt.view': '查看更新并下载',
        'updatePrompt.later': '稍后提醒',
        'updatePrompt.never': '永不提醒',
        'updatePrompt.neverHint': '不再提醒这个版本；下一个新版本仍会弹出提醒',
        'updatePrompt.apply': '立即升级',
        'updatePrompt.applying': '正在升级…',
        'updatePrompt.phase.download': '正在下载并校验新版本…',
        'updatePrompt.phase.install': '正在安装新版本文件…',
        'updatePrompt.phase.reload': '正在切换到新版本…',
        'updatePrompt.success': '已升级到 v{version}。',
        'updatePrompt.restart': '新版本已就绪，请重启宿主应用完成切换。',
        'updatePrompt.refresh': '刷新页面',
        'updatePrompt.close': '关闭',
        'updatePrompt.retry': '重试升级',
        'updatePrompt.error': '升级未完成：{message}',
        'updatePrompt.actionFailed': '提醒设置保存失败，请重试。',
        'updatePrompt.laterDone': '已对当前版本选择稍后提醒；下次发布新版本时仍会提示。',
        'updatePrompt.neverDone': '已对当前版本选择永不提醒；下次发布新版本时仍会提示。',
        'updatePrompt.snoozeNote': '提醒设置仅作用于 v{latest}；发布新版本时会重新提示。',
        'nav.tab.free': '免费模型',
        'nav.tab.eac': 'EAC 模型',
        'nav.tab.channels': 'EAC router',
        'nav.group.models': '模型',
        'nav.group.channels': '渠道',
        'nav.group.tuning': '调优',
        'nav.group.ops': '运维',
        'nav.menu': '导航',
        'star.cta': '点个 Star',
        'star.title': '在 GitHub 上给本仓库点 Star',
        'free.title': '免费模型',
        'free.sub': '匿名免费与 Kilo 模型统一展示：水位表示可选比例，实测状态单独显示。',
        'nav.tab.extensions': 'OFM 渠道扩展',
        'ext.search': '搜索扩展',
        'ext.all': '全部',
        'ext.title': 'OFM 渠道扩展',
        'ext.bunMissing': 'Bun 未安装',
        'ext.changelog': '更新内容',
        'ext.viewSource': '查看源码',
        'ext.indexFresh': '签名索引生成于 {at}',
        'ext.bunHint': 'OpenCode 免费车道推理需要本机 Bun：安装 Bun（bun.sh 或 npm i -g bun）后重启，或把可执行文件路径写入 OUR_FREE_MODEL_BUN。',
        'ext.sub': '渠道与增强模块的市场：签名索引、沙箱运行、与本体解耦；装一个渠道，模型立即出现在免费页。',
        'ext.tabDiscover': '发现',
        'ext.tabInstalled': '已安装',
        'ext.tabSecurity': '安全',
        'ext.install': '安装',
        'ext.installing': '安装中…',
        'ext.installingFor': '安装中… {n} 秒',
        'ext.installed': '已安装',
        'ext.update': '更新',
        'ext.updateAvailable': '有更新',
        'ext.enable': '启用',
        'ext.disable': '停用',
        'ext.uninstall': '卸载',
        'ext.channel': '渠道',
        'ext.enhancement': '增强',
        'ext.verified': '已签名',
        'ext.verifiedTitle': '该扩展来自 Ed25519 签名的官方索引',
        'ext.refresh': '刷新索引',
        'ext.empty': '扩展索引不可达',
        'ext.indexHint': '索引可能仍在预热或被网络拦截；点右上角「刷新索引」重试。',
        'ext.failed': '操作失败',
        'ext.security': '安全模型',
        'ext.securityBody': '扩展是可执行代码——只安装这份签名索引里的扩展。安装时会校验 Ed25519 签名与 SHA-256 摘要，做静态扫描（拒绝 node:*、process、eval、动态 import 与压缩产物）；运行在独立 Worker 的 VM 沙箱里，唯一的 import 是受控的 ofm:sdk；网络只能访问 manifest 里声明过的域名，密钥只进不出，每个 hook 都有超时熔断。',
        'ext.securityBody2': '这套防御针对的是意外与草率，不是蓄意作者——真正的门是签名、人工审核与这份索引的提交历史。发现可疑扩展请通过 ofm-extensions 仓库的 SECURITY.md 举报。',
        'ext.openRepo': '打开 ofm-extensions 仓库',
        'ext.detail': '详情',
        'ext.confirmRemove': '卸载 {name}？它的配置与密钥会一并删除。',
        'ext.notRunning': '未运行',
        'ext.count': '索引 {n} 个扩展',
        'ext.discoverEmpty': '没有匹配的扩展。',
        'ext.installedEmpty': '还没有安装任何扩展。去「发现」页挑一个。',
        'ext.permissions': '权限',
        'ext.permNetwork': '网络：可访问 {n} 个已声明的域名',
        'ext.permSecrets': '密钥：{n} 项（只写不读回）',
        'ext.openHomepage': '打开主页',
        'ext.secretPlaceholder': '输入后保存，仅显示尾 4 位',
        'ext.close': '关闭',
        'ext.countByType': '渠道 {c} · 增强 {e}',
        'ext.sort': '排序',
        'ext.sortCurated': '默认',
        'ext.sortNewest': '最新',
        'ext.sortName': '名称',
        'ext.searchHint': '按 / 聚焦',
        'ext.clearSearch': '清除筛选',
        'ext.updateAll': '全部更新',
        'ext.updateProgress': '更新中 {i}/{n}',
        'ext.updateCount': '{n} 个可更新',
        'ext.modelCount': '模型 {n}',
        'ext.requiresHost': '需宿主 ≥ {v}',
        'ext.nativeInstallPending': '原生包安装通道启动中，本页会自动刷新',
        'ext.nativeStoreUnavailable': '原生安装库不可用（{code}）',
        'ext.selfTest': '自检',
        'ext.selfTestOk': '自检通过',
        'ext.selfTestFail': '自检失败',
        'ext.replaces': '接管内置 {name} 渠道',
        'ext.filterTag': '标签',
        'ext.hooks': '钩子',
        'ext.type': '类型',
        'ext.license': '许可证',
        'ext.published': '发布于',
        'ext.models': '模型',
        'ext.repository': '仓库',
        'ext.openRepository': '打开仓库',
        'ext.storage': '本地存储',
        'ext.storageOn': '可读写本地存储文件',
        'ext.storageOff': '不读写本地文件',
        'ext.originEmpty': '无网络访问',
        'ext.notInstalledHint': '尚未安装，详情仅供参考。',
        'ext.autoUpdate': '自动更新',
        'ext.autoUpdateHint': '索引刷新时，自动安装已过观察窗口且处于启用状态的扩展更新；新版本先沉淀 {h} 小时再自动安装，防供应链投毒。',
        'ext.source': '索引来源',
        'ext.sourceBundled': '内置快照',
        'ext.soakReady': '已过观察窗口，可立即更新',
        'ext.soakWaiting': '观察窗口约剩 {h} 小时（新版本先沉淀再自动装，防供应链投毒）；也可手动立即更新',
        'ext.auditTitle': '最近操作',
        'ext.auditEmpty': '暂无记录。',
        'ext.auditInstall': '安装',
        'ext.auditInstallLocal': '本地安装',
        'ext.auditUninstall': '卸载',
        'ext.auditEnabled': '启停',
        'ext.auditConfig': '配置',
        'ext.auditSecret': '密钥',
        'ext.auditAutoUpdate': '自动更新',
        'ext.auditRegistry': '刷新市场',
        'ext.exportShelf': '导出清单',
        'ext.importShelf': '导入清单',
        'ext.exportDone': '扩展清单已导出（JSON，不含密钥）',
        'ext.importDone': '已恢复 {ok} 个扩展{fail}',
        'ext.importFail': '，{n} 个失败（可能已下架或不兼容）',
        'ext.importInvalid': '清单文件不是有效的 JSON，或没有可安装的扩展',
        'ext.shelfTitle': '迁移助手：清单只含 id、版本、启停与配置，密钥永不导出',
        'free.tankLabel': '免费池可选占比',
        'free.tankNote': '水位 = 未受限可选模型 / 总数（{selectable}/{total}）；未探测计为候选，不代表实测成功率。',
        'free.tankEmpty': '免费池暂未发现模型。',
        'free.statHint': '五格状态计数相加 = 匿名免费与 Kilo 模型总数（{total}）；仅列出但未测试的模型计入「未探测」。',
        'free.sources': '匿名免费 {anonymous} · Kilo {kilo}',
        'eac.title': 'EAC 模型',
        'eac.sub': '桌面端协付渠道：GitHub 登录并 star 本仓库后解锁，与免费车道互不影响。',
        'eac.tankLabel': '协付池压力',
        'chan.title': 'WorkBuddy 渠道',
        'chan.sub': 'WorkBuddy 国内版与国际版账号、模型与额度',
        'chan.backup.title': '账号备份',
        'chan.backup.export': '导出账号备份',
        'chan.backup.import': '导入账号备份',
        'chan.backup.note': '备份 JSON 含明文登录凭据，可用于迁移账号、模型开关和积分锁定设置。请仅保存在可信位置，勿上传、分享或提交到代码仓库。文件上限 8 MiB。',
        'chan.backup.confirm': '导入会整体替换当前渠道账号、模型开关和备份中的积分锁定设置，不会合并。仅导入可信的备份；其中包含明文登录凭据。继续？',
        'chan.backup.tooBig': '备份文件超过 8 MiB，未导入或导出。',
        'chan.backup.invalidJson': '无法读取备份 JSON，请检查文件内容和格式。',
        'chan.backup.exportFailed': '账号备份导出失败，请检查渠道连接后重试。',
        'chan.backup.importFailed': '账号备份导入失败，请检查备份格式、版本和渠道连接后重试。',
        'chan.backup.exported': '已开始下载账号备份。',
        'chan.backup.exportWarnings': '{count} 条凭据未能导出，对应账号可能需要重新登录。',
        'chan.backup.imported': '已导入 {accounts} 个账号、{credentials} 条凭据。',
        'chan.backup.importWarnings': '过期账号 {expired} 个，缺失凭据账号 {missing} 个，跳过凭据 {skipped} 条；部分账号可能需要重新登录。',
        'chan.name.qodercn': 'Qoder 中国版',
        'chan.org.youdao': '有道',
        'chan.org.alibaba': '阿里系',
        'chan.org.tencent': '腾讯',
        'chan.note.buddy': 'CodeBuddy 同一端点：DeepSeek · Kimi · GLM 免费线，每日积分',
        'chan.note.workbuddy': '国际版端点：独立账号与积分体系',
        'chan.org.bytedance': '字节',
        'chan.org.iflytek': '讯飞',
        'chan.org.sensetime': '商汤',
        'chan.org.zhipu': '智谱',
        'chan.note.lobsterai': '龙虾 · 每日签到积分',
        'chan.note.qoder': '每日 100 Credits，加密推理端点',
        'chan.note.qodercn': '中国版端点与模型池',
        'chan.note.trae': '手机号登录',
        'chan.note.cline': 'Cline 账号免费额度',
        'chan.note.loomy': '微信扫码，或短信验证码备用',
        'chan.note.raccoon': '手机号登录',
        'chan.note.minimax': '国内站端点：设备码 + PKCE，每日签到',
        'chan.name.minimaxintl': 'MiniMax Code 国际版',
        'chan.note.minimaxintl': '国际站端点：独立账号与积分',
        'chan.note.zcode': '浏览器登录（需本机可开浏览器）',
        'chan.note.gemini': '本地回调 OAuth 免费线',
        'chan.filterStatus': '连接状态',
        'chan.filterAll': '全部',
        'chan.filterEmpty': '没有符合筛选条件的渠道。',
        'chan.showing': '{shown} / {total} 个渠道',
        'chan.connect': '连接',
        'chan.manage': '管理',
        'chan.collapse': '收起',
        'chan.state.loading': '读取中',
        'chan.pack.failed': '渠道包未挂载：{reason}（免费车道与 EAC 不受影响）',
        'chan.pack.hint': '渠道包由本插件内置（vendor/channel-pack），随插件一起升级。',
        'chan.state.on': '已连接',
        'chan.state.off': '未连接',
        'chan.state.closed': '已关闭',
        'chan.providerSwitch': '启用该渠道',
        'chan.act.providerOn': '重新启用渠道',
        'chan.provider.opened': '渠道已启用：清空 {models} 个模型黑名单、启用 {accounts} 个账号',
        'chan.provider.closed': '渠道已关闭：关闭 {models} 个模型、停用 {accounts} 个账号',
        'chan.meta.accounts': '账号',
        'chan.meta.models': '模型',
        'chan.act.add': '添加账号',
        'chan.zcode.provider': '登录渠道',
        'chan.zcode.bigmodel': 'bigmodel.cn',
        'chan.zcode.zai': 'z.ai 国际版',
        'chan.act.refresh': '续期',
        'chan.act.test': '测试',
        'chan.act.delete': '移除',
        'chan.act.claim': '一键领取',
        'chan.fold.accounts': '账号',
        'chan.fold.models': '模型',
        'chan.noAccount': '还没有账号——点「添加账号」开始登录。',
        'chan.enabled': '已启用',
        'chan.act.enable': '启用',
        'chan.act.disable': '停用',
        'chan.act.moveUp': '上移',
        'chan.act.moveDown': '下移',
        'chan.act.moveUpHint': '上移，提高该账号的使用优先级',
        'chan.act.moveDownHint': '下移，降低该账号的使用优先级',
        'chan.expires.never': '长效',
        'chan.disabled': '已停用',
        'chan.login.title': '登录 {name}',
        'chan.login.step1': '在浏览器中完成登录（若没有自动打开，点下面的按钮）。',
        'chan.login.step2': '登录成功后本页会自动完成，无需复制任何东西。',
        'chan.login.open': '打开登录页',
        'chan.login.cancel': '取消',
        'chan.login.cancelling': '正在取消登录…',
        'chan.login.cancelFailed': '取消失败，账号可能尚未清理。请再次点击取消。',
        'chan.login.waiting': '已打开登录页，等待授权…（最长等待 10 分钟）',
        'chan.login.statusUnavailable': '暂时无法读取本机登录状态，正在重试。无需重复网页授权。',
        'chan.login.expired': '等待超时，请重新发起登录。',
        'chan.login.done': '已接入：{login}',
        'chan.login.failed': '登录未完成：{reason}',
        'chan.login.manualHint': '如果浏览器跳转后显示「无法访问 localhost」：把地址栏里那条完整链接粘贴到这里，点提交即可完成登录（云端/容器部署用）。',
        'chan.login.manualSubmit': '提交回调链接',
        'chan.test.ok': '连接正常（{ms} ms）',
        'chan.test.failed': '测试失败：{reason}',
        'chan.claim.result': '已领取 {count} 个账号，共 {credit} 积分。',
        'chan.claim.none': '今天没有可领取的积分。',
        'chan.claim.unconfirmed': '未确认到账 {count} 个账号：{reason}。积分可能稍后才入账，请稍后刷新余额或重新签到确认。',
        'chan.claim.unconfirmedFallback': '未收到积分明细入账确认',
        'chan.credit.today': '今日已领 {credit}',
        'chan.model.free': '免费额度',
        'chan.model.dead': '已下架',
        'chan.model.hidden': '已隐藏',
        'chan.model.restore': '恢复显示',
        'chan.model.off': '关闭',
        'chan.model.on': '开启',
        'chan.model.enableAll': '全部开启',
        'chan.model.disableAll': '全部关闭',
        'chan.model.freeOnly': '开启免费，关闭收费',
        'chan.model.freeOnlyHint': '在对话模型选择中开启标有免费额度的模型，关闭已知收费模型，保留计费未知模型的原有设置',
        'chan.model.enabledCount': '已开启 {enabled}/{total}',
        'chan.model.history': '历史记录（{count}）',
        'chan.model.historyHint': '这些模型不在当前目录中。可以清除旧的隐藏或下架记录，模型是否可用取决于渠道。',
        'chan.model.traeUnion': '目录按模型 ID 合并去重。各账号的模型数按启用顺序列出，— 表示未读取到。',
        'chan.model.traeCached': '（缓存）',
        'chan.model.traeFallback': '未取得账号的实时目录，当前显示备用列表。可稍后刷新模型目录。',
        'chan.model.unhideHistory': '清除隐藏记录',
        'chan.model.maxContext': '更大上下文（Max）',
        'chan.model.maxContextHint': '仅远端标记支持 Max 的模型可使用最多 100 万 token。开启后会大幅推迟上下文压缩，长对话每轮会发送更多 token，积分消耗也会明显增加。',
        'chan.model.maxContextEnv': '当前设置由环境变量 DSH_TRAE_MAX_MODE 控制。',
        'chan.model.maxContextReadFailed': '无法读取 Max 设置。请重新打开模型设置后重试。',
        'chan.model.maxContextWriteFailed': '无法保存 Max 设置。请重试。',
        'chan.model.allScope': '仅操作当前渠道的全部模型',
        'chan.model.snapshot': '模型来源：静态目录快照（{date}）。模型、倍率及免费状态可能已过期，仅供参考，不代表当前价格或实际扣费。',
        'chan.model.refreshUnavailable': '远端目录刷新暂不可用。当前显示的是历史快照，请在 Qoder 官方客户端核对模型和价格。',
        'chan.model.snapshotPrice': '快照参考：{name}',
        'chan.model.live': '模型来源：官方实时目录（{time} 拉取）。模型与倍率仅代表该次目录下发时刻，仅供参考，不代表当前价格或实际扣费。',
        'chan.model.livePrice': '实时目录参考：{name}',
        'chan.model.liveNote': '实时目录中的价格和倍率仅供参考，实际扣费以渠道为准。',
        'chan.model.cached': '模型来源：缓存目录（上次成功拉取：{time}）。本次未重新拉取，模型与倍率可能已过期，仅供参考，不代表当前价格或实际扣费。',
        'chan.model.cachedPrice': '缓存目录参考：{name}',
        'chan.model.cachedNote': '当前显示的是缓存目录中的模型与倍率，可能已过期，仅供参考；实际扣费以渠道账单为准。',
        'chan.model.refreshGuide': '需要最新目录时请点击下方『刷新模型目录』重新拉取。',
        'chan.error': '操作失败：{reason}',
        'chan.invalidResponse': '渠道返回的数据格式无效，请重试。',
        'chan.confirm.delete': '移除账号 {name}？该账号的凭据会一并删除。',
        'chan.rpc.unavailable': '宿主未提供 connection 服务，渠道操作暂不可用。',
        'nav.tab.ledger': '数据看板',
        'nav.tab.logs': '运行日志',
        'nav.tab.gateway': '网关设置',
        'nav.tab.upgrade': '插件升级',
        'chan.titleSingle': '渠道',
        'dash.title': '数据看板',
        'dash.sub': '渠道模型的 Token 消耗与推理指标：输入/输出/思考/缓存逐项统计，账号与模型双维度透视。',
        'dash.today': '今日数据',
        'dash.all': '全部历史',
        'dash.refresh': '刷新',
        'dash.kpiToday': '今日消耗 Token',
        'dash.kpiScopeAll': '范围内消耗 Token',
        'dash.kpiCumulative': '累计消耗 Token',
        'dash.kpiSpeed': '平均生成速度',
        'dash.kpiCache': '上下文缓存命中率',
        'dash.kpiRequests': '请求数 & 成功率',
        'dash.input': '输入',
        'dash.output': '输出',
        'dash.reasoning': '思考',
        'dash.ttft': '首字',
        'dash.cacheTokens': '缓存命中',
        'dash.successRate': '成功率',
        'dash.failed': '失败',
        'dash.recentTitle': '总览 · 最近请求',
        'dash.recentHint': '来自渠道包的逐请求账本：时间、账号、首字延迟、生成速度与 Token 细分。',
        'dash.empty': '暂无数据——通过渠道模型发起一次对话后，这里就会开始记录。',
        'dash.accountsTitle': '各账号用量透视与模型消耗分布',
        'dash.accountsHint': '按账号汇总请求数与 Token 细分，附调用量最高的模型。',
        'dash.modelsTitle': '模型性能指标与用量一览',
        'dash.modelsHint': '融合首字延迟、生成速度与 Token 统计 · 用量占比按消耗 Token 计算。',
        'log.time': '时间',
        'log.model': '模型',
        'log.account': '账号',
        'log.via': '通道',
        'log.viaDirect': '对话',
        'log.viaGateway': '网关',
        'log.result': '结果',
        'log.ok': '成功',
        'log.failed': '失败',
        'log.duration': '耗时',
        'log.ttft': '首字',
        'log.speed': '速度',
        'log.input': '输入',
        'log.output': '输出',
        'log.reasoning': '思考',
        'log.cache': '缓存',
        'log.total': '总 token',
        'log.requests': '请求数',
        'log.inputSlash': '输入 / 输出 / 思考',
        'log.cacheHit': '缓存命中率',
        'log.share': '用量占比',
        'log.modelMix': '调用的模型分布',
        'log.unattributed': '未归属',
        'logs.title': '运行日志',
        'logs.sub': '逐条请求明细：结果、耗时、首字、速度与 Token 细分；悬停失败行可看原因。',
        'logs.auto': '每 10 秒自动刷新',
        'logs.count': '共 {total} 条 · 本页 {shown} 条',
        'logs.empty': '还没有请求记录。',
        'logs.page': '第 {page} 页 / 共 {pages} 页',
        'logs.windowNote': '逐条日志保留最近窗口；历史只保留按日聚合（约 90 天），数据看板的「全部历史」即来源于此。',
        'gw.title': '网关设置',
        'gw.sub': '把渠道模型以 OpenAI 兼容接口发给本机与局域网工具：端点、密钥与转发端口都在这里。',
        'gw.gatewayTitle': '渠道模型网关（OpenAI 兼容）',
        'gw.gatewayHint': '覆盖全部已接入渠道；Chat Completions 与 Responses 两套接口同时可用。',
        'gw.running': '运行中',
        'gw.stopped': '未运行',
        'gw.envBlocked': '已被环境变量停用',
        'gw.switch': '启用网关',
        'gw.endpoint': '端点',
        'gw.key': 'API Key',
        'gw.show': '显示',
        'gw.hide': '隐藏',
        'gw.keyNote': '明文凭据：只用于客户端配置，请勿外发。',
        'gw.keyNone': '尚未生成',
        'gw.keyNoneHint': '启用一次网关即会自动生成密钥。',
        'gw.models': '可转发模型',
        'gw.portNote': '端口可用环境变量 DSH_OPENAI_GATEWAY_PORT 调整。',
        'gw.relayTitle': '局域网转发（本插件中继）',
        'gw.relayHint': '把网关再暴露到一个可选的地址与端口：调用方用下面的中继密钥，网关自身只监听本机。',
        'gw.relayUnavailable': '当前宿主没有提供转发接口（/chan-gateway），局域网转发暂不可配置。',
        'gw.relaySwitch': '启用局域网转发',
        'gw.relayBind': '监听地址',
        'gw.bindLocal': '仅本机（127.0.0.1）',
        'gw.bindLan': '局域网（0.0.0.0）',
        'gw.relayPort': '端口',
        'gw.relayUrl': 'Base URL',
        'gw.relayKey': '中继密钥',
        'gw.rotate': '轮换',
        'gw.relayNote': '中继只放行模型接口（/v1/*），并要求携带中继密钥；局域网绑定意味着同网段的设备都能访问到这个端口。',
        'gw.freeLaneNote': '免费车道（Wb-DeepSeek）自己的转发端口在「免费模型」页的「本地转发」分区。',
        'chan.credits.left': '剩余积分',
        'chan.credits.tokens': '剩余 Token',
        'chan.credits.dollars': '剩余余额（USD）',
        'chan.credits.quota': '剩余配额',
        'chan.credits.loaded': '已查询 {count} 个账号',
        'chan.credits.refresh': '刷新余额',
        'chan.credits.full': '显示完整余额',
        'chan.credits.loading': '余额查询中…',
        'chan.credits.failed': '余额查询失败：{reason}',
        'chan.credits.partial': '{count} 个账号未能查询余额，请展开账号查看原因并重试。',
        'chan.credits.unavailable': '未返回余额数据',
        'chan.claim.failed': '领取失败：{reason}',
        'chan.auto.title': '每日自动签到',
        'chan.auto.running': '签到进行中…',
        'chan.auto.ran': '今日已自动签到',
        'chan.auto.off': '今日尚未签到',
        'chan.auto.last': '上次结果：{result}',
        'chan.spread.delay': '请求前延迟 50–100ms',
        'chan.spread.delayHint': '每次真实发出请求前随机等待 50–100ms，错开突发峰值；已观测到本模型本来就很慢时不再额外增加。',
        'chan.spread.rotation': '多账号轮转分摊',
        'chan.spread.rotationHint': '在可用账号之间按序轮转，而不是总压在列表第一个账号上；手动顺序仍是起步顺序。',
        'chan.spread.saveFailed': '保存失败，请重试。',
        'chan.checkin.label': '签到',
        'chan.checkin.confirmed': '已签到',
        'chan.checkin.partial': '部分确认',
        'chan.checkin.notCheckedIn': '未签到',
        'chan.checkin.unknown': '未知',
        'chan.checkin.detail': '已确认 {confirmed}/{total} 个账号今日已签到，{unknown} 个账号状态未知',
        'chan.model.refresh': '刷新模型目录',
        'chan.model.refreshing': '刷新中…',
        'chan.model.refreshHint': '立即向该渠道重新拉取模型列表；失败时保留当前目录',
        'chan.model.refreshed': '模型目录已刷新（{time}）。',
        'chan.model.refreshKept': '刷新未生效，沿用旧数据（{time}）：{reason}',
        'chan.model.refreshKeptNoTime': '刷新未生效，沿用旧数据（原目录无刷新时间）：{reason}',
        'nav.tab.aggregate': '聚合渠道',
        'nav.tab.workspace': '模型工作台（magpie）',
        'engine.start': '打开工作台',
        'engine.starting': '正在启动工作台…',
        'engine.failed': '工作台启动失败',
        'engine.title': '模型工作台（magpie）',
        'engine.refresh': '刷新模型',
        'engine.expand': '展开工作台',
        'engine.close': '收起工作台',
        'engine.tools': '工作台',
        'engine.settings': '工作台设置',
        'engine.optional': '可选工作台',
        'engine.optionalHint': 'Magpie 按需单独安装；未安装、停用或删除不影响 OFM 原生渠道与扩展市场。',
        'nativePages.title': '原生扩展设置页',
        'nativePages.hint': '设置页由隔离窗口运行，只能调用该包声明的操作；凭据保存在宿主中。',
        'nativePages.loading': '正在读取已安装的扩展页面…',
        'nativePages.empty': '当前没有已授权的原生扩展页面。',
        'nativePages.refresh': '刷新扩展页面',
        'nativePages.open': '打开设置页',
        'nativePages.close': '关闭设置页',
        'nativePages.connecting': '正在连接隔离设置页…',
        'nativePages.connected': '隔离设置页已连接。',
        'nativePages.expired': '本次编辑授权已过期，请重新打开设置页。未保存的内容不会自动提交。',
        'nativePages.reopen': '重新打开设置页',
        'engine.loading': '正在读取本地工作台状态…',
        'engine.status': '工作台状态',
        'engine.check': '检查官方稳定版',
        'engine.checkHint': '检查只读取官方版本信息，不下载或启动工作台。',
        'engine.source': '官方来源',
        'engine.plan': '下载计划',
        'engine.version': '版本',
        'engine.platform': '平台',
        'engine.size': '计划下载大小',
        'engine.signaturePresent': '官方清单与签名文件已声明；下载后校验，当前尚未验证。',
        'engine.signatureMissing': '官方版本未提供完整清单或签名；即使下载完成也不能启动。',
        'engine.confirmDownload': '确认下载',
        'engine.dismissPlan': '取消下载计划',
        'engine.retryDownload': '重试此下载',
        'engine.cancelOperation': '取消当前操作',
        'engine.downloaded': '已下载',
        'engine.versions': '已安装版本',
        'engine.noVersions': '尚未安装工作台。',
        'engine.enable': '启动此版本',
        'engine.disable': '停用工作台',
        'engine.rollback': '回滚到此版本',
        'engine.remove': '删除版本',
        'engine.removeHint': '确认删除此版本？默认保留该版本的工作台数据。',
        'engine.purgeData': '同时删除此版本的工作台数据（无法撤销）',
        'engine.confirmRemove': '确认删除版本',
        'engine.cancel': '取消',
        'engine.refreshStatus': '刷新状态',
        'engine.active': '当前版本',
        'engine.previous': '可回滚版本',
        'engine.trustVerified': '签名已由受信密钥验证',
        'engine.trustMissing': '缺少工作台签名校验所需的公钥。请更新 OFM 或联系维护者。',
        'engine.signatureInvalid': '工作台签名校验失败。请更新 OFM 或联系维护者。',
        'engine.posixToolsUnavailable': '系统无法核对工作台进程或端口。请检查系统工具是否可用后重试。',
        'engine.posixPortOwnership': '无法确认工作台接管了两个仅限本机访问的端口。请重试启动。',
        'engine.posixProfileUnsafe': '工作台目录或权限不符合要求。请检查 OFM 私有数据目录。',
        'engine.launcherDigestMismatch': '工作台程序在启动前校验失败。请重新下载该版本。',
        'engine.stopUnconfirmed': '仍无法确认工作台进程全部退出且端口已释放。请重试停用。',
        'engine.retryStop': '重试停用',
        'engine.launcherMissing': '当前宿主尚未配置经审核的工作台运行器，暂时无法启动。',
        'engine.notReady': '工作台尚不可运行',
        'engine.bytesOnly': '安装文件已就绪，工作台尚未运行',
        'engine.ready': '工作台已运行',
        'engine.hostMissing': '当前宿主尚未提供可选工作台接口，请更新 OFM 后重试。',
        'engine.requestFailed': '工作台操作失败',
        'sub.title': '订阅账号',
        'sub.add': '导入账号',
        'sub.discover': '查找本机账号',
        'sub.candidates': '本机登录记录',
        'sub.noCandidates': '没有找到可导入的本机登录记录。',
        'sub.review': '选择导入',
        'sub.empty': '尚未导入订阅账号。',
        'sub.provider': '服务商',
        'sub.label': '账号名称',
        'sub.models': '模型 ID',
        'sub.credentials': '凭据 JSON',
        'sub.file': '凭据文件',
        'sub.paste': '粘贴 JSON',
        'sub.upload': '选择文件',
        'sub.key': 'API Key',
        'sub.baseUrl': 'Base URL',
        'sub.format': '接口协议',
        'sub.import': '确认导入',
        'sub.cancel': '取消',
        'sub.working': '处理中…',
        'sub.invalidJson': '凭据必须是有效的 JSON 对象。',
        'sub.fileTooLarge': '凭据文件不能超过 1 MB。',
        'sub.fileFailed': '无法读取凭据文件。',
        'sub.invalidEndpoint': '请输入 HTTP(S) 地址，不含登录信息、查询参数或片段。',
        'sub.keyRequired': '请输入 API Key。',
        'sub.invalidModels': '请输入有效的模型 ID，以逗号或换行分隔。',
        'sub.loadFailed': '无法读取订阅账号',
        'sub.operationFailed': '操作未完成，请重试。',
        'sub.enabled': '启用账号',
        'sub.refreshQuota': '刷新额度',
        'sub.remove': '移除',
        'sub.confirmRemove': '确认移除',
        'sub.removeQuestion': '移除此账号及保存的凭据？',
        'sub.unknown': '未知',
        'sub.quotaFailed': '额度查询失败',
        'sub.fiveHour': '5 小时',
        'sub.weekly': '每周',
        'sub.used': '已用 {n}%',
        'sub.remaining': '剩余 {n}%',
        'sub.resets': '重置时间',
        'sub.checked': '查询时间',
        'sub.plan': '订阅方案',
        'sub.balance': '余额',
        'sub.credits': '积分',
        'sub.unlimited': '不限量',
        'sub.noModels': '未指定模型',
        'sub.accounts': '{n} 个账号',
        'nav.tab.saver': '省 Token',
        'nav.tab.routing': '路由',
        'agg.title': '聚合渠道',
        'agg.sub': '第三方提供商',
        'agg.registryCount': '注册表 {n} 家',
        'agg.configuredCount': '已配置 {n} 家',
        'agg.addProvider': '添加提供商',
        'agg.addTitle': '选择提供商',
        'agg.addHint': '可按分类、协议与认证方式筛选。标了「不可驱动」的提供商需要交互式登录或云侧凭据，本车道不会调用它们。',
        'agg.search': '搜索名称或 ID',
        'agg.filterCategory': '分类',
        'agg.filterFormat': '协议',
        'agg.filterAuth': '认证',
        'agg.filterAll': '全部',
        'agg.showing': '显示 {shown} / {total} 家',
        'agg.noMatch': '没有匹配的提供商。',
        'agg.notUsable': '不可驱动',
        'agg.notUsableWhy': '本车道不会调用它：认证方式是「{kind}」，需要交互式登录或云侧凭据，只能由宿主自己接管。',
        'agg.credential': '获取 Key',
        'agg.modelCount': '{n} 个模型',
        'agg.select': '配置',
        'agg.configuredTitle': '提供商目录',
        'agg.configuredHint': '保存后立即生效：清单与模型选择器一起更新。',
        'agg.configured': '已配置',
        'agg.unconfigured': '未连接',
        'agg.connect': '连接',
        'agg.manage': '管理',
        'agg.empty': '还没有接入任何聚合提供商',
        'agg.emptyHint': '这一页把第三方端点接进模型清单：聚合站、免费额度池、本机推理服务都行。填入 Key 与可选的 Base URL，它们的模型就会出现在模型选择器里，也能成为降级链的一环。',
        'agg.filterEmpty': '没有符合筛选条件的提供商。',
        'agg.contributes': '当前贡献 {n} 个模型',
        'agg.contributesNone': '当前未贡献任何模型',
        'agg.hasKey': '已存 Key {hint}',
        'agg.noKey': '未存 Key',
        'agg.enabled': '启用',
        'agg.disabled': '已停用',
        'agg.key': 'API Key',
        'agg.keyPlaceholder': '粘贴新的 API Key（留空则保持不变）',
        'agg.keyKeep': '留空保持当前 Key 不变；要删除请用下面的清除按钮。',
        'agg.keyClear': '清除已保存的 Key',
        'agg.keyClearWarn': '清除后该提供商立即停止贡献模型，直到重新填入 Key。',
        'agg.proxy': '渠道代理（可选）',
        'agg.proxyKeep': '留空保留已配置的代理',
        'agg.proxyRisk': '仅使用可信代理。代理可能记录你的 API Key。',
        'agg.proxyClear': '移除代理',
        'agg.proxyRemoving': '保存后移除代理',
        'agg.proxyUndo': '撤销移除',
        'agg.baseUrl': 'Base URL',
        'agg.baseUrlHint': '留空则使用注册表默认值。',
        'agg.baseUrlDefault': '注册表默认：{url}',
        'agg.baseUrlEnv': '也可用环境变量 {env} 覆盖',
        'agg.models': '模型覆盖',
        'agg.modelsHint': '逗号或换行分隔的模型 ID；留空则用它自己声明的清单。',
        'agg.modelsPlaceholder': 'model-a, model-b',
        'agg.test': '测试',
        'agg.testing': '测试中…',
        'agg.testOk': '验证通过',
        'agg.testFailed': '验证失败',
        'agg.testUnverified': '无法验证',
        'agg.testUnverifiedWhy': '该提供商不提供模型列表接口，验证它要花掉一次真实生成——这里不做。',
        'agg.testAt': '最近测试 {when}',
        'agg.neverTested': '尚未测试',
        'agg.discover': '发现模型',
        'agg.discovering': '发现中…',
        'agg.discovered': '发现 {n} 个模型',
        'agg.discoveredNone': '该提供商不提供模型列表。',
        'agg.discoveredUse': '填入模型覆盖',
        'agg.save': '保存',
        'agg.saving': '保存中…',
        'agg.add': '添加',
        'agg.remove': '移除',
        'agg.removeConfirm': '确认移除',
        'agg.removeWarn': '移除后它贡献的模型立即从清单消失，已保存的 Key 一并删除。',
        'agg.cancel': '取消',
        'agg.saved': '已保存',
        'agg.savedBody': '{name} 的配置已保存。',
        'agg.removedBody': '{name} 已移除。',
        'agg.failed': '操作失败',
        'agg.loadFailed': '无法读取提供商注册表',
        'agg.category.apikey': 'API Key',
        'agg.category.free': '完全免费',
        'agg.category.freeTier': '免费额度',
        'agg.category.local': '本机',
        'agg.category.oauth': 'OAuth',
        'agg.auth.apiKey': 'API Key',
        'agg.auth.none': '免认证',
        'agg.auth.oauth': 'OAuth 登录',
        'agg.auth.adc': '云侧凭据',
        'saver.title': '省 Token',
        'saver.sub': '在请求离开本机之前压缩它：工具输出重编码、提示词瘦身，以及五个不占用上游请求的本地应答。',
        'saver.master': '启用 Token 压缩',
        'saver.masterHint': '关掉后所有压缩立即停止，请求按原样发出；下面的设置保留。',
        'saver.rtk': 'RTK 工具输出压缩',
        'saver.rtkWhat': '压缩的是工具结果：git diff / status / log、grep、find、ls、tree、构建日志、带行号的文件转储，以及重复的日志行。',
        'saver.rtkSafety': '安全边界：报错的工具结果原样保留，小体积内容不碰，替换只在新文本更小且非空时发生——压缩结果永远不会比原文更大。',
        'saver.headroomTitle': '压缩上下文（Headroom）',
        'saver.headroomWhat': '把整段上下文交给外部 headroom 服务重编码，默认 http://localhost:8787。本插件不内置该服务，默认关闭；服务不可达、超时或返回不符时整体放行，请求照发，理由写入诊断。',
        'saver.headroom': '启用 Headroom',
        'saver.headroomTest': '连接测试',
        'saver.headroomTesting': '测试中…',
        'saver.headroomUntested': '未连接',
        'saver.headroomOk': '已连接',
        'saver.headroomFailed': '连接失败',
        'saver.headroomUrl': '服务地址',
        'saver.headroomUrlPlaceholder': 'http://localhost:8787',
        'saver.headroomTimeout': '超时（毫秒）',
        'saver.headroomUsers': '压缩用户消息',
        'saver.headroomUsersHint': '开启后，用户轮次也会参与压缩；默认只压工具输出一侧。',
        'saver.headroomProbed': '已探测，结果见状态。',
        'saver.promptTitle': '提示词压缩',
        'saver.promptHint': '在系统提示里追加一条写作指令。这是唯一能减少输出 Token 的压缩，因为它改变的是模型怎么写。',
        'saver.caveman': 'Caveman',
        'saver.cavemanWhat': '电报体回复：去掉客套与重复解释，只留结论与代码。',
        'saver.ponytail': 'Ponytail',
        'saver.ponytailWhat': 'YAGNI 最小实现：只写被要求的那一件事，不主动加抽象、配置与兜底。',
        'saver.voiceWarn': '注意：这两族会改变助手的说话方式，并且会留在你的对话记录里。默认关闭。',
        'saver.localTitle': '本地应答',
        'saver.localHint': '这五类请求的答案就在请求体里，转发出去只是白花一次上游额度与一个来回。',
        'saver.local.enabled': '启用本地应答',
        'saver.local.quota': '额度探测',
        'saver.local.quotaHint': '回答「额度检查」这类探针，返回一句固定答复。',
        'saver.local.prefix': '命令前缀',
        'saver.local.prefixHint': '回答权限提示要的命令前缀，从 shell 命令里解析。',
        'saver.local.title': '会话标题',
        'saver.local.titleHint': '回答标题生成请求，返回固定标题。',
        'saver.local.suggestion': '建议模式',
        'saver.local.suggestionHint': '回答建议模式的空转回合，不产生上游请求。',
        'saver.local.filepath': '文件路径提取',
        'saver.local.filepathHint': '从命令与输出里解析出文件路径，返回结构化结果。',
        'saver.dashTitle': '节省统计',
        'saver.dashHint': '按字节统计本机实际发生的压缩，只写入本机。',
        'saver.bytesBefore': '压缩前',
        'saver.bytesAfter': '压缩后',
        'saver.bytesSaved': '节省字节',
        'saver.percent': '节省比例',
        'saver.blocks': '压缩块数',
        'saver.calls': '统计调用',
        'saver.promptCalls': '提示词注入',
        'saver.noData': '还没有可统计的请求。发起一次对话后，这里显示的是真实压缩字节数，不是估算。',
        'saver.report': '统计口径',
        'saver.saved': '已保存',
        'saver.savedBody': 'Token 压缩设置已保存。',
        'saver.failed': '保存失败',
        'saver.loadFailed': '无法读取 Token 压缩设置',
        'saver.level.off': '关闭',
        'saver.level.lite': '轻',
        'saver.level.full': '全',
        'saver.level.ultra': '极',
        'saver.level.wenyanLite': '文言·轻',
        'saver.level.wenyan': '文言',
        'saver.level.wenyanUltra': '文言·极',
        'routing.title': '路由',
        'routing.sub': '把若干模型串成一条降级链：链上第一个失败就换下一个，对调用方始终只有一个模型 ID。',
        'routing.chains': '已存链路',
        'routing.chainsHint': '链路按输入顺序保存；引用当前不可用模型的链路会原样保留，车道恢复后自己回来。',
        'routing.empty': '还没有降级链',
        'routing.emptyHint': '一条链就是一个虚拟模型：在模型选择器里选它，请求按顺序尝试链上的每个真实模型。用来兜住某个车道临时不可用的时段。',
        'routing.newChain': '新建链路',
        'routing.auto': '自动组合',
        'routing.autoHint': '按账号可用性、共同的图片与思考能力和上下文生成草稿，保存后生效。',
        'routing.autoEmpty': '需要至少两个已启用、可用的账号模型。',
        'routing.smartHint': '优先健康、额度重置较早的模型。粘性回合内保持首选，遇到冷却或额度用尽可提前切换。',
        'routing.name': '名称',
        'routing.namePlaceholder': '例如：先免费后协付',
        'routing.strategy': '策略',
        'routing.strategy.fallback': '顺序降级',
        'routing.strategy.roundRobin': '轮询',
        'routing.strategy.smart': '智能选择',
        'routing.strategy.usage': '最少使用',
        'routing.strategy.pace': '每周额度节奏',
        'routing.stickyLimit': '粘性回合数',
        'routing.stickyHint': '轮询时同一个模型连续用多少次再换下一个。',
        'routing.members': '成员（按顺序）',
        'routing.addMember': '添加成员',
        'routing.memberEmpty': '还没有成员——点「添加成员」从清单里挑一个。',
        'routing.moveUp': '上移',
        'routing.moveDown': '下移',
        'routing.removeMember': '移除',
        'routing.pickModel': '选择模型',
        'routing.searchModel': '搜索模型 ID 或名称',
        'routing.noModel': '没有匹配的模型。',
        'routing.usable': '可用',
        'routing.notUsable': '已保存、暂不可用',
        'routing.missing': '不在清单中的成员：{ids}',
        'routing.notUsableWhy': '链路原样保存，不会因为某条车道今天关闭而被改写；这些 ID 回到清单里它就自己恢复。如果是拼写错误，编辑链路改正即可。',
        'routing.resolved': '解析为',
        'routing.memberCount': '{n} 个成员',
        'routing.save': '保存链路',
        'routing.saved': '已保存',
        'routing.savedBody': '链路已保存。',
        'routing.failed': '保存失败',
        'routing.loadFailed': '无法读取链路设置',
        'routing.ioExport': '导出 JSON',
        'routing.ioImport': '导入 JSON',
        'routing.ioNote': '组合链 JSON 只包含链路定义，不含账号、密钥或其它设置。导入会追加到当前链路，不会覆盖已有内容；导入后可在列表中检查实际解析结果。',
        'routing.ioInvalid': '无法导入：文件不是有效的组合链 JSON，或格式不符合要求。',
        'routing.ioTooBig': '组合链 JSON 超过 2 MiB，未导入。',
        'routing.ioExported': '已开始下载组合链 JSON。',
        'routing.ioImported': '已导入 {n} 条组合链。',
        'routing.ioConfirm': '将新增 {n} 条组合链，现有链路会保留。账号、密钥或其它设置不会改动。继续？',
        'routing.ioConflict': '路由组名称或 ID 重复。请修改导入文件后重试。',
        'routing.ioExportFailed': '导出组合链 JSON 失败。',
        'routing.ioImportFailed': '导入组合链失败：{reason}',
        'routing.cancel': '取消',
        'routing.edit': '编辑',
        'routing.delete': '删除',
        'routing.deleteConfirm': '确认删除',
        'routing.deleteWarn': '删除后这个模型 ID 立即从清单消失，正在引用它的客户端会拿到 404。',
        'routing.enabled': '启用',
        'routing.channel.free': '免费车道',
        'routing.channel.eac': 'EAC 协付',
        'routing.channel.kilo': 'Kilo',
        'routing.channel.aggregate': '聚合',
        'routing.channel.combo': '链路',
        'gw.clientsTitle': '接入客户端',
        'gw.clientsHint': '免费车道转发端口（在「免费模型」页的「本地转发」里开关）的接入配方：地址与 Key 按实际绑定的端口与真实密钥生成。',
        'gw.clientsOff': '转发端口未启用',
        'gw.clientsOffHint': '先到「免费模型」页的「本地转发」打开端口，这里才会给出可用的地址与配方。',
        'gw.clientsModels': '可转发模型 {n} 个',
        'guide.copyModelId': '复制模型 ID',
        'guide.openModels': '查看模型页',
        'guide.showMore': '显示更多',
        'guide.showing': '已显示 {shown} / {total} 项',
        'guide.title': '任务选模',
        'guide.sub': '按目录能力与本机测量选择候选，不是编码或创作质量排名。',
        'guide.code': '写代码',
        'guide.creative': '3D 动画 / 创意编程',
        'guide.document': '长文档',
        'guide.images': '图片理解',
        'guide.task': '选择任务预设',
        'guide.filters': '组合筛选条件',
        'guide.availability': '可用状态',
        'guide.routable': '当前可路由',
        'guide.vision': '图片输入',
        'guide.reasoning': '推理能力',
        'guide.minContext': '最小上下文（tokens）',
        'guide.minOutput': '最小输出上限（tokens）',
        'guide.all': '不限',
        'guide.yes': '支持',
        'guide.no': '不支持',
        'guide.unknown': '未知',
        'guide.available': '已测可用',
        'guide.listed': '目录已列出 · 未实测',
        'guide.unprobed': '未探测',
        'guide.unavailable': '不可用',
        'guide.throttled': '限流',
        'guide.region': '地区受限',
        'guide.transport': '本机传输未就绪',
        'guide.manual': '本机手动测试',
        'guide.probe': '本机自动探测',
        'guide.passive': '本机实际调用',
        'guide.listing': '渠道目录',
        'guide.channel': '渠道',
        'guide.context': '上下文窗口',
        'guide.output': '最大输出',
        'guide.source': '可用性来源',
        'guide.ttft': '本机首字时间',
        'guide.measuredAt': '测量时间',
        'guide.sample': '测试回复样本',
        'guide.cost': '成本',
        'guide.refresh': '刷新目录',
        'guide.retry': '重试',
        'guide.clear': '清除条件',
        'guide.compare': '比较候选',
        'guide.addCompare': '加入比较',
        'guide.remove': '移出比较',
        'guide.close': '关闭比较',
        'guide.compareNote': '最多比较三个候选；容量和延迟不是任务质量评分。',
        'guide.fact': '目录与测量事实',
        'guide.order': '可路由且已测可用项优先；同状态有本机 TTFT 的优先，再按首字时间、窗口、输出排序。预设门槛可调整，不代表质量评测。目录列出不保证调用成功，首字时间随机器、网络和请求变化。',
        'guide.results': '匹配 {n} 项，显示最多三个候选',
        'guide.loading': '正在读取目录…',
        'guide.failed': '刷新失败，已保留上次结果。',
        'guide.empty': '没有满足条件的模型。可清除条件或调整容量与能力要求。',
        'guide.reasonVision': '满足图片输入',
        'guide.reasonReasoning': '目录声明推理能力',
        'guide.reasonContext': '窗口 ≥ {n}',
        'guide.reasonOutput': '最大输出 ≥ {n}',
        'guide.reasonRoutable': '当前目录可路由',
        'guide.reasonFacts': '符合当前筛选条件',
        'guide.prompt': '任务样板提示词',
        'guide.copy': '复制提示词',
        'guide.copied': '已复制',
        'guide.copyFailed': '复制失败，请选择文本手动复制。',
        'guide.creativeNote': '此任务输出代码或工具脚本，需在 Three.js、Blender 等环境运行和渲染，不承诺模型直接生成视频。',
        'guide.promptCode': '请协助实现以下编程任务：[目标与语言/框架]。先列假设与缺失信息，再给最小可运行代码、文件结构、运行命令和验证方法。遵守现有接口，不编造运行结果。需求：[粘贴需求与必要代码]。',
        'guide.promptCreative': '请用 [Three.js / Blender Python] 编写可运行的 ABC 字母歌球体动画脚本：球体按 A→Z 滚动，接触字母时触发散开粒子，提供可调节的节拍时间轴。先说明版本、依赖、坐标与碰撞规则，再给完整代码、运行/渲染步骤和验收点。音频由我提供；无音频时用可配置节拍，不编造歌曲资源。交付代码/脚本，不声称已生成视频。',
        'guide.promptDocument': '请分析以下长文档：[粘贴内容]。先列章节与论点，再回答：[我的问题]。引用原句及章节位置，缺信息标未知，不编造引用。说明输入是否完整以及需要补充的材料。',
        'guide.promptVision': '请分析附图并回答：[我的问题]。先描述可见事实，再分别列出推断和不确定处。文字看不清时说明，避免猜测。代码或操作步骤应基于图中实际可见内容。',
      },
      en: {
        'plugins.stats.counts': 'Likes {likes} · Downloads {downloads} · Weekly downloads {weekDownloads} · Weekly uses {weekUses} · Recommended {recommended} · Updated {updated} · External Magpie popularity {magpie} · {freshness}',
        'plugins.stats.cached': 'Cached data',
        'plugins.stats.live': 'Live data',
        'plugins.stats.unknown': 'Market stats unknown',
        'plugins.stats.like': 'Like',
        'plugins.stats.unlike': 'Unlike',
        'plugins.market.cachedTitle': 'Showing cached market stats',
        'plugins.market.connectedTitle': 'Market stats connected',
        'plugins.market.unconfiguredTitle': 'Market stats service not configured',
        'plugins.market.unknownTitle': 'Market stats status unknown',
        'plugins.sort.likes': 'Likes',
        'plugins.sort.downloads': 'Downloads',
        'plugins.sort.weekDownloads': 'Downloads this week',
        'plugins.sort.weekUses': 'Uses this week',
        'meta.title': 'Wb-DeepSeek',
        'meta.description': 'Free no-key models inside DeepSeek Harness: a roster that follows upstream, on-demand regional availability, genuinely enforced thinking levels, a token dashboard and an OpenAI-compatible local forward port.',
        'ann.pitch': 'All you do is install this plugin in dsh — no login, no sign-up, no API key, no other step of any kind. The frontier models are simply there, Muse Spark 1.3 and MiMo V2.6 among them. Completely free, with no usage cap.',
        nav: 'Wb-DeepSeek',
        'mdl.discovery.checking': 'Checking access…',
        'mdl.discovery.verified': 'GitHub sign-in and Star verified. If models are still unavailable, check the provider API key.',
        'mdl.discovery.loginRequired': 'Sign in with GitHub, then check access again.',
        'mdl.discovery.needStar': 'Star the repository, then check access again.',
        'mdl.discovery.noLane': 'The EAC authorization service is unavailable. Check your EAC settings.',
        'mdl.discovery.unreachable': 'Cannot reach the authorization service. Check your network or open EAC diagnostics.',
        'mdl.discovery.unverified': 'Access could not be verified. Retry or sign in again from EAC.',
        'mdl.discovery.title': 'Model directory',
        'mdl.discovery.count': '{shown} of {total} providers',
        'mdl.discovery.catalogNote': 'Browse preset models here. Connect and enable a provider to add eligible models to the picker.',
        'mdl.discovery.studio': 'Local Studio',
        'mdl.discovery.openEac': 'Sign in with GitHub',
        'mdl.discovery.checkEac': 'Check access',
        'mdl.discovery.openProviders': 'Configure providers',
        'mdl.discovery.search': 'Search providers, model names or IDs',
        'mdl.discovery.empty': 'No matching providers or models',
        'mdl.discovery.starRequired': 'Sign-in and Star required',
        'mdl.discovery.browse': 'Browse {n} models',
        'mdl.discovery.available': 'Available',
        'mdl.discovery.disabled': 'Disabled',
        'mdl.discovery.configured': 'Configured, pending activation',
        'mdl.discovery.setup': 'Setup required',
        'mdl.discovery.nimHelp': 'Complete the required authorization and configure the access key before using this channel.',
        'mdl.discovery.setupHelp': 'Connect this provider on the Providers page.',
        title: 'Wb-DeepSeek',
        refresh: 'Refresh roster',
        reprobe: 'Re-probe availability',
        probing: 'Probing…',
        loading: 'Loading…',
        loadFailed: 'Cannot reach the plugin backend',
        retry: 'Retry',
        'effects.enabled': 'Visual effects',
        'effects.hint': 'Toggle background glow, glass blur and decorative motion. The aquarium and model features stay available.',
        'state.available': 'Available',
        'state.region-blocked': 'Region-limited',
        'state.unavailable': 'Unavailable',
        'state.throttled': 'Throttled',
        'state.unknown': 'Not probed',
        'state.listed': 'Listed · not tested',
        'roster.selectable': 'Selectable models',
        'roster.all': 'All models',
        'roster.search': 'Search connected models, IDs or channels',
        'roster.empty': 'No connected models match',
        'hint.listed': 'Listed by the channel; inference has not been tested. This does not confirm chat or tool use.',
        'hint.region': 'This model is gated by egress country. Once a proxy changes your egress, the next probe moves it into the available group by itself.',
        'hint.unknown': 'Not probed yet, so it stays reachable.',
        'hint.transportUnavailable': 'The local transport is unavailable. This is not an upstream model verdict; repair the local transport and test again.',
        'hint.hidden': 'The gateway names it but refuses to route it, so it is out of the model picker. It returns by itself as soon as a probe gets through.',
        'hint.sharedBudget': 'Thinking cannot be switched off on this model, so thinking and the visible answer share one ceiling — a lower rung leaves the answer less room.',
        'tag.vision': 'Vision',
        'tag.text': 'Text only',
        'tag.thinking': 'Tunable thinking',
        'tag.thinkingShared': 'Thinking always on',
        'tag.rung': 'Default ceiling',
        'tag.rungTitle': 'What each rung actually sends: {ladder}. A rung is one ceiling shared by thinking and the answer, and it never exceeds the max output above or the per-call ceiling in settings.',
        'tag.levels': 'Thinking levels',
        'tag.levelsTitle': 'The levels this model declares itself; the selected one is sent as-is in the upstream reasoning_effort field, and a value outside the set is rejected upstream.',
        'tag.longContext': 'Long context',
        'tag.longContextTitle': 'A context window of 200K or more: fits a whole repository or a book.',
        'tag.longOutput': 'Long output',
        'tag.longOutputTitle': 'A per-call output ceiling of 64K or more: suits whole-file rewrites and long-form generation.',
        'tag.thinkingLevels': 'Multi-level thinking',
        'tag.thinkingLevelsTitle': 'Declares four or more thinking levels, so a request can trade latency for depth.',
        'tag.eac': 'EAC',
        'tag.eacTitle': 'Served through the EAC co-paid lane.',
        'tag.capabilities': 'Good at',
        'tag.visionTitle': 'Accepts image input.',
        'tag.thinkingTitle': 'Thinking can be toggled or tuned.',
        'effort.off': 'Off',
        'effort.minimal': 'Minimal',
        'effort.low': 'Low',
        'effort.medium': 'Medium',
        'effort.high': 'High',
        'effort.xhigh': 'Extra high',
        'effort.max': 'Max',
        'tag.context': 'Context',
        'tag.output': 'Max output',
        'tag.latency': 'First token',
        'perf.more': 'Details',
        'perf.less': 'Hide',
        'perf.rate': 'Status',
        'perf.rateTitle': 'Success rate excludes business rejections; the current unfinished hour is included.',
        'perf.barsTitle': 'Recent success-rate samples; a grey tick means no data.',
        'perf.latency': 'Latency',
        'perf.speed': 'Throughput',
        'perf.windowNote': 'Performance over the last {h} hours, from this site\u2019s own metrics.',
        'perf.latencyTrend': 'Latency trend (last 24h)',
        'perf.latencySub': 'Average token latency',
        'perf.rateTrend': 'Availability (last 24h)',
        'perf.rateSub': 'Success rate excludes business rejections; the current unfinished hour is included.',
        'perf.loading': 'Reading performance data\u2026',
        'perf.noSeries': 'This site has no hourly data for this model.',
        'tag.eacChannel': 'EAC lane · co-paid',
        'tag.new': 'NEW',
        'tag.newTitle': 'Recently added model.',
        'tag.hot': 'HOT',
        'tag.hotTitle': 'Popular model.',
        'tag.fast': 'Fast',
        'tag.fastTitle': 'Quick first token and high throughput — good for long or back-to-back turns.',
        'tag.kiloChannel': 'Kilo channel · free pool (prompts may be logged by the upstream provider — never send sensitive content)',
        'roster.noLane': 'The co-paid EAC models are unavailable in this composition: the host did not present a recognized desktop or web profile, so the lane is not loaded.',
        'section.models': 'Model roster',
        'section.modelsHint': 'Names and capacities come from the upstream roster and published capability tables; availability is measured from this machine.',
        'section.dash': 'Usage dashboard',
        'section.dashHint': 'Written to this machine only; nothing is uploaded.',
        'section.forward': 'Local forward (OpenAI compatible)',
        'section.forwardHint': 'Let other local tools reach these models through one base URL.',
        'section.egress': 'Egress outlet (subscription routing)',
        'section.egressHint': 'Send inference and probe traffic through a proxy outlet to ease per-IP rate limits.',
        'section.laneExits': 'Free-lane exits',
        'section.laneExitsHint': 'Route only the OpenCode free lane through these exits; everything else is unaffected. The free allowance is counted per exit IP, so when one is rate-limited the lane moves to the next within the same turn.',
        'laneLock.title': 'The free lane is held shut locally',
        'laneLock.quota': 'This exit answered one 429 at {since}, so the plugin is refusing free-lane requests locally until {until}.',
        'laneLock.locked': 'This exit answered one client-gate refusal (403) at {since}, so the plugin keeps refusing locally until the exit changes or you release it.',
        'laneLock.stale': 'The upstream may well have recovered already. That verdict describes one moment; releasing sends the next turn upstream for real, and if the wall is still there it re-locks immediately at no quota cost.',
        'laneLock.release': 'Release the lane lock',
        'laneLock.releasing': 'Releasing…',
        'laneLock.released': 'Released. The next request goes upstream for real.',
        'laneLock.failed': 'Release failed: {message}',
        'laneLock.hint': 'This layer is the plugin\'s own protection, not an error the upstream returned. It exists so a real wall costs one timed-out turn instead of every turn.',
        'laneExits.list': 'Exit addresses (one per line)',
        'laneExits.placeholder': 'http://127.0.0.1:7890\nsocks5://127.0.0.1:1080\nhttp://127.0.0.1:7891#pool',
        'laneExits.hint': 'Accepts http / https / socks5 / socks5h. Add #pool (or the pool+ prefix) to mark a rotating pool endpoint: every connection exits from a different IP, so it is never cooled. Leave empty to fall back to the global outlet, then the system HTTP(S)_PROXY, then direct.',
        'laneExits.maxTries': 'Exits to try per turn',
        'laneExits.maxTriesHint': '1–8. Another exit is only tried when one is rate-limited (429) or its IP is flagged for abuse (403) — a request-level failure does not spend the rest of the pool.',
        'laneExits.apply': 'Apply exits',
        'laneExits.none': 'No dedicated exit configured',
        'laneExits.status': 'Status',
        'laneExits.ok': 'available',
        'laneExits.cooling': 'cooling down ({seconds}s)',
        'laneExits.pool': 'rotating pool',
        'laneExits.test': 'Test',
        'laneExits.testing': 'testing…',
        'laneExits.testOk': 'Exit IP: {ip}',
        'laneExits.testFail': 'Test failed: {message}',
        'laneExits.clear': 'Clear cooldowns',
        'laneExits.cleared': 'Cleared the cooldown on {count} exit(s)',
        'laneExits.never': 'An address is treated as a credential: it lives in this machine\'s settings only, the panel never echoes a saved value, and a change means pasting the whole list again.',
        'egress.enabled': 'Enable outlet',
        'egress.modeSubscription': 'Subscription mode (local mihomo picks the fastest node)',
        'egress.url': 'Subscription / proxy URL',
        'egress.urlNew': 'Replace the address',
        'egress.urlPlaceholder': 'Paste a new subscription / proxy URL (leave empty to keep the current one)',
        'egress.urlNone': 'not set',
        'egress.urlClear': 'Clear',
        'egress.urlClearWarn': 'Clear the stored subscription / proxy address and turn the outlet off',
        'egress.mihomoPath': 'mihomo path',
        'egress.mihomoHint': 'Leave empty in subscription mode to auto-locate a local mihomo (e.g. Clash Verge).',
        'egress.subscriptionInterval': 'Subscription refresh interval (seconds)',
        'egress.subscriptionIntervalHint': '60–604800 seconds; default 86400 (24 hours). Node health checks keep their own interval.',
        'egress.apply': 'Apply',
        'egress.active': 'Outlet active',
        'egress.inactive': 'Not enabled',
        'egress.outlet': 'Current outlet',
        'egress.node': 'Best node',
        'egress.latency': 'opencode access',
        'egress.measuring': 'measuring…',
        'egress.direct': 'While off, requests go direct; the address is treated as a credential — kept in this machine\'s settings only, never sent down with the regular API payloads, readable only through the reveal button, masked here by default.',
        'egress.error': 'The outlet failed to start: {message}',
        'section.prefs': 'Plugin settings',
        'section.prefsHint': 'Changes take full effect on the next load.',
        'pool.levelOk': 'Healthy',
        'pool.levelBusy': 'Busy',
        'pool.capacity': 'Pool capacity',
        'pool.levelOver': 'Overloaded',
        'pool.reach': 'Capacity in use',
        'pool.formula': '{stars} stars × 1.5',
        'pool.configured': 'configured count',
        'pool.active': '24h active',
        'pool.live': 'in flight',
        'pool.unavailable': 'Pool data unavailable · {reason}',
        'pool.reasonNoLane': 'no co-paid lane in this composition',
        'pool.reasonGateway': 'gateway answered an error',
        'pool.reasonMalformed': 'gateway data malformed',
        'pool.reasonUnreachable': 'gateway unreachable',
        'pool.reasonUnknown': 'unknown cause',
        'pool.capacityUnknown': 'star data unavailable',
        'section.eac': 'EAC lane authorization',
        'section.eacHint': 'EAC (co-paid) models need a GitHub login and a star; the free lane is unaffected.',
        'eac.pillOk': 'authorized',
        'eac.pillLocked': 'not authorized',
        'eac.pillRequired': 'enforced',
        'eac.pillCompat': 'grace period',
        'eac.pillUnknown': 'authorization policy unverified',
        'eac.pollFailed': 'Could not collect authorization ({reason}); retrying automatically. No new sign-in is needed.',
        'eac.saveFailed': 'Authorization completed, but this machine could not save it. Check DSH_HOME permissions; collection will retry automatically.',
        'eac.cancel': 'Cancel this sign-in',
        'eac.cancelFailed': 'Could not confirm cancellation. Please try again.',
        'eac.pillUnverified': 'Temporarily unable to verify',
        'eac.pillUnreachable': 'Gateway unreachable',
        'eac.regionUnavailable': 'Gateway unreachable from this network',
        'eac.intro': 'EAC turns are checked server-side: sign in with GitHub and star {repo} to unlock them. The browser does the work — nothing to paste — and removing the star revokes access automatically.',
        'eac.requestBodyNotice': 'The EAC shared lane sends the complete shaped request body to the EAC gateway, including prompts, context, tool results and attachments. The gateway operator can see the request body. Its retention, training-use and deletion policies still require an operator statement.',
        'eac.requestBodyAck': 'I understand EAC can see the request body',
        'eac.requestBodyRecorded': 'Acknowledged in this browser. This record is not sent to the gateway.',
        'eac.requestBodySaveFailed': 'This browser could not save the acknowledgement. Please retry later.',
        'eac.login': 'Sign in with GitHub',
        'eac.starting': 'Opening the browser…',
        'eac.waiting': 'The authorization page is open; if the browser did not come up, visit the address below to finish. This page confirms automatically.',
        'eac.copy': 'Copy link',
        'eac.copied': 'Copied',
        'eac.done': 'Authorized as @{login} — EAC models are unlocked.',
        'eac.needStar': 'Signed in as @{login}, but the repository is not starred yet. Star it, then press "I starred it — check again" on the authorization page.',
        'eac.expired': 'This login attempt timed out; please start again.',
        'eac.sessionExpired': 'The login link is no longer valid (the server does not know it) — please start the GitHub login again.',
        'eac.openManually': 'The browser did not open automatically — visit the address below to finish.',
        'eac.startFailed': 'Could not start the login ({reason}).',
        'eac.bindingUnavailable': 'The login gateway did not confirm secure binding. Ask the administrator to upgrade the gateway first or, if already upgraded, check that the reverse proxy preserves the binding response header.',
        'eac.loggedIn': 'Authorized: @{login} · last checked {when}',
        'eac.recheck': 'Check again',
        'eac.logout': 'Sign out',
        'eac.starUnknown': 'Star status unverified',
        'eac.starred': 'GitHub Star confirmed',
        'eac.notStarred': 'Repository not starred',
        'eac.network.title': 'EAC network diagnostics',
        'eac.network.open': 'Open diagnostics',
        'eac.network.retry': 'Retry diagnostics',
        'eac.network.gateway': 'Gateway reachability',
        'eac.network.reachable': 'Gateway reachable',
        'eac.network.unreachable': 'The gateway is unreachable. Configure a system proxy or custom outlet, then retry or open diagnostics.',
        'eac.network.unknown': 'Not checked yet',
        'eac.network.unconfigured': 'EAC lane not configured',
        'eac.network.egress': 'Custom outlet',
        'eac.network.enabled': 'Enabled and running',
        'eac.network.disabledLabel': 'Disabled (system proxy may apply)',
        'eac.network.disabled': 'The outlet is disabled. Enable a custom outlet or configure a system proxy, then retry or open diagnostics.',
        'eac.network.egressFailedLabel': 'Outlet not responding',
        'eac.network.egressFailed': 'The outlet is not responding. Check that the proxy is running and review its settings, then retry or open diagnostics.',
        'eac.network.egressAuth': 'The proxy requires authentication or rejected its credentials. Check the saved proxy address and credentials.',
        'eac.network.egressInactive': 'The subscription outlet is not running. Check the subscription URL, Mihomo settings and outlet status.',
        'eac.network.egressInvalid': 'The outlet address is invalid. Check the scheme, host and proxy address.',
        'eac.network.mode': 'Current mode',
        'eac.network.source': 'Selected route',
        'eac.network.source.custom': 'EAC proxy',
        'eac.network.source.environment': 'Environment proxy',
        'eac.network.source.system': 'System proxy',
        'eac.network.source.direct': 'Direct',
        'eac.network.mode.client': 'Custom proxy',
        'eac.network.mode.subscription': 'Subscription outlet',
        'eac.network.mode.system': 'System proxy / direct',
        'eac.network.lastError': 'Last outlet error',
        'eac.network.noError': 'No error recorded',
        'eac.network.region': 'Issue #1237 reports connection problems on some networks. Local sign-in or a reachable gateway does not confirm that an upstream model request will succeed. Diagnose the outlet against the actual model error.',
        'eac.network.proxyHelp': 'Enable your proxy app’s system proxy, or configure a proxy / subscription in Free models → Egress outlet. Retry diagnostics after changing it. Only safe status is shown here; no proxy address or credentials.',
        'eac.network.authRequired': 'Authorization is required. Start GitHub login again.',
        'eac.network.forbidden': 'The gateway refused access (HTTP 403). Check authorization and the selected outlet, then open diagnostics and retry.',
        'eac.network.invalid': 'The gateway returned an invalid response. Retry; if it persists, ask the administrator to check the gateway and reverse proxy.',
        'eac.error.openCurrent': 'Open current authorization page',
        'eac.network.http': 'The gateway returned HTTP {status}. Retry later or open diagnostics.',
        'eac.noLane': 'The EAC co-paid lane is not unlocked in this composition, so GitHub authorization is unavailable.',
        'eac.lockedTitle': 'Needs GitHub authorization and a star',
        'eac.lockedNote': 'Not authorized: sign in with GitHub and star the repository with the button below, or from the EAC authorization section.',
        'eacModels.lockedTitle': 'EAC models require GitHub sign-in and a Star',
        'eacModels.lockedNote': 'Sign in with GitHub, star this repository and verify your EAC access.',
        'eacModels.maintenance': 'EAC model service is temporarily unavailable during an upgrade.',
        'heat.title': 'Token heatmap',
        'heat.legend': 'Less',
        'heat.legendMore': 'More',
        'heat.empty': 'No usage yet. Have one conversation and come back.',
        'curve.title': 'Cumulative tokens',
        'curve.tokens': 'Tokens',
        'curve.requests': 'Requests',
        'curve.total': 'Total',
        'stat.output': 'Output tokens',
        'stat.reasoning': 'Reasoning tokens',
        'col.reason': 'reason',
        'col.output': 'output',
        'last.title': 'Last turn',
        'last.justNow': 'just now',
        'last.minAgo': '{n} min ago',
        'last.hourAgo': '{n} h ago',
        'last.dayAgo': '{n} d ago',
        'last.input': 'input',
        'last.originChat': 'chat',
        'last.originHarness': 'desktop',
        'last.originForward': 'forward',
        'last.originBench': 'bench',
        'speed.title': 'Speed',
        'speed.tps': 'Output speed',
        'speed.ttft': 'First frame',
        'speed.model': 'Model',
        'speed.calls': 'Upstream requests',
        'speed.failed': 'Request failures',
        'speed.turns': 'Conversation turns',
        'speed.turnFailed': 'Turn failures',
        'speed.recovered': 'Recovered',
        'speed.estimated': 'Pre-upgrade history is estimated from upstream requests; turns are exact after upgrade.',
        'speed.scope': 'Requests, turns and tokens are lifetime totals; speed and first frame use the last 40 calls, the heatmap is daily.',
        'speed.none': 'No samples yet',
        'speed.note': 'Output speed covers the {n}/{total} calls it could measure: tokens never streamed out are left out of the numerator, and windows too short to time are dropped.',
        'unit.tokPerSec': 'tok/s',
        'unit.ms': 'ms',
        'forward.enabled': 'Enable the forward port',
        'forward.host': 'Bind address',
        'forward.port': 'Port',
        'forward.apply': 'Apply',
        'settings.failed': 'Settings not saved',
        'forward.running': 'Listening',
        'forward.stopped': 'Off',
        'forward.baseUrl': 'Base URL',
        'forward.key': 'API key',
        'forward.show': 'Show',
        'forward.hide': 'Hide',
        'forward.rotate': 'Regenerate',
        'forward.rotateWarn': 'Regenerating invalidates the old key for every tool using it.',
        'forward.copy': 'Copy',
        'forward.copied': 'Copied',
        'forward.example': 'Example',
        'forward.error': 'Could not start: {message}',
        'forward.notice': 'Port notice: {message}',
        'forward.lanTitle': 'Network access',
        'forward.lanHint': 'Let other devices on the same network use this forward port too. Off by default; the relay demands a key of its own.',
        'forward.lanEnabled': 'Allow network access',
        'forward.lanPort': 'Network port',
        'forward.lanAuto': '0 = pick one automatically',
        'forward.lanApply': 'Apply network settings',
        'forward.lanRunning': 'Network relay listening',
        'forward.lanStopped': 'Network relay off',
        'forward.lanError': 'Could not start the network relay: {message}',
        'forward.lanKey': 'Network key',
        'forward.lanRotateWarn': 'Regenerating makes every device on the network switch keys; tools on this machine are unaffected.',
        'forward.lanWarn': 'While this is on, anyone who can reach this machine can spend its free quota with that key. Enable it only on a network you trust, and narrow the sources with a firewall if you can.',
        'forward.lanUrl': 'Network URL',
        'forward.lanNoAddress': 'No network IPv4 address was detected',
        'forward.lanAlso': 'Also reachable at {list}',
        'pref.enabled': 'Enable free models',
        'pref.exposeRegion': 'Show region-limited models',
        'pref.hideFreeModels': 'Hide anonymous and Kilo free models',
        'pref.hideEacModels': 'Hide EAC models',
        'visibility.showModel': 'Show in model picker',
        'visibility.hidden': 'Hidden',
        'visibility.unlisted': 'Unlisted models',
        'visibility.groupHidden': 'This group is hidden. Turn off the group switch above first.',
        'visibility.hint': 'Hiding affects the model picker and gateway listing only. Existing sessions keep working; restore visibility here.',
        'visibility.policyTitle': 'Bulk visibility',
        'visibility.policySummary': '{hidden} lane(s) hidden; allowlist mode advertises only selected models.',
        'visibility.blocklist': 'Show everything except hidden items',
        'visibility.allowlist': 'Show only selected models',
        'visibility.allowlistConfirm': 'Use the {n} currently visible models as the allowlist? New discoveries stay hidden until you select them on a card.',
        'visibility.allowlistOn': 'Allowlist enabled: the {n} models currently visible become the initial allowlist.',
        'visibility.allowlistLimit': 'The current directory exceeds 1000 entries, so a complete allowlist cannot be created safely. Hide lanes first to reduce the scope.',
        'visibility.onlyLane': 'Only this lane',
        'visibility.onlyLaneConfirm': 'Show only the {n} models in “{lane}” and hide the other lanes? Exact hidden items stay hidden.',
        'visibility.hideLane': 'Hide this lane',
        'visibility.showLane': 'Show this lane',
        'visibility.laneHidden': 'Hidden by lane',
        'visibility.notSelected': 'Not on the allowlist',
        'visibility.selectedBlocked': 'Selected for the allowlist, but still blocked by an exact or group rule.',
        'visibility.lane.free': 'Anonymous free',
        'visibility.lane.kilo': 'Kilo',
        'visibility.lane.eac': 'EAC',
        'visibility.lane.aggregate': 'Aggregate',
        'visibility.lane.subscription': 'Subscriptions',
        'visibility.lane.combo': 'Chains',
        'visibility.lane.account': 'Channel accounts',
        'visibility.lane.extension': 'Extensions',
        'effect.live': 'Live',
        'effect.live.hint': 'Saving immediately refreshes the model directory and selector.',
        'effect.nextRequest': 'Next request',
        'effect.nextRequest.hint': 'The next inference or probe uses the new value; in-flight requests keep the old one.',
        'effect.nextCycle': 'Next cycle',
        'effect.nextCycle.hint': 'The existing timer reads the new value on its next run.',
        'effect.reconnect': 'Reconnect',
        'effect.reconnect.hint': 'Saving rebuilds the listener; connected clients may need to reconnect.',
        'effect.nextConnection': 'New connections',
        'effect.nextConnection.hint': 'New connections use the new route; established streams are not moved.',
        'effect.futureAction': 'Future actions',
        'effect.futureAction.hint': 'Affects later installs, checks or automatic work; already-running content is unchanged.',
        'effect.hostDefined': 'Host-defined',
        'effect.hostDefined.hint': 'The host reports whether an update can hot reload or requires a restart; follow the current notice.',
        'routing.capacity': 'Chain capability intersection',
        'routing.order': 'Expected candidate order',
        'routing.capacityUnavailable': 'Cannot load chain capacities right now. Please retry.',
        'pref.interval': 'Auto-refresh interval (minutes)',
        'pref.maxTokens': 'Output ceiling per call (tokens)',
        'pref.egress': 'Current egress',
        'pref.probedAt': 'Last probe',
        'pref.measuredAt': 'Last measurement',
        'bench.run': 'Run once',
        'bench.running': 'Measuring…',
        'bench.cancel': 'Cancel test',
        'bench.cancelled': 'Test cancelled',
        'bench.timeout': 'Test timed out. Try again later.',
        'bench.notSaved': 'The result could not be saved. Check the data directory; it may be lost after refresh.',
        'bench.result': 'Text response passed · first frame {ttft}ms · {tps} tok/s · {reasoning} reasoning tokens',
        'ann.performance': 'Latest EAC channel · millisecond first token · 91 cache',
        'ann.shot0': 'Request usage and latency, cached tokens 252.3K',
        'ann.shot1': 'Request usage and latency, cached tokens 697.0K',
        'ann.preamble': 'Preamble',
        'ann.models': 'Model roster',
        'ann.newlane': 'New models',
        'ann.steps': 'How to use',
        'ann.features': 'What it does',
        'ann.later': 'Later',
        'ann.page': 'Page {n} of {total}',
        'ann.openSettings': 'Open settings',
        'disclaimer.version': 'Disclaimer v{n}',
        'disclaimer.saving': 'Saving…',
        'disclaimer.reopen': 'Terms & disclaimer',
        'ann.p1': 'No credentials: install and use it — no sign-up, no API key to paste.',
        'ann.p2': 'The roster follows upstream: models, context lengths and capabilities are re-fetched on every refresh.',
        'ann.p3': 'Honest capability claims: anything a probe cannot confirm stays hidden, and each effort level is a real output budget.',
        'ann.n1': 'Two new models are live on the EAC lane, relayed from OpenCode’s free tier: DeepSeek V4.1 Flash Free and GLM 5.3 Flash Free.',
        'ann.n2': 'They lead the EAC models page, marked with a red NEW / HOT badge and a “Fast” tag.',
        'ann.n3': 'Both expose real thinking levels (Low / High / Max), and DeepSeek can also switch thinking off; the level goes to the upstream as-is, not as a prompt hint.',
        'ann.s1': 'Pick any model under the “Wb-DeepSeek” group in the composer’s model selector.',
        'ann.s2': 'For harder reasoning, open the Effort menu — it sends a real budget, not a prompt hint.',
        'ann.s3': 'To serve other local tools: Settings → Local forward → enable, then copy the base URL and key.',
        'ann.s4': 'Region-limited models reclassify themselves once your network egress changes.',
        'ann.f1': 'Model roster: availability, context length, vision, tunable thinking.',
        'ann.f2': 'Token heatmap and cumulative curve, per total or per model.',
        'ann.f3': 'Per-call samples of output speed (tok/s) and time to first token.',
        'ann.f4': 'OpenAI-compatible forward port with a generated API key.',
        'ann.f5': 'Everything stays on this machine — no telemetry.',
        'ann.updates': 'News & upgrades',
        'ann.u1': 'Announcement center: after a version update, the release introduction fetched from the GitHub artifact appears here.',
        'ann.u2': 'OS notifications: once enabled, release announcements and plugin updates raise system-level toasts.',
        'ann.u3': 'In-app upgrades: self-managed installs can update from settings; host-managed installs use their original installation method.',
        'ann.u4': 'Self-managed installs can use in-app upgrades and hot reload. For host-managed installs, update through the original installation method and reload as instructed by the host.',
        'section.news': 'Announcement center',
        'section.newsHint': 'Published by the repository owner; this page receives them live.',
        'section.upgrade': 'Plugin upgrade',
        'section.upgradeHint': 'Update according to the installation source; host-managed installs use their original installation method.',
        'upgrade.managed': 'This installation is managed by the host that installed it. Update through the original installation method; in-plugin checks, upgrades and hot reload are unavailable.',
        'news.unread': '{n} unread',
        'news.allRead': 'Mark all read',
        'news.markRead': 'Mark read',
        'news.expand': 'Show release notes',
        'news.collapse': 'Hide release notes',
        'news.refresh': 'Reload release notes',
        'news.refreshing': 'Loading…',
        'news.empty': 'No release notes yet. After updating to a new version, its GitHub release introduction appears here.',
        'news.emptyHint': 'Manual announcement posts are retired; only release introductions appear here.',
        'news.osEnable': 'Enable OS notifications',
        'news.osOn': 'OS notifications on',
        'news.osOff': 'OS notifications off',
        'news.osDenied': 'Notification permission was denied; restore it in your system or browser settings.',
        'news.link': 'Read more',
        'news.urgentTitle': 'Important update',
        'news.holdHint': 'Read on — this dialog can close in {s}s',
        'news.gotIt': 'Got it',
        'news.lastFetch': 'Last loaded',
        'news.fetchFailed': 'Release introduction unavailable',
        'level.info': 'Notice',
        'level.update': 'Update',
        'level.warn': 'Heads-up',
        'level.urgent': 'Urgent',
        'upgrade.current': 'Running',
        'upgrade.installed': 'On disk',
        'upgrade.mismatch': 'The running and on-disk versions differ. Check the installation before reloading or restarting.',
        'upgrade.restartHint': 'This host cannot safely hot-reload the plugin. Updates are installed safely and take effect after restarting the host application.',
        'upgrade.restart': 'Upgraded to {version}. The files are installed safely; restart the host application to activate them.',
        'upgrade.recovery': 'The last upgrade was not fully restored. Close the app, restore the installation from the retained backup, restart, then check for updates.',
        'upgrade.backup': 'Recovery backup',
        'upgrade.latest': 'Latest',
        'upgrade.checkedAt': 'Last check',
        'upgrade.never': 'never',
        'upgrade.check': 'Check for updates',
        'upgrade.star': 'Star on GitHub',
        'upgrade.checking': 'Checking…',
        'upgrade.upToDate': 'Up to date',
        'upgrade.available': 'Upgrade to {version} available',
        'upgrade.apply': 'Upgrade now',
        'upgrade.applying': 'Upgrading…',
        'upgrade.phase.download': 'Downloading the new version…',
        'upgrade.phase.install': 'Installing files…',
        'upgrade.phase.reload': 'Hot-reloading…',
        'upgrade.done': 'Upgraded to {version}; the plugin hot-reloaded into place.',
        'upgrade.doneRefresh': 'Upgraded to {version}. Reload the page to load the new UI.',
        'upgrade.checkFailed': 'Could not check for updates. Check your network or proxy, then try again.',
        'upgrade.busyFile': 'Installation files are in use. Close other host windows, restart the app and try again.',
        'upgrade.integrity': 'Verification failed. Download a fresh copy from the official releases page.',
        'upgrade.network': 'The download was interrupted. Check your network or proxy and retry.',
        'upgrade.retryHint': 'Restart the app and retry, or download the package from the official releases page.',
        'upgrade.official': 'Open official releases',
        'upgrade.details': 'Show diagnostic codes',
        'upgrade.failed': 'Upgrade failed: {message}',
        'upgrade.history': 'Last upgrade',
        'upgrade.from': 'from {from}',
        'upgrade.notes': 'Release notes',
        'upgrade.expand': 'Show changes',
        'upgrade.less': 'Hide changes',
        'upgrade.release': 'View this release on GitHub',
        'upgrade.auto': 'Auto-check: every {n} h',
        'upgrade.autoOff': 'Auto-check off',
        'reload.now': 'Hot-reload plugin',
        'reload.reloading': 'Reloading…',
        'reload.done': 'Plugin hot-reloaded (#{n}).',
        'reload.refresh': 'Reload page',
        'reload.auto': 'Hot-reload on file change',
        'toast.annTitle': 'Release update',
        'toast.updateTitle': 'Plugin update available',
        'toast.updateBody': 'Version {latest} is out (installed {current}). Click to review the changes and download.',
        'updatePrompt.eyebrow': 'WB-DEEPSEEK · NEW RELEASE',
        'updatePrompt.title': 'Update available',
        'updatePrompt.subtitle': 'You are on v{current}. Version v{latest} is ready — review the changes and upgrade directly.',
        'updatePrompt.current': 'Current',
        'updatePrompt.latest': 'New release',
        'updatePrompt.notesTitle': "What's new in this release",
        'updatePrompt.notesEmpty': 'No written release notes were attached to this version. You can still download and install it.',
        'updatePrompt.source': 'Notes from the official GitHub release',
        'updatePrompt.release': 'View this release on GitHub',
        'updatePrompt.view': 'View update & download',
        'updatePrompt.later': 'Remind me later',
        'updatePrompt.never': 'Never remind',
        'updatePrompt.neverHint': 'Do not remind me about this version; the next release will still prompt.',
        'updatePrompt.apply': 'Upgrade now',
        'updatePrompt.applying': 'Upgrading…',
        'updatePrompt.phase.download': 'Downloading and verifying the new version…',
        'updatePrompt.phase.install': 'Installing the new files…',
        'updatePrompt.phase.reload': 'Switching to the new version…',
        'updatePrompt.success': 'Upgraded to v{version}.',
        'updatePrompt.restart': 'The new version is ready. Restart the host application to finish.',
        'updatePrompt.refresh': 'Reload page',
        'updatePrompt.close': 'Close',
        'updatePrompt.retry': 'Retry upgrade',
        'updatePrompt.error': 'Upgrade did not finish: {message}',
        'updatePrompt.actionFailed': 'Could not save the reminder preference; try again.',
        'updatePrompt.laterDone': 'Remind later set for this version. A future release will still prompt.',
        'updatePrompt.neverDone': 'Reminders muted for this version only. A future release will still prompt.',
        'updatePrompt.snoozeNote': 'Reminder settings apply only to v{latest}; a newer release will prompt again.',
        'nav.tab.free': 'Free models',
        'nav.tab.eac': 'EAC models',
        'nav.tab.channels': 'EAC router',
        'nav.group.models': 'Models',
        'nav.group.channels': 'Channels',
        'nav.group.tuning': 'Tuning',
        'nav.group.ops': 'Operations',
        'nav.menu': 'Navigation',
        'star.cta': 'Star',
        'star.title': 'Star this repository on GitHub',
        'free.title': 'Free models',
        'free.sub': 'Anonymous free and Kilo models share this pool. Water shows the selectable share; measured availability is shown separately.',
        'nav.tab.extensions': 'OFM channel extensions',
        'ext.search': 'Search extensions',
        'ext.all': 'All',
        'ext.title': 'OFM channel extensions',
        'ext.bunMissing': 'Bun not installed',
        'ext.changelog': "What's new",
        'ext.viewSource': 'View source',
        'ext.indexFresh': 'Signed index generated {at}',
        'ext.bunHint': 'OpenCode free-lane inference needs a local Bun. Install Bun (bun.sh or npm i -g bun) and restart, or point OUR_FREE_MODEL_BUN at its executable.',
        'ext.sub': 'A marketplace for channel and enhancement modules: signed index, sandboxed runs, decoupled from the core — install a channel and its models appear on the free page.',
        'ext.tabDiscover': 'Discover',
        'ext.tabInstalled': 'Installed',
        'ext.tabSecurity': 'Safety',
        'ext.install': 'Install',
        'ext.installing': 'Installing…',
        'ext.installingFor': 'Installing… {n}s',
        'ext.installed': 'Installed',
        'ext.update': 'Update',
        'ext.updateAvailable': 'Update ready',
        'ext.enable': 'Enable',
        'ext.disable': 'Disable',
        'ext.uninstall': 'Uninstall',
        'ext.channel': 'Channel',
        'ext.enhancement': 'Enhancement',
        'ext.verified': 'Signed',
        'ext.verifiedTitle': 'This extension comes from the Ed25519-signed index',
        'ext.refresh': 'Refresh index',
        'ext.empty': 'The extension registry is unreachable',
        'ext.indexHint': 'The index may still be warming up or blocked by the network; use “Refresh index” to retry.',
        'ext.failed': 'The action failed',
        'ext.security': 'The safety model',
        'ext.securityBody': 'Extensions are executable code — install only what this signed index carries. An install verifies the Ed25519 signature and the SHA-256 digest and runs a static scan (node:*, process, eval, dynamic import and minified bundles are refused); the code runs inside a Worker VM sandbox whose only import is the controlled ofm:sdk; the network is limited to the domains the manifest declares, secrets go in and never come out, and every hook has a timeout breaker.',
        'ext.securityBody2': "These defenses target accidents and carelessness, not a determined author — the real gates are the signature, human review, and this index's commit history. Report anything suspicious through SECURITY.md in the ofm-extensions repository.",
        'ext.openRepo': 'Open the ofm-extensions repository',
        'ext.detail': 'Details',
        'ext.confirmRemove': 'Uninstall {name}? Its configuration and secrets are removed too.',
        'ext.notRunning': 'Not running',
        'ext.count': '{n} extensions in the index',
        'ext.discoverEmpty': 'No extensions match.',
        'ext.installedEmpty': 'Nothing installed yet — pick something on the Discover tab.',
        'ext.permissions': 'Permissions',
        'ext.permNetwork': 'Network: {n} declared host(s)',
        'ext.permSecrets': 'Secrets: {n} (write-only)',
        'ext.openHomepage': 'Open homepage',
        'ext.secretPlaceholder': 'Type to save; only the last 4 are shown',
        'ext.close': 'Close',
        'ext.countByType': '{c} channels · {e} enhancements',
        'ext.sort': 'Sort',
        'ext.sortCurated': 'Curated',
        'ext.sortNewest': 'Newest',
        'ext.sortName': 'Name',
        'ext.searchHint': 'Press / to search',
        'ext.clearSearch': 'Clear filters',
        'ext.updateAll': 'Update all',
        'ext.updateProgress': 'Updating {i}/{n}',
        'ext.updateCount': '{n} update(s) ready',
        'ext.modelCount': '{n} models',
        'ext.requiresHost': 'needs host ≥ {v}',
        'ext.nativeInstallPending': 'The native install store is still starting — this page refreshes on its own',
        'ext.nativeStoreUnavailable': 'Native install store unavailable ({code})',
        'ext.selfTest': 'Self-test',
        'ext.selfTestOk': 'Self-test passed',
        'ext.selfTestFail': 'Self-test failed',
        'ext.replaces': 'takes over the built-in {name} lane',
        'ext.filterTag': 'Tag',
        'ext.hooks': 'Hooks',
        'ext.type': 'Type',
        'ext.license': 'License',
        'ext.published': 'Published',
        'ext.models': 'Models',
        'ext.repository': 'Repository',
        'ext.openRepository': 'Open repository',
        'ext.storage': 'Local storage',
        'ext.storageOn': 'May read and write a local storage file',
        'ext.storageOff': 'Reads and writes no local files',
        'ext.originEmpty': 'No network access',
        'ext.notInstalledHint': 'Not installed yet — details are for reference.',
        'ext.autoUpdate': 'Auto-update',
        'ext.autoUpdateHint': 'On each registry refresh, install enabled updates that have cleared the observation window; a new version soaks {h} hours before it auto-installs, blunting supply-chain attacks.',
        'ext.source': 'Index source',
        'ext.sourceBundled': 'bundled snapshot',
        'ext.soakReady': 'Cleared the observation window — update now',
        'ext.soakWaiting': 'About {h}h left in the observation window (new versions soak before auto-install, blunting supply-chain attacks); manual update is always available',
        'ext.auditTitle': 'Recent actions',
        'ext.auditEmpty': 'Nothing yet.',
        'ext.auditInstall': 'Install',
        'ext.auditInstallLocal': 'Local install',
        'ext.auditUninstall': 'Uninstall',
        'ext.auditEnabled': 'Enable/disable',
        'ext.auditConfig': 'Config',
        'ext.auditSecret': 'Secret',
        'ext.auditAutoUpdate': 'Auto-update',
        'ext.auditRegistry': 'Refresh index',
        'ext.exportShelf': 'Export list',
        'ext.importShelf': 'Import list',
        'ext.exportDone': 'Extension list exported (JSON, no secrets)',
        'ext.importDone': 'Restored {ok} extension(s){fail}',
        'ext.importFail': ', {n} failed (delisted or incompatible)',
        'ext.importInvalid': 'The file is not valid JSON, or carries no installable extensions',
        'ext.shelfTitle': 'Migration: the list carries ids, versions, toggles and config — never secrets',
        'free.tankLabel': 'Selectable free-pool models',
        'free.tankNote': 'Water = unblocked candidates / total ({selectable}/{total}); untested models remain candidates, not verified successes.',
        'free.tankEmpty': 'No models have been discovered in this free pool.',
        'free.statHint': 'The five status counts add up to all anonymous free and Kilo models ({total}); listed but untested models are counted as not probed.',
        'free.sources': 'Anonymous free {anonymous} · Kilo {kilo}',
        'eac.title': 'EAC models',
        'eac.sub': 'The desktop co-paid lane: unlocked by a GitHub login plus a star, independent of the free lane.',
        'eac.tankLabel': 'Co-paid pool pressure',
        'chan.title': 'WorkBuddy channels',
        'chan.sub': 'Domestic and international WorkBuddy accounts, models and credits',
        'chan.backup.title': 'Account backup',
        'chan.backup.export': 'Export account backup',
        'chan.backup.import': 'Import account backup',
        'chan.backup.note': 'The backup JSON contains plaintext sign-in credentials and can migrate accounts, model switches and credit lock settings. Keep it in a trusted location; do not upload, share or commit it to a repository. Maximum file size: 8 MiB.',
        'chan.backup.confirm': 'Import replaces the current channel accounts, model switches and any credit lock settings in the backup; it does not merge them. Only import a trusted backup, which contains plaintext sign-in credentials. Continue?',
        'chan.backup.tooBig': 'The backup exceeds 8 MiB. No backup was imported or exported.',
        'chan.backup.invalidJson': 'Unable to read the backup JSON. Check the file contents and format.',
        'chan.backup.exportFailed': 'Account backup export failed. Check the channel connection and try again.',
        'chan.backup.importFailed': 'Account backup import failed. Check the backup format, version and channel connection, then try again.',
        'chan.backup.exported': 'Account backup download started.',
        'chan.backup.exportWarnings': '{count} credential(s) could not be exported; the affected accounts may need to sign in again.',
        'chan.backup.imported': 'Imported {accounts} account(s) and {credentials} credential(s).',
        'chan.backup.importWarnings': 'Expired accounts: {expired}; accounts missing credentials: {missing}; skipped credentials: {skipped}. Some accounts may need to sign in again.',
        'chan.name.qodercn': 'Qoder China',
        'chan.org.youdao': 'Youdao',
        'chan.org.alibaba': 'Alibaba',
        'chan.org.tencent': 'Tencent',
        'chan.note.buddy': 'Same CodeBuddy endpoint: DeepSeek · Kimi · GLM free lanes, daily credits',
        'chan.note.workbuddy': 'International endpoint: separate accounts and credit system',
        'chan.org.bytedance': 'ByteDance',
        'chan.org.iflytek': 'iFlytek',
        'chan.org.sensetime': 'SenseTime',
        'chan.org.zhipu': 'Zhipu',
        'chan.note.lobsterai': 'Lobster · daily check-in credits',
        'chan.note.qoder': '100 Credits daily, encrypted inference endpoint',
        'chan.note.qodercn': 'China endpoints and model pool',
        'chan.note.trae': 'Phone number sign-in',
        'chan.note.cline': 'Free quota with a Cline account',
        'chan.note.loomy': 'Scan with WeChat, or use an SMS code',
        'chan.note.raccoon': 'Phone number sign-in',
        'chan.note.minimax': 'Mainland endpoint: device code + PKCE, daily check-in',
        'chan.name.minimaxintl': 'MiniMax Code International',
        'chan.note.minimaxintl': 'International endpoint: separate accounts and credits',
        'chan.note.zcode': 'Browser sign-in (requires a local browser)',
        'chan.note.gemini': 'Free OAuth lane with a local callback',
        'chan.filterStatus': 'Connection status',
        'chan.filterAll': 'All',
        'chan.filterEmpty': 'No channel matches the filters.',
        'chan.showing': '{shown} / {total} channels',
        'chan.connect': 'Connect',
        'chan.manage': 'Manage',
        'chan.collapse': 'Collapse',
        'chan.state.loading': 'Loading',
        'chan.pack.failed': 'Channel pack not mounted: {reason} (the free and EAC lanes are unaffected)',
        'chan.pack.hint': 'The pack ships inside this plugin (vendor/channel-pack) and upgrades with it.',
        'chan.state.on': 'Connected',
        'chan.state.off': 'Not connected',
        'chan.state.closed': 'Turned off',
        'chan.providerSwitch': 'Enable this channel',
        'chan.act.providerOn': 'Turn channel back on',
        'chan.provider.opened': 'Channel on: cleared {models} model exclusions and enabled {accounts} accounts',
        'chan.provider.closed': 'Channel off: disabled {models} models and {accounts} accounts',
        'chan.meta.accounts': 'Accounts',
        'chan.meta.models': 'Models',
        'chan.act.add': 'Add account',
        'chan.zcode.provider': 'Sign-in route',
        'chan.zcode.bigmodel': 'bigmodel.cn',
        'chan.zcode.zai': 'z.ai international',
        'chan.act.refresh': 'Refresh',
        'chan.act.test': 'Test',
        'chan.act.delete': 'Remove',
        'chan.act.claim': 'Claim daily',
        'chan.fold.accounts': 'Accounts',
        'chan.fold.models': 'Models',
        'chan.noAccount': 'No account yet — press “Add account” to sign in.',
        'chan.enabled': 'Enabled',
        'chan.act.enable': 'Enable',
        'chan.act.disable': 'Disable',
        'chan.act.moveUp': 'Up',
        'chan.act.moveDown': 'Down',
        'chan.act.moveUpHint': 'Move up: raise this account’s priority',
        'chan.act.moveDownHint': 'Move down: lower this account’s priority',
        'chan.expires.never': 'Long-lived',
        'chan.disabled': 'Disabled',
        'chan.login.title': 'Sign in to {name}',
        'chan.login.step1': 'Finish the sign-in in your browser (if it did not open, use the button below).',
        'chan.login.step2': 'This page completes by itself once the browser flow does — nothing to copy.',
        'chan.login.open': 'Open sign-in page',
        'chan.login.cancel': 'Cancel',
        'chan.login.cancelling': 'Cancelling sign-in…',
        'chan.login.cancelFailed': 'Could not cancel sign-in. The account may still be present. Select Cancel again.',
        'chan.login.waiting': 'Sign-in page opened; waiting for authorization… (up to 10 minutes)',
        'chan.login.statusUnavailable': 'Unable to read the local sign-in status. Retrying; no need to authorize again in the browser.',
        'chan.login.expired': 'Timed out — please start the sign-in again.',
        'chan.login.done': 'Connected: {login}',
        'chan.login.failed': 'Sign-in did not complete: {reason}',
        'chan.login.manualHint': 'If the browser says it cannot reach localhost: paste the full callback URL from the address bar here and submit (for remote/container deployments).',
        'chan.login.manualSubmit': 'Submit callback URL',
        'chan.test.ok': 'Connection healthy ({ms} ms)',
        'chan.test.failed': 'Test failed: {reason}',
        'chan.claim.result': 'Claimed for {count} account(s), {credit} credits in total.',
        'chan.claim.none': 'Nothing to claim today.',
        'chan.claim.unconfirmed': 'Check-in not confirmed for {count} account(s): {reason}. Credits may arrive later; refresh the balance or check in again later to confirm.',
        'chan.claim.unconfirmedFallback': 'no matching credit entry was confirmed',
        'chan.credit.today': '{credit} claimed today',
        'chan.model.free': 'Free quota',
        'chan.model.dead': 'Retired',
        'chan.model.hidden': 'Hidden',
        'chan.model.restore': 'Restore visibility',
        'chan.model.off': 'Hide',
        'chan.model.on': 'Show',
        'chan.model.enableAll': 'Show all',
        'chan.model.disableAll': 'Hide all',
        'chan.model.freeOnly': 'Show free, hide paid',
        'chan.model.freeOnlyHint': 'Show models marked as having a free quota in the chat model picker. Hide confirmed paid models and preserve the settings for models with unknown pricing.',
        'chan.model.enabledCount': 'Shown {enabled}/{total}',
        'chan.model.history': 'History ({count})',
        'chan.model.historyHint': 'These models are absent from the current catalog. Clearing a hidden or retired record does not guarantee availability.',
        'chan.model.traeUnion': 'The catalog merges models by ID. Counts follow the enabled account order. A dash means unavailable.',
        'chan.model.traeCached': '(cached)',
        'chan.model.traeFallback': 'Showing the fallback list because the live catalog was unavailable. Try refreshing later.',
        'chan.model.unhideHistory': 'Clear hidden record',
        'chan.model.maxContext': 'Larger context (Max)',
        'chan.model.maxContextHint': 'Only models marked as Max-capable by TRAE can use up to 1 million tokens. Max delays context compression and substantially increases token and credit use per turn in long conversations.',
        'chan.model.maxContextEnv': 'The DSH_TRAE_MAX_MODE environment variable controls this setting.',
        'chan.model.maxContextReadFailed': 'Could not load the Max setting. Reopen model settings to try again.',
        'chan.model.maxContextWriteFailed': 'Could not save the Max setting. Try again.',
        'chan.model.allScope': 'Apply to all models in this channel only',
        'chan.model.snapshot': 'Model source: static catalog snapshot ({date}). Models, multipliers and free status may be outdated; reference only, not current prices or actual charges.',
        'chan.model.refreshUnavailable': 'Remote catalog refresh is unavailable. Check current models and pricing in the official Qoder client.',
        'chan.model.snapshotPrice': 'Snapshot reference: {name}',
        'chan.model.live': 'Model source: live official catalog (fetched {time}). Models and multipliers reflect that fetch only; reference only, not current prices or actual charges.',
        'chan.model.livePrice': 'Live catalog reference: {name}',
        'chan.model.liveNote': 'Live prices and multipliers are for reference. The provider determines actual charges.',
        'chan.model.cached': 'Model source: cached catalog (last successful fetch: {time}; not re-fetched this time). Models and multipliers may be outdated; reference only, not current prices or actual charges.',
        'chan.model.cachedPrice': 'Cached catalog reference: {name}',
        'chan.model.cachedNote': 'Showing cached models and multipliers, which may be outdated; reference only. The provider determines actual charges.',
        'chan.model.refreshGuide': 'Choose Refresh models below to fetch the latest catalog.',
        'chan.error': 'Action failed: {reason}',
        'chan.invalidResponse': 'The channel returned invalid data. Please retry.',
        'chan.confirm.delete': 'Remove account {name}? Its credential is deleted with it.',
        'chan.rpc.unavailable': 'This host exposes no connection service, so channel actions are unavailable.',
        'nav.tab.ledger': 'Dashboard',
        'nav.tab.logs': 'Request log',
        'nav.tab.gateway': 'Gateway',
        'nav.tab.upgrade': 'Plugin upgrade',
        'chan.titleSingle': 'Channel',
        'dash.title': 'Usage dashboard',
        'dash.sub': 'Token spend and inference metrics for the channel models: input/output/reasoning/cache, pivoted by account and by model.',
        'dash.today': 'Today',
        'dash.all': 'All time',
        'dash.refresh': 'Refresh',
        'dash.kpiToday': 'Tokens today',
        'dash.kpiScopeAll': 'Tokens in scope',
        'dash.kpiCumulative': 'Tokens all time',
        'dash.kpiSpeed': 'Average speed',
        'dash.kpiCache': 'Context cache hit rate',
        'dash.kpiRequests': 'Requests & success rate',
        'dash.input': 'Input',
        'dash.output': 'Output',
        'dash.reasoning': 'Reasoning',
        'dash.ttft': 'TTFT',
        'dash.cacheTokens': 'Cache hits',
        'dash.successRate': 'Success',
        'dash.failed': 'Failed',
        'dash.recentTitle': 'Overview · Recent requests',
        'dash.recentHint': 'From the pack\'s per-request ledger: time, account, TTFT, speed and the token breakdown.',
        'dash.empty': 'Nothing yet — one conversation through a channel model starts the record.',
        'dash.accountsTitle': 'Per-account usage & model mix',
        'dash.accountsHint': 'Requests and token breakdown per account, with the most-used models.',
        'dash.modelsTitle': 'Model performance & usage',
        'dash.modelsHint': 'TTFT, speed and token statistics per model · usage share is by tokens spent.',
        'log.time': 'Time',
        'log.model': 'Model',
        'log.account': 'Account',
        'log.via': 'Via',
        'log.viaDirect': 'Chat',
        'log.viaGateway': 'Gateway',
        'log.result': 'Result',
        'log.ok': 'OK',
        'log.failed': 'Failed',
        'log.duration': 'Duration',
        'log.ttft': 'TTFT',
        'log.speed': 'Speed',
        'log.input': 'Input',
        'log.output': 'Output',
        'log.reasoning': 'Reasoning',
        'log.cache': 'Cache',
        'log.total': 'Total tok',
        'log.requests': 'Requests',
        'log.inputSlash': 'Input / Output / Reasoning',
        'log.cacheHit': 'Cache hit',
        'log.share': 'Share',
        'log.modelMix': 'Model mix',
        'log.unattributed': 'Unattributed',
        'logs.title': 'Request log',
        'logs.sub': 'Every request in detail: result, duration, TTFT, speed and the token breakdown; hover a failed row for the reason.',
        'logs.auto': 'Refresh every 10 s',
        'logs.count': '{total} entries · {shown} on this page',
        'logs.empty': 'No requests recorded yet.',
        'logs.page': 'Page {page} of {pages}',
        'logs.windowNote': 'Per-request rows cover a recent window only; history is kept as daily aggregates (~90 days) — the dashboard\'s "All time" reads those.',
        'gw.title': 'Gateway settings',
        'gw.sub': 'Serve the channel models over an OpenAI-compatible API to this machine and the LAN: endpoint, key and relay port live here.',
        'gw.gatewayTitle': 'Channel gateway (OpenAI compatible)',
        'gw.gatewayHint': 'Covers every connected channel; Chat Completions and Responses are both served.',
        'gw.running': 'Running',
        'gw.stopped': 'Not running',
        'gw.envBlocked': 'Disabled by environment',
        'gw.switch': 'Enable gateway',
        'gw.endpoint': 'Endpoint',
        'gw.key': 'API Key',
        'gw.show': 'Show',
        'gw.hide': 'Hide',
        'gw.keyNote': 'A plaintext credential for client configuration — handle with care.',
        'gw.keyNone': 'Not generated yet',
        'gw.keyNoneHint': 'Enabling the gateway once mints a key automatically.',
        'gw.models': 'Servable models',
        'gw.portNote': 'The port can be moved with the DSH_OPENAI_GATEWAY_PORT environment variable.',
        'gw.relayTitle': 'LAN relay (this plugin\'s)',
        'gw.relayHint': 'Re-expose the gateway on an address and port you choose: callers use the relay key below, and the gateway itself stays on the loopback.',
        'gw.relayUnavailable': 'This host does not expose the relay route (/chan-gateway), so the LAN relay cannot be configured here.',
        'gw.relaySwitch': 'Enable LAN relay',
        'gw.relayBind': 'Bind address',
        'gw.bindLocal': 'This machine only (127.0.0.1)',
        'gw.bindLan': 'LAN (0.0.0.0)',
        'gw.relayPort': 'Port',
        'gw.relayUrl': 'Base URL',
        'gw.relayKey': 'Relay key',
        'gw.rotate': 'Rotate',
        'gw.relayNote': 'The relay forwards only the model routes (/v1/*) and demands the relay key; binding to the LAN means every device on the network can reach that port.',
        'gw.freeLaneNote': 'The free lane (Wb-DeepSeek) has its own forward port under "Local forward" on the Free models page.',
        'chan.credits.left': 'Credits left',
        'chan.credits.tokens': 'Tokens left',
        'chan.credits.dollars': 'Balance left (USD)',
        'chan.credits.quota': 'Quota left',
        'chan.credits.loaded': '{count} accounts queried',
        'chan.credits.refresh': 'Refresh balance',
        'chan.credits.full': 'Show full balance',
        'chan.credits.loading': 'Querying balance…',
        'chan.credits.failed': 'Balance query failed: {reason}',
        'chan.credits.partial': 'Could not query {count} accounts. Expand accounts to see the reasons and retry.',
        'chan.credits.unavailable': 'No balance data returned',
        'chan.claim.failed': 'Claim failed: {reason}',
        'chan.auto.title': 'Daily auto check-in',
        'chan.auto.running': 'Check-in running…',
        'chan.auto.ran': 'Checked in today',
        'chan.auto.off': 'Not checked in today',
        'chan.auto.last': 'Last result: {result}',
        'chan.spread.delay': 'Delay 50–100ms before each request',
        'chan.spread.delayHint': 'Waits a random 50–100ms before each real request to spread out bursts; adds nothing once this model is already observed to be slow.',
        'chan.spread.rotation': 'Rotate across accounts',
        'chan.spread.rotationHint': 'Takes accounts in order instead of always using the first one in the list; your manual order is still the starting order.',
        'chan.spread.saveFailed': 'Could not save. Please retry.',
        'chan.checkin.label': 'Check-in',
        'chan.checkin.confirmed': 'Checked in today',
        'chan.checkin.partial': 'Partially confirmed',
        'chan.checkin.notCheckedIn': 'Not checked in',
        'chan.checkin.unknown': 'Unknown',
        'chan.checkin.detail': '{confirmed}/{total} accounts confirmed checked in today; {unknown} unknown',
        'chan.model.refresh': 'Refresh models',
        'chan.model.refreshing': 'Refreshing…',
        'chan.model.refreshHint': 'Fetch the model list from this provider now; keep the current list on failure',
        'chan.model.refreshed': 'Model catalog refreshed ({time}).',
        'chan.model.refreshKept': 'Refresh did not apply; keeping previous data ({time}): {reason}',
        'chan.model.refreshKeptNoTime': 'Refresh did not apply; keeping previous data (no previous timestamp): {reason}',
        'nav.tab.aggregate': 'Aggregate',
        'nav.tab.workspace': 'Model workspace (magpie)',
        'engine.start': 'Open workspace',
        'engine.starting': 'Starting workspace…',
        'engine.failed': 'Workspace could not start',
        'engine.title': 'Model workspace (magpie)',
        'engine.refresh': 'Refresh models',
        'engine.expand': 'Expand workspace',
        'engine.close': 'Collapse workspace',
        'engine.tools': 'Workbench',
        'engine.settings': 'Workspace settings',
        'engine.optional': 'Optional workbench',
        'engine.optionalHint': 'Install Magpie separately on demand. OFM native channels and the extension market remain available when it is absent, disabled or removed.',
        'nativePages.title': 'Native extension settings',
        'nativePages.hint': 'Pages run in an isolated frame and can call only this package’s declared operations. Credentials stay in the host.',
        'nativePages.loading': 'Loading installed extension pages…',
        'nativePages.empty': 'No authorized native extension pages are available.',
        'nativePages.refresh': 'Refresh extension pages',
        'nativePages.open': 'Open settings page',
        'nativePages.close': 'Close settings page',
        'nativePages.connecting': 'Connecting the isolated settings page…',
        'nativePages.connected': 'Isolated settings page connected.',
        'nativePages.expired': 'This editing authorization expired. Reopen the settings page. Unsaved changes are never submitted automatically.',
        'nativePages.reopen': 'Reopen settings page',
        'engine.loading': 'Reading local workbench status…',
        'engine.status': 'Workbench status',
        'engine.check': 'Check official stable release',
        'engine.checkHint': 'Checking reads official release metadata without downloading or starting the workbench.',
        'engine.source': 'Official source',
        'engine.plan': 'Download plan',
        'engine.version': 'Version',
        'engine.platform': 'Platform',
        'engine.size': 'Planned download size',
        'engine.signaturePresent': 'The official release declares checksum and signature files. They will be checked after download and are not yet verified.',
        'engine.signatureMissing': 'The official release lacks a complete checksum or signature file. Downloaded files cannot be started.',
        'engine.confirmDownload': 'Confirm download',
        'engine.dismissPlan': 'Dismiss download plan',
        'engine.retryDownload': 'Retry this download',
        'engine.cancelOperation': 'Cancel current operation',
        'engine.downloaded': 'Downloaded',
        'engine.versions': 'Installed versions',
        'engine.noVersions': 'The workbench is not installed.',
        'engine.enable': 'Start this version',
        'engine.disable': 'Disable workbench',
        'engine.rollback': 'Roll back to this version',
        'engine.remove': 'Remove version',
        'engine.removeHint': 'Remove this version? Its workbench data is retained by default.',
        'engine.purgeData': 'Also delete this version’s workbench data (cannot be undone)',
        'engine.confirmRemove': 'Confirm removal',
        'engine.cancel': 'Cancel',
        'engine.refreshStatus': 'Refresh status',
        'engine.active': 'Current version',
        'engine.previous': 'Rollback version',
        'engine.trustVerified': 'Signature verified with a trusted key',
        'engine.trustMissing': 'The public key needed to verify the workbench signature is missing. Update OFM or contact the maintainer.',
        'engine.signatureInvalid': 'Workbench signature verification failed. Update OFM or contact the maintainer.',
        'engine.posixToolsUnavailable': 'The system could not inspect the workbench processes or ports. Check that the system tools are available and retry.',
        'engine.posixPortOwnership': 'Could not verify that the workbench owns both local-only ports. Try starting it again.',
        'engine.posixProfileUnsafe': 'The workbench directories or permissions are unsafe. Check the private OFM data directory.',
        'engine.launcherDigestMismatch': 'The workbench executable failed its pre-launch check. Download this version again.',
        'engine.stopUnconfirmed': 'Some workbench processes or ports may still be active. Retry stopping the workbench.',
        'engine.retryStop': 'Retry stopping',
        'engine.launcherMissing': 'This host has no reviewed workbench launcher configured and cannot start it yet.',
        'engine.notReady': 'Workbench is not ready to run',
        'engine.bytesOnly': 'Installed files are ready; workbench is not running',
        'engine.ready': 'Workbench is running',
        'engine.hostMissing': 'This host does not provide the optional workbench API. Update OFM and try again.',
        'engine.requestFailed': 'Workbench operation failed',
        'sub.title': 'Subscriptions',
        'sub.add': 'Import account',
        'sub.discover': 'Find local accounts',
        'sub.candidates': 'Local sign-ins',
        'sub.noCandidates': 'No local sign-ins available to import.',
        'sub.review': 'Select for import',
        'sub.empty': 'No subscription accounts imported.',
        'sub.provider': 'Provider',
        'sub.label': 'Account label',
        'sub.models': 'Model IDs',
        'sub.credentials': 'Credentials JSON',
        'sub.file': 'Credentials file',
        'sub.paste': 'Paste JSON',
        'sub.upload': 'Choose file',
        'sub.key': 'API Key',
        'sub.baseUrl': 'Base URL',
        'sub.format': 'API format',
        'sub.import': 'Confirm import',
        'sub.cancel': 'Cancel',
        'sub.working': 'Working…',
        'sub.invalidJson': 'Credentials must be a valid JSON object.',
        'sub.fileTooLarge': 'Credentials file must be 1 MB or smaller.',
        'sub.fileFailed': 'Could not read credentials file.',
        'sub.invalidEndpoint': 'Enter an HTTP(S) address without userinfo, query parameters or a fragment.',
        'sub.keyRequired': 'Enter an API key.',
        'sub.invalidModels': 'Enter valid model IDs separated by commas or newlines.',
        'sub.loadFailed': 'Could not load subscription accounts',
        'sub.operationFailed': 'Operation failed. Please retry.',
        'sub.enabled': 'Enable account',
        'sub.refreshQuota': 'Refresh quotas',
        'sub.remove': 'Remove',
        'sub.confirmRemove': 'Confirm removal',
        'sub.removeQuestion': 'Remove this account and its saved credentials?',
        'sub.unknown': 'Unknown',
        'sub.quotaFailed': 'Quota query failed',
        'sub.fiveHour': '5 hours',
        'sub.weekly': 'Weekly',
        'sub.used': '{n}% used',
        'sub.remaining': '{n}% remaining',
        'sub.resets': 'Resets',
        'sub.checked': 'Checked',
        'sub.plan': 'Plan',
        'sub.balance': 'Balance',
        'sub.credits': 'credits',
        'sub.unlimited': 'Unlimited',
        'sub.noModels': 'No models specified',
        'sub.accounts': '{n} accounts',
        'nav.tab.saver': 'Token savers',
        'nav.tab.routing': 'Routing',
        'agg.title': 'Aggregate providers',
        'agg.sub': 'Third-party providers',
        'agg.registryCount': '{n} in the registry',
        'agg.configuredCount': '{n} configured',
        'agg.addProvider': 'Add provider',
        'agg.addTitle': 'Choose a provider',
        'agg.addHint': 'Filter by category, wire format and auth kind. A provider marked "not drivable" needs an interactive login or cloud credentials, and this lane never calls it.',
        'agg.search': 'Search name or id',
        'agg.filterCategory': 'Category',
        'agg.filterFormat': 'Format',
        'agg.filterAuth': 'Auth',
        'agg.filterAll': 'All',
        'agg.showing': 'Showing {shown} of {total}',
        'agg.noMatch': 'No provider matches.',
        'agg.notUsable': 'Not drivable',
        'agg.notUsableWhy': 'This lane never calls it: its auth kind is "{kind}", which needs an interactive login or cloud-side credentials, so only the host can take it over.',
        'agg.credential': 'Get a key',
        'agg.modelCount': '{n} models',
        'agg.select': 'Configure',
        'agg.configuredTitle': 'Provider directory',
        'agg.configuredHint': 'Changes take effect immediately: saving updates the roster and the model picker together.',
        'agg.configured': 'Configured',
        'agg.unconfigured': 'Not connected',
        'agg.connect': 'Connect',
        'agg.manage': 'Manage',
        'agg.empty': 'No aggregate provider is connected yet',
        'agg.emptyHint': 'This page brings third-party endpoints into the model roster: an aggregator, a free-tier pool, a local inference server. Fill in a key and an optional base URL and their models appear in the model picker — and can become a link in a fallback chain.',
        'agg.filterEmpty': 'No provider matches the filters.',
        'agg.contributes': 'Contributes {n} models',
        'agg.contributesNone': 'Contributes no model right now',
        'agg.hasKey': 'Key {hint}',
        'agg.noKey': 'No key stored',
        'agg.enabled': 'Enabled',
        'agg.disabled': 'Disabled',
        'agg.key': 'API key',
        'agg.keyPlaceholder': 'Paste a new API key (leave empty to keep the current one)',
        'agg.keyKeep': 'Empty keeps the stored key; use the clear button below to delete it.',
        'agg.keyClear': 'Clear the stored key',
        'agg.keyClearWarn': 'Clearing it stops this provider from contributing models until a key is entered again.',
        'agg.proxy': 'Provider proxy (optional)',
        'agg.proxyKeep': 'Leave blank to keep the configured proxy',
        'agg.proxyRisk': 'Use only a trusted proxy. It may be able to record your API key.',
        'agg.proxyClear': 'Remove proxy',
        'agg.proxyRemoving': 'Proxy will be removed on save',
        'agg.proxyUndo': 'Undo removal',
        'agg.baseUrl': 'Base URL',
        'agg.baseUrlHint': 'Empty uses the registry default.',
        'agg.baseUrlDefault': 'Registry default: {url}',
        'agg.baseUrlEnv': 'Can also be overridden by the {env} environment variable',
        'agg.models': 'Model override',
        'agg.modelsHint': 'Model ids separated by commas or newlines; empty uses the list the provider declares.',
        'agg.modelsPlaceholder': 'model-a, model-b',
        'agg.test': 'Test',
        'agg.testing': 'Testing…',
        'agg.testOk': 'Verified',
        'agg.testFailed': 'Failed',
        'agg.testUnverified': 'Not verifiable',
        'agg.testUnverifiedWhy': 'This provider declares no model listing, so verifying it would cost one real generation — not done here.',
        'agg.testAt': 'Last test {when}',
        'agg.neverTested': 'Not tested yet',
        'agg.discover': 'Discover models',
        'agg.discovering': 'Discovering…',
        'agg.discovered': 'Found {n} models',
        'agg.discoveredNone': 'This provider declares no model listing.',
        'agg.discoveredUse': 'Use these as the override',
        'agg.save': 'Save',
        'agg.saving': 'Saving…',
        'agg.add': 'Add',
        'agg.remove': 'Remove',
        'agg.removeConfirm': 'Confirm removal',
        'agg.removeWarn': 'Removing it drops its models from the roster immediately and deletes the stored key.',
        'agg.cancel': 'Cancel',
        'agg.saved': 'Saved',
        'agg.savedBody': 'The configuration for {name} is saved.',
        'agg.removedBody': '{name} was removed.',
        'agg.failed': 'Action failed',
        'agg.loadFailed': 'Cannot read the provider registry',
        'agg.category.apikey': 'API key',
        'agg.category.free': 'Fully free',
        'agg.category.freeTier': 'Free tier',
        'agg.category.local': 'Local',
        'agg.category.oauth': 'OAuth',
        'agg.auth.apiKey': 'API key',
        'agg.auth.none': 'No auth',
        'agg.auth.oauth': 'OAuth login',
        'agg.auth.adc': 'Cloud credentials',
        'saver.title': 'Token savers',
        'saver.sub': 'Compact a request before it leaves this machine: tool output re-encoded, the prompt slimmed, and five answers produced locally without an upstream call.',
        'saver.master': 'Enable token compaction',
        'saver.masterHint': 'Turning this off stops every saver at once and sends requests as written; the settings below are kept.',
        'saver.rtk': 'RTK tool-output compaction',
        'saver.rtkWhat': 'What it compacts: tool results — git diff / status / log, grep, find, ls, tree, build logs, numbered file dumps and duplicate log lines.',
        'saver.rtkSafety': 'Safety rules: an error result is left untouched, small bodies are not touched, and a blob is replaced only when the new text is non-empty and strictly smaller — a compacted result is never larger than the original.',
        'saver.headroomTitle': 'Compress context (Headroom)',
        'saver.headroomWhat': 'Hands the whole transcript to an external headroom service for re-encoding, default http://localhost:8787. This plugin does not bundle it and ships it off; an unreachable, slow or malformed service is bypassed and the request goes out as written, with the reason recorded in the diagnostics.',
        'saver.headroom': 'Enable Headroom',
        'saver.headroomTest': 'Test connection',
        'saver.headroomTesting': 'Testing…',
        'saver.headroomUntested': 'Not connected',
        'saver.headroomOk': 'Connected',
        'saver.headroomFailed': 'Failed',
        'saver.headroomUrl': 'Service URL',
        'saver.headroomUrlPlaceholder': 'http://localhost:8787',
        'saver.headroomTimeout': 'Timeout (ms)',
        'saver.headroomUsers': 'Compress user messages',
        'saver.headroomUsersHint': 'When on, user turns are compressed too; by default only the tool-output side is.',
        'saver.headroomProbed': 'Probed; see the status.',
        'saver.promptTitle': 'Prompt shaping',
        'saver.promptHint': 'Appends a writing instruction to the system prompt. It is the only saver that can cut output tokens, because it changes what the model writes.',
        'saver.caveman': 'Caveman',
        'saver.cavemanWhat': 'Terse replies: pleasantries and repeated explanation dropped, conclusions and code kept.',
        'saver.ponytail': 'Ponytail',
        'saver.ponytailWhat': 'YAGNI-minimal replies: only the one thing that was asked for, no unrequested abstraction, config or fallback.',
        'saver.voiceWarn': 'Heads-up: both families change how the assistant talks, and that lands in your transcript. Off by default.',
        'saver.localTitle': 'Local answers',
        'saver.localHint': 'The answer to these five requests is already in the request body; forwarding one spends a round trip and upstream quota on a question with one right answer.',
        'saver.local.enabled': 'Enable local answers',
        'saver.local.quota': 'Quota probe',
        'saver.local.quotaHint': 'Answers a "quota check" probe with a fixed line.',
        'saver.local.prefix': 'Command prefix',
        'saver.local.prefixHint': 'Answers the command prefix behind a permission prompt, parsed from the shell command.',
        'saver.local.title': 'Session title',
        'saver.local.titleHint': 'Answers a title-generation request with a fixed title.',
        'saver.local.suggestion': 'Suggestion mode',
        'saver.local.suggestionHint': 'Answers a suggestion-mode turn without producing an upstream request.',
        'saver.local.filepath': 'Filepath extraction',
        'saver.local.filepathHint': 'Parses the file paths out of a command and its output, and returns them structured.',
        'saver.dashTitle': 'Savings',
        'saver.dashHint': 'Bytes actually compacted on this machine, written locally only.',
        'saver.bytesBefore': 'Before',
        'saver.bytesAfter': 'After',
        'saver.bytesSaved': 'Bytes saved',
        'saver.percent': 'Saved',
        'saver.blocks': 'Blocks compacted',
        'saver.calls': 'Calls measured',
        'saver.promptCalls': 'Prompts shaped',
        'saver.noData': 'No request measured yet. One conversation later, this shows real compacted bytes rather than an estimate.',
        'saver.report': 'Reported as',
        'saver.saved': 'Saved',
        'saver.savedBody': 'The token-saver settings are saved.',
        'saver.failed': 'Not saved',
        'saver.loadFailed': 'Cannot read the token-saver settings',
        'saver.level.off': 'Off',
        'saver.level.lite': 'Lite',
        'saver.level.full': 'Full',
        'saver.level.ultra': 'Ultra',
        'saver.level.wenyanLite': 'Classical · lite',
        'saver.level.wenyan': 'Classical',
        'saver.level.wenyanUltra': 'Classical · ultra',
        'routing.title': 'Routing',
        'routing.sub': 'Chain several models into one fallback chain: when a link refuses, the next one answers, and the caller still sees a single model id.',
        'routing.chains': 'Stored chains',
        'routing.chainsHint': 'Chains are stored in the order you entered them; a chain that references a model which is unavailable right now is kept as written and comes back by itself when the lane does.',
        'routing.empty': 'No fallback chain yet',
        'routing.emptyHint': 'A chain is a virtual model: pick it in the model picker and the request tries each real model on the chain in order. Use one to cover the hours when a lane is down.',
        'routing.newChain': 'New chain',
        'routing.auto': 'Auto compose',
        'routing.autoHint': 'Draft a pair based on availability, shared vision and reasoning, and context size. Save to apply.',
        'routing.autoEmpty': 'Requires two available models from enabled accounts.',
        'routing.smartHint': 'Prefer healthy models with earlier quota resets. Keep the first choice for sticky turns unless it is cooling down or exhausted.',
        'routing.name': 'Name',
        'routing.namePlaceholder': 'e.g. free first, co-paid second',
        'routing.strategy': 'Strategy',
        'routing.strategy.fallback': 'Fallback',
        'routing.strategy.roundRobin': 'Round-robin',
        'routing.strategy.smart': 'Smart selection',
        'routing.strategy.usage': 'Least used',
        'routing.strategy.pace': 'Weekly quota pace',
        'routing.stickyLimit': 'Sticky turns',
        'routing.stickyHint': 'How many calls in a row one model serves before the rotation moves on.',
        'routing.members': 'Members (in order)',
        'routing.addMember': 'Add member',
        'routing.memberEmpty': 'No member yet — press "Add member" to pick one from the roster.',
        'routing.moveUp': 'Move up',
        'routing.moveDown': 'Move down',
        'routing.removeMember': 'Remove',
        'routing.pickModel': 'Pick a model',
        'routing.searchModel': 'Search model id or name',
        'routing.noModel': 'No model matches.',
        'routing.usable': 'Usable',
        'routing.notUsable': 'Saved, temporarily unavailable',
        'routing.missing': 'Members not in the roster: {ids}',
        'routing.notUsableWhy': 'The chain is stored as written and is never rewritten because a lane is closed today; it comes back by itself once those ids are in the roster again. If an id is a typo, edit the chain and fix it.',
        'routing.resolved': 'Resolves to',
        'routing.memberCount': '{n} members',
        'routing.save': 'Save chain',
        'routing.saved': 'Saved',
        'routing.savedBody': 'The chain is saved.',
        'routing.failed': 'Not saved',
        'routing.loadFailed': 'Cannot read the chain settings',
        'routing.ioExport': 'Export JSON',
        'routing.ioImport': 'Import JSON',
        'routing.ioNote': 'The chain JSON contains only chain definitions, with no accounts, secrets or other settings. Import adds chains and keeps existing ones; review the resolved models in the list afterwards.',
        'routing.ioInvalid': 'Cannot import: the file is not valid chain JSON or does not match the required shape.',
        'routing.ioTooBig': 'The chain JSON exceeds 2 MiB and was not imported.',
        'routing.ioExported': 'Chain JSON download started.',
        'routing.ioImported': 'Imported {n} chain(s).',
        'routing.ioConfirm': 'Add {n} routing groups and keep the existing groups? Accounts, secrets and other settings are not changed.',
        'routing.ioConflict': 'A routing group name or ID already exists. Edit the import file and try again.',
        'routing.ioExportFailed': 'Could not export the chain JSON.',
        'routing.ioImportFailed': 'Could not import the chains: {reason}',
        'routing.cancel': 'Cancel',
        'routing.edit': 'Edit',
        'routing.delete': 'Delete',
        'routing.deleteConfirm': 'Confirm delete',
        'routing.deleteWarn': 'Deleting it drops this model id from the roster immediately; a client still pointing at it gets a 404.',
        'routing.enabled': 'Enabled',
        'routing.channel.free': 'Free lane',
        'routing.channel.eac': 'EAC co-paid',
        'routing.channel.kilo': 'Kilo',
        'routing.channel.aggregate': 'Aggregate',
        'routing.channel.combo': 'Chain',
        'gw.clientsTitle': 'Connect a client',
        'gw.clientsHint': 'How the free lane\'s forward port (enabled under "Local forward" on the Free models page) plugs into each client: addresses and keys below are generated from the port that actually bound and the real key.',
        'gw.clientsOff': 'The forward port is off',
        'gw.clientsOffHint': 'Enable it under "Local forward" on the Free models page first; only then does this section have a usable address and recipes.',
        'gw.clientsModels': '{n} servable models',
        'guide.copyModelId': 'Copy model ID',
        'guide.openModels': 'Open model list',
        'guide.showMore': 'Show more',
        'guide.showing': 'Showing {shown} of {total}',
        'guide.title': 'Choose by task',
        'guide.sub': 'Choose candidates using catalog capabilities and local measurements, without ranking coding or creative quality.',
        'guide.code': 'Coding',
        'guide.creative': '3D animation / creative coding',
        'guide.document': 'Long documents',
        'guide.images': 'Image understanding',
        'guide.task': 'Choose a task preset',
        'guide.filters': 'Combined filters',
        'guide.availability': 'Availability',
        'guide.routable': 'Currently routable',
        'guide.vision': 'Image input',
        'guide.reasoning': 'Reasoning',
        'guide.minContext': 'Minimum context (tokens)',
        'guide.minOutput': 'Minimum output limit (tokens)',
        'guide.all': 'Any',
        'guide.yes': 'Supported',
        'guide.no': 'Not supported',
        'guide.unknown': 'Unknown',
        'guide.available': 'Tested available',
        'guide.listed': 'Listed, not tested',
        'guide.unprobed': 'Not probed',
        'guide.unavailable': 'Unavailable',
        'guide.throttled': 'Throttled',
        'guide.region': 'Region restricted',
        'guide.transport': 'Local transport not ready',
        'guide.manual': 'Local manual test',
        'guide.probe': 'Local automatic probe',
        'guide.passive': 'Local inference request',
        'guide.listing': 'Channel listing',
        'guide.channel': 'Channel',
        'guide.context': 'Context window',
        'guide.output': 'Maximum output',
        'guide.source': 'Availability source',
        'guide.ttft': 'Local time to first token',
        'guide.measuredAt': 'Measured at',
        'guide.sample': 'Test response sample',
        'guide.cost': 'Cost',
        'guide.refresh': 'Refresh catalog',
        'guide.retry': 'Retry',
        'guide.clear': 'Clear filters',
        'guide.compare': 'Compare candidates',
        'guide.addCompare': 'Add to comparison',
        'guide.remove': 'Remove from comparison',
        'guide.close': 'Close comparison',
        'guide.compareNote': 'Compare up to three candidates. Capacity and latency are not task quality scores.',
        'guide.fact': 'Catalog and measurement facts',
        'guide.order': 'Routable, tested available models come first. Within a state, local TTFT readings precede unknown readings, then first token time, context and output decide. Preset limits are adjustable, not quality benchmarks. A listing does not prove inference works; TTFT varies with machine, network and request.',
        'guide.results': '{n} matches; showing up to three candidates',
        'guide.loading': 'Reading catalog…',
        'guide.failed': 'Refresh failed. Previous results are retained.',
        'guide.empty': 'No models meet these conditions. Clear filters or adjust capacity and capability requirements.',
        'guide.reasonVision': 'Accepts image input',
        'guide.reasonReasoning': 'Reasoning declared in catalog',
        'guide.reasonContext': 'Context ≥ {n}',
        'guide.reasonOutput': 'Maximum output ≥ {n}',
        'guide.reasonRoutable': 'Currently routable in catalog',
        'guide.reasonFacts': 'Meets the current filters',
        'guide.prompt': 'Task prompt template',
        'guide.copy': 'Copy prompt',
        'guide.copied': 'Copied',
        'guide.copyFailed': 'Copy failed. Select the text and copy manually.',
        'guide.creativeNote': 'This task produces code or tool scripts to run and render in Three.js, Blender or a similar environment. It does not promise direct video generation.',
        'guide.promptCode': 'Help implement this coding task: [goal and language/framework]. State assumptions and missing information first, then give minimal runnable code, file layout, run commands and validation steps. Preserve existing interfaces and do not invent execution results. Requirements: [paste requirements and relevant code].',
        'guide.promptCreative': 'Write a runnable [Three.js / Blender Python] ABC alphabet song animation script: a sphere rolls along A to Z, triggering dispersing particles on contact with each letter. Provide an adjustable beat timeline. State versions, dependencies, coordinates and collision rules, then complete code, run/render steps and acceptance checks. I supply audio; use configurable beats when audio is absent and do not invent song assets. Deliver code/scripts without claiming a video was generated.',
        'guide.promptDocument': 'Analyze this long document: [paste content]. Outline sections and main claims, then answer: [my questions]. Quote original text with section locations. Mark missing information as unknown and do not invent citations. State whether the input is complete and what more is needed.',
        'guide.promptVision': 'Analyze the attached image and answer: [my question]. Describe visible facts first, then separate inferences and uncertainties. Say when text is illegible instead of guessing. Base code or action steps on what is actually visible.',
      },
      ru: {
        'plugins.stats.counts': 'Нравится {likes} · Загрузки {downloads} · Загрузки за неделю {weekDownloads} · Использования за неделю {weekUses} · Рекомендации {recommended} · Обновления {updated} · Популярность Magpie {magpie} · {freshness}',
        'plugins.stats.cached': 'Данные из кэша',
        'plugins.stats.live': 'Актуальные данные',
        'plugins.stats.unknown': 'Статистика каталога недоступна',
        'plugins.stats.like': 'Нравится',
        'plugins.stats.unlike': 'Убрать отметку',
        'plugins.market.cachedTitle': 'Отображается статистика из кэша',
        'plugins.market.connectedTitle': 'Статистика подключена',
        'plugins.market.unconfiguredTitle': 'Служба статистики не настроена',
        'plugins.market.unknownTitle': 'Состояние сервиса статистики неизвестно',
        'plugins.sort.likes': 'По отметкам «Нравится»',
        'plugins.sort.downloads': 'По загрузкам',
        'plugins.sort.weekDownloads': 'По загрузкам за неделю',
        'plugins.sort.weekUses': 'По использованию за неделю',
        'meta.title': 'Wb-DeepSeek',
        'meta.description': 'Бесплатные модели без ключа внутри DeepSeek Harness: список моделей, который следует за апстримом, региональная доступность, проверяемая по запросу, реально применяемые уровни размышлений, панель токенов и локальный порт переадресации, совместимый с OpenAI.',
        'ann.pitch': 'Всё, что нужно, — установить этот плагин в dsh: без входа, без регистрации, без API-ключа и вообще без каких-либо шагов. Фронтирные модели уже доступны, включая Muse Spark 1.3 и MiMo V2.6. Полностью бесплатно, без ограничений на использование.',
        nav: 'Wb-DeepSeek',
        'mdl.discovery.checking': 'Проверяем доступ…',
        'mdl.discovery.verified': 'Вход в GitHub и звезда подтверждены. Если модели ещё недоступны, проверьте ключ API провайдера.',
        'mdl.discovery.loginRequired': 'Войдите через GitHub и проверьте доступ ещё раз.',
        'mdl.discovery.needStar': 'Поставьте звезду репозиторию и проверьте доступ ещё раз.',
        'mdl.discovery.noLane': 'Канал авторизации EAC недоступен. Проверьте настройки EAC.',
        'mdl.discovery.unreachable': 'Нет связи с сервисом авторизации. Проверьте сеть или запустите диагностику EAC.',
        'mdl.discovery.unverified': 'Доступ не подтверждён. Повторите проверку или войдите в EAC заново.',
        'mdl.discovery.title': 'Каталог моделей',
        'mdl.discovery.count': 'Провайдеры: {shown} из {total}',
        'mdl.discovery.catalogNote': 'Просматривайте модели без настройки. Подключите и включите провайдера, чтобы доступные модели появились в списке выбора.',
        'mdl.discovery.studio': 'Локальная студия',
        'mdl.discovery.openEac': 'Войти через GitHub',
        'mdl.discovery.checkEac': 'Проверить доступ',
        'mdl.discovery.openProviders': 'Настроить провайдеров',
        'mdl.discovery.search': 'Найти провайдера, название или ID модели',
        'mdl.discovery.empty': 'Провайдеры и модели не найдены',
        'mdl.discovery.starRequired': 'Нужны вход и звезда',
        'mdl.discovery.browse': 'Модели ({n})',
        'mdl.discovery.available': 'Доступно',
        'mdl.discovery.disabled': 'Отключено',
        'mdl.discovery.configured': 'Настроено, ожидает активации',
        'mdl.discovery.setup': 'Нужна настройка',
        'mdl.discovery.nimHelp': 'Перед использованием этого канала выполните требуемую авторизацию и укажите ключ доступа.',
        'mdl.discovery.setupHelp': 'Завершите подключение на странице провайдеров.',
        title: 'Wb-DeepSeek',
        refresh: 'Обновить список моделей',
        reprobe: 'Перепроверить доступность',
        probing: 'Проверка…',
        loading: 'Загрузка…',
        loadFailed: 'Нет связи с бэкендом плагина',
        retry: 'Повторить',
        'effects.enabled': 'Визуальные эффекты',
        'effects.hint': 'Переключает фоновое свечение, размытие стекла и декоративные анимации. Аквариум и функции моделей остаются доступны.',
        'state.available': 'Доступна',
        'state.region-blocked': 'Регион ограничен',
        'state.unavailable': 'Недоступна',
        'state.throttled': 'Ограничена по частоте запросов',
        'state.unknown': 'Не проверена',
        'state.listed': 'В списке · не проверена',
        'roster.selectable': 'Модели, доступные для выбора',
        'roster.all': 'Все модели',
        'roster.search': 'Поиск по модели, ID или каналу',
        'roster.empty': 'Нет подходящих подключённых моделей',
        'hint.listed': 'Указана в канале, но вывод не проверялся. Это не подтверждает работу чата или инструментов.',
        'hint.region': 'Модель ограничена страной внешнего выхода. Как только прокси сменит внешний выход, следующая проверка сама переведёт её в группу доступных.',
        'hint.unknown': 'Ещё не проверялась, поэтому остаётся доступной.',
        'hint.transportUnavailable': 'Локальный транспорт недоступен. Это не вердикт апстрима о модели — исправьте локальный транспорт и повторите проверку.',
        'hint.hidden': 'Шлюз её называет, но отказывается маршрутизировать, поэтому её нет в выборе моделей. Она вернётся сама, как только проверка пройдёт.',
        'hint.sharedBudget': 'На этой модели нельзя отключить размышления, поэтому размышления и видимый ответ делят один потолок — на низшей ступени ответу остаётся меньше места.',
        'tag.vision': 'Изображения',
        'tag.text': 'Только текст',
        'tag.thinking': 'Настраиваемые размышления',
        'tag.thinkingShared': 'Размышления всегда включены',
        'tag.rung': 'Потолок по умолчанию',
        'tag.rungTitle': 'Что реально отправляет каждая ступень: {ladder}. Ступень — это единый потолок для размышлений и ответа, и он не превышает ни максимальный вывод, указанный выше, ни потолок на вызов из настроек.',
        'tag.levels': 'Уровни размышлений',
        'tag.levelsTitle': 'Уровни, которые заявляет сама модель; выбранный уходит как есть в поле reasoning_effort апстрима, а значение вне набора апстрим отклоняет.',
        'tag.longContext': 'Длинный контекст',
        'tag.longContextTitle': 'Окно контекста 200K и выше: помещается целый репозиторий или книга.',
        'tag.longOutput': 'Длинный ответ',
        'tag.longOutputTitle': 'Потолок вывода на вызов 64K и выше: подходит для переписывания файлов целиком и длинных текстов.',
        'tag.thinkingLevels': 'Несколько уровней размышлений',
        'tag.thinkingLevelsTitle': 'Заявляет четыре и больше уровней размышлений, поэтому запрос может обменять задержку на глубину.',
        'tag.fast': 'Быстрая',
        'tag.fastTitle': 'Быстрый первый токен и высокая скорость генерации — хорошо для длинных или идущих подряд ходов.',
        'tag.eac': 'EAC',
        'tag.eacTitle': 'Идёт через канал EAC с совместной оплатой.',
        'tag.capabilities': 'Сильные стороны',
        'tag.visionTitle': 'Принимает изображения на вход.',
        'tag.thinkingTitle': 'Размышления можно включать, выключать и настраивать.',
        'effort.off': 'Выключено',
        'effort.minimal': 'Минимальный',
        'effort.low': 'Низкий',
        'effort.medium': 'Средний',
        'effort.high': 'Высокий',
        'effort.xhigh': 'Очень высокий',
        'effort.max': 'Максимальный',
        'tag.context': 'Контекст',
        'tag.output': 'Макс. вывод',
        'tag.latency': 'Первый токен',
        'perf.more': 'Подробнее',
        'perf.less': 'Скрыть',
        'perf.rate': 'Статус',
        'perf.rateTitle': 'Доля успешных не учитывает бизнес-отказы; текущий незавершённый час включён.',
        'perf.barsTitle': 'Недавние замеры доли успешных; серая отметка означает отсутствие данных.',
        'perf.latency': 'Задержка',
        'perf.speed': 'Скорость',
        'perf.windowNote': 'Производительность за последние {h} ч по собственным метрикам сайта.',
        'perf.latencyTrend': 'Динамика задержки (за 24 ч)',
        'perf.latencySub': 'Средняя задержка токена',
        'perf.rateTrend': 'Доступность (за 24 ч)',
        'perf.rateSub': 'Доля успешных не учитывает бизнес-отказы; текущий незавершённый час включён.',
        'perf.loading': 'Загрузка данных о производительности…',
        'perf.noSeries': 'У этого сайта нет почасовых данных по этой модели.',
        'tag.eacChannel': 'Канал EAC · совместная оплата',
        'tag.new': 'Новое',
        'tag.newTitle': 'Недавно добавленная модель.',
        'tag.hot': 'Хит',
        'tag.hotTitle': 'Популярная модель.',
        'tag.kiloChannel': 'Канал Kilo · бесплатный пул (апстрим-провайдер может логировать промпты — не отправлять конфиденциальные данные)',
        'roster.noLane': 'Модели EAC с совместной оплатой недоступны в этой сборке: хост не распознал профиль десктопа или веба, поэтому канал не загружен.',
        'section.models': 'Список моделей',
        'section.modelsHint': 'Названия и характеристики берутся из списка моделей апстрима и опубликованных таблиц возможностей; доступность измеряется с этой машины.',
        'section.dash': 'Панель расхода',
        'section.dashHint': 'Пишется только на этой машине; ничего не отправляется.',
        'section.forward': 'Локальная переадресация (совместима с OpenAI)',
        'section.forwardHint': 'Позволяет другим локальным инструментам обращаться к этим моделям через один базовый URL.',
        'section.egress': 'Узел внешнего выхода (маршрутизация по подписке)',
        'section.egressHint': 'Отправляет трафик вывода и проверок через прокси-узел, чтобы ослабить ограничения частоты по IP.',
        'section.laneExits': 'Внешние выходы для бесплатного канала',
        'section.laneExitsHint': 'Через эти выходы идёт только бесплатный канал OpenCode, остальное не затрагивается. Бесплатный лимит считается по IP выхода, поэтому когда один упирается в ограничение частоты, канал в том же ходе переходит к следующему.',
        'laneLock.title': 'Бесплатный канал закрыт локально',
        'laneLock.quota': 'Этот выход ответил 429 в {since}, поэтому плагин до {until} отказывает запросам бесплатного канала локально.',
        'laneLock.locked': 'Этот выход ответил отказом клиентского шлюза (403) в {since}, поэтому плагин отказывает локально, пока выход не сменится или пока блокировку не снимут.',
        'laneLock.stale': 'Апстрим мог уже восстановиться: этот вердикт описывает один момент. Снятие блокировки отправит следующий ход в апстрим по-настоящему, и если стена на месте, блокировка вернётся сразу и без расхода квоты.',
        'laneLock.release': 'Снять блокировку канала',
        'laneLock.releasing': 'Снимаю…',
        'laneLock.released': 'Снято. Следующий запрос уйдёт в апстрим по-настоящему.',
        'laneLock.failed': 'Не удалось снять: {message}',
        'laneLock.hint': 'Это защита самого плагина, а не ошибка, которую вернул апстрим. Она нужна, чтобы настоящая стена стоила одного хода с таймаутом вместо каждого хода.',
        'laneExits.list': 'Адреса выходов (по одному в строке)',
        'laneExits.placeholder': 'http://127.0.0.1:7890\nsocks5://127.0.0.1:1080\nhttp://127.0.0.1:7891#pool',
        'laneExits.hint': 'Принимает http / https / socks5 / socks5h. Добавь #pool (или префикс pool+), чтобы пометить ротируемый пул: каждое соединение выходит с другого IP, поэтому он никогда не остывает. Пусто — используется глобальный выход, затем системный HTTP(S)_PROXY, затем прямое соединение.',
        'laneExits.maxTries': 'Выходов на ход',
        'laneExits.maxTriesHint': '1–8. Другой выход пробуется только когда текущий упёрся в ограничение частоты (429) или его IP помечен за злоупотребление (403); ошибка уровня запроса не тратит остальной пул.',
        'laneExits.apply': 'Применить выходы',
        'laneExits.none': 'Отдельный выход не настроен',
        'laneExits.status': 'Состояние',
        'laneExits.ok': 'доступен',
        'laneExits.cooling': 'остывает ({seconds} с)',
        'laneExits.pool': 'ротируемый пул',
        'laneExits.test': 'Проверить',
        'laneExits.testing': 'Проверка…',
        'laneExits.testOk': 'IP выхода: {ip}',
        'laneExits.testFail': 'Проверка не удалась: {message}',
        'laneExits.clear': 'Сбросить остывание',
        'laneExits.cleared': 'Остывание сброшено у выходов: {count}',
        'laneExits.never': 'Адрес считается секретом: он хранится только в настройках этой машины, панель никогда не показывает сохранённое значение, а при изменении список нужно вставлять целиком заново.',
        'egress.enabled': 'Включить выход',
        'egress.modeSubscription': 'Режим подписки (локальный mihomo выбирает самый быстрый узел)',
        'egress.url': 'URL подписки / прокси',
        'egress.urlNew': 'Заменить адрес',
        'egress.urlPlaceholder': 'Вставить новый адрес подписки / прокси (пусто — сохранить текущий)',
        'egress.urlNone': 'не задан',
        'egress.urlClear': 'Очистить',
        'egress.urlClearWarn': 'Удалить сохранённый адрес подписки / прокси и отключить выход',
        'egress.mihomoPath': 'Путь к mihomo',
        'egress.mihomoHint': 'В режиме подписки оставить пустым — локальный mihomo будет найден автоматически (например, Clash Verge).',
        'egress.subscriptionInterval': 'Интервал обновления подписки (секунды)',
        'egress.subscriptionIntervalHint': '60–604800 секунд; по умолчанию 86400 (24 часа). Проверки здоровья узла идут со своим интервалом.',
        'egress.apply': 'Применить',
        'egress.active': 'Выход активен',
        'egress.inactive': 'Не включён',
        'egress.outlet': 'Текущий выход',
        'egress.node': 'Лучший узел',
        'egress.latency': 'Доступ к opencode',
        'egress.measuring': 'измерение…',
        'egress.direct': 'Пока выход выключен, запросы идут напрямую; адрес считается учётными данными — хранится только в настройках этой машины, не отправляется с обычными API-запросами, читается лишь через кнопку показа и по умолчанию скрыт.',
        'egress.error': 'Выход не запустился: {message}',
        'section.prefs': 'Настройки плагина',
        'section.prefsHint': 'Изменения вступят в силу при следующей загрузке.',
        'pool.levelOk': 'В норме',
        'pool.levelBusy': 'Загружен',
        'pool.capacity': 'Ёмкость пула',
        'pool.levelOver': 'Перегружен',
        'pool.reach': 'Занято в пуле',
        'pool.formula': '{stars} звёзд × 1.5',
        'pool.configured': 'настроено',
        'pool.active': 'активных за 24 ч',
        'pool.live': 'в обработке',
        'pool.unavailable': 'Данные пула недоступны · {reason}',
        'pool.reasonNoLane': 'в этой конфигурации нет канала с сооплатой',
        'pool.reasonGateway': 'шлюз ответил ошибкой',
        'pool.reasonMalformed': 'некорректные данные шлюза',
        'pool.reasonUnreachable': 'шлюз недоступен',
        'pool.reasonUnknown': 'неизвестная причина',
        'pool.capacityUnknown': 'данные о звёздах недоступны',
        'section.eac': 'Авторизация канала EAC',
        'section.eacHint': 'Моделям EAC (с совместной оплатой) нужен вход через GitHub и звезда; на бесплатный канал это не влияет.',
        'eac.pillOk': 'авторизовано',
        'eac.pillLocked': 'не авторизовано',
        'eac.pillRequired': 'обязательно',
        'eac.pillCompat': 'льготный период',
        'eac.pillUnknown': 'политика авторизации не проверена',
        'eac.pollFailed': 'Не удалось получить авторизацию ({reason}); повторяем автоматически. Новый вход не нужен.',
        'eac.saveFailed': 'Авторизация пройдена, но эта машина не смогла её сохранить. Проверьте права на DSH_HOME; получение повторится автоматически.',
        'eac.cancel': 'Отменить этот вход',
        'eac.cancelFailed': 'Не удалось подтвердить отмену. Попробуйте ещё раз.',
        'eac.pillUnverified': 'Временно не удалось проверить',
        'eac.pillUnreachable': 'Шлюз недоступен',
        'eac.regionUnavailable': 'Шлюз недоступен из этой сети',
        'eac.intro': 'Запросы EAC проверяются на сервере: чтобы их разблокировать, войдите через GitHub и поставьте звезду {repo}. Всё делает браузер — ничего вставлять не нужно; снятие звезды автоматически отзывает доступ.',
        'eac.requestBodyNotice': 'Канал EAC с совместной оплатой отправляет в шлюз EAC полное тело запроса после обработки, включая промпты, контекст, результаты инструментов и вложения. Оператор шлюза может видеть тело запроса. Его правила хранения, использования для обучения и удаления данных ещё требуют разъяснения со стороны оператора.',
        'eac.requestBodyAck': 'Я понимаю, что EAC видит тело запроса',
        'eac.requestBodyRecorded': 'Подтверждение сохранено в этом браузере. Эта запись не отправляется в шлюз.',
        'eac.requestBodySaveFailed': 'Браузер не смог сохранить подтверждение. Попробуйте позже.',
        'eac.login': 'Войти через GitHub',
        'eac.starting': 'Открываем браузер…',
        'eac.waiting': 'Страница авторизации открыта; если браузер не открылся, перейдите по адресу ниже, чтобы завершить. Эта страница подтвердит всё автоматически.',
        'eac.copy': 'Копировать ссылку',
        'eac.copied': 'Скопировано',
        'eac.done': 'Авторизовано как @{login} — модели EAC разблокированы.',
        'eac.needStar': 'Вход выполнен как @{login}, но у репозитория ещё нет звезды. Поставьте звезду, затем нажмите «Звезда поставлена — проверить снова» на странице авторизации.',
        'eac.expired': 'Попытка входа истекла; начните заново.',
        'eac.sessionExpired': 'Ссылка для входа больше не действительна (сервер её не знает) — начните вход через GitHub заново.',
        'eac.openManually': 'Браузер не открылся автоматически — перейдите по адресу ниже, чтобы завершить.',
        'eac.startFailed': 'Не удалось начать вход ({reason}).',
        'eac.bindingUnavailable': 'Шлюз входа не подтвердил безопасную привязку. Попросите администратора обновить шлюз или, если он уже обновлён, проверить, передаёт ли обратный прокси заголовок привязки в ответе.',
        'eac.loggedIn': 'Авторизовано: @{login} · последняя проверка {when}',
        'eac.recheck': 'Проверить снова',
        'eac.logout': 'Выйти',
        'eac.starUnknown': 'Статус звезды не проверен',
        'eac.starred': 'Звезда GitHub подтверждена',
        'eac.notStarred': 'Репозиторий ещё без звезды',
        'eac.network.title': 'Диагностика сети EAC',
        'eac.network.open': 'Открыть диагностику',
        'eac.network.retry': 'Повторить диагностику',
        'eac.network.gateway': 'Доступность шлюза',
        'eac.network.reachable': 'Шлюз доступен',
        'eac.network.unreachable': 'Шлюз недоступен. Настройте системный прокси или собственный выход, затем повторите попытку или откройте диагностику.',
        'eac.network.unknown': 'Ещё не проверено',
        'eac.network.unconfigured': 'Канал EAC не настроен',
        'eac.network.egress': 'Собственный выход',
        'eac.network.enabled': 'Включён и работает',
        'eac.network.disabledLabel': 'Выключен (возможен системный прокси)',
        'eac.network.disabled': 'Выход выключен. Включите собственный выход или системный прокси, затем повторите попытку или откройте диагностику.',
        'eac.network.egressFailedLabel': 'Выход не отвечает',
        'eac.network.egressFailed': 'Выход не отвечает. Проверьте работу и настройки прокси, затем повторите попытку или откройте диагностику.',
        'eac.network.egressAuth': 'Прокси требует авторизацию или отклонил учётные данные. Проверьте сохранённый адрес и учётные данные прокси.',
        'eac.network.egressInactive': 'Выход по подписке не запущен. Проверьте ссылку подписки, настройки Mihomo и статус выхода.',
        'eac.network.egressInvalid': 'Адрес выхода некорректен. Проверьте схему, хост и адрес прокси.',
        'eac.network.mode': 'Текущий режим',
        'eac.network.source': 'Выбранный маршрут',
        'eac.network.source.custom': 'Прокси EAC',
        'eac.network.source.environment': 'Прокси окружения',
        'eac.network.source.system': 'Системный прокси',
        'eac.network.source.direct': 'Напрямую',
        'eac.network.mode.client': 'Собственный прокси',
        'eac.network.mode.subscription': 'Выход по подписке',
        'eac.network.mode.system': 'Системный прокси / напрямую',
        'eac.network.lastError': 'Последняя ошибка выхода',
        'eac.network.noError': 'Ошибок не записано',
        'eac.network.region': 'В issue #1237 сообщается о проблемах соединения в некоторых сетях. Локальный вход и доступность шлюза не подтверждают успешность запроса к модели. Проверяйте выход по фактической ошибке запроса.',
        'eac.network.proxyHelp': 'Включите системный прокси или настройте прокси / подписку в разделе бесплатных моделей → Выход. После изменения повторите диагностику. Адреса прокси и учётные данные здесь не показываются.',
        'eac.network.authRequired': 'Требуется авторизация. Запустите вход через GitHub заново.',
        'eac.network.forbidden': 'Шлюз отказал в доступе (HTTP 403). Проверьте авторизацию и выбранный выход, откройте диагностику и повторите попытку.',
        'eac.network.invalid': 'Некорректный ответ шлюза. Повторите попытку; если ошибка остаётся, попросите администратора проверить шлюз и обратный прокси.',
        'eac.error.openCurrent': 'Открыть текущую страницу авторизации',
        'eac.network.http': 'Шлюз вернул HTTP {status}. Повторите позже или откройте диагностику.',
        'eac.noLane': 'В этой конфигурации канал EAC с совместной оплатой не разблокирован, поэтому авторизация через GitHub недоступна.',
        'eac.lockedTitle': 'Нужна авторизация через GitHub и звезда',
        'eac.lockedNote': 'Не авторизовано: войдите через GitHub и поставьте звезду репозиторию кнопкой ниже или в разделе авторизации EAC.',
        'eacModels.lockedTitle': 'Для моделей EAC нужны вход через GitHub и звезда',
        'eacModels.lockedNote': 'Войдите через GitHub, поставьте звезду репозиторию и подтвердите доступ в EAC.',
        'eacModels.maintenance': 'Сервис моделей EAC временно недоступен из-за обновления.',
        'heat.title': 'Тепловая карта токенов',
        'heat.legend': 'Меньше',
        'heat.legendMore': 'Больше',
        'heat.empty': 'Расхода пока нет. После первого диалога появятся данные.',
        'curve.title': 'Накопленные токены',
        'curve.tokens': 'Токены',
        'curve.requests': 'Запросы',
        'curve.total': 'Всего',
        'stat.output': 'Токены вывода',
        'stat.reasoning': 'Токены рассуждений',
        'col.reason': 'причина',
        'col.output': 'вывод',
        'last.title': 'Последний ход',
        'last.justNow': 'только что',
        'last.minAgo': '{n} мин назад',
        'last.hourAgo': '{n} ч назад',
        'last.dayAgo': '{n} дн. назад',
        'last.input': 'ввод',
        'last.originChat': 'чат',
        'last.originHarness': 'десктоп',
        'last.originForward': 'переадресация',
        'last.originBench': 'бенчмарк',
        'speed.title': 'Скорость',
        'speed.tps': 'Скорость вывода',
        'speed.ttft': 'Первый кадр',
        'speed.model': 'Модель',
        'speed.calls': 'Запросы к апстриму',
        'speed.failed': 'Неудачные запросы',
        'speed.turns': 'Ходы диалога',
        'speed.turnFailed': 'Неудачные ходы',
        'speed.recovered': 'Восстановлено',
        'speed.estimated': 'История до обновления оценена по запросам к апстриму; после обновления ходы считаются точно.',
        'speed.scope': 'Запросы, ходы и токены — итоги за всё время; скорость и первый кадр считаются по последним 40 вызовам, тепловая карта — по дням.',
        'speed.none': 'Пока нет замеров',
        'speed.note': 'Скорость вывода считается по {n} из {total} вызовов, которые удалось измерить: токены, не ушедшие в стрим, не входят в числитель, а слишком короткие окна отбрасываются.',
        'unit.tokPerSec': 'tok/s',
        'unit.ms': 'ms',
        'forward.enabled': 'Включить порт переадресации',
        'forward.host': 'Адрес привязки',
        'forward.port': 'Порт',
        'forward.apply': 'Применить',
        'settings.failed': 'Настройки не сохранены',
        'forward.running': 'Слушает',
        'forward.stopped': 'Выкл.',
        'forward.baseUrl': 'Базовый URL',
        'forward.key': 'API-ключ',
        'forward.show': 'Показать',
        'forward.hide': 'Скрыть',
        'forward.rotate': 'Перегенерировать',
        'forward.rotateWarn': 'После перегенерации старый ключ перестанет работать во всех инструментах, которые его используют.',
        'forward.copy': 'Копировать',
        'forward.copied': 'Скопировано',
        'forward.example': 'Пример',
        'forward.error': 'Не удалось запустить: {message}',
        'forward.notice': 'Сообщение о порте: {message}',
        'forward.lanTitle': 'Доступ по сети',
        'forward.lanHint': 'Разрешить другим устройствам в той же сети пользоваться этим портом переадресации. По умолчанию выключено; релею нужен отдельный ключ.',
        'forward.lanEnabled': 'Разрешить доступ по сети',
        'forward.lanPort': 'Сетевой порт',
        'forward.lanAuto': '0 — выбрать автоматически',
        'forward.lanApply': 'Применить сетевые настройки',
        'forward.lanRunning': 'Сетевой релей слушает',
        'forward.lanStopped': 'Сетевой релей выключен',
        'forward.lanError': 'Не удалось запустить сетевой релей: {message}',
        'forward.lanKey': 'Сетевой ключ',
        'forward.lanRotateWarn': 'После перегенерации всем устройствам в сети придётся сменить ключ; инструменты на этой машине это не затрагивает.',
        'forward.lanWarn': 'Пока это включено, любой, кто может достучаться до этой машины, сможет тратить её бесплатную квоту этим ключом. Включать только в доверенной сети и по возможности ограничить источники через файрвол.',
        'forward.lanUrl': 'Сетевой URL',
        'forward.lanNoAddress': 'Сетевой IPv4-адрес не обнаружен',
        'forward.lanAlso': 'Также доступно по {list}',
        'pref.enabled': 'Включить бесплатные модели',
        'pref.exposeRegion': 'Показывать модели с региональными ограничениями',
        'pref.hideFreeModels': 'Скрыть анонимные и бесплатные модели Kilo',
        'pref.hideEacModels': 'Скрыть модели EAC',
        'visibility.showModel': 'Показывать в выборе модели',
        'visibility.hidden': 'Скрыто',
        'visibility.unlisted': 'Модели вне списка',
        'visibility.groupHidden': 'Эта группа скрыта. Сначала нужно выключить переключатель группы выше.',
        'visibility.hint': 'Скрытие влияет только на выбор модели и список в шлюзе. Существующие сессии продолжат работать; вернуть видимость можно здесь.',
        'visibility.policyTitle': 'Массовая настройка видимости',
        'visibility.policySummary': 'Скрыто каналов: {hidden}; в режиме белого списка показываются только выбранные модели.',
        'visibility.blocklist': 'Показывать всё, кроме скрытого',
        'visibility.allowlist': 'Показывать только выбранные модели',
        'visibility.allowlistConfirm': 'Добавить в белый список все видимые сейчас модели ({n})? Новые найденные модели останутся скрытыми, пока вы не выберете их в карточках.',
        'visibility.allowlistOn': 'Белый список включён. В него добавлены все видимые сейчас модели ({n}).',
        'visibility.allowlistLimit': 'В текущем каталоге больше 1000 записей, поэтому безопасно создать полный белый список нельзя. Сначала скройте часть каналов, чтобы сократить список.',
        'visibility.onlyLane': 'Только этот канал',
        'visibility.onlyLaneConfirm': 'Показать только модели канала «{lane}» ({n}) и скрыть остальные каналы? Модели, скрытые по отдельности, останутся скрытыми.',
        'visibility.hideLane': 'Скрыть этот канал',
        'visibility.showLane': 'Показать этот канал',
        'visibility.laneHidden': 'Скрыто вместе с каналом',
        'visibility.notSelected': 'Нет в белом списке',
        'visibility.selectedBlocked': 'Модель добавлена в белый список, но всё ещё скрыта отдельным или групповым правилом.',
        'visibility.lane.free': 'Без входа · бесплатно',
        'visibility.lane.kilo': 'Kilo',
        'visibility.lane.eac': 'EAC',
        'visibility.lane.aggregate': 'Агрегаторы',
        'visibility.lane.subscription': 'Подписки',
        'visibility.lane.combo': 'Цепочки',
        'visibility.lane.account': 'Аккаунты каналов',
        'visibility.lane.extension': 'Расширения',
        'effect.live': 'Сразу',
        'effect.live.hint': 'После сохранения каталог и список выбора моделей обновляются сразу.',
        'effect.nextRequest': 'Со следующего запроса',
        'effect.nextRequest.hint': 'Новое значение применяется со следующей генерации или проверки; уже выполняющиеся запросы используют прежнее.',
        'effect.nextCycle': 'Со следующего цикла',
        'effect.nextCycle.hint': 'Действующий таймер прочитает новое значение при следующем запуске.',
        'effect.reconnect': 'Нужно переподключение',
        'effect.reconnect.hint': 'После сохранения сервер прослушивания перезапускается; подключённым клиентам может потребоваться переподключение.',
        'effect.nextConnection': 'Для новых соединений',
        'effect.nextConnection.hint': 'Новые соединения используют новый маршрут; уже открытые потоки не переносятся.',
        'effect.futureAction': 'Для следующих действий',
        'effect.futureAction.hint': 'Влияет на последующие установки, проверки и автоматические действия; уже запущенное продолжает работать без изменений.',
        'effect.hostDefined': 'Зависит от хоста',
        'effect.hostDefined.hint': 'Хост сообщает, можно ли применить обновление без перезапуска или нужен перезапуск; следуйте текущей подсказке.',
        'routing.capacity': 'Пересечение возможностей цепочки',
        'routing.order': 'Ожидаемый порядок кандидатов',
        'routing.capacityUnavailable': 'Не удалось загрузить возможности цепочки. Повторите попытку.',
        'pref.interval': 'Интервал автообновления (мин)',
        'pref.maxTokens': 'Лимит вывода на вызов (токенов)',
        'pref.egress': 'Текущий внешний выход',
        'pref.probedAt': 'Последняя проверка',
        'pref.measuredAt': 'Последний замер',
        'bench.run': 'Запустить один раз',
        'bench.running': 'Измерение…',
        'bench.cancel': 'Отменить тест',
        'bench.cancelled': 'Тест отменён',
        'bench.timeout': 'Время теста истекло. Попробуйте ещё раз.',
        'bench.notSaved': 'Результат не удалось сохранить. Стоит проверить каталог данных: после перезагрузки страницы результат может пропасть.',
        'bench.result': 'Текстовый ответ прошёл проверку · первый кадр {ttft}ms · {tps} tok/s · {reasoning} токенов рассуждений',
        'ann.performance': 'Новый канал EAC · первый токен за миллисекунды · кэш 91',
        'ann.shot0': 'Расход и задержка, токенов в кэше 252.3K',
        'ann.shot1': 'Расход и задержка, токенов в кэше 697.0K',
        'ann.preamble': 'Преамбула',
        'ann.models': 'Список моделей',
        'ann.newlane': 'Новые модели',
        'ann.steps': 'Как пользоваться',
        'ann.features': 'Что умеет',
        'ann.later': 'Позже',
        'ann.page': 'Страница {n} из {total}',
        'ann.openSettings': 'Открыть настройки',
        'disclaimer.version': 'Дисклеймер v{n}',
        'disclaimer.saving': 'Сохранение…',
        'disclaimer.reopen': 'Условия и дисклеймер',
        'ann.p1': 'Без учётных данных: установка и работа — без регистрации и без вставки API-ключа.',
        'ann.p2': 'Список моделей следует за апстримом: модели, длины контекста и возможности запрашиваются заново при каждом обновлении.',
        'ann.p3': 'Честные заявления о возможностях: всё, что не подтверждается проверкой, остаётся скрытым, а каждый уровень усилий — реальный бюджет вывода.',
        'ann.n1': 'На канале EAC доступны две новые модели, транслируемые из бесплатного тарифа OpenCode: DeepSeek V4.1 Flash Free и GLM 5.3 Flash Free.',
        'ann.n2': 'Они открывают страницу моделей EAC, отмечены красным бейджем NEW / HOT и тегом «Fast».',
        'ann.n3': 'Обе дают настоящие уровни размышления (Low / High / Max), а у DeepSeek размышление можно ещё и отключить; уровень уходит в апстрим как есть, а не как подсказка в промпте.',
        'ann.s1': 'Выбрать любую модель из группы «Wb-DeepSeek» в селекторе моделей композера.',
        'ann.s2': 'Для сложных рассуждений — меню Effort: оно отправляет реальный бюджет, а не подсказку в промпте.',
        'ann.s3': 'Чтобы обслуживать другие локальные инструменты: Настройки → Локальная переадресация → включить, затем скопировать базовый URL и ключ.',
        'ann.s4': 'Модели с региональными ограничениями сами переклассифицируются при смене внешнего выхода.',
        'ann.f1': 'Список моделей: доступность, длина контекста, зрение, настраиваемое размышление.',
        'ann.f2': 'Тепловая карта токенов и накопительный график — в целом или по модели.',
        'ann.f3': 'Замеры по вызовам: скорость вывода (tok/s) и время до первого токена.',
        'ann.f4': 'OpenAI-совместимый порт переадресации со сгенерированным API-ключом.',
        'ann.f5': 'Всё остаётся на этой машине — без телеметрии.',
        'ann.updates': 'Новости и обновления',
        'ann.u1': 'Центр объявлений: после обновления версии здесь появится описание релиза, загруженное из GitHub-артефакта.',
        'ann.u2': 'Уведомления ОС: после включения объявления о версиях и обновления плагина показываются системными тостами.',
        'ann.u3': 'Обновления в приложении: самостоятельно установленные копии обновляются из настроек; управляемые хостом — исходным способом установки.',
        'ann.u4': 'Самостоятельные установки поддерживают обновление в приложении и горячую перезагрузку. Управляемые хостом обновляются исходным способом установки, а перезагрузка — по инструкции хоста.',
        'section.news': 'Центр объявлений',
        'section.newsHint': 'Публикует владелец репозитория; страница получает их в реальном времени.',
        'section.upgrade': 'Обновление плагина',
        'section.upgradeHint': 'Обновление зависит от источника установки; для установок под управлением хоста используется исходный способ.',
        'upgrade.managed': 'Эта установка управляется хостом, который её установил. Обновление — исходным способом установки; проверка, установка обновлений и горячая перезагрузка из плагина недоступны.',
        'news.unread': '{n} непрочитанных',
        'news.allRead': 'Отметить все прочитанными',
        'news.markRead': 'Отметить прочитанным',
        'news.expand': 'Показать описание обновления',
        'news.collapse': 'Скрыть описание обновления',
        'news.refresh': 'Загрузить описание обновления',
        'news.refreshing': 'Загрузка…',
        'news.empty': 'Описаний пока нет. После обновления до новой версии здесь появится описание её GitHub-релиза.',
        'news.emptyHint': 'Ручные объявления отключены; здесь показываются только описания релизов.',
        'news.osEnable': 'Включить уведомления ОС',
        'news.osOn': 'Уведомления ОС включены',
        'news.osOff': 'Уведомления ОС выключены',
        'news.osDenied': 'Доступ к уведомлениям запрещён; восстановить его можно в настройках системы или браузера.',
        'news.link': 'Подробнее',
        'news.urgentTitle': 'Важное обновление',
        'news.holdHint': 'Читайте дальше — окно может закрыться через {s} с',
        'news.gotIt': 'Понятно',
        'news.lastFetch': 'Последняя загрузка',
        'news.fetchFailed': 'Описание релиза сейчас недоступно',
        'level.info': 'Уведомление',
        'level.update': 'Обновление',
        'level.warn': 'Предупреждение',
        'level.urgent': 'Срочно',
        'upgrade.current': 'Работает',
        'upgrade.installed': 'На диске',
        'upgrade.mismatch': 'Запущенная версия и версия на диске различаются. Стоит проверить установку перед перезагрузкой или перезапуском.',
        'upgrade.restartHint': 'Этот хост не умеет безопасно выполнять горячую перезагрузку плагина. Обновления ставятся безопасно и вступают в силу после перезапуска приложения-хоста.',
        'upgrade.restart': 'Обновлено до {version}. Файлы установлены безопасно; для активации перезапустите приложение-хост.',
        'upgrade.recovery': 'Откат последнего обновления выполнен не полностью. Закройте приложение, восстановите установку из сохранённой резервной копии, перезапустите и проверьте обновления.',
        'upgrade.backup': 'Резервная копия для восстановления',
        'upgrade.latest': 'Последняя',
        'upgrade.checkedAt': 'Последняя проверка',
        'upgrade.never': 'никогда',
        'upgrade.check': 'Проверить обновления',
        'upgrade.star': 'Поставить звезду на GitHub',
        'upgrade.checking': 'Проверка…',
        'upgrade.upToDate': 'Актуально',
        'upgrade.available': 'Доступно обновление до {version}',
        'upgrade.apply': 'Обновить сейчас',
        'upgrade.applying': 'Обновление…',
        'upgrade.phase.download': 'Загрузка новой версии…',
        'upgrade.phase.install': 'Установка файлов…',
        'upgrade.phase.reload': 'Горячая перезагрузка…',
        'upgrade.done': 'Обновлено до {version} — плагин перезагружен, перезапуск не нужен.',
        'upgrade.doneRefresh': 'Обновлено до {version}. Перезагрузите страницу, чтобы загрузить новый интерфейс.',
        'upgrade.checkFailed': 'Не удалось проверить обновления. Проверьте сеть или прокси и повторите попытку.',
        'upgrade.busyFile': 'Файлы установки заняты. Закройте другие окна хоста, перезапустите приложение и повторите попытку.',
        'upgrade.integrity': 'Ошибка проверки пакета. Скачайте пакет заново со страницы официальных выпусков.',
        'upgrade.network': 'Загрузка прервана. Проверьте сеть или прокси и повторите попытку.',
        'upgrade.retryHint': 'Перезапустите приложение и повторите попытку или скачайте пакет со страницы выпусков.',
        'upgrade.official': 'Официальные выпуски',
        'upgrade.details': 'Показать коды диагностики',
        'upgrade.failed': 'Не удалось обновить: {message}',
        'upgrade.history': 'Последнее обновление',
        'upgrade.from': 'с {from}',
        'upgrade.notes': 'Заметки к выпуску',
        'upgrade.expand': 'Показать изменения',
        'upgrade.less': 'Скрыть изменения',
        'upgrade.release': 'Открыть релиз на GitHub',
        'upgrade.auto': 'Автопроверка: раз в {n} h',
        'upgrade.autoOff': 'Автопроверка выключена',
        'reload.now': 'Горячая перезагрузка плагина',
        'reload.reloading': 'Перезагрузка…',
        'reload.done': 'Плагин перезагружен (#{n}).',
        'reload.refresh': 'Перезагрузить страницу',
        'reload.auto': 'Горячая перезагрузка при изменении файлов',
        'toast.annTitle': 'Обновление версии',
        'toast.updateTitle': 'Доступно обновление плагина',
        'toast.updateBody': 'Вышла версия {latest} (установлена {current}). Нажмите, чтобы посмотреть изменения и скачать.',
        'updatePrompt.eyebrow': 'WB-DEEPSEEK · НОВЫЙ ВЫПУСК',
        'updatePrompt.title': 'Доступно обновление',
        'updatePrompt.subtitle': 'Установлена версия v{current}, доступна v{latest}. Посмотрите изменения и обновитесь.',
        'updatePrompt.current': 'Текущая',
        'updatePrompt.latest': 'Новая версия',
        'updatePrompt.notesTitle': 'Что нового в этом выпуске',
        'updatePrompt.notesEmpty': 'Для этой версии нет текстового описания, но её всё равно можно скачать и установить.',
        'updatePrompt.source': 'Описание из официального релиза GitHub',
        'updatePrompt.release': 'Открыть релиз на GitHub',
        'updatePrompt.view': 'Открыть обновление и скачать',
        'updatePrompt.later': 'Напомнить позже',
        'updatePrompt.never': 'Не напоминать',
        'updatePrompt.neverHint': 'Не напоминать об этой версии; следующий выпуск снова покажет окно.',
        'updatePrompt.apply': 'Обновить сейчас',
        'updatePrompt.applying': 'Обновление…',
        'updatePrompt.phase.download': 'Загрузка и проверка новой версии…',
        'updatePrompt.phase.install': 'Установка новых файлов…',
        'updatePrompt.phase.reload': 'Переключение на новую версию…',
        'updatePrompt.success': 'Обновлено до v{version}.',
        'updatePrompt.restart': 'Новая версия готова. Перезапустите приложение-хост для завершения.',
        'updatePrompt.refresh': 'Обновить страницу',
        'updatePrompt.close': 'Закрыть',
        'updatePrompt.retry': 'Повторить обновление',
        'updatePrompt.error': 'Обновление не завершено: {message}',
        'updatePrompt.actionFailed': 'Не удалось сохранить настройку напоминания; повторите попытку.',
        'updatePrompt.laterDone': 'Для этой версии выбрано «напомнить позже». Следующий выпуск снова покажет окно.',
        'updatePrompt.neverDone': 'Напоминания отключены только для этой версии. Следующий выпуск снова покажет окно.',
        'updatePrompt.snoozeNote': 'Настройка напоминания действует только для v{latest}; новый выпуск снова покажет окно.',
        'nav.menu': 'Разделы',
        'nav.group.models': 'Модели',
        'nav.group.channels': 'Каналы',
        'nav.group.tuning': 'Настройка',
        'nav.group.ops': 'Эксплуатация',
        'nav.tab.free': 'Бесплатные модели',
        'nav.tab.eac': 'Модели EAC',
        'nav.tab.channels': 'Каналы EAC',
        'star.cta': 'Поставить звезду',
        'star.title': 'Поставить звезду репозиторию на GitHub',
        'free.title': 'Бесплатные модели',
        'free.sub': 'Анонимные бесплатные модели и модели Kilo делят этот пул. Вода показывает долю, доступную для выбора; измеренная доступность показана отдельно.',
        'nav.tab.extensions': 'Расширения каналов OFM',
        'ext.search': 'Поиск расширений',
        'ext.all': 'Все',
        'ext.title': 'Расширения каналов OFM',
        'ext.bunMissing': 'Bun не установлен',
        'ext.changelog': 'Что нового',
        'ext.viewSource': 'Открыть исходники',
        'ext.indexFresh': 'Подписанный индекс создан {at}',
        'ext.bunHint': 'Для инференса через бесплатный канал OpenCode нужен локальный Bun. Установить Bun (bun.sh или npm i -g bun) и перезапустить либо указать его исполняемый файл в OUR_FREE_MODEL_BUN.',
        'ext.sub': 'Магазин модулей каналов и улучшений: подписанный индекс, запуск в песочнице, независимость от ядра — установить канал, и его модели появятся на странице бесплатных моделей.',
        'ext.tabDiscover': 'Обзор',
        'ext.tabInstalled': 'Установленные',
        'ext.tabSecurity': 'Безопасность',
        'ext.install': 'Установить',
        'ext.installing': 'Установка…',
        'ext.installingFor': 'Установка… {n} с',
        'ext.installed': 'Установлено',
        'ext.update': 'Обновить',
        'ext.updateAvailable': 'Доступно обновление',
        'ext.enable': 'Включить',
        'ext.disable': 'Отключить',
        'ext.uninstall': 'Удалить',
        'ext.channel': 'Канал',
        'ext.enhancement': 'Улучшение',
        'ext.verified': 'Подписано',
        'ext.verifiedTitle': 'Это расширение из индекса, подписанного Ed25519',
        'ext.refresh': 'Обновить индекс',
        'ext.empty': 'Реестр расширений недоступен',
        'ext.indexHint': 'Индекс может ещё прогреваться или быть заблокирован сетью; для повтора — «Обновить индекс».',
        'ext.failed': 'Не удалось выполнить действие',
        'ext.security': 'Модель безопасности',
        'ext.securityBody': 'Расширения — это исполняемый код, поэтому устанавливать стоит только то, что есть в этом подписанном индексе. При установке проверяются подпись Ed25519 и хеш SHA-256, а также выполняется статический анализ (node:*, process, eval, динамический import и минифицированные сборки отклоняются); код работает в песочнице Worker VM, единственный импорт в которой — управляемый ofm:sdk; сеть ограничена доменами из манифеста, секреты только записываются и никогда не извлекаются, а у каждого хука есть таймаут-предохранитель.',
        'ext.securityBody2': 'Эта защита рассчитана на случайность и небрежность, а не на целеустремлённого автора — настоящие ворота это подпись, ручная проверка и история коммитов этого индекса. О подозрительных расширениях сообщайте через SECURITY.md в репозитории ofm-extensions.',
        'ext.openRepo': 'Открыть репозиторий ofm-extensions',
        'ext.detail': 'Подробнее',
        'ext.confirmRemove': 'Удалить {name}? Его настройки и секреты тоже будут удалены.',
        'ext.notRunning': 'Не запущено',
        'ext.count': '{n} расширений в индексе',
        'ext.discoverEmpty': 'Нет подходящих расширений.',
        'ext.installedEmpty': 'Пока ничего не установлено — выбрать что-нибудь на вкладке «Обзор».',
        'ext.permissions': 'Разрешения',
        'ext.permNetwork': 'Сеть: {n} объявленных хостов',
        'ext.permSecrets': 'Секреты: {n} (только запись)',
        'ext.openHomepage': 'Открыть домашнюю страницу',
        'ext.secretPlaceholder': 'Значение сохраняется при вводе; видны только последние 4 символа',
        'ext.close': 'Закрыть',
        'ext.countByType': '{c} каналов · {e} улучшений',
        'ext.sort': 'Сортировка',
        'ext.sortCurated': 'Отобранные',
        'ext.sortNewest': 'Сначала новые',
        'ext.sortName': 'По названию',
        'ext.searchHint': 'Нажать / для поиска',
        'ext.clearSearch': 'Сбросить фильтры',
        'ext.updateAll': 'Обновить все',
        'ext.updateProgress': 'Обновление {i}/{n}',
        'ext.updateCount': '{n} обновлений готово',
        'ext.modelCount': '{n} моделей',
        'ext.requiresHost': 'требуется хост ≥ {v}',
        'ext.nativeInstallPending': 'Хранилище нативных установок запускается — страница обновится сама',
        'ext.nativeStoreUnavailable': 'Хранилище нативных установок недоступно ({code})',
        'ext.selfTest': 'Самопроверка',
        'ext.selfTestOk': 'Самопроверка пройдена',
        'ext.selfTestFail': 'Самопроверка не пройдена',
        'ext.replaces': 'заменяет встроенный канал {name}',
        'ext.filterTag': 'Тег',
        'ext.hooks': 'Хуки',
        'ext.type': 'Тип',
        'ext.license': 'Лицензия',
        'ext.published': 'Опубликовано',
        'ext.models': 'Модели',
        'ext.repository': 'Репозиторий',
        'ext.openRepository': 'Открыть репозиторий',
        'ext.storage': 'Локальное хранилище',
        'ext.storageOn': 'Может читать и записывать локальный файл хранилища',
        'ext.storageOff': 'Не читает и не записывает локальные файлы',
        'ext.originEmpty': 'Без доступа к сети',
        'ext.notInstalledHint': 'Ещё не установлено — сведения приведены для справки.',
        'ext.autoUpdate': 'Автообновление',
        'ext.autoUpdateHint': 'При каждом обновлении реестра устанавливать обновления тех расширений, где включено автообновление и которые прошли окно наблюдения; новая версия выдерживается {h} ч перед автоустановкой, что снижает риск атак на цепочку поставок.',
        'ext.source': 'Источник индекса',
        'ext.sourceBundled': 'встроенный снимок',
        'ext.soakReady': 'Окно наблюдения пройдено — можно обновить',
        'ext.soakWaiting': 'Осталось около {h} ч до конца окна наблюдения (новые версии выдерживаются перед автоустановкой, что снижает риск атак на цепочку поставок); ручное обновление доступно всегда',
        'ext.auditTitle': 'Последние действия',
        'ext.auditEmpty': 'Пока ничего.',
        'ext.auditInstall': 'Установка',
        'ext.auditInstallLocal': 'Локальная установка',
        'ext.auditUninstall': 'Удаление',
        'ext.auditEnabled': 'Включение/отключение',
        'ext.auditConfig': 'Конфигурация',
        'ext.auditSecret': 'Секрет',
        'ext.auditAutoUpdate': 'Автообновление',
        'ext.auditRegistry': 'Обновление индекса',
        'ext.exportShelf': 'Экспорт списка',
        'ext.importShelf': 'Импорт списка',
        'ext.exportDone': 'Список расширений экспортирован (JSON, без секретов)',
        'ext.importDone': 'Восстановлено расширений: {ok}{fail}',
        'ext.importFail': ', не удалось: {n} (снято с публикации или несовместимо)',
        'ext.importInvalid': 'Файл не является корректным JSON или не содержит устанавливаемых расширений',
        'ext.shelfTitle': 'Перенос: в списке есть id, версии, переключатели и конфигурация, но секретов там никогда нет',
        'free.tankLabel': 'Доступные модели бесплатного пула',
        'free.tankNote': 'Вода = незаблокированные кандидаты / всего ({selectable}/{total}); непроверенные модели остаются кандидатами, а не подтверждёнными рабочими.',
        'free.tankEmpty': 'В этом бесплатном пуле модели не обнаружены.',
        'free.statHint': 'Пять счётчиков статусов в сумме дают все анонимные бесплатные модели и модели Kilo ({total}); модели из списка без проверки считаются непроверенными.',
        'free.sources': 'Анонимные бесплатные {anonymous} · Kilo {kilo}',
        'eac.title': 'Модели EAC',
        'eac.sub': 'Канал с совместной оплатой в десктопе: открывается входом через GitHub и звездой, не зависит от бесплатного канала.',
        'eac.tankLabel': 'Нагрузка пула с совместной оплатой',
        'chan.title': 'Каналы WorkBuddy',
        'chan.sub': 'Аккаунты, модели и кредиты WorkBuddy (Китай и международная версия)',
        'chan.backup.title': 'Резервная копия аккаунтов',
        'chan.backup.export': 'Экспорт резервной копии',
        'chan.backup.import': 'Импорт резервной копии',
        'chan.backup.note': 'В JSON резервной копии лежат учётные данные в открытом виде; копия переносит аккаунты, переключения моделей и настройки блокировки кредитов. Храните её в надёжном месте — не выкладывайте, не передавайте и не коммитьте в репозиторий. Максимальный размер файла — 8 МиБ.',
        'chan.backup.confirm': 'Импорт заменит текущие аккаунты каналов, переключения моделей и настройки блокировки кредитов из копии, а не сольёт их. Импортируйте только доверенную копию: в ней учётные данные в открытом виде. Продолжить?',
        'chan.backup.tooBig': 'Копия больше 8 МиБ. Ничего не импортировано и не экспортировано.',
        'chan.backup.invalidJson': 'Не удалось прочитать JSON резервной копии. Проверьте содержимое и формат файла.',
        'chan.backup.exportFailed': 'Не удалось экспортировать резервную копию. Проверьте подключение канала и повторите.',
        'chan.backup.importFailed': 'Не удалось импортировать резервную копию. Проверьте формат, версию и подключение канала, затем повторите.',
        'chan.backup.exported': 'Скачивание резервной копии началось.',
        'chan.backup.exportWarnings': 'Часть учётных данных не выгружена ({count}); возможно, некоторым аккаунтам придётся войти заново.',
        'chan.backup.imported': 'Импортировано аккаунтов: {accounts}, учётных данных: {credentials}.',
        'chan.backup.importWarnings': 'Просроченные аккаунты: {expired}; без учётных данных: {missing}; пропущено данных: {skipped}. Возможно, части аккаунтов придётся войти заново.',
        'chan.name.qodercn': 'Qoder China',
        'chan.org.youdao': 'Youdao',
        'chan.org.alibaba': 'Alibaba',
        'chan.org.tencent': 'Tencent',
        'chan.note.buddy': 'Тот же эндпоинт CodeBuddy: бесплатные линии DeepSeek · Kimi · GLM, ежедневные кредиты',
        'chan.note.workbuddy': 'Международный эндпоинт: отдельные аккаунты и система кредитов',
        'chan.org.bytedance': 'ByteDance',
        'chan.org.iflytek': 'iFlytek',
        'chan.org.sensetime': 'SenseTime',
        'chan.org.zhipu': 'Zhipu',
        'chan.note.lobsterai': 'Lobster · кредиты за ежедневную отметку',
        'chan.note.qoder': '100 кредитов в день, шифрованный эндпоинт инференса',
        'chan.note.qodercn': 'Эндпоинты и пул моделей для Китая',
        'chan.note.trae': 'Вход по номеру телефона',
        'chan.note.cline': 'Бесплатная квота с аккаунтом Cline',
        'chan.note.loomy': 'Сканирование в WeChat или код по SMS',
        'chan.note.raccoon': 'Вход по номеру телефона',
        'chan.note.minimax': 'Китай: код устройства + PKCE, ежедневная отметка',
        'chan.name.minimaxintl': 'MiniMax Code Международный',
        'chan.note.minimaxintl': 'Международный сервис: отдельные аккаунты и баланс',
        'chan.note.zcode': 'Вход через браузер (нужен локальный браузер)',
        'chan.note.gemini': 'Бесплатный канал OAuth с локальным callback',
        'chan.filterStatus': 'Статус подключения',
        'chan.filterAll': 'Все',
        'chan.filterEmpty': 'Нет каналов, подходящих под фильтры.',
        'chan.showing': 'Каналов: {shown} / {total}',
        'chan.connect': 'Подключить',
        'chan.manage': 'Управление',
        'chan.collapse': 'Свернуть',
        'chan.state.loading': 'Загрузка',
        'chan.pack.failed': 'Пакет каналов не подключён: {reason} (бесплатный канал и EAC не затронуты)',
        'chan.pack.hint': 'Пакет поставляется внутри этого плагина (vendor/channel-pack) и обновляется вместе с ним.',
        'chan.state.on': 'Подключено',
        'chan.state.off': 'Не подключено',
        'chan.state.closed': 'Отключено',
        'chan.providerSwitch': 'Включить этот канал',
        'chan.act.providerOn': 'Снова включить канал',
        'chan.provider.opened': 'Канал включён: снято исключений моделей {models}, включено аккаунтов {accounts}',
        'chan.provider.closed': 'Канал выключен: отключено моделей {models}, аккаунтов {accounts}',
        'chan.meta.accounts': 'Аккаунты',
        'chan.meta.models': 'Модели',
        'chan.act.add': 'Добавить аккаунт',
        'chan.zcode.provider': 'Маршрут входа',
        'chan.zcode.bigmodel': 'bigmodel.cn',
        'chan.zcode.zai': 'z.ai (международный)',
        'chan.act.refresh': 'Обновить',
        'chan.act.test': 'Проверить',
        'chan.act.delete': 'Удалить',
        'chan.act.claim': 'Получить ежедневное',
        'chan.fold.accounts': 'Аккаунты',
        'chan.fold.models': 'Модели',
        'chan.noAccount': 'Аккаунта пока нет — нажмите «Добавить аккаунт», чтобы войти.',
        'chan.enabled': 'Включено',
        'chan.act.enable': 'Включить',
        'chan.act.disable': 'Отключить',
        'chan.act.moveUp': 'Вверх',
        'chan.act.moveDown': 'Вниз',
        'chan.act.moveUpHint': 'Вверх: выше приоритет этого аккаунта',
        'chan.act.moveDownHint': 'Вниз: ниже приоритет этого аккаунта',
        'chan.expires.never': 'Бессрочный',
        'chan.disabled': 'Отключён',
        'chan.login.title': 'Вход в {name}',
        'chan.login.step1': 'Завершить вход в браузере (если окно не открылось, использовать кнопку ниже).',
        'chan.login.step2': 'Эта страница завершится сама, как только закончится вход в браузере, — копировать ничего не нужно.',
        'chan.login.open': 'Открыть страницу входа',
        'chan.login.cancel': 'Отмена',
        'chan.login.cancelling': 'Отмена входа…',
        'chan.login.cancelFailed': 'Не удалось отменить вход. Учётная запись могла сохраниться. Нажмите «Отмена» ещё раз.',
        'chan.login.waiting': 'Страница входа открыта; ждём авторизацию… (до 10 минут)',
        'chan.login.statusUnavailable': 'Не удалось прочитать локальный статус входа. Повторяем попытку; снова подтверждать вход в браузере не нужно.',
        'chan.login.expired': 'Время ожидания истекло — запустить вход заново.',
        'chan.login.done': 'Подключено: {login}',
        'chan.login.failed': 'Вход не завершён: {reason}',
        'chan.login.manualHint': 'Если браузер сообщает, что не может достучаться до localhost, вставьте сюда полный callback-адрес из адресной строки и отправьте (для удалённых развёртываний и контейнеров).',
        'chan.login.manualSubmit': 'Отправить callback',
        'chan.test.ok': 'Соединение в порядке ({ms} ms)',
        'chan.test.failed': 'Проверка не удалась: {reason}',
        'chan.claim.result': 'Получено для {count} аккаунт(ов), всего {credit} кредитов.',
        'chan.claim.none': 'Сегодня получать нечего.',
        'chan.claim.unconfirmed': 'Не подтверждено начисление для {count} аккаунт(ов): {reason}. Кредиты могут поступить позже — обновите баланс или повторите отметку позже.',
        'chan.claim.unconfirmedFallback': 'начисление не подтверждено по детализации кредитов',
        'chan.credit.today': 'Сегодня получено {credit}',
        'chan.model.free': 'Бесплатная квота',
        'chan.model.dead': 'Выведен',
        'chan.model.hidden': 'Скрыт',
        'chan.model.restore': 'Вернуть видимость',
        'chan.model.off': 'Скрыть',
        'chan.model.on': 'Показать',
        'chan.model.enableAll': 'Показать все',
        'chan.model.disableAll': 'Скрыть все',
        'chan.model.freeOnly': 'Показать бесплатные, скрыть платные',
        'chan.model.freeOnlyHint': 'Показать в списке моделей чата модели с бесплатной квотой, скрыть модели с подтверждённой платной тарификацией и сохранить настройки моделей с неизвестной стоимостью.',
        'chan.model.enabledCount': 'Показано {enabled}/{total}',
        'chan.model.history': 'История ({count})',
        'chan.model.historyHint': 'Этих моделей нет в текущем каталоге. Удаление отметки о скрытии или снятии модели не гарантирует её доступность.',
        'chan.model.traeUnion': 'Модели объединены по ID. Количество указано в порядке включённых аккаунтов. Прочерк означает, что данных нет.',
        'chan.model.traeCached': '(из кэша)',
        'chan.model.traeFallback': 'Показан резервный список. Обновите каталог моделей позже.',
        'chan.model.unhideHistory': 'Снять отметку о скрытии',
        'chan.model.maxContext': 'Увеличенный контекст (Max)',
        'chan.model.maxContextHint': 'До 1 млн токенов доступно только для моделей, у которых TRAE указал поддержку Max. Режим откладывает сжатие контекста и заметно увеличивает расход токенов и кредитов за ход в длинных диалогах.',
        'chan.model.maxContextEnv': 'Эта настройка управляется переменной среды DSH_TRAE_MAX_MODE.',
        'chan.model.maxContextReadFailed': 'Не удалось загрузить настройку Max. Откройте настройки моделей заново.',
        'chan.model.maxContextWriteFailed': 'Не удалось сохранить настройку Max. Повторите попытку.',
        'chan.model.allScope': 'Применить ко всем моделям этого канала',
        'chan.model.snapshot': 'Источник моделей: статический снимок каталога ({date}). Модели, множители и бесплатный статус могли устареть — это справка, а не текущие цены и не фактические списания.',
        'chan.model.refreshUnavailable': 'Обновление сейчас недоступно. Проверьте модели и цены в официальном клиенте Qoder.',
        'chan.model.snapshotPrice': 'Справка из снимка: {name}',
        'chan.model.live': 'Источник моделей: актуальный официальный каталог (получен {time}). Модели и множители отражают только момент загрузки каталога; это справка, а не текущие цены или фактические списания.',
        'chan.model.livePrice': 'Справка из актуального каталога: {name}',
        'chan.model.liveNote': 'Цены и коэффициенты приведены для справки. Итоговое списание определяет провайдер.',
        'chan.model.cached': 'Источник моделей: кэшированный каталог (последнее успешное получение: {time}; сейчас не запрашивался заново). Модели и множители могли устареть — это справка, а не текущие цены или фактические списания.',
        'chan.model.cachedPrice': 'Справка из кэша: {name}',
        'chan.model.cachedNote': 'Показаны модели и коэффициенты из кэша; они могли устареть и приведены только для справки. Итоговое списание определяет провайдер.',
        'chan.model.refreshGuide': 'Чтобы получить свежий каталог, нажмите «Обновить модели» ниже.',
        'chan.error': 'Действие не удалось: {reason}',
        'chan.invalidResponse': 'Канал вернул неверные данные. Повторите попытку.',
        'chan.confirm.delete': 'Удалить аккаунт {name}? Вместе с ним удалится его ключ доступа.',
        'chan.rpc.unavailable': 'Этот хост не предоставляет сервис подключений, поэтому действия с каналами недоступны.',
        'nav.tab.ledger': 'Панель',
        'nav.tab.logs': 'Журнал запросов',
        'nav.tab.gateway': 'Шлюз',
        'nav.tab.upgrade': 'Обновление плагина',
        'chan.titleSingle': 'Канал',
        'dash.title': 'Панель данных об использовании',
        'dash.sub': 'Расход токенов и метрики инференса по моделям канала: вход/выход/рассуждения/кэш, в разрезе аккаунтов и моделей.',
        'dash.today': 'Сегодня',
        'dash.all': 'Всё время',
        'dash.refresh': 'Обновить',
        'dash.kpiToday': 'Токенов сегодня',
        'dash.kpiScopeAll': 'Токенов в выборке',
        'dash.kpiCumulative': 'Токенов за всё время',
        'dash.kpiSpeed': 'Средняя скорость',
        'dash.kpiCache': 'Доля попаданий в кэш контекста',
        'dash.kpiRequests': 'Запросы и доля успешных',
        'dash.input': 'Вход',
        'dash.output': 'Выход',
        'dash.reasoning': 'Рассуждения',
        'dash.ttft': 'TTFT',
        'dash.cacheTokens': 'Попадания в кэш',
        'dash.successRate': 'Успешно',
        'dash.failed': 'Ошибки',
        'dash.recentTitle': 'Обзор · Последние запросы',
        'dash.recentHint': 'Из журнала запросов пакета: время, аккаунт, TTFT, скорость и разбивка по токенам.',
        'dash.empty': 'Пока пусто — запись начнётся с первого диалога через модель канала.',
        'dash.accountsTitle': 'Использование по аккаунтам и состав моделей',
        'dash.accountsHint': 'Запросы и разбивка токенов по аккаунтам с самыми используемыми моделями.',
        'dash.modelsTitle': 'Производительность и использование моделей',
        'dash.modelsHint': 'TTFT, скорость и статистика токенов по моделям · доля использования считается по потраченным токенам.',
        'log.time': 'Время',
        'log.model': 'Модель',
        'log.account': 'Аккаунт',
        'log.via': 'Через',
        'log.viaDirect': 'Чат',
        'log.viaGateway': 'Шлюз',
        'log.result': 'Результат',
        'log.ok': 'OK',
        'log.failed': 'Ошибка',
        'log.duration': 'Длительность',
        'log.ttft': 'TTFT',
        'log.speed': 'Скорость',
        'log.input': 'Вход',
        'log.output': 'Выход',
        'log.reasoning': 'Рассуждения',
        'log.cache': 'Кэш',
        'log.total': 'Всего токенов',
        'log.requests': 'Запросы',
        'log.inputSlash': 'Вход / Выход / Рассуждения',
        'log.cacheHit': 'Попадание в кэш',
        'log.share': 'Доля',
        'log.modelMix': 'Состав моделей',
        'log.unattributed': 'Без привязки',
        'logs.title': 'Журнал запросов',
        'logs.sub': 'Каждый запрос в деталях: результат, длительность, TTFT, скорость и разбивка по токенам; причина видна при наведении на неудачную строку.',
        'logs.auto': 'Обновлять каждые 10 с',
        'logs.count': '{total} записей · {shown} на этой странице',
        'logs.empty': 'Запросов пока нет.',
        'logs.page': 'Страница {page} из {pages}',
        'logs.windowNote': 'Строки по запросам охватывают только последний период; история хранится как дневные агрегаты (~90 дней) — именно их читает раздел «Всё время» на панели.',
        'gw.title': 'Настройки шлюза',
        'gw.sub': 'Отдавать модели каналов по OpenAI-совместимому API на эту машину и в локальную сеть: эндпоинт, ключ и порт релея настраиваются здесь.',
        'gw.gatewayTitle': 'Шлюз каналов (совместим с OpenAI)',
        'gw.gatewayHint': 'Охватывает все подключённые каналы; доступны и Chat Completions, и Responses.',
        'gw.running': 'Работает',
        'gw.stopped': 'Не работает',
        'gw.envBlocked': 'Отключено переменными окружения',
        'gw.switch': 'Включить шлюз',
        'gw.endpoint': 'Эндпоинт',
        'gw.key': 'API-ключ',
        'gw.show': 'Показать',
        'gw.hide': 'Скрыть',
        'gw.keyNote': 'Ключ в открытом виде для настройки клиента — требует осторожного обращения.',
        'gw.keyNone': 'Ещё не создан',
        'gw.keyNoneHint': 'При первом включении шлюза ключ создаётся автоматически.',
        'gw.models': 'Доступные модели',
        'gw.portNote': 'Порт можно изменить переменной окружения DSH_OPENAI_GATEWAY_PORT.',
        'gw.relayTitle': 'LAN-релей (этого плагина)',
        'gw.relayHint': 'Открыть шлюз заново на выбранном адресе и порту: клиенты используют ключ релея ниже, а сам шлюз остаётся на loopback.',
        'gw.relayUnavailable': 'Этот хост не предоставляет маршрут релея (/chan-gateway), поэтому LAN-релей здесь настроить нельзя.',
        'gw.relaySwitch': 'Включить LAN-релей',
        'gw.relayBind': 'Адрес привязки',
        'gw.bindLocal': 'Только эта машина (127.0.0.1)',
        'gw.bindLan': 'Локальная сеть (0.0.0.0)',
        'gw.relayPort': 'Порт',
        'gw.relayUrl': 'Базовый URL',
        'gw.relayKey': 'Ключ релея',
        'gw.rotate': 'Перевыпустить',
        'gw.relayNote': 'Релей передаёт только маршруты моделей (/v1/*) и требует ключ релея; привязка к локальной сети означает, что этот порт доступен с любого устройства в сети.',
        'gw.freeLaneNote': 'У бесплатного канала (Wb-DeepSeek) свой порт переадресации — в разделе «Локальная переадресация» на странице бесплатных моделей.',
        'chan.credits.left': 'Остаток кредитов',
        'chan.credits.tokens': 'Остаток токенов',
        'chan.credits.dollars': 'Остаток баланса (USD)',
        'chan.credits.quota': 'Остаток квоты',
        'chan.credits.loaded': 'Опрошено аккаунтов: {count}',
        'chan.credits.refresh': 'Обновить баланс',
        'chan.credits.full': 'Показать полный баланс',
        'chan.credits.loading': 'Запрос баланса…',
        'chan.credits.failed': 'Не удалось запросить баланс: {reason}',
        'chan.credits.partial': 'Не удалось опросить аккаунтов: {count}. Разверните аккаунты, чтобы увидеть причины, и повторите попытку.',
        'chan.credits.unavailable': 'Данные о балансе не получены',
        'chan.claim.failed': 'Не удалось получить: {reason}',
        'chan.auto.title': 'Ежедневная автоотметка',
        'chan.auto.running': 'Отметка выполняется…',
        'chan.auto.ran': 'Сегодня отмечено',
        'chan.auto.off': 'Сегодня не отмечено',
        'chan.auto.last': 'Последний результат: {result}',
        'chan.spread.delay': 'Задержка 50–100 мс перед запросом',
        'chan.spread.delayHint': 'Перед каждым реальным запросом ждёт случайные 50–100 мс, чтобы разнести всплески; если модель уже наблюдается медленной, задержка не добавляется.',
        'chan.spread.rotation': 'Ротация между аккаунтами',
        'chan.spread.rotationHint': 'Берёт аккаунты по очереди, а не первый в списке; заданный вручную порядок остаётся стартовым.',
        'chan.spread.saveFailed': 'Не удалось сохранить. Повторите попытку.',
        'chan.checkin.label': 'Отметка',
        'chan.checkin.confirmed': 'Отмечено сегодня',
        'chan.checkin.partial': 'Частично подтверждено',
        'chan.checkin.notCheckedIn': 'Не отмечено',
        'chan.checkin.unknown': 'Неизвестно',
        'chan.checkin.detail': 'Подтверждено {confirmed}/{total} аккаунтов на сегодня, неизвестно: {unknown}',
        'chan.model.refresh': 'Обновить модели',
        'chan.model.refreshing': 'Обновление…',
        'chan.model.refreshHint': 'Сразу запросить список моделей у провайдера; при ошибке текущий список сохраняется',
        'chan.model.refreshed': 'Каталог моделей обновлён ({time}).',
        'chan.model.refreshKept': 'Обновление не применено, используются прежние данные ({time}): {reason}',
        'chan.model.refreshKeptNoTime': 'Обновление не применено, используются прежние данные (время неизвестно): {reason}',
        'nav.tab.aggregate': 'Агрегированный канал',
        'nav.tab.workspace': 'Рабочая область моделей (magpie)',
        'engine.start': 'Открыть рабочую область',
        'engine.starting': 'Запуск рабочей области…',
        'engine.failed': 'Не удалось запустить рабочую область',
        'engine.title': 'Рабочая область моделей (magpie)',
        'engine.refresh': 'Обновить модели',
        'engine.expand': 'Развернуть рабочую область',
        'engine.close': 'Свернуть рабочую область',
        'engine.tools': 'Инструменты',
        'engine.settings': 'Настройки рабочей области',
        'engine.optional': 'Дополнительная рабочая область',
        'engine.optionalHint': 'Magpie устанавливается отдельно по желанию. Встроенные каналы OFM и рынок расширений остаются доступны, если Magpie не установлен, отключён или удалён.',
        'nativePages.title': 'Настройки встроенных расширений',
        'nativePages.hint': 'Страницы работают в изолированном фрейме и могут вызывать только операции, объявленные этим пакетом. Учётные данные остаются на хосте.',
        'nativePages.loading': 'Загрузка страниц установленных расширений…',
        'nativePages.empty': 'Нет доступных страниц встроенных расширений с разрешённым доступом.',
        'nativePages.refresh': 'Обновить страницы расширений',
        'nativePages.open': 'Открыть страницу настроек',
        'nativePages.close': 'Закрыть страницу настроек',
        'nativePages.connecting': 'Подключение изолированной страницы настроек…',
        'nativePages.connected': 'Изолированная страница настроек подключена.',
        'nativePages.expired': 'Срок разрешения на редактирование истёк. Откройте страницу настроек заново. Несохранённые изменения не отправляются автоматически.',
        'nativePages.reopen': 'Открыть страницу настроек заново',
        'engine.loading': 'Чтение состояния локальной рабочей области…',
        'engine.status': 'Состояние рабочей области',
        'engine.check': 'Проверить официальный стабильный выпуск',
        'engine.checkHint': 'Проверка только получает сведения об официальном выпуске, без скачивания и запуска рабочей области.',
        'engine.source': 'Официальный источник',
        'engine.plan': 'План скачивания',
        'engine.version': 'Версия',
        'engine.platform': 'Платформа',
        'engine.size': 'Объём скачивания по плану',
        'engine.signaturePresent': 'В официальном выпуске указаны файлы контрольных сумм и подписи. Они будут проверены после скачивания; сейчас проверка ещё не выполнена.',
        'engine.signatureMissing': 'В официальном выпуске нет полного файла контрольных сумм или подписи. Скачанные файлы нельзя запустить.',
        'engine.confirmDownload': 'Подтвердить скачивание',
        'engine.dismissPlan': 'Отменить план скачивания',
        'engine.retryDownload': 'Повторить скачивание',
        'engine.cancelOperation': 'Отменить текущую операцию',
        'engine.downloaded': 'Скачано',
        'engine.versions': 'Установленные версии',
        'engine.noVersions': 'Рабочая область не установлена.',
        'engine.enable': 'Запустить эту версию',
        'engine.disable': 'Отключить рабочую область',
        'engine.rollback': 'Откатиться к этой версии',
        'engine.remove': 'Удалить версию',
        'engine.removeHint': 'Удалить эту версию? По умолчанию данные её рабочей области сохраняются.',
        'engine.purgeData': 'Также удалить данные рабочей области этой версии (необратимо)',
        'engine.confirmRemove': 'Подтвердить удаление',
        'engine.cancel': 'Отмена',
        'engine.refreshStatus': 'Обновить состояние',
        'engine.active': 'Текущая версия',
        'engine.previous': 'Версия для отката',
        'engine.trustVerified': 'Подпись проверена доверенным ключом',
        'engine.trustMissing': 'Отсутствует открытый ключ для проверки подписи рабочей области. Обновите OFM или обратитесь к сопровождающему проекта.',
        'engine.signatureInvalid': 'Не удалось проверить подпись рабочей области. Обновите OFM или обратитесь к сопровождающему проекта.',
        'engine.posixToolsUnavailable': 'Система не смогла проверить процессы или порты рабочей области. Проверьте доступность системных утилит и повторите попытку.',
        'engine.posixPortOwnership': 'Не удалось подтвердить, что оба локальных порта принадлежат рабочей области. Повторите запуск.',
        'engine.posixProfileUnsafe': 'Каталоги или права доступа рабочей области небезопасны. Проверьте закрытый каталог данных OFM.',
        'engine.launcherDigestMismatch': 'Исполняемый файл рабочей области не прошёл проверку перед запуском. Скачайте эту версию заново.',
        'engine.stopUnconfirmed': 'Некоторые процессы или порты рабочей области могут оставаться активными. Повторите остановку.',
        'engine.retryStop': 'Повторить остановку',
        'engine.launcherMissing': 'На этом хосте не настроено проверенное средство запуска рабочей области, поэтому запустить её пока нельзя.',
        'engine.notReady': 'Рабочая область не готова к запуску',
        'engine.bytesOnly': 'Файлы установлены; рабочая область не запущена',
        'engine.ready': 'Рабочая область запущена',
        'engine.hostMissing': 'Этот хост не предоставляет интерфейс дополнительной рабочей области. Обновите OFM и попробуйте снова.',
        'engine.requestFailed': 'Не удалось выполнить операцию с рабочей областью',
        'sub.title': 'Подписки',
        'sub.add': 'Импорт аккаунта',
        'sub.discover': 'Найти локальные аккаунты',
        'sub.candidates': 'Локальные входы',
        'sub.noCandidates': 'Нет локальных входов для импорта.',
        'sub.review': 'Выбрать для импорта',
        'sub.empty': 'Аккаунты с подпиской не импортированы.',
        'sub.provider': 'Провайдер',
        'sub.label': 'Метка аккаунта',
        'sub.models': 'ID моделей',
        'sub.credentials': 'JSON с учётными данными',
        'sub.file': 'Файл с учётными данными',
        'sub.paste': 'Вставить JSON',
        'sub.upload': 'Выбрать файл',
        'sub.key': 'API-ключ',
        'sub.baseUrl': 'Базовый URL',
        'sub.format': 'Формат API',
        'sub.import': 'Подтвердить импорт',
        'sub.cancel': 'Отмена',
        'sub.working': 'Выполняется…',
        'sub.invalidJson': 'Учётные данные должны быть допустимым объектом JSON.',
        'sub.fileTooLarge': 'Файл с учётными данными должен быть не больше 1 MB.',
        'sub.fileFailed': 'Не удалось прочитать файл с учётными данными.',
        'sub.invalidEndpoint': 'Укажите адрес HTTP(S) без логина и пароля, параметров запроса и фрагмента.',
        'sub.keyRequired': 'Укажите API-ключ.',
        'sub.invalidModels': 'Укажите корректные ID моделей через запятую или с новой строки.',
        'sub.loadFailed': 'Не удалось загрузить аккаунты подписки',
        'sub.operationFailed': 'Операция не удалась. Повторите попытку.',
        'sub.enabled': 'Включить аккаунт',
        'sub.refreshQuota': 'Обновить квоты',
        'sub.remove': 'Удалить',
        'sub.confirmRemove': 'Подтвердить удаление',
        'sub.removeQuestion': 'Удалить этот аккаунт и сохранённые учётные данные?',
        'sub.unknown': 'Неизвестно',
        'sub.quotaFailed': 'Запрос квот не удался',
        'sub.fiveHour': '5 часов',
        'sub.weekly': 'Неделя',
        'sub.used': 'Использовано {n}%',
        'sub.remaining': 'Осталось {n}%',
        'sub.resets': 'Сброс',
        'sub.checked': 'Проверено',
        'sub.plan': 'Тариф',
        'sub.balance': 'Баланс',
        'sub.credits': 'кредиты',
        'sub.unlimited': 'Без ограничений',
        'sub.noModels': 'Модели не указаны',
        'sub.accounts': '{n} аккаунтов',
        'nav.tab.saver': 'Экономия токенов',
        'nav.tab.routing': 'Маршрутизация',
        'agg.title': 'Провайдеры-агрегаторы',
        'agg.sub': 'Сторонние провайдеры',
        'agg.registryCount': 'В реестре: {n}',
        'agg.configuredCount': 'Настроено: {n}',
        'agg.addProvider': 'Добавить провайдера',
        'agg.addTitle': 'Выберите провайдера',
        'agg.addHint': 'Фильтруйте по категории, формату запросов и типу авторизации. Провайдер с пометкой «не поддерживается» требует интерактивного входа или облачных учётных данных, и этот канал к нему не обращается.',
        'agg.search': 'Поиск по имени или id',
        'agg.filterCategory': 'Категория',
        'agg.filterFormat': 'Формат',
        'agg.filterAuth': 'Авторизация',
        'agg.filterAll': 'Все',
        'agg.showing': 'Показано {shown} из {total}',
        'agg.noMatch': 'Нет подходящих провайдеров.',
        'agg.notUsable': 'Не поддерживается',
        'agg.notUsableWhy': 'Этот канал к нему не обращается: тип авторизации — «{kind}», нужен интерактивный вход или облачные учётные данные, поэтому взять его на себя может только хост.',
        'agg.credential': 'Получить ключ',
        'agg.modelCount': '{n} моделей',
        'agg.select': 'Настроить',
        'agg.configuredTitle': 'Каталог провайдеров',
        'agg.configuredHint': 'Изменения применяются сразу: сохранение обновляет и список моделей, и выбор модели.',
        'agg.configured': 'Настроен',
        'agg.unconfigured': 'Не подключён',
        'agg.connect': 'Подключить',
        'agg.manage': 'Управление',
        'agg.empty': 'Провайдеры-агрегаторы пока не подключены',
        'agg.emptyHint': 'Эта страница добавляет сторонние эндпоинты в список моделей: агрегатор, пул бесплатного тарифа, локальный сервер инференса. Укажите ключ и при необходимости Base URL — их модели появятся в выборе модели и смогут стать звеном цепочки деградации.',
        'agg.filterEmpty': 'Нет провайдеров, подходящих под фильтры.',
        'agg.contributes': 'Добавляет {n} моделей',
        'agg.contributesNone': 'Сейчас не добавляет ни одной модели',
        'agg.hasKey': 'Ключ {hint}',
        'agg.noKey': 'Ключ не сохранён',
        'agg.enabled': 'Включён',
        'agg.disabled': 'Отключён',
        'agg.key': 'API-ключ',
        'agg.keyPlaceholder': 'Вставьте новый API-ключ (оставьте пустым, чтобы сохранить текущий)',
        'agg.keyKeep': 'Пустое значение оставляет сохранённый ключ; чтобы удалить его, используйте кнопку очистки ниже.',
        'agg.keyClear': 'Очистить сохранённый ключ',
        'agg.keyClearWarn': 'После очистки провайдер перестанет давать модели, пока ключ не будет введён снова.',
        'agg.proxy': 'Прокси провайдера (необязательно)',
        'agg.proxyKeep': 'Оставьте поле пустым, чтобы сохранить прокси',
        'agg.proxyRisk': 'Используйте только проверенный прокси. Он может записать ваш API-ключ.',
        'agg.proxyClear': 'Удалить прокси',
        'agg.proxyRemoving': 'Прокси будет удалён при сохранении',
        'agg.proxyUndo': 'Отменить удаление',
        'agg.baseUrl': 'Base URL',
        'agg.baseUrlHint': 'Пустое значение — значение по умолчанию из реестра.',
        'agg.baseUrlDefault': 'По умолчанию в реестре: {url}',
        'agg.baseUrlEnv': 'Также можно переопределить переменной окружения {env}',
        'agg.models': 'Переопределение моделей',
        'agg.modelsHint': 'ID моделей через запятую или с новой строки; пустое значение — список, объявленный провайдером.',
        'agg.modelsPlaceholder': 'model-a, model-b',
        'agg.test': 'Проверить',
        'agg.testing': 'Проверка…',
        'agg.testOk': 'Проверено',
        'agg.testFailed': 'Ошибка',
        'agg.testUnverified': 'Не проверяется',
        'agg.testUnverifiedWhy': 'Этот провайдер не объявляет список моделей, поэтому проверка стоила бы одной реальной генерации — здесь она не выполняется.',
        'agg.testAt': 'Последняя проверка {when}',
        'agg.neverTested': 'Ещё не проверялось',
        'agg.discover': 'Найти модели',
        'agg.discovering': 'Поиск…',
        'agg.discovered': 'Найдено моделей: {n}',
        'agg.discoveredNone': 'Этот провайдер не объявляет список моделей.',
        'agg.discoveredUse': 'Использовать их как переопределение',
        'agg.save': 'Сохранить',
        'agg.saving': 'Сохранение…',
        'agg.add': 'Добавить',
        'agg.remove': 'Удалить',
        'agg.removeConfirm': 'Подтвердить удаление',
        'agg.removeWarn': 'Удаление сразу убирает его модели из списка моделей и стирает сохранённый ключ.',
        'agg.cancel': 'Отмена',
        'agg.saved': 'Сохранено',
        'agg.savedBody': 'Настройки для {name} сохранены.',
        'agg.removedBody': 'Запись {name} удалена.',
        'agg.failed': 'Не удалось выполнить действие',
        'agg.loadFailed': 'Не удаётся прочитать реестр провайдеров',
        'agg.category.apikey': 'API-ключ',
        'agg.category.free': 'Полностью бесплатно',
        'agg.category.freeTier': 'Бесплатный тариф',
        'agg.category.local': 'Локально',
        'agg.category.oauth': 'OAuth',
        'agg.auth.apiKey': 'API-ключ',
        'agg.auth.none': 'Без авторизации',
        'agg.auth.oauth': 'Вход через OAuth',
        'agg.auth.adc': 'Облачные учётные данные',
        'saver.title': 'Экономия токенов',
        'saver.sub': 'Сжать запрос до отправки с этой машины: вывод инструментов перекодируется, промпт укорачивается, а пять ответов формируются локально без обращения к апстриму.',
        'saver.master': 'Включить сжатие токенов',
        'saver.masterHint': 'Если выключить, все механизмы сжатия отключатся сразу и запросы пойдут как есть; настройки ниже сохранятся.',
        'saver.rtk': 'Сжатие вывода инструментов RTK',
        'saver.rtkWhat': 'Что сжимается: результаты инструментов — git diff / status / log, grep, find, ls, tree, логи сборки, нумерованные дампы файлов и повторяющиеся строки логов.',
        'saver.rtkSafety': 'Правила безопасности: результат с ошибкой не изменяется, небольшие тела не затрагиваются, а блок заменяется только когда новый текст непустой и строго короче — сжатый результат никогда не больше исходного.',
        'saver.headroomTitle': 'Сжатие контекста (Headroom)',
        'saver.headroomWhat': 'Передаёт всю историю диалога внешнему сервису headroom для перекодирования; адрес по умолчанию — http://localhost:8787. Этот сервис не входит в плагин, а функция по умолчанию выключена. Если сервис недоступен, не отвечает вовремя или возвращает некорректный результат, сжатие пропускается и запрос отправляется как есть; причина записывается в диагностику.',
        'saver.headroom': 'Включить Headroom',
        'saver.headroomTest': 'Проверить соединение',
        'saver.headroomTesting': 'Проверка…',
        'saver.headroomUntested': 'Нет соединения',
        'saver.headroomOk': 'Подключено',
        'saver.headroomFailed': 'Ошибка соединения',
        'saver.headroomUrl': 'Адрес сервиса',
        'saver.headroomUrlPlaceholder': 'http://localhost:8787',
        'saver.headroomTimeout': 'Таймаут (мс)',
        'saver.headroomUsers': 'Сжимать сообщения пользователя',
        'saver.headroomUsersHint': 'Если включено, сообщения пользователя тоже сжимаются; по умолчанию сжимается только вывод инструментов.',
        'saver.headroomProbed': 'Проверка завершена; результат указан в состоянии.',
        'saver.promptTitle': 'Формирование промпта',
        'saver.promptHint': 'Дописывает в системный промпт инструкцию по стилю ответа. Это единственный механизм сжатия, который может сократить выходные токены, потому что меняет то, что пишет модель.',
        'saver.caveman': 'Caveman',
        'saver.cavemanWhat': 'Короткие ответы: любезности и повторные объяснения убираются, выводы и код остаются.',
        'saver.ponytail': 'Ponytail',
        'saver.ponytailWhat': 'Минимализм по YAGNI: только то, что попросили, без лишних абстракций, конфигов и фолбэков.',
        'saver.voiceWarn': 'Внимание: оба набора меняют манеру речи ассистента, и это попадает в историю диалога. По умолчанию выключено.',
        'saver.localTitle': 'Локальные ответы',
        'saver.localHint': 'Ответ на эти пять запросов уже есть в теле запроса; отправка каждого тратит лишний сетевой запрос и квоту апстрима на вопрос с одним правильным ответом.',
        'saver.local.enabled': 'Включить локальные ответы',
        'saver.local.quota': 'Проверка квоты',
        'saver.local.quotaHint': 'Отвечает на запрос «проверка квоты» фиксированной строкой.',
        'saver.local.prefix': 'Префикс команды',
        'saver.local.prefixHint': 'Отвечает на запрос префикса команды при подтверждении разрешения, разбирая его из команды оболочки.',
        'saver.local.title': 'Заголовок сессии',
        'saver.local.titleHint': 'Отвечает на запрос генерации заголовка фиксированным заголовком.',
        'saver.local.suggestion': 'Режим подсказок',
        'saver.local.suggestionHint': 'Отвечает на ход в режиме подсказок, не создавая запрос к апстриму.',
        'saver.local.filepath': 'Извлечение путей к файлам',
        'saver.local.filepathHint': 'Разбирает пути к файлам из команды и её вывода и возвращает их структурированно.',
        'saver.dashTitle': 'Экономия',
        'saver.dashHint': 'Байты, реально сжатые на этой машине; записываются только локально.',
        'saver.bytesBefore': 'До',
        'saver.bytesAfter': 'После',
        'saver.bytesSaved': 'Сэкономлено байт',
        'saver.percent': 'Сэкономлено',
        'saver.blocks': 'Блоков сжато',
        'saver.calls': 'Запросов измерено',
        'saver.promptCalls': 'Промптов оптимизировано',
        'saver.noData': 'Ни один запрос пока не измерен. После одного разговора здесь появятся реальные сжатые байты, а не оценка.',
        'saver.report': 'Указано как',
        'saver.saved': 'Сохранено',
        'saver.savedBody': 'Настройки экономии токенов сохранены.',
        'saver.failed': 'Не сохранено',
        'saver.loadFailed': 'Не удалось прочитать настройки экономии токенов',
        'saver.level.off': 'Выключено',
        'saver.level.lite': 'Лайт',
        'saver.level.full': 'Полный',
        'saver.level.ultra': 'Ультра',
        'saver.level.wenyanLite': 'Классика · лайт',
        'saver.level.wenyan': 'Классика',
        'saver.level.wenyanUltra': 'Классика · ультра',
        'routing.title': 'Маршрутизация',
        'routing.sub': 'Объедините несколько моделей в одну цепочку деградации: если звено отказывает, отвечает следующее, а вызывающая сторона по-прежнему видит один id модели.',
        'routing.chains': 'Сохранённые цепочки',
        'routing.chainsHint': 'Цепочки хранятся в порядке добавления; цепочка, ссылающаяся на недоступную сейчас модель, сохраняется как есть и снова заработает сама, когда канал вернётся.',
        'routing.empty': 'Цепочек деградации пока нет',
        'routing.emptyHint': 'Цепочка — это виртуальная модель: выберите её в списке моделей, и запрос по очереди переберёт все реальные модели цепочки. Заведите её, чтобы перекрыть часы, когда канал недоступен.',
        'routing.newChain': 'Новая цепочка',
        'routing.auto': 'Автоподбор',
        'routing.autoHint': 'Составить черновик с учётом доступности, поддержки изображений, рассуждений и размера контекста. Применится после сохранения.',
        'routing.autoEmpty': 'Нужны две доступные модели из включённых аккаунтов.',
        'routing.smartHint': 'Приоритет у стабильных моделей с ближайшим сбросом квоты. Первый выбор сохраняется на заданное число ходов, кроме паузы или исчерпания квоты.',
        'routing.name': 'Название',
        'routing.namePlaceholder': 'напр. сначала бесплатная, потом платная',
        'routing.strategy': 'Стратегия',
        'routing.strategy.fallback': 'Деградация',
        'routing.strategy.roundRobin': 'Круговой обход',
        'routing.strategy.smart': 'Умный выбор',
        'routing.strategy.usage': 'Наименее используемая',
        'routing.strategy.pace': 'Темп недельной квоты',
        'routing.stickyLimit': 'Число ходов подряд',
        'routing.stickyHint': 'Сколько запросов подряд обслуживает одна модель, прежде чем ротация перейдёт дальше.',
        'routing.members': 'Участники (по порядку)',
        'routing.addMember': 'Добавить участника',
        'routing.memberEmpty': 'Участников пока нет — нажмите «Добавить участника», чтобы выбрать из списка моделей.',
        'routing.moveUp': 'Вверх',
        'routing.moveDown': 'Вниз',
        'routing.removeMember': 'Убрать',
        'routing.pickModel': 'Выберите модель',
        'routing.searchModel': 'Поиск по id или названию модели',
        'routing.noModel': 'Нет подходящих моделей.',
        'routing.usable': 'Доступна',
        'routing.notUsable': 'Сохранена, временно недоступна',
        'routing.missing': 'Участники вне списка моделей: {ids}',
        'routing.notUsableWhy': 'Цепочка хранится как есть и не переписывается из-за того, что канал сегодня закрыт; она снова заработает сама, когда эти id появятся в списке моделей. Если id содержит опечатку, отредактируйте цепочку и исправьте её.',
        'routing.resolved': 'Разрешается в',
        'routing.memberCount': '{n} участников',
        'routing.save': 'Сохранить цепочку',
        'routing.saved': 'Сохранено',
        'routing.savedBody': 'Цепочка сохранена.',
        'routing.failed': 'Не сохранено',
        'routing.loadFailed': 'Не удалось прочитать настройки цепочек',
        'routing.ioExport': 'Экспорт JSON',
        'routing.ioImport': 'Импорт JSON',
        'routing.ioNote': 'В JSON цепочек только определения цепочек — ни аккаунтов, ни секретов, ни других настроек. Импорт добавит цепочки, сохранив текущие; после импорта проверьте итоговые модели в списке.',
        'routing.ioInvalid': 'Импорт невозможен: файл не является корректным JSON цепочек или не совпадает по структуре.',
        'routing.ioTooBig': 'JSON цепочек больше 2 МиБ и не был импортирован.',
        'routing.ioExported': 'Скачивание JSON цепочек началось.',
        'routing.ioImported': 'Импортировано цепочек: {n}.',
        'routing.ioConfirm': 'Добавить цепочки: {n}? Текущие цепочки сохранятся. Аккаунты, секреты и другие настройки не изменятся.',
        'routing.ioConflict': 'Цепочка с таким названием или ID уже существует. Измените файл и повторите импорт.',
        'routing.ioExportFailed': 'Не удалось экспортировать JSON цепочек.',
        'routing.ioImportFailed': 'Не удалось импортировать цепочки: {reason}',
        'routing.cancel': 'Отмена',
        'routing.edit': 'Изменить',
        'routing.delete': 'Удалить',
        'routing.deleteConfirm': 'Подтвердить удаление',
        'routing.deleteWarn': 'После удаления этот id модели сразу исчезнет из списка моделей; клиент, который ещё ссылается на него, получит 404.',
        'routing.enabled': 'Включено',
        'routing.channel.free': 'Бесплатный канал',
        'routing.channel.eac': 'EAC сооплата',
        'routing.channel.kilo': 'Kilo',
        'routing.channel.aggregate': 'Агрегатор',
        'routing.channel.combo': 'Цепочка',
        'gw.clientsTitle': 'Подключить клиент',
        'gw.clientsHint': 'Как порт переадресации бесплатного канала (включается в разделе «Локальная переадресация» на странице бесплатных моделей) подключается к каждому клиенту: адреса и ключи ниже сгенерированы по фактически занятому порту и реальному ключу.',
        'gw.clientsOff': 'Порт переадресации выключен',
        'gw.clientsOffHint': 'Сначала включите его в разделе «Локальная переадресация» на странице бесплатных моделей — только тогда здесь появятся рабочий адрес и рецепты.',
        'gw.clientsModels': '{n} доступных моделей',
        'guide.copyModelId': 'Копировать ID модели',
        'guide.openModels': 'Открыть список моделей',
        'guide.showMore': 'Показать ещё',
        'guide.showing': 'Показано {shown} из {total}',
        'guide.title': 'Выбор по задаче',
        'guide.sub': 'Кандидаты по возможностям каталога и локальным замерам, без рейтинга качества кода или творчества.',
        'guide.code': 'Программирование',
        'guide.creative': '3D-анимация / творческий код',
        'guide.document': 'Длинные документы',
        'guide.images': 'Понимание изображений',
        'guide.task': 'Выберите шаблон задачи',
        'guide.filters': 'Совместные фильтры',
        'guide.availability': 'Доступность',
        'guide.routable': 'Есть маршрут',
        'guide.vision': 'Ввод изображений',
        'guide.reasoning': 'Рассуждение',
        'guide.minContext': 'Минимальный контекст (токены)',
        'guide.minOutput': 'Минимальный лимит ответа (токены)',
        'guide.all': 'Любой',
        'guide.yes': 'Поддерживается',
        'guide.no': 'Не поддерживается',
        'guide.unknown': 'Неизвестно',
        'guide.available': 'Проверено: доступна',
        'guide.listed': 'Есть в каталоге, не проверена',
        'guide.unprobed': 'Не проверена',
        'guide.unavailable': 'Недоступна',
        'guide.throttled': 'Ограничена частота',
        'guide.region': 'Ограничение региона',
        'guide.transport': 'Локальный транспорт не готов',
        'guide.manual': 'Локальная ручная проверка',
        'guide.probe': 'Локальная автопроверка',
        'guide.passive': 'Локальный запрос к модели',
        'guide.listing': 'Каталог канала',
        'guide.channel': 'Канал',
        'guide.context': 'Окно контекста',
        'guide.output': 'Максимум ответа',
        'guide.source': 'Источник доступности',
        'guide.ttft': 'Локальное время до токена',
        'guide.measuredAt': 'Время замера',
        'guide.sample': 'Образец ответа проверки',
        'guide.cost': 'Стоимость',
        'guide.refresh': 'Обновить каталог',
        'guide.retry': 'Повторить',
        'guide.clear': 'Сбросить фильтры',
        'guide.compare': 'Сравнить кандидатов',
        'guide.addCompare': 'Добавить к сравнению',
        'guide.remove': 'Убрать из сравнения',
        'guide.close': 'Закрыть сравнение',
        'guide.compareNote': 'Сравнение до трёх кандидатов. Лимиты и задержки не являются оценкой качества задачи.',
        'guide.fact': 'Факты каталога и замеров',
        'guide.order': 'Сначала доступные проверенные модели с маршрутом. Внутри состояния известный локальный TTFT выше неизвестного, затем учитываются время первого токена, контекст и ответ. Пороги можно менять: это не тест качества. Каталог не гарантирует успешный вызов; TTFT зависит от компьютера, сети и запроса.',
        'guide.results': 'Найдено {n}; показано до трёх кандидатов',
        'guide.loading': 'Чтение каталога…',
        'guide.failed': 'Обновление не удалось. Предыдущие результаты сохранены.',
        'guide.empty': 'Подходящих моделей нет. Сбросьте фильтры или измените требования к лимитам и возможностям.',
        'guide.reasonVision': 'Принимает изображения',
        'guide.reasonReasoning': 'Рассуждение указано в каталоге',
        'guide.reasonContext': 'Контекст ≥ {n}',
        'guide.reasonOutput': 'Максимум ответа ≥ {n}',
        'guide.reasonRoutable': 'Есть маршрут в текущем каталоге',
        'guide.reasonFacts': 'Соответствует фильтрам',
        'guide.prompt': 'Шаблон запроса для задачи',
        'guide.copy': 'Копировать запрос',
        'guide.copied': 'Скопировано',
        'guide.copyFailed': 'Не удалось скопировать. Выделите текст и скопируйте вручную.',
        'guide.creativeNote': 'Результат — код или скрипт для запуска и рендера в Three.js, Blender и подобных средах. Прямое создание видео не обещается.',
        'guide.promptCode': 'Помоги реализовать задачу: [цель и язык/фреймворк]. Сначала укажи допущения и недостающие сведения, затем минимальный рабочий код, структуру файлов, команды запуска и проверки. Сохрани существующие интерфейсы и не выдумывай результаты выполнения. Требования: [вставьте требования и код].',
        'guide.promptCreative': 'Напиши рабочий скрипт [Three.js / Blender Python] для анимации песни ABC: шар катится по пути от A до Z и при касании каждой буквы запускает разлетающиеся частицы. Дай настраиваемую шкалу ритма. Укажи версии, зависимости, координаты и правила столкновений, затем полный код, запуск/рендер и критерии проверки. Аудио предоставлю я; без него используй настраиваемый ритм, не выдумывай музыкальные файлы. Результат — код/скрипт, без заявления о готовом видео.',
        'guide.promptDocument': 'Проанализируй длинный документ: [текст]. Дай структуру и основные тезисы, затем ответь: [вопросы]. Цитируй оригинал с разделами. Недостающие сведения пометь как неизвестные, не выдумывай цитаты. Укажи полноту ввода и необходимые дополнения.',
        'guide.promptVision': 'Проанализируй изображение и ответь: [вопрос]. Сначала видимые факты, затем отдельно выводы и неопределённости. Нечитаемый текст не угадывай. Код и инструкции должны опираться на действительно видимое содержимое.',
      },
    }
    // ── styles ────────────────────────────────────────────────────────────────
    // Two theme variables are not defined by every shell — measured in the web
    // shell this plugin ships against, `--dsw-alias-state-warning-primary` and
    // `--dsw-alias-label-on-accent` resolve to nothing. A declaration whose
    // var() is invalid at computed-value time is dropped *whole*, so without a
    // fallback every warning-coloured surface disappears: the pool tank's water
    // (level "busy") rendered as an empty box, the region-limited badge lost its
    // colour, callouts lost their border. Every use of those two names carries a
    // fallback for exactly that reason.
    const CSS = `
/* ═══════════════════════════════════════════════════════════════════════
   Wb-DeepSeek — visual system
   统一令牌：所有色值取自宿主 --dsw-alias-* 变量，昼夜由宿主切换。
   层级约定：layer-3 凹槽/页面底 · layer-2 面板 · layer-1 浮起元素。
   动效约定：transform/opacity 优先；常规 150–300ms、覆盖层 300–400ms。
   ═══════════════════════════════════════════════════════════════════════ */
.wbd_root{--ease-instrument:cubic-bezier(.16,1,.3,1);--ease-settle:cubic-bezier(.34,1.4,.4,1);--gap:14px;display:flex;flex-direction:column;gap:calc(var(--gap)*1.4);max-width:1080px;font-size:13px;line-height:1.55;color:var(--dsw-alias-label-primary);-webkit-font-smoothing:antialiased}
.wbd_root::before{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.022;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
.wbd_root>*{position:relative;z-index:1}
.wbd_root *{box-sizing:border-box}
.wbd_root ::-webkit-scrollbar{width:10px;height:10px}
.wbd_root ::-webkit-scrollbar-track{background:transparent}
.wbd_root ::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 32%,transparent);border-radius:99px;border:2.5px solid transparent;background-clip:padding-box}
.wbd_root ::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 52%,transparent);background-clip:padding-box;border:2.5px solid transparent}
.wbd_root{scrollbar-width:thin;scrollbar-color:color-mix(in srgb,var(--dsw-alias-label-tertiary) 32%,transparent) transparent}

.wbd_root ::selection{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,transparent)}
/* ── 键盘可达性：只给键盘聚焦画聚焦环，鼠标点击不出现 ─────────────────── */
.wbd_root :focus-visible{outline:2px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 78%,transparent);outline-offset:2px;box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 13%,transparent)}
/* ══ 页头 hero ═════════════════════════════════════════════════════════ */
.wbd_hero{position:relative;display:flex;flex-direction:column;gap:14px;padding:22px 24px;border-radius:20px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 78%,transparent);background:linear-gradient(165deg,color-mix(in srgb,var(--dsw-alias-bg-layer-3) 88%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-1) 82%,transparent));overflow:hidden}
.wbd_hero::before{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(120% 150% at 12% -20%,color-mix(in srgb,var(--dsw-alias-state-business-primary) 13%,transparent),transparent 58%),radial-gradient(90% 120% at 88% 130%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 7%,transparent),transparent 60%)}
.wbd_hero>*{position:relative}
.wbd_pagehead{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap}
.wbd_pagetitle{display:flex;flex-direction:column;gap:6px;min-width:0}
.wbd_pagetitle h2{margin:0;font-size:23px;font-weight:760;letter-spacing:-.6px;line-height:1.2;background:linear-gradient(120deg,var(--dsw-alias-label-primary) 20%,color-mix(in srgb,var(--dsw-alias-label-primary) 55%,var(--dsw-alias-state-business-primary)));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.wbd_pagesub{margin:0;font-size:12.5px;color:var(--dsw-alias-label-secondary);max-width:70ch}
.wbd_pagehead .wbd_pills{margin-left:auto}
.wbd_pills{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.wbd_pill{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 78%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap;transition:border-color .16s ease,color .16s ease}
.wbd_pill.strong{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
.wbd_dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-label-tertiary);flex:none}
@keyframes wbd-dot-breathe{0%,100%{opacity:1}50%{opacity:.55}}
.wbd_dot.ok{background:var(--dsw-alias-state-success-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent);animation:wbd-dot-breathe 2.6s ease-in-out infinite}
.wbd_dot.warn{background:var(--dsw-alias-state-warning-primary,#f0a441);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 18%,transparent)}
.wbd_dot.err{background:var(--dsw-alias-state-error-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-error-primary) 18%,transparent)}
/* ══ 区块与分节 ════════════════════════════════════════════════════════ */
.wbd_sec{display:flex;flex-direction:column;gap:10px}
.wbd_sechead{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;padding-bottom:6px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.wbd_sec_title{font-size:14px;font-weight:680;letter-spacing:-.2px}
.wbd_sec_hint{font-size:11.5px;color:var(--dsw-alias-label-tertiary);margin-left:auto}
.wbd_grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(252px,1fr));gap:10px;align-items:start}
/* ══ 卡片（双层 bezel：hairline 边框 + 顶部内高光 + 柔和外阴影） ═══════ */
.wbd_card{position:relative;display:flex;flex-direction:column;gap:8px;padding:12px 13px;border-radius:13px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 80%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 6%),0 1px 2px color-mix(in srgb,var(--dsw-alias-state-business-primary) 7%,transparent),0 3px 10px color-mix(in srgb,var(--dsw-alias-state-business-primary) 4%,transparent);transition:transform .2s cubic-bezier(.32,.72,0,1),box-shadow .24s ease,border-color .18s ease}
.wbd_card:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 66%,var(--dsw-alias-border-l2));box-shadow:inset 0 1px 0 rgb(255 255 255 / 9%),0 16px 34px color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,transparent)}
.wbd_card.dim{opacity:.68}
.wbd_cardhead{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.wbd_cardname{font-size:13.5px;font-weight:650;letter-spacing:-.1px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbd_badge{margin-left:auto;font-size:10.5px;font-weight:600;padding:2px 8px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 60%,transparent);white-space:nowrap}
.wbd_badge.available{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent)}
.wbd_badge.region-blocked{color:var(--dsw-alias-state-warning-primary,#f0a441);border-color:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 10%,transparent)}
.wbd_badge.throttled,.wbd_badge.unavailable{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
.wbd_badge.unknown{color:var(--dsw-alias-label-tertiary)}
.wbd_id{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbd_tags{display:flex;gap:5px;flex-wrap:wrap}
.wbd_tag{font-size:10.5px;padding:2px 8px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 70%,transparent);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary)}
/* 能力标签：与上面的规格标签分开一行，颜色更实一点，表示「擅长什么」而不是「多大」 */
.wbd_captags{align-items:center;margin-top:2px}
.wbd_caplabel{font-size:10px;font-weight:600;color:var(--dsw-alias-label-tertiary);letter-spacing:.3px}
.wbd_tag.cap{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 38%,transparent);color:var(--dsw-alias-state-business-primary);font-weight:600}
.wbd_tag.cap.fast{background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 12%,transparent);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 38%,transparent);color:var(--dsw-alias-state-success-primary)}
.wbd_chantag{font-size:10px;font-weight:650;padding:2px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 50%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent);color:var(--dsw-alias-state-business-primary);white-space:nowrap}
/* ══ 新品/热门徽标与高速标签（置顶的 opencode 免费模型） ═════════════════ */
.wbd_newtag{flex:none;font-size:9.5px;font-weight:750;letter-spacing:.4px;padding:2px 7px;border-radius:999px;color:#fff;background:var(--dsw-alias-state-error-primary);box-shadow:0 1px 4px color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent);white-space:nowrap;text-transform:uppercase}
.wbd_hottag{flex:none;font-size:10px;font-weight:700;line-height:1;padding:2px 6px;border-radius:999px;color:#fff;background:var(--dsw-alias-state-error-primary);box-shadow:0 1px 4px color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent);white-space:nowrap}
.wbd_tag.fast{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);font-weight:650}
.wbd_card.pinned{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 42%,var(--dsw-alias-border-l2));box-shadow:inset 0 1px 0 rgb(255 255 255 / 6%),0 2px 6px color-mix(in srgb,var(--dsw-alias-state-error-primary) 14%,transparent),0 6px 18px color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent)}
.wbd_card.pinned:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 62%,var(--dsw-alias-border-l2))}
.wbd_metrics{display:flex;gap:12px;font-size:11px;color:var(--dsw-alias-label-tertiary);flex-wrap:wrap}
.wbd_metrics b{color:var(--dsw-alias-label-secondary);font-weight:600;font-variant-numeric:tabular-nums}
/* ══ 性能条（复刻站点模型广场：成功率柱 + 延迟 + 吞吐 + 详情） ═════════ */
/* The site's strip is designed for a 317px card; the roster's grid is 252px.
   Two rows here rather than one: the three metrics keep the site's own gaps and
   type sizes, and the 详情 button drops beneath them instead of crushing the
   numbers it sits beside. */
/* The strip has to survive the roster's 252px card, where three metric columns
   plus a button cannot share one line: the numbers would either spill past the
   border or collapse to "1…". So it wraps into two clean rows — the status
   column (label + 24-tick bar) with the 详情 button on the first, latency and
   throughput side by side on the second. At the site's own 317px and wider the
   status column and both figures still fit one line, and the wrap never fires. */
.wbd_perf{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;width:100%;min-width:0;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1)}
.wbd_perfstats{display:flex;flex-wrap:wrap;align-items:flex-start;gap:8px 14px;flex:1 1 auto;min-width:0;margin:0;font-size:12px;font-variant-numeric:tabular-nums}
.wbd_perfcol{min-width:0}
/* The status column always owns its row, so the bar is never cut in half. */
.wbd_perfcol.status{width:96px;flex:0 0 100%}
/* The two figures then share the next row, each with room for a full reading
   (a value like 119.1t/s needs about 48px). */
.wbd_perfcol.value{flex:1 1 60px;min-width:52px}
.wbd_perflabel{display:flex;align-items:center;justify-content:space-between;gap:4px;margin:0;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;min-width:0}
.wbd_perfnum{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;color:var(--dsw-alias-label-secondary)}
.wbd_perflabel .wbd_perfnum{font-size:11px}
/* A figure that still does not fit is clipped, never allowed to run past the
   card's edge: an ellipsis reads as "too narrow here", a number hanging outside
   the border reads as a broken layout. */
.wbd_perfnum.wide{display:block;margin-top:4px;font-size:12px;line-height:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dsw-alias-label-primary)}
.wbd_perfbars{display:flex;align-items:center;gap:1px;height:12px;width:96px;max-width:100%;margin:4px 0 0;overflow:hidden}
/* Each tick keeps the site's 3px at full width and shrinks proportionally when
   the column is narrower — the bar must never widen the card it sits in. */
.wbd_perfbar{flex:0 1 3px;min-width:0;height:100%;border-radius:2px;background:var(--dsw-alias-border-l1)}
.wbd_perfbar.good{background:#34d399}
.wbd_perfbar.fair{background:#f59e0b}
.wbd_perfbar.poor{background:#ef4444}
.wbd_perfbar.none{background:color-mix(in srgb,var(--dsw-alias-border-l1) 70%,transparent)}
.wbd_perfmore{display:inline-flex;align-items:center;gap:4px;flex:none;height:26px;padding:0 10px;border-radius:13px;border:1px solid var(--dsw-alias-border-l1);background:transparent;font:inherit;font-size:12px;font-weight:500;color:var(--dsw-alias-label-primary);cursor:pointer;transition:background .15s ease,border-color .15s ease;margin-left:auto}
.wbd_perfmore:hover{background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 70%,transparent);border-color:var(--dsw-alias-border-l2)}
.wbd_perfchev{font-size:9px;color:var(--dsw-alias-label-tertiary);line-height:1}
.wbd_perfnote{flex-basis:100%;margin:0;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
/* ══ 趋势图（详情展开：延迟趋势 + 可用率，站点同款） ═══════════════════ */
.wbd_charts{flex-basis:100%;display:flex;flex-direction:column;gap:12px;margin-top:2px}
.wbd_chartblock{display:flex;flex-direction:column;gap:4px}
.wbd_charthead{display:flex;flex-direction:column;gap:1px}
.wbd_charttitle{font-size:11.5px;font-weight:600;color:var(--dsw-alias-label-secondary)}
.wbd_chartsub{font-size:10.5px;color:var(--dsw-alias-label-tertiary)}
.wbd_chart{width:100%;height:auto;display:block;overflow:visible}
.wbd_chartgrid{stroke:var(--dsw-alias-border-l1);stroke-width:.6}
.wbd_chartaxis{font-size:6.4px;fill:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.wbd_chartdot{stroke:#fff;stroke-width:.6}
.wbd_note{font-size:11px;color:var(--dsw-alias-label-tertiary);line-height:1.5}
/* ══ 面板 ══════════════════════════════════════════════════════════════ */
.wbd_panel{padding:16px;border-radius:16px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 82%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 5%),0 2px 6px rgb(0 0 0 / 4%);display:flex;flex-direction:column;gap:12px}
.wbd_paneltitle{font-size:12px;font-weight:680;letter-spacing:.2px;color:var(--dsw-alias-label-secondary);display:flex;align-items:center;gap:8px}
.wbd_paneltitle .wbd_sec_hint{font-weight:400;letter-spacing:0}
.wbd_row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
/* ══ 请求热度图 ════════════════════════════════════════════════════════ */
.wbd_heat{display:grid;grid-auto-flow:column;grid-auto-columns:12px;grid-template-rows:repeat(7,12px);justify-content:start;gap:2px;overflow-x:auto;padding:2px 0 6px}
.wbd_cell{width:12px;height:12px;border-radius:3.5px;background:var(--dsw-alias-bg-layer-1);outline:1px solid var(--dsw-alias-border-l1);outline-offset:-1px;transition:transform .14s ease,background .3s ease}
.wbd_cell:hover{transform:scale(1.25)}
.wbd_cell.l1{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,transparent);outline-color:transparent}
.wbd_cell.l2{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent);outline-color:transparent}
.wbd_cell.l3{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 68%,transparent);outline-color:transparent}
.wbd_cell.l4{background:var(--dsw-alias-state-business-primary);outline-color:transparent}
.wbd_scale{display:flex;align-items:center;gap:4px;font-size:10.5px;color:var(--dsw-alias-label-tertiary);margin-left:auto}
.wbd_scale .wbd_cell{width:10px;height:10px}
/* ══ 分段选择器 ════════════════════════════════════════════════════════ */
.wbd_seg{display:inline-flex;padding:3px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);gap:2px;box-shadow:inset 0 1px 2px rgb(0 0 0 / 5%)}
.wbd_seg button{border:0;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;font-weight:550;padding:3px 11px;border-radius:8px;cursor:pointer;transition:color .16s ease,background .16s ease,box-shadow .16s ease}
.wbd_seg button:hover{color:var(--dsw-alias-label-primary)}
.wbd_seg button[aria-pressed="true"]{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);box-shadow:0 1px 3px rgb(0 0 0 / 12%),inset 0 1px 0 rgb(255 255 255 / 6%)}
.wbd_svg{display:block;width:100%;height:auto;overflow:visible}
/* ══ 筛选 chips ════════════════════════════════════════════════════════ */
.wbd_chips{display:flex;gap:6px;flex-wrap:wrap}
.wbd_chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;padding:3px 10px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent);cursor:pointer;color:var(--dsw-alias-label-secondary);transition:border-color .16s ease,color .16s ease,background .16s ease}
.wbd_chip:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2)}
.wbd_chip[aria-pressed="true"]{border-color:color-mix(in srgb,currentColor 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 70%,transparent)}
.wbd_swatch{width:8px;height:8px;border-radius:3px;flex:none}
/* ══ 数据表格 ══════════════════════════════════════════════════════════ */
.wbd_table{width:100%;min-width:760px;border-collapse:collapse;font-size:11.5px}
.wbd_tablewrap{overflow-x:auto;max-width:100%}
.wbd_table th{text-align:left;font-weight:560;font-size:10.5px;letter-spacing:.4px;text-transform:uppercase;color:var(--dsw-alias-label-tertiary);padding:0 10px 8px;border-bottom:1px solid var(--dsw-alias-border-l1);white-space:nowrap}
.wbd_table td{padding:7px 10px;border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 62%,transparent);font-variant-numeric:tabular-nums}
.wbd_table td:first-child{font-weight:600}
.wbd_table tbody tr{transition:background .15s ease}
.wbd_table tbody tr:hover td{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 5%,transparent)}
.wbd_table tr:last-child td{border-bottom:0}
.wbd_num{text-align:right}
/* ══ 按钮（分层状态） ══════════════════════════════════════════════════ */
.wbd_btn{font:inherit;font-size:12px;font-weight:580;padding:6px 14px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 84%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 5%),0 1px 2px rgb(0 0 0 / 6%);color:var(--dsw-alias-label-primary);cursor:pointer;transition:transform .18s var(--ease-instrument),border-color .2s var(--ease-instrument),background .2s var(--ease-instrument),box-shadow .22s var(--ease-instrument),opacity .16s ease}
.wbd_btn:hover:not(:disabled){border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 62%,var(--dsw-alias-border-l2));background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 7%,var(--dsw-alias-bg-layer-3));transform:translateY(-1px);box-shadow:inset 0 1px 0 rgb(255 255 255 / 7%),0 3px 8px rgb(0 0 0 / 9%)}
.wbd_btn:active:not(:disabled){transform:scale(.985);transition-duration:.1s;box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%)}
.wbd_btn:disabled{opacity:.45;cursor:default;box-shadow:none;transform:none}
.wbd_btn.primary{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 88%,#fff),var(--dsw-alias-state-business-primary));border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 82%,#000);color:var(--dsw-alias-label-on-accent,#fff);box-shadow:inset 0 1px 0 rgb(255 255 255 / 18%),0 2px 8px color-mix(in srgb,var(--dsw-alias-state-business-primary) 32%,transparent)}
.wbd_btn.primary:hover:not(:disabled){background:linear-gradient(180deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 88%,#000));border-color:var(--dsw-alias-state-business-primary);box-shadow:inset 0 1px 0 rgb(255 255 255 / 20%),0 4px 14px color-mix(in srgb,var(--dsw-alias-state-business-primary) 42%,transparent)}
.wbd_btn.ghost{background:transparent;box-shadow:none;border-color:transparent;color:var(--dsw-alias-label-secondary)}
.wbd_btn.ghost:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 80%,transparent);border-color:var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary)}
.wbd_minibtn{font:inherit;font-size:11px;font-weight:540;padding:3px 9px;border-radius:8px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 85%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 70%,transparent);color:var(--dsw-alias-label-secondary);cursor:pointer;transition:transform .12s ease,border-color .16s ease,color .16s ease,background .16s ease,opacity .16s ease}
.wbd_minibtn:hover:not(:disabled){border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 60%,transparent);color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 7%,transparent);transform:translateY(-1px)}
.wbd_minibtn:active:not(:disabled){transform:scale(.96)}
.wbd_minibtn:disabled{opacity:.45;cursor:default;transform:none}
.wbd_minibtn.danger:hover:not(:disabled){border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 60%,transparent);color:var(--dsw-alias-state-error-primary);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 7%,transparent)}
/* ══ 表单 ══════════════════════════════════════════════════════════════ */
.wbd_field{display:flex;flex-direction:column;gap:4px;min-width:120px}
.wbd_field>span{font-size:11px;color:var(--dsw-alias-label-tertiary)}
.wbd_input{font:inherit;font-size:12px;padding:6px 10px;border-radius:9px;border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-1);box-shadow:inset 0 1px 2px rgb(0 0 0 / 5%);color:var(--dsw-alias-label-primary);min-width:0;width:100%;transition:border-color .16s ease,box-shadow .16s ease}
.wbd_input::placeholder{color:var(--dsw-alias-label-tertiary)}
.wbd_input:hover{border-color:color-mix(in srgb,var(--dsw-alias-border-l2) 60%,var(--dsw-alias-label-tertiary))}
.wbd_input:focus{outline:none;border-color:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-business-primary) 20%,transparent)}
/* ══ 开关（spring 滑块） ═══════════════════════════════════════════════ */
.wbd_switch{display:inline-flex;align-items:center;gap:9px;cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;appearance:none;background:transparent;border:0;padding:0;font:inherit;color:inherit}
.wbd_switch i{width:36px;height:20px;border-radius:999px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l2);box-shadow:inset 0 1px 3px rgb(0 0 0 / 8%);position:relative;transition:background .2s ease,border-color .2s ease,box-shadow .2s ease;flex:none}
.wbd_switch:hover i{filter:brightness(1.05)}
.wbd_switch[aria-checked="true"]:hover i{filter:brightness(1.08)}
.wbd_switch i::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:var(--dsw-alias-label-secondary);box-shadow:0 1px 3px rgb(0 0 0 / 22%);transition:transform .26s cubic-bezier(.34,1.3,.64,1),background .2s ease,width .16s ease}
.wbd_switch:active i::after{width:17px}
.wbd_switch[aria-checked="true"] i{background:var(--dsw-alias-state-business-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 85%,#000);box-shadow:inset 0 1px 3px rgb(0 0 0 / 12%)}
.wbd_switch[aria-checked="true"] i::after{transform:translateX(16px);background:#fff}
.wbd_switch[aria-checked="true"]:active i::after{transform:translateX(13px)}
.wbd_switch:focus-visible i{box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-business-primary) 22%,transparent)}
.wbd_mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;padding:7px 10px;border-radius:9px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);overflow-x:auto;white-space:pre;color:var(--dsw-alias-label-secondary)}
/* ══ 提示条 ════════════════════════════════════════════════════════════ */
.wbd_callout{display:flex;gap:9px;padding:10px 12px;border-radius:11px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 9%,transparent);font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-primary)}
.wbd_error{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 9%,transparent)}
/* ══ EAC 网络诊断 ══════════════════════════════════════════════════════ */
.wbd_eacdiag{display:flex;flex-direction:column;gap:10px;min-width:0;padding:10px 12px;border-radius:12px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent)}
.wbd_eacdiagbody{display:flex;flex-direction:column;gap:10px;min-width:0;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1)}
.wbd_eacdiagreadings{display:grid;grid-template-columns:minmax(0,max-content) minmax(0,1fr);gap:6px 12px;align-items:baseline;margin:0;min-width:0}
.wbd_eacdiagreadings dt{font-size:11px;font-weight:600;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.wbd_eacdiagreadings dd{margin:0;min-width:0;font-size:11.5px;line-height:1.5;color:var(--dsw-alias-label-primary);overflow-wrap:anywhere}
/* ══ 小组件统计 ════════════════════════════════════════════════════════ */
.wbd_stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:8px}
.wbd_stat{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 78%,transparent);border:1px solid var(--dsw-alias-border-l1);box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%)}
.wbd_stat b{display:block;font-size:16px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.3px}
.wbd_stat span{font-size:10.5px;color:var(--dsw-alias-label-tertiary)}
/* ══ 公告（首次引导） ══════════════════════════════════════════════════ */
    /* The onboarding slot is mounted inside the shell, but Announcement portals its
       scrim into document.body so third-party sidebar stacking contexts cannot trap
       the fixed overlay. Mask colour, blur and z-index mirror the Modal layer of the
       shell so this reads as first-party. */
.wbd_scrim{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:var(--dsw-alias-bg-mask-1, rgb(0 0 0 / 32%));backdrop-filter:none;-webkit-backdrop-filter:none;animation:wbd-fadein .24s ease}
@keyframes wbd-fadein{from{opacity:0}to{opacity:1}}
.wbd_ann{width:min(620px,92vw);max-height:min(86vh,640px);border-radius:18px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 94%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 8%),0 28px 80px rgb(0 0 0 / 40%);overflow:hidden;display:flex;flex-direction:column;animation:wbd-popin .36s cubic-bezier(.16,1,.3,1)}
@keyframes wbd-popin{from{opacity:0;transform:translateY(16px) scale(.965)}to{opacity:1;transform:none}}
.wbd_annhead{padding:18px 22px 12px;display:flex;flex-direction:column;gap:8px;background:linear-gradient(150deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent),transparent 75%)}
.wbd_anntitle{margin:0;font-size:18px;font-weight:730;letter-spacing:-.4px}
.wbd_annsub{margin:0;font-size:12px;color:var(--dsw-alias-label-tertiary)}
.wbd_steps{display:flex;gap:6px;padding:0 22px 14px}
.wbd_step{height:3px;flex:1;border-radius:99px;background:var(--dsw-alias-border-l2);transition:background .3s ease}
.wbd_step[data-on="true"]{background:var(--dsw-alias-state-business-primary);box-shadow:0 0 6px color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,transparent)}
.wbd_annbody{padding:2px 22px 18px;max-height:min(48vh,420px);overflow:auto;display:flex;flex-direction:column;gap:12px}
.wbd_perfshots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,236px),1fr));align-items:start;gap:12px;flex:none;min-width:0}
.wbd_perfshots img{display:block;width:100%;min-width:0;height:auto;border-radius:10px}
.wbd_annbody h3{margin:0;font-size:13.5px;font-weight:660}
.wbd_annbody p,.wbd_annbody li{font-size:12.5px;line-height:1.72;color:var(--dsw-alias-label-secondary);margin:0}
.wbd_annbody ul{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:5px}
.wbd_annfoot{display:flex;align-items:center;gap:10px;padding:13px 22px;border-top:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent)}
.wbd_annfoot .spacer{margin-left:auto}
.wbd_disclaimersec{display:flex;flex-direction:column;gap:4px;padding-top:10px;border-top:1px solid var(--dsw-alias-border-l1)}
.wbd_disclaimersec:first-of-type{border-top:0;padding-top:0}
.wbd_disclaimersec h3{margin:0;font-size:13px;font-weight:660;color:var(--dsw-alias-label-primary)}
.wbd_disclaimer{width:min(640px,92vw)}
.wbd_shellfoot{display:flex;justify-content:center;padding:6px 0 2px}
.wbd_linkbtn{appearance:none;background:none;border:0;padding:2px 6px;font:inherit;font-size:11.5px;color:var(--dsw-alias-label-tertiary);cursor:pointer;border-radius:6px;text-decoration:underline;text-underline-offset:3px;text-decoration-color:color-mix(in srgb,currentColor 40%,transparent)}
.wbd_linkbtn:hover{color:var(--dsw-alias-label-secondary)}
.wbd_kv{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.wbd_kvc{padding:9px 12px;border-radius:12px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 74%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);display:flex;flex-direction:column;gap:3px}
.wbd_kvc b{font-size:12.5px;font-variant-numeric:tabular-nums}
.wbd_kvc span{font-size:10.5px;color:var(--dsw-alias-label-tertiary)}
.wbd_two{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px}
/* ══ 公告中心 ══════════════════════════════════════════════════════════ */
.wbd_news{display:flex;flex-direction:column;gap:10px}
.wbd_newsitem{display:flex;flex-direction:column;gap:7px;padding:13px 15px;border-radius:13px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 80%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);position:relative;transition:border-color .18s ease,transform .2s cubic-bezier(.32,.72,0,1),box-shadow .22s ease}
.wbd_newsitem:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 rgb(255 255 255 / 7%),0 8px 22px rgb(0 0 0 / 10%)}
.wbd_newsitem.unread{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,transparent)}
.wbd_newsdot{position:absolute;top:14px;right:14px;width:8px;height:8px;border-radius:50%;background:var(--dsw-alias-state-business-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,transparent)}
.wbd_newshead{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-right:16px}
.wbd_newstitle{font-size:13px;font-weight:650;letter-spacing:-.1px}
.wbd_level{font-size:10.5px;font-weight:600;padding:2px 9px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:nowrap}
.wbd_level.info{color:var(--dsw-alias-state-business-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 9%,transparent)}
.wbd_level.update{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent)}
.wbd_level.warn{color:var(--dsw-alias-state-warning-primary,#f0a441);border-color:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 9%,transparent)}
.wbd_level.urgent{color:#fff;background:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 85%,#000)}
.wbd_newsmeta{display:flex;gap:10px;font-size:11px;color:var(--dsw-alias-label-tertiary);flex-wrap:wrap}
.wbd_newsbody{font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.wbd_newsbody p{margin:0 0 6px}
.wbd_newsbody p:last-child{margin-bottom:0}
.wbd_newsbody h1,.wbd_newsbody h2,.wbd_newsbody h3,.wbd_newsbody h4{margin:6px 0 4px;font-size:13px;line-height:1.4}
.wbd_newsbody ul,.wbd_newsbody ol{margin:0;padding-left:18px;display:flex;flex-direction:column;gap:3px}
.wbd_newsbody code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11.5px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:6px;padding:1px 5px}
.wbd_newsbody pre{margin:4px 0;padding:8px 10px;border-radius:10px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);overflow-x:auto}
.wbd_newsbody pre code{background:transparent;border:0;padding:0}
.wbd_newsbody blockquote{margin:4px 0;padding:2px 10px;border-left:3px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,transparent);color:var(--dsw-alias-label-tertiary)}
.wbd_newsbody img{max-width:100%;border-radius:8px}
.wbd_newsbody a{color:var(--dsw-alias-state-business-primary);text-decoration:none}
.wbd_newsbody a:hover{text-decoration:underline}
.wbd_newsbody table{border-collapse:collapse;font-size:12px}
.wbd_newsbody th,.wbd_newsbody td{border:1px solid var(--dsw-alias-border-l1);padding:3px 8px}
.wbd_newsbody hr{border:0;border-top:1px solid var(--dsw-alias-border-l1);margin:8px 0}
.wbd_newsbody mark{background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 30%,transparent);border-radius:2px;padding:0 2px}
.wbd_upgradecards{display:flex;gap:8px;flex-wrap:wrap}
.wbd_update_issue{display:grid;gap:8px;min-width:0;overflow-wrap:anywhere}
.wbd_update_issue summary{cursor:pointer;color:var(--dsw-alias-label-secondary);width:fit-content}
.wbd_update_issue code{display:block;white-space:pre-wrap;padding:6px 0 0;font:11px/1.5 ui-monospace,monospace}
.wbd_update_issue a{width:fit-content;color:var(--dsw-alias-label-primary);text-decoration:underline;text-underline-offset:3px}
.wbd_release{display:grid;gap:8px;min-width:0;padding:14px 16px;border-radius:12px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
.wbd_release summary,.wbd_release a{cursor:pointer;color:var(--dsw-alias-accent-primary);font-weight:500}
.wbd_release details:not([open]) .wbd_hide,.wbd_release details[open] .wbd_show{display:none}
.wbd_upnotes{max-height:220px;overflow:auto;margin-top:10px;overflow-wrap:anywhere;white-space:pre-line;padding:10px 12px;border-radius:10px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1)}
/* ══ 进度条 ════════════════════════════════════════════════════════════ */
.wbd_prog{height:4px;border-radius:99px;background:var(--dsw-alias-bg-layer-1);box-shadow:inset 0 1px 2px rgb(0 0 0 / 6%);overflow:hidden}
.wbd_prog i{display:block;height:100%;width:40%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,transparent),var(--dsw-alias-state-business-primary));animation:wbd-prog-slide 1.1s ease-in-out infinite}
.wbd_prog i{position:relative;overflow:hidden}
.wbd_prog i::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--dsw-alias-bg-layer-1) 60%,transparent) 50%,transparent 70%);transform:translateX(-100%);animation:wbd-prog-shine 1.6s ease-in-out infinite}
@keyframes wbd-prog-shine{0%{transform:translateX(-100%)}60%,100%{transform:translateX(100%)}}
@media(prefers-reduced-motion:no-preference){
 .wbd_root[data-wbd-effects="off"] .wbd_prog[role="progressbar"] i{animation:wbd-prog-slide 1.1s ease-in-out infinite!important}
}
@keyframes wbd-prog-slide{0%{transform:translateX(-100%)}100%{transform:translateX(260%)}}
/* ══ Toast（fixed 到视口，浮在所有层之上） ════════════════════════════ */
.wbd_toasts{position:fixed;right:18px;bottom:18px;z-index:1200;display:flex;flex-direction:column;gap:10px;max-width:min(380px,calc(100vw - 36px));font-family:inherit}
.wbd_toast{position:relative;display:flex;flex-direction:column;gap:6px;padding:12px 14px 12px 16px;border-radius:13px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 94%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:inset 0 1px 0 rgb(255 255 255 / 7%),0 14px 40px rgb(0 0 0 / 26%);font-size:12.5px;line-height:1.5;color:var(--dsw-alias-label-primary);animation:wbd-toast-rise .32s cubic-bezier(.16,1,.3,1);overflow:hidden}
.wbd_toast{transform-origin:bottom right}
.wbd_toast.update{width:min(348px,calc(100vw - 36px));box-sizing:border-box;background:var(--dsw-alias-bg-layer-2)}
.wbd_toast.update summary,.wbd_toast.update>a{cursor:pointer;font-weight:560;color:var(--dsw-alias-accent-primary)}
.wbd_toast.update details .wbd_toastbody{margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l1);max-height:min(40vh,320px);white-space:pre-line}
.wbd_toast[data-wbd-update-toast="true"]{cursor:pointer;border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 30%,var(--dsw-alias-border-l2));transition:border-color .18s ease,box-shadow .22s ease,transform .22s cubic-bezier(.16,1,.3,1)}
.wbd_toast[data-wbd-update-toast="true"]:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 56%,var(--dsw-alias-border-l2));box-shadow:inset 0 1px 0 rgb(255 255 255 / 9%),0 18px 46px color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,rgb(0 0 0 / 22%));transform:translateY(-2px)}
.wbd_toast::before{content:"";position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--dsw-alias-state-business-primary)}
.wbd_toast.warn::before{background:var(--dsw-alias-state-warning-primary,#f0a441)}
.wbd_toast.urgent::before{background:var(--dsw-alias-state-error-primary)}
.wbd_toast.warn{border-color:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 42%,var(--dsw-alias-border-l2))}
/* urgent 弹层的关闭倒计时提示：弱化、右对齐到按钮旁 */
.wbd_holdhint{font-size:11.5px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.wbd_toast.urgent{border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 42%,var(--dsw-alias-border-l2))}
.wbd_toast .wbd_toasttitle{font-weight:660;font-size:12.5px;display:flex;align-items:center;gap:7px}
.wbd_toast .wbd_toastbody{color:var(--dsw-alias-label-secondary);max-height:180px;overflow:auto;overflow-wrap:anywhere}
.wbd_toast .wbd_toastbody p{margin:0 0 5px}
.wbd_toast .wbd_toastbody p:last-child{margin-bottom:0}
.wbd_toast .wbd_toastbody img{max-width:100%}
.wbd_toastactions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.wbd_toastclose{margin-left:auto;background:transparent;border:0;color:var(--dsw-alias-label-tertiary);cursor:pointer;font:inherit;font-size:13px;padding:0 2px;transition:color .14s ease}
.wbd_toastclose:hover{color:var(--dsw-alias-label-primary)}
@keyframes wbd-toast-rise{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:none}}
/* ══ 模态 ══════════════════════════════════════════════════════════════ */
.wbd_modal{width:min(520px,92vw);max-height:min(80vh,600px);border-radius:18px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 95%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 8%),0 28px 80px rgb(0 0 0 / 42%);display:flex;flex-direction:column;overflow:hidden;animation:wbd-popin .34s cubic-bezier(.16,1,.3,1)}
.wbd_modalhead{padding:17px 20px 11px;display:flex;align-items:center;gap:10px;font-size:15px;font-weight:720;letter-spacing:-.2px}
.wbd_modalbody{padding:4px 20px 16px;overflow:auto;font-size:12.5px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.wbd_modalbody p{margin:0 0 6px}
.wbd_modalfoot{display:flex;justify-content:flex-end;gap:8px;padding:12px 20px;border-top:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent)}
/* ══ 更新弹窗（版本提示、更新说明、稍后/永不提醒） ═══════════════════════ */
.wbd_scrim[data-wbd-update-prompt="true"]{
  z-index:1300;
  padding:20px;
  background:
    radial-gradient(46% 42% at 50% 18%,color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 16%,transparent),transparent 72%),
    rgb(3 6 12 / 64%);
  backdrop-filter:blur(8px);
  -webkit-backdrop-filter:blur(8px);
  animation:wbd-update-scrim .26s ease both;
}
@keyframes wbd-update-scrim{from{opacity:0}to{opacity:1}}
.wbd_updateprompt{
  position:relative;
  isolation:isolate;
  display:flex;
  flex-direction:column;
  width:min(660px,calc(100vw - 32px));
  max-height:min(88dvh,760px);
  border-radius:24px;
  border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 28%,var(--dsw-alias-border-l2,rgb(255 255 255 / 16%)));
  background:linear-gradient(158deg,color-mix(in srgb,var(--dsw-alias-bg-layer-2,#202124) 97%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-1,#18191a) 99%,transparent));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 10%),inset 0 0 0 1px rgb(255 255 255 / 3%),0 34px 96px rgb(0 0 0 / 50%),0 0 70px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 14%,transparent);
  overflow:hidden;
  animation:wbd-update-modal .48s cubic-bezier(.16,1,.3,1) both;
}
@keyframes wbd-update-modal{
  0%{opacity:0;transform:translateY(22px) scale(.94)}
  62%{opacity:1;transform:translateY(-2px) scale(1.006)}
  100%{opacity:1;transform:none}
}
.wbd_updateprompt_glow{
  position:absolute;
  inset:-36% -12% auto;
  height:270px;
  z-index:0;
  pointer-events:none;
  background:
    radial-gradient(38% 60% at 18% 24%,color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 28%,transparent),transparent 72%),
    radial-gradient(34% 56% at 82% 8%,color-mix(in srgb,var(--dsw-alias-state-success-primary,#3ecf9a) 18%,transparent),transparent 74%);
  filter:blur(10px);
  animation:wbd-update-aurora 12s ease-in-out infinite alternate;
}
.wbd_updateprompt>:not(.wbd_updateprompt_glow){position:relative;z-index:1}
@keyframes wbd-update-aurora{
  from{transform:translate3d(-2%,-1%,0) scale(1)}
  to{transform:translate3d(2%,2%,0) scale(1.09)}
}
.wbd_updateprompt_head{position:relative;display:flex;align-items:flex-start;gap:14px;padding:22px 24px 16px}
.wbd_updateprompt_mark{
  display:grid;
  place-items:center;
  flex:none;
  width:46px;
  height:46px;
  border-radius:15px;
  font-size:20px;
  font-weight:800;
  line-height:1;
  color:var(--dsw-alias-label-on-accent,#fff);
  background:linear-gradient(145deg,color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 92%,#fff),color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 62%,#10131a));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 28%),0 10px 26px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 36%,transparent);
  animation:wbd-update-mark 1s cubic-bezier(.16,1,.3,1) both .1s;
}
@keyframes wbd-update-mark{
  0%{opacity:0;transform:scale(.72) rotate(-8deg)}
  100%{opacity:1;transform:none}
}
.wbd_updateprompt_heading{display:flex;flex-direction:column;gap:4px;flex:1;min-width:0}
.wbd_updateprompt_eyebrow{
  font-size:10px;
  line-height:1.2;
  font-weight:700;
  letter-spacing:.16em;
  text-transform:uppercase;
  color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 72%,var(--dsw-alias-label-tertiary,#8a8e99));
}
.wbd_updateprompt_title{margin:0;font-size:20px;line-height:1.25;font-weight:760;letter-spacing:-.4px;color:var(--dsw-alias-label-primary,#f5f6f8);overflow-wrap:anywhere}
.wbd_updateprompt_sub{margin:0;font-size:12.5px;line-height:1.55;color:var(--dsw-alias-label-secondary,#b7bac2);text-wrap:pretty}
.wbd_updateprompt_close{
  flex:none;
  width:34px;
  height:34px;
  padding:0;
  border-radius:11px;
  border:1px solid transparent;
  background:transparent;
  color:var(--dsw-alias-label-tertiary,#8a8e99);
  font:inherit;
  font-size:15px;
  line-height:1;
  cursor:pointer;
  transition:background .18s ease,border-color .18s ease,color .18s ease,transform .22s cubic-bezier(.34,1.4,.4,1);
}
.wbd_updateprompt_close:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-bg-layer-3,#2a2b2e) 84%,transparent);border-color:var(--dsw-alias-border-l1,rgb(255 255 255 / 10%));color:var(--dsw-alias-label-primary,#f5f6f8);transform:rotate(5deg)}
.wbd_updateprompt_close:disabled{opacity:.34;cursor:default}
.wbd_updateprompt_versions{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;padding:0 24px 16px}
.wbd_updateprompt_version{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:10px;
  min-width:0;
  padding:11px 14px;
  border-radius:14px;
  border:1px solid var(--dsw-alias-border-l1,rgb(255 255 255 / 10%));
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-1,#18191a) 70%,transparent);
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);
  animation:wbd-update-rise .44s cubic-bezier(.16,1,.3,1) both .12s;
}
.wbd_updateprompt_version.wbd_updateprompt_latest{
  border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 48%,var(--dsw-alias-border-l2,rgb(255 255 255 / 16%)));
  background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 16%,var(--dsw-alias-bg-layer-2,#202124)),color-mix(in srgb,var(--dsw-alias-state-success-primary,#3ecf9a) 8%,var(--dsw-alias-bg-layer-1,#18191a)));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 8%),0 0 26px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 14%,transparent);
  animation-delay:.2s;
}
.wbd_updateprompt_vlabel{font-size:10.5px;font-weight:650;letter-spacing:.03em;color:var(--dsw-alias-label-tertiary,#8a8e99);white-space:nowrap}
.wbd_updateprompt_vvalue{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:16px;font-weight:700;letter-spacing:-.2px;color:var(--dsw-alias-label-primary,#f5f6f8);font-variant-numeric:tabular-nums;white-space:nowrap}
.wbd_updateprompt_newdot{
  flex:none;
  padding:3px 6px;
  border-radius:999px;
  font-size:9px;
  line-height:1;
  font-weight:800;
  letter-spacing:.08em;
  color:var(--dsw-alias-label-on-accent,#fff);
  background:linear-gradient(135deg,var(--dsw-alias-state-business-primary,#5b8cff),color-mix(in srgb,var(--dsw-alias-state-success-primary,#3ecf9a) 52%,var(--dsw-alias-state-business-primary,#5b8cff)));
  box-shadow:0 4px 12px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 32%,transparent);
}
.wbd_updateprompt_arrow{
  font-size:17px;
  font-weight:700;
  color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 76%,var(--dsw-alias-label-tertiary,#8a8e99));
  animation:wbd-update-arrow 2.2s ease-in-out infinite;
}
@keyframes wbd-update-arrow{
  0%,100%{transform:translateX(-2px);opacity:.68}
  50%{transform:translateX(2px);opacity:1}
}
.wbd_updateprompt_body{display:flex;flex-direction:column;gap:10px;flex:1 1 auto;min-height:0;padding:0 24px 18px;overflow:auto;overscroll-behavior:contain}
.wbd_updateprompt_noteshead{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap}
.wbd_updateprompt_notes_title{margin:0;font-size:13px;line-height:1.4;font-weight:680;color:var(--dsw-alias-label-primary,#f5f6f8)}
.wbd_updateprompt_notesmeta{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:10.5px;line-height:1.4;color:var(--dsw-alias-label-tertiary,#8a8e99)}
.wbd_updateprompt_source{display:inline-flex;align-items:center;gap:5px}
.wbd_updateprompt_source::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-success-primary,#3ecf9a);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary,#3ecf9a) 16%,transparent)}
.wbd_updateprompt_release{color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 84%,var(--dsw-alias-label-primary,#f5f6f8));font-weight:600;text-decoration:none}
.wbd_updateprompt_release:hover{text-decoration:underline}
.wbd_updateprompt_notes{
  max-height:min(34dvh,300px);
  padding:14px 16px;
  border-radius:15px;
  border:1px solid var(--dsw-alias-border-l1,rgb(255 255 255 / 10%));
  background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-bg-layer-1,#18191a) 88%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-1,#18191a) 66%,transparent));
  overflow:auto;
  overscroll-behavior:contain;
  animation:wbd-update-rise .46s cubic-bezier(.16,1,.3,1) both .24s;
}
.wbd_updateprompt_notes h1,.wbd_updateprompt_notes h2,.wbd_updateprompt_notes h3,.wbd_updateprompt_notes h4{margin:8px 0 5px;font-size:13.5px;line-height:1.45;color:var(--dsw-alias-label-primary,#f5f6f8)}
.wbd_updateprompt_notes h1:first-child,.wbd_updateprompt_notes h2:first-child,.wbd_updateprompt_notes h3:first-child,.wbd_updateprompt_notes h4:first-child{margin-top:0}
.wbd_updateprompt_notes p,.wbd_updateprompt_notes li{font-size:12.5px;line-height:1.72}
.wbd_updateprompt_notes ul,.wbd_updateprompt_notes ol{gap:5px}
.wbd_updateprompt_notes a{font-weight:600;text-underline-offset:3px}
.wbd_updateprompt_empty{margin:0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-tertiary,#8a8e99)}
.wbd_updateprompt_status{display:flex;flex-direction:column;gap:9px;padding:0 24px 14px;animation:wbd-update-rise .3s cubic-bezier(.16,1,.3,1) both}
.wbd_updateprompt_status[hidden]{display:none}
.wbd_updateprompt_phase{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary,#b7bac2)}
.wbd_updateprompt_status[data-state="success"] .wbd_updateprompt_phase{color:var(--dsw-alias-state-success-primary,#3ecf9a);font-weight:600}
.wbd_updateprompt_progress{position:relative;height:6px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-3,#2a2b2e) 86%,transparent);box-shadow:inset 0 1px 2px rgb(0 0 0 / 22%);overflow:hidden}
.wbd_updateprompt_progress[hidden]{display:none}
.wbd_updateprompt_progress i{
  position:absolute;
  top:0;
  bottom:0;
  left:0;
  width:42%;
  border-radius:999px;
  background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 58%,transparent),var(--dsw-alias-state-business-primary,#5b8cff),color-mix(in srgb,var(--dsw-alias-state-success-primary,#3ecf9a) 68%,var(--dsw-alias-state-business-primary,#5b8cff)));
  box-shadow:0 0 14px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 46%,transparent);
  animation:wbd-update-progress 1.25s cubic-bezier(.4,0,.2,1) infinite;
  overflow:hidden;
}
.wbd_updateprompt_progress i::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 20%,rgb(255 255 255 / 46%) 50%,transparent 80%);transform:translateX(-100%);animation:wbd-update-sheen 1.5s ease-in-out infinite}
@keyframes wbd-update-progress{0%{transform:translateX(-110%)}100%{transform:translateX(250%)}}
@keyframes wbd-update-sheen{0%{transform:translateX(-100%)}60%,100%{transform:translateX(100%)}}
.wbd_updateprompt_error{
  padding:9px 12px;
  border-radius:11px;
  border:1px solid color-mix(in srgb,var(--dsw-alias-state-error-primary,#ef5b67) 38%,transparent);
  background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#ef5b67) 10%,transparent);
  color:color-mix(in srgb,var(--dsw-alias-state-error-primary,#ef5b67) 72%,var(--dsw-alias-label-primary,#f5f6f8));
  font-size:12px;
  line-height:1.55;
}
.wbd_updateprompt_error[hidden]{display:none}
.wbd_updateprompt_foot{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:14px;
  flex-wrap:wrap;
  padding:14px 24px 18px;
  border-top:1px solid var(--dsw-alias-border-l1,rgb(255 255 255 / 10%));
  background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--dsw-alias-bg-layer-1,#18191a) 66%,transparent));
  animation:wbd-update-rise .46s cubic-bezier(.16,1,.3,1) both .3s;
}
.wbd_updateprompt_scope{flex:1 1 210px;min-width:0;font-size:10.5px;line-height:1.55;color:var(--dsw-alias-label-tertiary,#8a8e99)}
.wbd_updateprompt_actions{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;margin-left:auto}
.wbd_updateprompt_actions .wbd_btn{height:36px;padding:0 15px;border-radius:11px;font-size:12px;font-weight:620}
.wbd_updateprompt_actions .wbd_btn[hidden]{display:none}
.wbd_updateprompt_actions .wbd_btn.ghost{
  color:var(--dsw-alias-label-secondary,#b7bac2);
  border-color:var(--dsw-alias-border-l1,rgb(255 255 255 / 10%));
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-3,#2a2b2e) 46%,transparent);
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);
}
.wbd_updateprompt_actions .wbd_btn.ghost:hover:not(:disabled){
  color:var(--dsw-alias-label-primary,#f5f6f8);
  border-color:var(--dsw-alias-border-l2,rgb(255 255 255 / 16%));
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-3,#2a2b2e) 76%,transparent);
}
.wbd_updateprompt_actions .wbd_btn.primary{
  color:var(--dsw-alias-label-on-accent,#fff);
  border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 74%,#000);
  background:linear-gradient(135deg,color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 92%,#fff),color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 70%,#0b0d12));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 26%),0 8px 22px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 28%,transparent);
}
.wbd_updateprompt_actions .wbd_btn.primary:hover:not(:disabled){
  transform:translateY(-1px);
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 30%),0 12px 28px color-mix(in srgb,var(--dsw-alias-state-business-primary,#5b8cff) 36%,transparent);
}
@keyframes wbd-update-rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (max-width:620px){
  .wbd_scrim[data-wbd-update-prompt="true"]{padding:10px}
  .wbd_updateprompt{width:calc(100vw - 20px);max-height:calc(100dvh - 20px);border-radius:20px}
  .wbd_updateprompt_head{gap:11px;padding:18px 16px 12px}
  .wbd_updateprompt_mark{width:40px;height:40px;border-radius:13px;font-size:18px}
  .wbd_updateprompt_title{font-size:18px}
  .wbd_updateprompt_versions{gap:8px;padding:0 16px 13px}
  .wbd_updateprompt_version{flex-direction:column;align-items:flex-start;gap:3px;padding:9px 10px}
  .wbd_updateprompt_body{padding:0 16px 14px}
  .wbd_updateprompt_notes{max-height:min(38dvh,280px);padding:12px 13px}
  .wbd_updateprompt_status{padding:0 16px 12px}
  .wbd_updateprompt_foot{padding:12px 16px 15px}
  .wbd_updateprompt_scope{flex-basis:100%}
  .wbd_updateprompt_actions{width:100%;flex-direction:column-reverse;align-items:stretch}
  .wbd_updateprompt_actions .wbd_btn{width:100%}
}
@media (prefers-reduced-motion:reduce){
  .wbd_scrim[data-wbd-update-prompt="true"],
  .wbd_updateprompt,
  .wbd_updateprompt *,
  .wbd_updateprompt *::before,
  .wbd_updateprompt *::after{animation:none!important;transition:none!important}
}
html[data-wbd-quality="low"] .wbd_updateprompt,
html[data-wbd-quality="low"] .wbd_updateprompt *,
html[data-wbd-quality="low"] .wbd_updateprompt *::before,
html[data-wbd-quality="low"] .wbd_updateprompt *::after{animation:none!important;transition:none!important;backdrop-filter:none!important;filter:none!important}
@media (max-width:720px){.wbd_sec_hint{margin-left:0;width:100%}.wbd_pills{margin-left:0;width:100%}}
/* ══ GitHub star 按钮 ══════════════════════════════════════════════════ */
.wbd_starbtn{position:relative;display:inline-flex;gap:7px;align-items:center;padding:7px 15px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,transparent);background:linear-gradient(140deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 16%,transparent),transparent 70%);color:var(--dsw-alias-state-business-primary);text-decoration:none;font-weight:650;font-size:12.5px;transition:transform .18s ease,box-shadow .22s ease,color .22s ease,background .22s ease;white-space:nowrap;overflow:hidden}
.wbd_starbtn svg{transition:transform .5s cubic-bezier(.34,1.56,.64,1)}
.wbd_starbtn:hover svg{transform:rotate(72deg) scale(1.12)}
.wbd_starbtn:hover{box-shadow:0 0 0 4px color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent),0 6px 16px color-mix(in srgb,var(--dsw-alias-state-business-primary) 22%,transparent)}
.wbd_starbtn:active svg{transform:rotate(72deg) scale(.94)}
.wbd_starbtn svg{width:14px;height:14px;fill:currentColor;transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.wbd_starbtn:hover{transform:translateY(-1px);box-shadow:0 8px 22px color-mix(in srgb,var(--dsw-alias-state-business-primary) 34%,transparent);background:linear-gradient(140deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 72%,#3ECFA0));color:#fff}
.wbd_starbtn:active{transform:scale(.97)}
.wbd_starbtn:hover svg{transform:rotate(-72deg) scale(1.12)}
.wbd_starbtn::after{content:"";position:absolute;top:0;bottom:0;width:38%;left:-45%;background:linear-gradient(100deg,transparent,rgb(255 255 255 / 34%),transparent);transform:skewX(-18deg);transition:left .55s ease}
.wbd_starbtn:hover::after{left:112%}
.wbd_starlink{display:inline-flex;align-items:center;gap:6px;text-decoration:none}
/* ══ 鱼缸（品牌装饰：玻璃缸 + 水位 + 波光 + 鱼群） ════════════════════ */
.wbd_tank{position:relative;width:206px;height:128px;border-radius:16px;overflow:hidden;flex:none;background:linear-gradient(180deg,rgba(127,166,255,.10),rgba(127,166,255,.03));box-shadow:inset 0 0 0 1px var(--dsw-alias-border-l1)}
.wbd_tankwater{position:absolute;left:0;right:0;bottom:0;height:var(--lvl,0%);transition:height 1.4s cubic-bezier(.22,.61,.36,1)}
.wbd_tank.ok .wbd_tankwater{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 72%,transparent),var(--dsw-alias-state-business-primary))}
.wbd_tank.busy .wbd_tankwater{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 72%,transparent),var(--dsw-alias-state-warning-primary,#f0a441))}
.wbd_tank.over .wbd_tankwater{background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-state-error-primary) 72%,transparent),var(--dsw-alias-state-error-primary))}
.wbd_tankdeep{position:absolute;inset:0;overflow:hidden}
.wbd_wave{position:absolute;left:0;top:-6px;width:200%;height:7px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 8' preserveAspectRatio='none'%3E%3Cpath d='M0 4 Q15 0 30 4 T60 4 T90 4 T120 4 V8 H0Z' fill='rgba(255,255,255,.45)'/%3E%3C/svg%3E") repeat-x;background-size:60px 7px;animation:ofmwave 5.5s linear infinite}
.wbd_wave.w2{top:-4px;opacity:.45;animation-duration:8.5s;animation-direction:reverse}
@keyframes ofmwave{to{transform:translateX(60px)}}
.wbd_bubble{position:absolute;bottom:-8px;width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.5);opacity:0;animation:ofmbub 7s ease-in infinite}
.wbd_bubble.b1{left:14%;animation-delay:0s}
.wbd_bubble.b2{left:32%;width:3px;height:3px;animation-delay:2.2s;animation-duration:9s}
.wbd_bubble.b3{left:55%;animation-delay:4.1s}
.wbd_bubble.b4{left:71%;width:7px;height:7px;animation-delay:1.3s;animation-duration:8s}
.wbd_bubble.b5{left:86%;width:4px;height:4px;animation-delay:5.4s;animation-duration:10s}
@keyframes ofmbub{0%{transform:translateY(0);opacity:0}12%{opacity:.75}100%{transform:translateY(-136px);opacity:0}}
.wbd_fish{position:absolute;left:-34px;width:26px;height:13px;animation:ofmswim 12s linear infinite;filter:drop-shadow(0 1px 2px rgb(0 0 0 / 18%))}
.wbd_fish.f1{bottom:14px}
.wbd_fish.f1 svg,.wbd_fish.f3 svg{transform:scaleX(-1)}
.wbd_fish.f2{bottom:44px;animation-duration:16s;animation-delay:-7s;animation-name:ofmswimrev}
.wbd_fish.f3{bottom:68px;width:19px;height:10px;animation-duration:9.5s;animation-delay:-3.5s}
.wbd_fish svg{display:block;width:100%;height:100%;fill:rgba(255,255,255,.82)}
@keyframes ofmswim{0%{transform:translateX(0)}100%{transform:translateX(270px)}}
@keyframes ofmswimrev{0%{transform:translateX(270px)}100%{transform:translateX(0)}}
.wbd_tankglass{position:absolute;inset:0;pointer-events:none;border-radius:16px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),inset 0 18px 32px rgba(255,255,255,.06),inset 0 -12px 24px rgba(0,0,0,.10)}
.wbd_tankrays{position:absolute;inset:-30% -12%;pointer-events:none;opacity:.5;background:repeating-linear-gradient(104deg,rgb(255 255 255 / 7%) 0 9px,transparent 9px 30px);mix-blend-mode:soft-light;animation:ofmrays 11s ease-in-out infinite alternate}
@keyframes ofmrays{from{transform:translateX(-14px) rotate(-.4deg)}to{transform:translateX(14px) rotate(.4deg)}}
.wbd_tankshine{position:absolute;inset:0;pointer-events:none;background:linear-gradient(196deg,rgb(255 255 255 / 13%) 0%,transparent 32%)}
@media (prefers-reduced-motion:reduce){.wbd_wave,.wbd_bubble,.wbd_fish,.wbd_tankrays{animation:none}}
/* ══ 三页外壳：极光底 · 毛玻璃导航 · 页过渡 ═════════════════════════════
   The aurora is a fixed layer *inside* our root: a flat shell background gives
   backdrop-filter nothing to sample, so every glass surface would read as a
   plain translucent box. It sits at z-index:-1 with isolation:isolate on the
   shell, which keeps it behind our content and above the app background without
   ever escaping into the shell's own stacking order. */
.wbd_shell{position:relative;display:flex;flex-direction:column;gap:18px;max-width:1120px;isolation:isolate}
@keyframes ofmdrift{0%{transform:translate3d(0,0,0) scale(1)}50%{transform:translate3d(3vw,2vh,0) scale(1.09)}100%{transform:translate3d(-3vw,-2vh,0) scale(.96)}}
.wbd_nav{position:sticky;top:0;z-index:30;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px 12px;padding:10px 12px;border-radius:16px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 82%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 62%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:inset 0 1px 0 rgb(255 255 255 / 7%),0 8px 26px rgb(0 0 0 / 10%)}
.wbd_navbrand{display:flex;align-items:center;gap:9px;font-weight:700;font-size:14px;letter-spacing:-.2px;white-space:nowrap}
.wbd_navmark{width:26px;height:26px;border-radius:9px;display:grid;place-items:center;flex:none;background:linear-gradient(145deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 42%,#3ECFA0));box-shadow:0 4px 12px color-mix(in srgb,var(--dsw-alias-state-business-primary) 40%,transparent),inset 0 1px 0 rgb(255 255 255 / 22%)}
.wbd_navmark svg{width:16px;height:16px;fill:#fff}
.wbd_tabs{position:relative;grid-column:1 / -1;display:flex;flex-wrap:wrap;gap:2px;padding:3px;border-radius:13px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 80%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent);box-shadow:inset 0 1px 2px rgb(0 0 0 / 4%)}
.wbd_effect{display:inline-flex;align-items:center;padding:2px 7px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);font-size:10px;font-weight:650;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.wbd_policy{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:8px}
.wbd_lane{display:grid;grid-template-columns:minmax(100px,1fr) auto auto;align-items:center;gap:6px;padding:7px 8px;border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1)}
.wbd_lane[data-hidden="true"]{border-color:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 48%,var(--dsw-alias-border-l1));background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 7%,var(--dsw-alias-bg-layer-1))}
.wbd_lane[data-selected="true"]{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--dsw-alias-state-business-primary) 48%,transparent)}
.wbd_lanename{display:flex;align-items:center;gap:6px;min-width:0;font-size:11.5px;font-weight:650}
.wbd_lanecount{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary);font-weight:600}
.wbd_laneactions{display:flex;gap:5px;grid-column:1/-1}
.wbd_tabglider{position:absolute;top:0;left:0;border-radius:10px;background:linear-gradient(150deg,color-mix(in srgb,var(--dsw-alias-bg-layer-3) 92%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-2) 88%,transparent));box-shadow:0 3px 10px rgb(0 0 0 / 14%),inset 0 1px 0 rgb(255 255 255 / 9%);transition:transform .34s cubic-bezier(.22,.61,.36,1),width .34s cubic-bezier(.22,.61,.36,1),height .34s cubic-bezier(.22,.61,.36,1);pointer-events:none}
.wbd_tab{position:relative;z-index:1;font:inherit;font-size:12px;font-weight:600;padding:6px 13px;border-radius:10px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;transition:color .2s ease}
.wbd_tab[data-on="true"]{color:var(--dsw-alias-label-primary)}
.wbd_tab:hover{color:var(--dsw-alias-label-primary)}
.wbd_tab .wbd_tabnum{font-variant-numeric:tabular-nums;font-weight:600;color:var(--dsw-alias-label-tertiary);margin-left:6px;font-size:11px}
/* The star belongs beside the brand: grid auto-placement would push it below
   the tabs row (they come first in the DOM) and stretch it across the row. */
.wbd_nav .wbd_starbtn{grid-column:2;grid-row:1;justify-self:end}
.wbd_page{display:flex;flex-direction:column;gap:20px;animation:ofmpagein .4s cubic-bezier(.16,1,.3,1)}
.wbd_channels_embed{display:flex;flex-direction:column;gap:20px;min-width:0}
@keyframes ofmpagein{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
/* 表面使用主题底色和叠层，不采样下方滚动内容。 */
.wbd_glass{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 68%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 78%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 6%),0 12px 34px rgb(0 0 0 / 9%)}
.wbd_root .wbd_hero,.wbd_root .wbd_panel,.wbd_root .wbd_ann,.wbd_root .wbd_modal{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 70%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:inset 0 1px 0 rgb(255 255 255 / 7%),0 14px 40px rgb(0 0 0 / 10%)}
/* ══ 鱼缸加大版（页头） ════════════════════════════════════════════════ */
.wbd_tankrow{display:flex;align-items:center;gap:18px;flex-wrap:wrap}
.wbd_tankside{flex:1;min-width:236px;display:flex;flex-direction:column;gap:11px;justify-content:center}
.wbd_tank.xl{width:264px;height:148px;border-radius:20px;box-shadow:inset 0 0 0 1px rgb(255 255 255 / 12%),0 16px 40px rgb(0 0 0 / 14%)}
.wbd_tank.xl .wbd_tankglass{border-radius:20px}
/* ══ 渠道接入页 ════════════════════════════════════════════════════════ */
.wbd_chanwrap{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:14px}
.wbd_chan{position:relative;display:flex;flex-direction:column;gap:12px;padding:16px 17px 15px;border-radius:16px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 78%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 5%),0 1px 2px rgb(0 0 0 / 5%);overflow:hidden;transition:transform .22s cubic-bezier(.32,.72,0,1),box-shadow .24s ease,border-color .2s ease}
.wbd_chan::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:linear-gradient(90deg,var(--chan-accent,var(--dsw-alias-state-business-primary)),transparent 78%);opacity:.95}
.wbd_chan:hover{transform:translateY(-3px);box-shadow:inset 0 1px 0 rgb(255 255 255 / 8%),0 18px 40px rgb(0 0 0 / 15%);border-color:color-mix(in srgb,var(--chan-accent,var(--dsw-alias-state-business-primary)) 55%,transparent)}
.wbd_chan.off{opacity:.62}
.wbd_chanhead{display:flex;align-items:center;gap:11px}
.wbd_chanlogo{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;flex:none;font-weight:800;font-size:13px;color:#fff;letter-spacing:-.3px;background:linear-gradient(150deg,var(--chan-accent,var(--dsw-alias-state-business-primary)),color-mix(in srgb,var(--chan-accent,var(--dsw-alias-state-business-primary)) 45%,#101828));box-shadow:0 6px 16px color-mix(in srgb,var(--chan-accent,var(--dsw-alias-state-business-primary)) 34%,transparent),inset 0 1px 0 rgb(255 255 255 / 22%)}
.wbd_chan:hover .wbd_chanlogo{transform:scale(1.06) rotate(-3deg);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.wbd_chanlogo{transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.wbd_chanid{display:flex;flex-direction:column;gap:2px;min-width:0}
.wbd_chanid b{font-size:14px;font-weight:700;letter-spacing:-.2px}
.wbd_chanid span{font-size:11px;color:var(--dsw-alias-label-tertiary)}
.wbd_chanstate{margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:11px;color:var(--dsw-alias-label-secondary);padding:3px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 90%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 70%,transparent);white-space:nowrap}
.wbd_chanmeta{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:11.5px;color:var(--dsw-alias-label-tertiary)}
.wbd_chanmeta b{color:var(--dsw-alias-label-secondary);font-weight:650;font-variant-numeric:tabular-nums}
.wbd_creditsummary{display:inline-flex;align-items:center;gap:6px 8px;flex-wrap:wrap;min-width:0}
.wbd_chanacts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.wbd_acctlist{display:flex;flex-direction:column;gap:6px}
.wbd_acct{display:flex;align-items:center;flex-wrap:wrap;gap:9px;padding:7px 10px;border-radius:11px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 82%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent);font-size:12px;transition:border-color .16s ease,background .16s ease}
.wbd_acct:hover{border-color:var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 88%,transparent)}
.wbd_acct.pending{border-style:dashed}
.wbd_acctname{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:180px}
.wbd_acctmeta{font-size:10.5px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.wbd_balanceerror{flex-basis:100%;overflow-wrap:anywhere;color:var(--dsw-alias-state-error-primary);font-size:11px}
.wbd_acctacts{margin-left:auto;display:flex;gap:5px;flex-wrap:wrap}
.wbd_modellist{display:flex;flex-direction:column;gap:4px;max-height:238px;overflow:auto;padding-right:2px}
.wbd_modelrow{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:9px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent);font-size:11.5px;transition:background .15s ease}
.wbd_modelrow:hover{background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 85%,transparent)}
.wbd_modelrow.off{opacity:.5}
.wbd_modelrow .wbd_id{flex:1;min-width:0}
.wbd_tagpill{font-size:10px;font-weight:560;padding:1px 8px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 90%,transparent);color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.wbd_tagpill.free{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 8%,transparent)}
.wbd_tagpill.dead{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 8%,transparent)}
.wbd_chanfold{border-top:1px dashed color-mix(in srgb,var(--dsw-alias-border-l1) 85%,transparent);padding-top:10px;display:flex;flex-direction:column;gap:8px}
.wbd_foldtoggle{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;color:var(--dsw-alias-label-secondary);background:transparent;border:0;cursor:pointer;font-family:inherit;padding:0;transition:color .15s ease}
.wbd_foldtoggle svg{transition:transform .3s cubic-bezier(.32,.72,0,1)}
.wbd_foldtoggle:hover svg{transform:translateY(1px)}
.wbd_foldtoggle:hover{color:var(--dsw-alias-label-primary)}
.wbd_foldtoggle svg{width:10px;height:10px;fill:currentColor;transition:transform .22s ease}
.wbd_foldtoggle[data-open="true"] svg{transform:rotate(90deg)}
/* Compact account and provider directories. */
.wbd_directoryhero{display:flex;flex-direction:column;gap:12px;padding:4px 0 16px;border-bottom:1px solid var(--dsw-alias-border-l2)}
.wbd_directoryhero.wbd_directoryhero_art{position:relative}
.wbd_wb_top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;min-width:0}
.wbd_wb_intro{display:flex;flex-direction:column;gap:11px;min-width:0;flex:1 1 auto;padding-top:2px}
.wbd_wb_visual{display:flex;flex-direction:column;align-items:center;gap:10px;flex:none;width:264px}
.wbd_chan_art{display:block;pointer-events:none;filter:drop-shadow(0 10px 24px rgb(0 0 0 / 16%));line-height:0}
.wbd_wb_pills{margin-left:0;justify-content:center;max-width:264px}
.wbd_wb_controls{display:flex;flex-direction:column;align-items:flex-start;gap:10px;min-width:0}
.wbd_wb_control,.wbd_wb_spread{display:flex;flex-direction:column;align-items:flex-start;gap:7px;min-width:0}
.wbd_wb_toggleline{display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-height:22px;max-width:100%}
.wbd_wb_autonote{display:block;min-width:0}
.wbd_wb_directory{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));align-items:start;gap:12px}
.wbd_wb_col{display:flex;flex-direction:column;gap:10px;min-width:0}
.wbd_wb_under{display:flex;flex-direction:column;min-width:0}
.wbd_wb_backup{display:flex;flex-direction:column;gap:9px;min-width:0;padding:12px 14px;border:1px solid var(--dsw-alias-border-l1);border-radius:14px;background:var(--dsw-alias-bg-layer-1)}
.wbd_wb_backup .wbd_note{margin:0}
@media (max-width:760px){.wbd_wb_top{flex-direction:column;align-items:stretch}.wbd_wb_visual{width:100%;max-width:340px;align-self:center}.wbd_wb_pills{max-width:none}}
.wbd_directoryhero>.wbd_btn{align-self:flex-start}
.wbd_directoryhero h2{font-size:20px;letter-spacing:0;background:none;-webkit-text-fill-color:currentColor}
.wbd_directorytools{display:flex;align-items:end;flex-wrap:wrap;gap:10px}
.wbd_directorytools label{display:flex;flex-direction:column;gap:5px;font-size:11px;color:var(--dsw-alias-label-secondary);min-width:0;flex:1 1 140px}
.wbd_directorytools label:first-child{flex:3 1 220px}
.wbd_directorytools .wbd_input{width:100%;min-width:0;box-sizing:border-box}
.wbd_directory{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr));align-items:start;gap:10px}
.wbd_directorycount{font-size:11px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.wbd_chan.compact,.wbd_provider{min-width:0;padding:14px;border:1px solid var(--dsw-alias-border-l2);border-radius:8px;background:var(--dsw-alias-bg-layer-1);box-shadow:none;display:flex;flex-direction:column;gap:10px;overflow-wrap:anywhere}
.wbd_chan.compact::before{display:none}
.wbd_chan.compact:hover{transform:none;box-shadow:none}
.wbd_chan.compact .wbd_chanhead{gap:8px;flex-wrap:wrap}
.wbd_chan.compact .wbd_chanid{flex:1;min-width:100px}
.wbd_chan.compact .wbd_chanlogo{width:32px;height:32px;border-radius:6px;letter-spacing:0;box-shadow:none;transform:none}
.wbd_chan.compact .wbd_chanid b{letter-spacing:0}
.wbd_chan.compact .wbd_chanmeta{gap:10px}
.wbd_directoryactions{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.wbd_directorydetail{display:flex;flex-direction:column;gap:10px;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1);min-width:0}
.wbd_directorydetail .wbd_duo{grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr))}
.wbd_directorydetail .wbd_input{min-width:0;width:100%;box-sizing:border-box}
.wbd_provider .wbd_cardhead{flex-wrap:wrap;gap:8px}
.wbd_provider .wbd_cardname{font-size:14px;letter-spacing:0;white-space:normal;overflow-wrap:anywhere}
.wbd_provider .wbd_starlink{color:var(--dsw-alias-state-business-primary);font-size:11px;text-decoration:none}
.wbd_provider .wbd_starlink:hover{text-decoration:underline}
.wbd_subform{display:flex;flex-direction:column;gap:14px;padding:16px 0;border-block:1px solid var(--dsw-alias-border-l1);min-width:0}
.wbd_subform label{display:flex;flex-direction:column;gap:6px;min-width:0;font-size:12px}
.wbd_subform .wbd_input{box-sizing:border-box;border-radius:6px;width:100%;max-width:100%}
.wbd_subform textarea{resize:vertical;min-height:84px}
.wbd_subform .wbd_duo{grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr))}
.wbd_subscriptions .wbd_row{flex-wrap:wrap;min-width:0}
.wbd_subscriptions .wbd_btn{border-radius:6px;max-width:100%;white-space:normal;overflow-wrap:anywhere}
.wbd_subaccount{display:flex;flex-direction:column;gap:12px;padding:16px 0;border-bottom:1px solid var(--dsw-alias-border-l1);min-width:0;overflow-wrap:anywhere}
.wbd_subaccount h3{font-size:14px;font-weight:600;margin:0;letter-spacing:0}
.wbd_submeta{display:flex;flex-wrap:wrap;gap:8px 18px;font-size:12px;color:var(--dsw-alias-label-secondary)}
.wbd_subwindows{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px}
.wbd_subwindow{display:flex;flex-direction:column;gap:5px;min-width:0;font-size:12px}
.wbd_subwindow strong{font-size:13px;font-variant-numeric:tabular-nums}
.wbd_subwindow progress{appearance:none;width:100%;height:5px;border:0;border-radius:2px;background:var(--dsw-alias-border-l1);accent-color:var(--dsw-alias-state-business-primary)}
.wbd_subwindow progress::-webkit-progress-bar{background:var(--dsw-alias-border-l1);border-radius:2px}
.wbd_subwindow progress::-webkit-progress-value{background:var(--dsw-alias-state-business-primary);border-radius:2px}
.wbd_submodels{display:flex;flex-wrap:wrap;gap:5px;margin:0;padding:0;list-style:none;font-size:11px;color:var(--dsw-alias-label-secondary)}
.wbd_submodels li{max-width:100%;overflow-wrap:anywhere}
.wbd_submodels li+li::before{content:"/";padding-right:5px;color:var(--dsw-alias-label-tertiary)}
.wbd_subcandidates{padding:10px 0;display:flex;flex-direction:column;gap:10px;border-bottom:1px solid var(--dsw-alias-border-l1)}
/* ══ 骨架屏 ════════════════════════════════════════════════════════════ */
.wbd_skel{position:relative;overflow:hidden;border-radius:12px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 60%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 60%,transparent);min-height:96px;animation:ofmpulse 1.8s ease-in-out infinite}
.wbd_skel::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent) 50%,transparent 70%);transform:translateX(-100%);animation:wbd-skel-shine 1.8s ease-in-out infinite}
@keyframes wbd-skel-shine{0%{transform:translateX(-100%)}60%,100%{transform:translateX(100%)}}
.wbd_skel::after{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent,rgb(255 255 255 / 8%) 42%,transparent 74%);animation:ofmshine 1.5s ease-in-out infinite}
@keyframes ofmshine{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
@keyframes ofmpulse{0%,100%{opacity:1}50%{opacity:.55}}
/* ══ 登录引导 ══════════════════════════════════════════════════════════ */
.wbd_loginbody{display:flex;flex-direction:column;gap:14px}
.wbd_loginstep{display:flex;gap:11px;align-items:flex-start;font-size:12.5px;line-height:1.6;color:var(--dsw-alias-label-secondary)}
.wbd_loginstep b{flex:none;width:21px;height:21px;border-radius:50%;display:grid;place-items:center;font-size:11px;font-weight:650;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 14%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 35%,transparent);color:var(--dsw-alias-state-business-primary)}
.wbd_scanline{animation:ofmscan 2.2s ease-in-out infinite}
@keyframes ofmscan{0%,100%{opacity:.35}50%{opacity:.85}}
/* ══ 数据看板 KPI ══════════════════════════════════════════════════════ */
.wbd_kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px}
.wbd_kpi{display:flex;flex-direction:column;gap:6px;padding:15px 17px;border-radius:16px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 78%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 5%),0 1px 2px rgb(0 0 0 / 5%);transition:transform .22s cubic-bezier(.32,.72,0,1),box-shadow .24s ease,border-color .2s ease}
.wbd_kpi:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,var(--dsw-alias-border-l2));box-shadow:inset 0 1px 0 rgb(255 255 255 / 8%),0 16px 36px rgb(0 0 0 / 13%)}
.wbd_kpilabel{font-size:11px;font-weight:560;letter-spacing:.4px;text-transform:uppercase;color:var(--dsw-alias-label-tertiary)}
.wbd_kpivalue{font-size:25px;font-weight:760;letter-spacing:-.7px;line-height:1.15;font-variant-numeric:tabular-nums;background:linear-gradient(120deg,var(--dsw-alias-label-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-label-primary)));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.wbd_kpi:hover .wbd_kpivalue{transform:translateY(-1px);transition:transform .3s cubic-bezier(.34,1.56,.64,1)}
.wbd_kpivalue{transition:transform .3s cubic-bezier(.34,1.56,.64,1);display:inline-block}
.wbd_kpisub{font-size:11px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.wbd_kpi.warn .wbd_kpivalue{-webkit-text-fill-color:var(--dsw-alias-state-warning-primary,#f0a441);background:none}
.wbd_logfailed td{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 5%,transparent)}
/* ══ 真实图标与积分展示 ════════════════════════════════════════════════ */
.wbd_navmark img,.wbd_chanlogo img{width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block}
.wbd_chanlogo{padding:0;overflow:hidden}
.wbd_credittotal b{color:var(--dsw-alias-state-success-primary);font-variant-numeric:tabular-nums}
.wbd_creditbadge{display:inline-flex;align-items:center;gap:5px;font-size:10.5px;font-weight:600;padding:2px 9px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 50%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 9%,transparent);color:var(--dsw-alias-state-warning-primary,#f0a441);white-space:nowrap}
.wbd_creditbadge.strong{max-width:100%;white-space:normal;overflow-wrap:anywhere;color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 50%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent)}
/* ══ 账号池状态 ════════════════════════════════════════════════════════ */
.wbd_pooltop{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.wbd_poolbadge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 72%,transparent);box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);font-size:12.5px;font-weight:650;white-space:nowrap}
.wbd_pooldot{width:8px;height:8px;border-radius:50%;flex:none;background:var(--dsw-alias-label-tertiary)}
.wbd_poolbadge.ok{color:var(--dsw-alias-state-success-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-success-primary) 40%,transparent)}
.wbd_poolbadge.ok .wbd_pooldot{background:var(--dsw-alias-state-success-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-state-success-primary) 18%,transparent)}
.wbd_poolbadge.busy{color:var(--dsw-alias-state-warning-primary,#f0a441);border-color:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f0a441) 40%,transparent)}
.wbd_poolbadge.busy .wbd_pooldot{background:var(--dsw-alias-state-warning-primary,#f0a441);animation:ofmpulse 1.4s ease-in-out infinite}
.wbd_poolbadge.over{color:var(--dsw-alias-state-error-primary);border-color:color-mix(in srgb,var(--dsw-alias-state-error-primary) 40%,transparent)}
.wbd_poolbadge.over .wbd_pooldot{background:var(--dsw-alias-state-error-primary);animation:ofmpulse .8s ease-in-out infinite}
.wbd_poolstats{display:flex;gap:22px;flex-wrap:wrap}
.wbd_poolstats .wbd_stat b{font-size:19px}
.wbd_poolstats .wbd_stat.hot b{color:var(--dsw-alias-state-error-primary)}
.wbd_poolmeta{display:flex;gap:8px 18px;align-items:baseline;flex-wrap:wrap;justify-content:space-between}
@media (max-width:760px){.wbd_tank.xl{width:100%;max-width:340px}.wbd_tab{flex:1 1 auto;text-align:center}}
/* ══ 动效降级：用户系统开启"减少动态效果"时全部收敛 ═══════════════════ */
/* —— 交互锚点增强：激活态 / 状态色 / 加载态（additive，不改既有规则） —— */
/* tab：激活项在滑块底衬之上再补一道品牌下划线，选中更明确 */
.wbd_tab[aria-selected="true"]{color:var(--dsw-alias-label-primary)}
.wbd_tab[aria-selected="true"]::after{content:"";position:absolute;left:12px;right:12px;bottom:3px;height:2px;border-radius:2px;background:var(--dsw-alias-state-business-primary);opacity:.85;transition:opacity .18s cubic-bezier(.32,.72,0,1)}
/* 渠道卡：随接入状态着色顶部 hairline 与外发光（已接入=品牌色、关闭=灰、待接入=琥珀弱化） */
.wbd_chan[data-state="on"]::before{background:linear-gradient(90deg,var(--chan-accent,var(--dsw-alias-state-business-primary)),color-mix(in srgb,var(--chan-accent,var(--dsw-alias-state-business-primary)) 30%,transparent));opacity:1}
.wbd_chan[data-state="on"]{border-color:color-mix(in srgb,var(--chan-accent,var(--dsw-alias-state-business-primary)) 34%,var(--dsw-alias-border-l2))}
.wbd_chan[data-state="idle"]::before{background:linear-gradient(90deg,var(--dsw-alias-state-warning-primary,#f0a441),transparent);opacity:.6}
.wbd_chan[data-state="off"]::before{background:linear-gradient(90deg,var(--dsw-alias-label-tertiary),transparent);opacity:.5}
/* 按钮：异步进行中显示内联 spinner（aria-busy 锚点，文字仍保留占位避免布局跳动） */
.wbd_btn[aria-busy="true"]{position:relative;color:transparent !important;pointer-events:none}
.wbd_btn[aria-busy="true"]::after{content:"";position:absolute;left:50%;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;border-radius:50%;border:2px solid color-mix(in srgb,currentColor 30%,var(--dsw-alias-label-secondary));border-top-color:var(--dsw-alias-label-primary);animation:wbd-btn-spin .7s linear infinite}
@keyframes wbd-btn-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.wbd_root *,.wbd_root *::before,.wbd_root *::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}}
/* ═══ 精密仪器精修层（世界观：原厂仪器手感）：颜色听宿主，质感在阻尼。曲线 --ease-instrument 冲得快落得稳，--ease-settle 极轻过冲。退场比进场快。 ═══ */
.wbd_glass{transition:border-color .22s var(--ease-instrument),box-shadow .26s var(--ease-instrument),transform .22s var(--ease-instrument),background .22s var(--ease-instrument)}
.wbd_glass:hover{border-color:color-mix(in srgb,var(--dsw-alias-border-l2) 92%,var(--dsw-alias-state-business-primary));box-shadow:0 1px 2px rgb(0 0 0 / 5%),0 10px 28px -14px color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,transparent)}
.wbd_kpi{transition:border-color .22s var(--ease-instrument),transform .22s var(--ease-instrument),box-shadow .26s var(--ease-instrument)}
.wbd_kpi:hover{transform:translateY(-1px)}
.wbd_kpivalue{transition:transform .3s var(--ease-settle),color .2s var(--ease-instrument);display:inline-block}
.wbd_kpi:hover .wbd_kpivalue{transform:translateY(-1px) scale(1.015);color:var(--dsw-alias-label-primary)}
.wbd_table tbody tr{transition:background .14s var(--ease-instrument)}
.wbd_seg button,.wbd_chip{transition:background .2s var(--ease-instrument),color .2s var(--ease-instrument),border-color .2s var(--ease-instrument),box-shadow .22s var(--ease-settle)}
.wbd_prog i{transition:width .5s var(--ease-instrument)}
.wbd_minibtn{transition:transform .14s var(--ease-instrument),border-color .18s var(--ease-instrument),color .18s var(--ease-instrument),background .18s var(--ease-instrument)}
.wbd_minibtn:active:not(:disabled){transform:scale(.98);transition-duration:.09s}
.wbd_root input,.wbd_root select,.wbd_root textarea{transition:border-color .18s var(--ease-instrument),box-shadow .2s var(--ease-instrument),background .18s var(--ease-instrument)}
@media (prefers-reduced-motion:reduce){.wbd_glass,.wbd_kpi,.wbd_kpivalue,.wbd_minibtn,.wbd_prog i{transition:none!important}.wbd_kpi:hover,.wbd_kpi:hover .wbd_kpivalue{transform:none}}

/* ==== V5 INSTRUMENT START ==== */
/* 精密仪器·样板间覆盖层：1px细边+内高光，无外投影；颜色全部听宿主 var(--dsw-alias-*)。
   夜(暗)高光更刃、纹理更显；昼(亮)高光收敛、纹理近乎哑。reduced-motion 去位移留状态。 */

/* ── ① 面板卡片 .wbd_panel / .wbd_card ─────────────────────────── */
/* 双基底：拉丝细纹(repeating-linear-gradient)垫底，实体色覆盖在上，从边缘隐约透出拉丝感 */
.wbd_root .wbd_panel{
  background:
    repeating-linear-gradient(115deg, rgb(255 255 255 / 4.5%) 0 1px, transparent 1px 2.5px) padding-box,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2) 86%, transparent) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 7%), inset 0 -14px 28px -18px rgb(0 0 0 / 16%) !important;
  transition: border-color .22s var(--ease-instrument), box-shadow .26s var(--ease-instrument), transform .22s var(--ease-instrument) !important;
}
.wbd_root .wbd_card{
  background:
    repeating-linear-gradient(115deg, rgb(255 255 255 / 4.5%) 0 1px, transparent 1px 2.5px) padding-box,
    color-mix(in srgb, var(--dsw-alias-bg-layer-3) 84%, transparent) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 8%), inset 0 -12px 24px -16px rgb(0 0 0 / 14%) !important;
  transition: transform .22s var(--ease-instrument), box-shadow .26s var(--ease-instrument), border-color .2s var(--ease-instrument) !important;
}
/* hover：kinetic tension —— 位移压浅(-1px)，去掉外投影，靠边色提亮+高光增强传递"浮起" */
.wbd_root .wbd_card:hover{
  transform: translateY(-1px) !important;
  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 40%, var(--dsw-alias-border-l2)) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 11%), inset 0 -12px 24px -16px rgb(0 0 0 / 10%) !important;
}

/* ── ② 按钮 .wbd_btn ─────────────────────────── */
/* kinetic tension：外壳 active 陷落(scale .985)，内部 ::after 扫光条反向滑过形成"外陷内顶" */
.wbd_root .wbd_btn{
  position: relative !important;
  overflow: hidden !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 7%) !important;
  transition: transform .16s var(--ease-settle), border-color .2s var(--ease-instrument), background .2s var(--ease-instrument), box-shadow .2s var(--ease-instrument), opacity .16s var(--ease-instrument) !important;
}
.wbd_root .wbd_btn::after{
  content: "" !important;
  position: absolute !important;
  top: 0 !important; bottom: 0 !important;
  left: -60% !important; width: 42% !important;
  background: linear-gradient(100deg, transparent, rgb(255 255 255 / 14%), transparent) !important;
  transform: skewX(-18deg) !important;
  transition: left .5s var(--ease-instrument) !important;
  pointer-events: none !important;
}
/* hover：扫光滑过（exit slower than press）；去掉原外投影，仅留顶部高光 */
.wbd_root .wbd_btn:hover:not(:disabled){
  transform: translateY(-1px) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 10%) !important;
}
.wbd_root .wbd_btn:hover:not(:disabled)::after{
  left: 118% !important;
}
/* active：快速陷落(.09s) + 内阴影加深=物理按压；松开靠 --ease-settle 回弹 */
.wbd_root .wbd_btn:active:not(:disabled){
  transform: scale(.985) !important;
  transition-duration: .09s !important;
  box-shadow: inset 0 2px 5px rgb(0 0 0 / 14%), inset 0 1px 0 rgb(255 255 255 / 3%) !important;
}
/* primary 按钮保留主色渐变，仅把外投影换成更克制的内高光+轻凹槽 */
.wbd_root .wbd_btn.primary{
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 22%), inset 0 -10px 18px -12px rgb(0 0 0 / 24%) !important;
}
.wbd_root .wbd_btn.primary:hover:not(:disabled){
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 26%), inset 0 -10px 18px -12px rgb(0 0 0 / 18%) !important;
}

/* ── ③ 表格行 hover .wbd_table tbody tr ─────────────────────────── */
/* 行首 2px 主色竖条用 transform:scaleY 展开(不触发布局)；exit(.12s) 比 entrance(.16s) 快 */
.wbd_root .wbd_table tbody tr{
  transition: background .16s var(--ease-instrument) !important;
}
.wbd_root .wbd_table tbody tr td:first-child{
  position: relative !important;
}
.wbd_root .wbd_table tbody tr td:first-child::before{
  content: "" !important;
  position: absolute !important;
  left: 0 !important; top: 6px !important; bottom: 6px !important;
  width: 2px !important; border-radius: 2px !important;
  background: var(--dsw-alias-state-business-primary) !important;
  transform: scaleY(0) !important;
  transform-origin: center !important;
  opacity: 0 !important;
  transition: transform .16s var(--ease-instrument), opacity .12s var(--ease-instrument) !important;
  pointer-events: none !important;
}
.wbd_root .wbd_table tbody tr:hover td:first-child::before{
  transform: scaleY(1) !important;
  opacity: 1 !important;
}
/* 数字列表针走格感：tabular-nums + pl5-tick 机械顿挫(steps) */
.wbd_root .wbd_table td{
  font-variant-numeric: tabular-nums !important;
}
/* 表针走格：离散百分比快照模拟 steps 顿挫——同值连帧=停格，瞬间跳格=机械感；@keyframes 里用不了 steps() 函数，用帧堆出来 */
@keyframes pl5-tick{
  0%,24%{ transform: translateY(0); }
  25%,54%{ transform: translateY(-1.5px); }
  55%,79%{ transform: translateY(-.75px); }
  80%,100%{ transform: translateY(0); }
}

/* ── 昼(not-dark)收敛：高光更哑、拉丝更隐、回弹更小 ─────────────── */
@media not (prefers-color-scheme: dark){
  .wbd_root .wbd_panel,
  .wbd_root .wbd_card{
    background:
      repeating-linear-gradient(115deg, rgb(255 255 255 / 4%) 0 1px, transparent 1px 2.5px) padding-box,
      color-mix(in srgb, var(--dsw-alias-bg-layer-2) 90%, transparent) !important;
  }
  .wbd_root .wbd_card{
    background:
      repeating-linear-gradient(115deg, rgb(255 255 255 / 4%) 0 1px, transparent 1px 2.5px) padding-box,
      color-mix(in srgb, var(--dsw-alias-bg-layer-3) 88%, transparent) !important;
  }
  .wbd_root .wbd_panel{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 45%), inset 0 -14px 28px -18px rgb(0 0 0 / 7%) !important;
  }
  .wbd_root .wbd_card{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 50%), inset 0 -12px 24px -16px rgb(0 0 0 / 6%) !important;
  }
  .wbd_root .wbd_card:hover{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 60%), inset 0 -12px 24px -16px rgb(0 0 0 / 5%) !important;
  }
  .wbd_root .wbd_btn{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 50%) !important;
  }
  .wbd_root .wbd_btn:hover:not(:disabled){
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 62%) !important;
  }
}

/* ── reduced-motion 降级：去位移/回弹/扫光/顿挫，保留颜色与不透明度反馈 ── */
@media (prefers-reduced-motion: reduce){
  /* 统一过渡降级：所有交互件只留颜色/不透明度反馈，去位移 */
  .wbd_root .wbd_card,
  .wbd_root .wbd_panel,
  .wbd_root .wbd_btn,
  .wbd_root .wbd_table tbody tr,
  .wbd_root .wbd_table tbody tr td:first-child::before,
  .wbd_root .wbd_switch i,
  .wbd_root .wbd_switch i::after,
  .wbd_root .wbd_seg button,
  .wbd_root .wbd_stat,
  .wbd_root .wbd_kvc,
  .wbd_root .wbd_input,
  .wbd_root .wbd_starbtn,
  .wbd_root .wbd_chanlogo{
    transition: border-color .12s ease, background .12s ease, box-shadow .12s ease, opacity .12s ease, color .12s ease !important;
  }
  /* 去位移/回弹/陷落 */
  .wbd_root .wbd_card:hover,
  .wbd_root .wbd_btn:hover:not(:disabled),
  .wbd_root .wbd_btn:active:not(:disabled),
  .wbd_root .wbd_stat:hover,
  .wbd_root .wbd_kvc:hover,
  .wbd_root .wbd_seg button:active:not([aria-pressed="true"]),
  .wbd_root .wbd_starbtn:active,
  .wbd_root .wbd_chan:hover .wbd_chanlogo{
    transform: none !important;
  }
  /* 开关捏扁还原 */
  .wbd_root .wbd_switch:active i::after{
    width: 14px !important;
  }
  /* 扫光条砍掉 */
  .wbd_root .wbd_btn::after,
  .wbd_root .wbd_starbtn::after{
    content: none !important;
  }
  /* 呼吸灯停跳，但保留颜色状态 */
  .wbd_root .wbd_dot.ok{
    animation: none !important;
    opacity: 1 !important;
  }
  /* 表针走格动画停走，但保留数字本身 */
  .wbd_root .wbd_kpi:hover .wbd_kpivalue,
  .wbd_root .wbd_stat:hover b{
    animation: none !important;
  }
}

/* ── ④ 输入框 .wbd_input：仪器凹槽手感 ─────────────────────────── */
/* 常态凹槽(inset 顶高光+底内阴影)；focus 时凹槽不动，只换边色+外发光，像仪器被点亮 */
.wbd_root .wbd_input{
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 6%), inset 0 2px 6px -2px rgb(0 0 0 / 10%) !important;
  transition: border-color .18s var(--ease-instrument), box-shadow .2s var(--ease-instrument), background .18s var(--ease-instrument) !important;
}
.wbd_root .wbd_input:hover{
  border-color: color-mix(in srgb, var(--dsw-alias-border-l2) 55%, var(--dsw-alias-state-business-primary)) !important;
}
.wbd_root .wbd_input:focus{
  border-color: var(--dsw-alias-state-business-primary) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 6%), inset 0 2px 6px -2px rgb(0 0 0 / 8%), 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 16%, transparent) !important;
}

/* ── ⑤ 开关 .wbd_switch：spring 滑块阻尼 ─────────────────────────── */
/* 滑块用 --ease-settle 带回弹；按下时滑块变宽=被"捏扁"，松开回弹归位 */
.wbd_root .wbd_switch i{
  box-shadow: inset 0 1px 3px rgb(0 0 0 / 10%), inset 0 -1px 0 rgb(255 255 255 / 4%) !important;
  transition: background .22s var(--ease-instrument), border-color .22s var(--ease-instrument), box-shadow .22s var(--ease-instrument) !important;
}
.wbd_root .wbd_switch i::after{
  background: var(--dsw-alias-label-primary) !important;
  box-shadow: 0 1px 3px rgb(0 0 0 / 28%), inset 0 1px 0 rgb(255 255 255 / 20%) !important;
  transition: transform .28s var(--ease-settle), background .2s var(--ease-instrument), width .14s var(--ease-instrument) !important;
}
.wbd_root .wbd_switch[aria-checked="true"] i{
  box-shadow: inset 0 1px 3px rgb(0 0 0 / 14%), inset 0 -1px 0 rgb(255 255 255 / 8%) !important;
}
.wbd_root .wbd_switch[aria-checked="true"] i::after{
  background: var(--dsw-alias-label-on-accent, #fff) !important;
}
.wbd_root .wbd_switch:active i::after{
  width: 17px !important;
}

/* ── ⑥ 徽章/药丸/标签 .wbd_badge/.wbd_pill/.wbd_tag/.wbd_chantag/.wbd_chip ── */
/* 统一加顶部发丝高光；状态色只用 color-mix 调透明度，不换色相 */
.wbd_root .wbd_pill,
.wbd_root .wbd_tag,
.wbd_root .wbd_chip,
.wbd_root .wbd_chantag{
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 5%) !important;
  transition: border-color .2s var(--ease-instrument), color .2s var(--ease-instrument), background .2s var(--ease-instrument), transform .18s var(--ease-settle) !important;
}
.wbd_root .wbd_badge{
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 6%) !important;
  transition: border-color .2s var(--ease-instrument), color .2s var(--ease-instrument), background .2s var(--ease-instrument) !important;
}
/* 状态点呼吸灯保留，但改成 pl5- 前缀、机械顿挫更明显的两拍节奏 */
@keyframes pl5-dot-breathe{
  0%,100%{ opacity:1; }
  50%{ opacity:.45; }
}
.wbd_root .wbd_dot.ok{
  animation: pl5-dot-breathe 2.4s cubic-bezier(.4,0,.6,1) infinite !important;
}
/* 分段控件选中块：加顶部高光，按下时微微陷落 */
.wbd_root .wbd_seg button[aria-pressed="true"]{
  box-shadow: 0 1px 3px rgb(0 0 0 / 10%), inset 0 1px 0 rgb(255 255 255 / 8%) !important;
  transition: color .18s var(--ease-instrument), background .18s var(--ease-instrument), box-shadow .2s var(--ease-settle) !important;
}
.wbd_root .wbd_seg button:active:not([aria-pressed="true"]){
  transform: scale(.97) !important;
}

/* ── ⑦ 原生件接管：滚动条 / selection / caret / 聚焦环 ─────────────── */
/* 滚动条：仪器滑轨——thumb 加顶部高光与底部凹槽，hover 时轻微增亮 */
.wbd_root ::-webkit-scrollbar-thumb{
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 30%, transparent) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 8%), inset 0 -1px 0 rgb(0 0 0 / 10%) !important;
  transition: background .2s var(--ease-instrument) !important;
}
.wbd_root ::-webkit-scrollbar-thumb:hover{
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 48%, transparent) !important;
}
/* 文本选择：主色薄涂，昼模式再淡一点避免刺眼 */
.wbd_root ::selection{
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 20%, transparent) !important;
}
/* 光标：跟随主色 */
.wbd_root input, .wbd_root textarea{
  caret-color: var(--dsw-alias-state-business-primary) !important;
}
/* 聚焦环：仪器刻度环——细环+外晕，用 --ease-instrument 淡入 */
.wbd_root :focus-visible{
  outline: 2px solid color-mix(in srgb, var(--dsw-alias-state-business-primary) 72%, transparent) !important;
  outline-offset: 2px !important;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent) !important;
  transition: box-shadow .18s var(--ease-instrument), outline-color .18s var(--ease-instrument) !important;
}

/* ── ⑧【师傅批改①】拉丝纹理增强：金属感要真的能摸到 ─────────────── */
/* 夜模式 3% → 4.5%，昼模式 1.5% → 2.8%，纹理间隔收紧让拉丝更密 */
.wbd_root .wbd_panel{
  background:
    repeating-linear-gradient(115deg, rgb(255 255 255 / 4.5%) 0 1px, transparent 1px 2.5px) padding-box,
    color-mix(in srgb, var(--dsw-alias-bg-layer-2) 86%, transparent) !important;
}
.wbd_root .wbd_card{
  background:
    repeating-linear-gradient(115deg, rgb(255 255 255 / 4.5%) 0 1px, transparent 1px 2.5px) padding-box,
    color-mix(in srgb, var(--dsw-alias-bg-layer-3) 84%, transparent) !important;
}
@media not (prefers-color-scheme: dark){
  .wbd_root .wbd_panel,
  .wbd_root .wbd_card{
    background:
      repeating-linear-gradient(115deg, rgb(255 255 255 / 4%) 0 1px, transparent 1px 2.5px) padding-box,
      color-mix(in srgb, var(--dsw-alias-bg-layer-2) 90%, transparent) !important;
  }
  .wbd_root .wbd_card{
    background:
      repeating-linear-gradient(115deg, rgb(255 255 255 / 4%) 0 1px, transparent 1px 2.5px) padding-box,
      color-mix(in srgb, var(--dsw-alias-bg-layer-3) 88%, transparent) !important;
  }
}

/* ── ⑧【师傅批改②】昼模式高光压暗：45-62% → 30-38%，更克制 ─────────── */
@media not (prefers-color-scheme: dark){
  .wbd_root .wbd_panel{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 34%), inset 0 -14px 28px -18px rgb(0 0 0 / 6%) !important;
  }
  .wbd_root .wbd_card{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 38%), inset 0 -12px 24px -16px rgb(0 0 0 / 5%) !important;
  }
  .wbd_root .wbd_card:hover{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 42%), inset 0 -12px 24px -16px rgb(0 0 0 / 4%) !important;
  }
  .wbd_root .wbd_btn{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 36%) !important;
  }
  .wbd_root .wbd_btn:hover:not(:disabled){
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 44%) !important;
  }
  .wbd_root .wbd_pill,
  .wbd_root .wbd_tag,
  .wbd_root .wbd_chip,
  .wbd_root .wbd_chantag,
  .wbd_root .wbd_badge{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 30%) !important;
  }
  .wbd_root .wbd_input{
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 34%), inset 0 2px 6px -2px rgb(0 0 0 / 6%) !important;
  }
}

/* ── ⑧【师傅批改③】表格竖条语言统一：所有表格行 hover 都带主色竖条 ── */
/* .wbd_newsbody table 是内容型表格，保持朴素；仅给数据表 .wbd_table 统一竖条。
   同时把 .wbd_kvc / .wbd_stat 等"类表格"卡片也纳入 hover 微提亮，保持语言一致 */
.wbd_root .wbd_stat,
.wbd_root .wbd_kvc{
  transition: border-color .2s var(--ease-instrument), box-shadow .22s var(--ease-instrument), transform .2s var(--ease-settle) !important;
}
.wbd_root .wbd_stat:hover,
.wbd_root .wbd_kvc:hover{
  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 30%, var(--dsw-alias-border-l1)) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 7%) !important;
  transform: translateY(-1px) !important;
}

/* ── ⑩【返工·收编租界】星按钮/导航标/渠道标 全部听宿主变量 ─────────────── */
/* L1130 .wbd_starbtn:hover 混 #3ECFA0、L1181 .wbd_navmark 混 #3ECFA0 —— 统一改混 label-primary，零品牌色 */
.wbd_root .wbd_starbtn{
  transition: transform .16s var(--ease-settle), box-shadow .2s var(--ease-instrument), color .2s var(--ease-instrument), background .2s var(--ease-instrument) !important;
}
.wbd_root .wbd_starbtn:hover{
  background: linear-gradient(140deg, var(--dsw-alias-state-business-primary), color-mix(in srgb, var(--dsw-alias-state-business-primary) 76%, var(--dsw-alias-label-primary))) !important;
  color: var(--dsw-alias-label-on-accent, #fff) !important;
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent), 0 6px 16px color-mix(in srgb, var(--dsw-alias-state-business-primary) 22%, transparent) !important;
}
.wbd_root .wbd_starbtn:active{
  transform: scale(.97) !important;
}
/* 扫光条改走 --ease-instrument，与 .wbd_btn 同语言 */
.wbd_root .wbd_starbtn::after{
  transition: left .5s var(--ease-instrument) !important;
}
/* 导航标：去掉 #3ECFA0 混色，改混 label-primary；外投影换成内高光+轻凹槽 */
.wbd_root .wbd_navmark{
  background: linear-gradient(145deg, var(--dsw-alias-state-business-primary), color-mix(in srgb, var(--dsw-alias-state-business-primary) 58%, var(--dsw-alias-label-primary))) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 26%), inset 0 -6px 12px -8px rgb(0 0 0 / 20%) !important;
}
.wbd_root .wbd_navmark svg{
  fill: var(--dsw-alias-label-on-accent, #fff) !important;
}
/* 渠道标：--chan-accent 兜底本来就是宿主变量，收编写死的 #fff / #101828，外投影换内高光 */
.wbd_root .wbd_chanlogo{
  color: var(--dsw-alias-label-on-accent, #fff) !important;
  background: linear-gradient(150deg, var(--chan-accent, var(--dsw-alias-state-business-primary)), color-mix(in srgb, var(--chan-accent, var(--dsw-alias-state-business-primary)) 52%, var(--dsw-alias-bg-layer-3))) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 24%), inset 0 -8px 14px -10px rgb(0 0 0 / 22%) !important;
  transition: transform .3s var(--ease-settle) !important;
}
.wbd_root .wbd_chan:hover .wbd_chanlogo{
  transform: scale(1.05) rotate(-2deg) !important;
}

/* ── ⑩【返工·收编 SEASON 落地件】色板/选中 chip/渠道卡顶条 ─────────────── */
/* SEASON 数组在 JS(L1663) 里、靠内联 style 注入，CSS 改不了值；
   收编它落地的元素，让质感听宿主：色板加高光、chip 选中不再花、渠道卡顶条收敛 */
.wbd_root .wbd_swatch{
  border-radius: 3px !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 30%), inset 0 -1px 0 rgb(0 0 0 / 16%) !important;
}
/* chip 选中态：JS 注入彩色背景，这里压回宿主语言——主色薄涂+主色边，去掉杂色 */
.wbd_root .wbd_chip[aria-pressed="true"]{
  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent) !important;
  border-color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 55%, transparent) !important;
  color: var(--dsw-alias-state-business-primary) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 8%) !important;
}
/* 渠道卡顶条(::before 用 --chan-accent)：收敛高度与发光，听宿主凹槽语言 */
.wbd_root .wbd_chan::before{
  height: 2px !important;
  box-shadow: 0 1px 0 rgb(255 255 255 / 6%) !important;
}
.wbd_root .wbd_chan[data-state="on"]{
  border-color: color-mix(in srgb, var(--chan-accent, var(--dsw-alias-state-business-primary)) 30%, var(--dsw-alias-border-l2)) !important;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 7%) !important;
}

/* ── ⑩【返工·接上 pl5-tick】KPI/统计数字获得表针走格感 ─────────────── */
/* 挂到 KPI 大数字与统计卡数字：hover 时数字以机械顿挫走一格，模拟仪表指针跳动 */
.wbd_root .wbd_kpivalue,
.wbd_root .wbd_stat b{
  display: inline-block !important;
}
.wbd_root .wbd_kpi:hover .wbd_kpivalue,
.wbd_root .wbd_stat:hover b{
  animation: pl5-tick .34s var(--ease-instrument) 1 !important;
}
/* ==== V5 INSTRUMENT END ==== */
/* ── 聚合渠道 / 省 Token / 路由：新页面的表面 ─────────────────────────────
   动效一律走 150–250ms 的短过渡，不弹跳；reduced-motion 下由文件末尾的
   媒体查询整体关掉。wbd_rise 用 backwards 而不是 both：动画结束后元素回到
   样式表里的 transform，卡片的 hover 抬升才不会被动画的终态钉死。 */
.wbd_rise{animation:ofmrisein .22s cubic-bezier(.22,.61,.36,1) backwards}
@keyframes ofmrisein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.wbd_duo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(272px,100%),1fr));gap:12px;align-items:start}
.wbd_duo>*{min-width:0}
.wbd_picklist{display:grid;grid-template-columns:repeat(auto-fill,minmax(228px,1fr));gap:8px;max-height:330px;overflow:auto;padding:2px}
.wbd_pickrow{display:flex;flex-direction:column;gap:5px;align-items:stretch;text-align:left;font:inherit;padding:9px 11px;border-radius:11px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent);color:var(--dsw-alias-label-primary);cursor:pointer;transition:border-color .16s ease,background .16s ease,transform .16s ease}
.wbd_pickrow:hover:not(:disabled){border-color:var(--dsw-alias-state-business-primary);transform:translateY(-1px)}
.wbd_pickrow[aria-pressed="true"]{border-color:var(--dsw-alias-state-business-primary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,transparent)}
.wbd_pickrow:disabled{opacity:.55;cursor:default}
.wbd_pickhead{display:flex;align-items:center;gap:7px;min-width:0}
.wbd_pickhead b{font-size:12.5px;font-weight:650;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbd_pickmeta{display:flex;gap:7px;flex-wrap:wrap;font-size:10.5px;color:var(--dsw-alias-label-tertiary);min-width:0}
.wbd_picknote{font-size:10.5px;line-height:1.5;color:var(--dsw-alias-label-tertiary);overflow-wrap:anywhere}
.wbd_meter{height:9px;border-radius:99px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);overflow:hidden}
.wbd_meter i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,color-mix(in srgb,var(--dsw-alias-state-business-primary) 62%,transparent),var(--dsw-alias-state-business-primary));transition:width .55s cubic-bezier(.22,.61,.36,1)}
.wbd_member{display:flex;align-items:center;gap:8px;padding:6px 9px;border-radius:10px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 82%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 58%,transparent);font-size:11.5px;transition:border-color .16s ease,background .16s ease}
.wbd_member .wbd_id{flex:1;min-width:0}
.wbd_snippet{margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;line-height:1.6;padding:9px 11px;border-radius:10px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-secondary);white-space:pre;overflow:auto;max-height:230px}
@media (max-width:600px){.wbd_duo{grid-template-columns:1fr}.wbd_picklist{grid-template-columns:1fr}.wbd_member{flex-wrap:wrap}}
@media (prefers-reduced-motion:reduce){.wbd_rise,.wbd_page{animation:none}.wbd_pickrow,.wbd_member,.wbd_meter i,.wbd_card,.wbd_kpi,.wbd_chan{transition:none}.wbd_root .wbd_card:hover,.wbd_pickrow:hover:not(:disabled){transform:none}}

/* ── 推荐项目页：两张「去点 Star」的卡片 ─────────────────────────────────
   这一页只有一件事要促成——点开仓库、点下 Star。所以卡片比常规模型卡大一档，
   入场逐张错峰（--i 由调用方给），悬停抬升；主 CTA 是渐变星按钮，带一圈呼吸
   光环与悬停扫光；数字用 count-up 落地。全部只动 transform/opacity/颜色。
   动效降级：文件末尾的 reduced-motion 块统一关掉位移与动画。 */
.wbd_recogrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(360px,100%),1fr));gap:14px;align-items:stretch}
.wbd_recocard{position:relative;display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:18px;border:1px solid var(--dsw-alias-border-l2);background:linear-gradient(168deg,color-mix(in srgb,var(--dsw-alias-bg-layer-3) 86%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-2) 80%,transparent));box-shadow:inset 0 1px 0 rgb(255 255 255 / 7%),0 2px 8px rgb(0 0 0 / 5%),0 14px 34px color-mix(in srgb,var(--dsw-alias-state-business-primary) 6%,transparent);overflow:hidden;animation:wbd-reco-in .5s var(--ease-instrument) backwards;animation-delay:calc(var(--i,0)*90ms);transition:transform .24s var(--ease-instrument),box-shadow .28s ease,border-color .2s ease}
.wbd_recocard::before{content:"";position:absolute;inset:-45% 45% 50% -35%;pointer-events:none;opacity:0;background:radial-gradient(58% 58% at 32% 32%,color-mix(in srgb,var(--dsw-alias-state-business-primary) 13%,transparent),transparent 72%);transition:opacity .4s ease}
.wbd_recocard:hover::before{opacity:1}
.wbd_recocard:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-border-l2));box-shadow:inset 0 1px 0 rgb(255 255 255 / 10%),0 18px 44px color-mix(in srgb,var(--dsw-alias-state-business-primary) 15%,transparent)}
@keyframes wbd-reco-in{from{opacity:0;transform:translateY(16px) scale(.985)}to{opacity:1;transform:none}}
.wbd_recotop{display:flex;align-items:center;gap:11px;min-width:0}
.wbd_recomark{display:flex;align-items:center;justify-content:center;width:42px;height:42px;flex:none;border-radius:13px;color:var(--dsw-alias-label-on-accent,#fff);background:linear-gradient(145deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,var(--dsw-alias-label-primary)));box-shadow:inset 0 1px 0 rgb(255 255 255 / 28%),0 4px 12px color-mix(in srgb,var(--dsw-alias-state-business-primary) 24%,transparent);transition:transform .3s var(--ease-settle)}
.wbd_recomark svg{width:22px;height:22px;fill:currentColor}
.wbd_recocard:hover .wbd_recomark{transform:rotate(-4deg) scale(1.06)}
.wbd_recoid{display:flex;flex-direction:column;gap:2px;min-width:0}
.wbd_reconame{font-size:15px;font-weight:700;letter-spacing:-.2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbd_recorepo{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-tertiary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wbd_recobadge{margin-left:auto;flex:none;font-size:10.5px;font-weight:650;padding:3px 10px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 10%,transparent);color:var(--dsw-alias-state-business-primary);white-space:nowrap}
.wbd_recotagline{margin:0;font-size:13.5px;font-weight:650;line-height:1.5;letter-spacing:-.1px}
.wbd_recobody{margin:0;flex:1;font-size:12px;line-height:1.75;color:var(--dsw-alias-label-secondary)}
.wbd_recochips{display:flex;gap:6px;flex-wrap:wrap}
.wbd_recochip{font-size:10.5px;padding:3px 9px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 66%,transparent);color:var(--dsw-alias-label-secondary);transition:border-color .16s ease,color .16s ease,transform .16s ease}
.wbd_recochip:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 45%,var(--dsw-alias-border-l1));color:var(--dsw-alias-label-primary);transform:translateY(-1px)}
.wbd_recofoot{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:auto;padding-top:12px;border-top:1px solid var(--dsw-alias-border-l1)}
.wbd_recofacts{display:flex;gap:14px;flex-wrap:wrap;font-size:11px;color:var(--dsw-alias-label-tertiary)}
.wbd_recofact{display:flex;align-items:baseline;gap:5px}
.wbd_recofact b{font-size:13.5px;font-weight:700;color:var(--dsw-alias-label-primary);font-variant-numeric:tabular-nums}
.wbd_recoacts{display:flex;gap:8px;align-items:center;margin-left:auto}
.wbd_recogo{display:inline-flex;align-items:center;gap:6px;padding:9px 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 58%,transparent);color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:600;text-decoration:none;white-space:nowrap;transition:border-color .16s ease,color .16s ease,transform .16s ease,background .16s ease}
.wbd_recogo:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 50%,var(--dsw-alias-border-l2));color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 82%,transparent);transform:translateY(-1px)}
.wbd_recogo svg{width:12px;height:12px;fill:currentColor;opacity:.7;transition:transform .2s var(--ease-instrument)}
.wbd_recogo:hover svg{transform:translateX(2px)}
.wbd_recostar{position:relative;display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;overflow:hidden;font-size:13px;font-weight:700;letter-spacing:.1px;text-decoration:none;white-space:nowrap;color:var(--dsw-alias-label-on-accent,#fff);background:linear-gradient(135deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 58%,var(--dsw-alias-label-primary)));box-shadow:inset 0 1px 0 rgb(255 255 255 / 26%),0 6px 18px color-mix(in srgb,var(--dsw-alias-state-business-primary) 28%,transparent);transition:transform .18s var(--ease-settle),box-shadow .24s var(--ease-instrument),filter .2s ease}
.wbd_recostar:hover{transform:translateY(-2px) scale(1.02);filter:saturate(1.06);box-shadow:inset 0 1px 0 rgb(255 255 255 / 32%),0 12px 28px color-mix(in srgb,var(--dsw-alias-state-business-primary) 34%,transparent)}
.wbd_recostar:active{transform:scale(.97)}
.wbd_recostar svg{width:16px;height:16px;fill:currentColor;transition:transform .5s var(--ease-settle)}
.wbd_recostar:hover svg{transform:rotate(72deg) scale(1.15)}
.wbd_recostar::after{content:"";position:absolute;top:0;bottom:0;width:36%;left:-45%;pointer-events:none;background:linear-gradient(100deg,transparent,rgb(255 255 255 / 38%),transparent);transform:skewX(-18deg);transition:left .6s var(--ease-instrument)}
.wbd_recostar:hover::after{left:115%}
.wbd_recostarring{position:absolute;inset:0;border-radius:inherit;pointer-events:none;border:1px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 62%,transparent);animation:wbd-reco-ring 2.8s var(--ease-instrument) infinite}
@keyframes wbd-reco-ring{0%{opacity:.6;transform:scale(1)}70%,100%{opacity:0;transform:scale(1.22)}}
.wbd_recoglow{position:absolute;inset:-50% -12% auto;height:175%;z-index:0;pointer-events:none;background:radial-gradient(42% 52% at 24% 62%,color-mix(in srgb,var(--dsw-alias-state-business-primary) 15%,transparent),transparent 70%),radial-gradient(38% 46% at 78% 38%,color-mix(in srgb,var(--dsw-alias-state-success-primary) 11%,transparent),transparent 72%);filter:blur(10px);animation:wbd-reco-aurora 18s ease-in-out infinite alternate}
@keyframes wbd-reco-aurora{from{transform:translate3d(-3%,1%,0) scale(1)}to{transform:translate3d(3%,-2%,0) scale(1.08)}}
.wbd_reconote{margin:0;font-size:11px;line-height:1.6;color:var(--dsw-alias-label-tertiary)}
@media (max-width:600px){.wbd_recogrid{grid-template-columns:1fr}.wbd_recoacts{width:100%;margin-left:0}}
@media (prefers-reduced-motion:reduce){.wbd_recocard,.wbd_recostar,.wbd_recogo,.wbd_recochip,.wbd_recomark{animation:none;transition:border-color .12s ease,background .12s ease,box-shadow .12s ease,opacity .12s ease,color .12s ease}.wbd_recocard:hover,.wbd_recostar:hover,.wbd_recostar:active,.wbd_recogo:hover,.wbd_recochip:hover,.wbd_recocard:hover .wbd_recomark{transform:none}.wbd_recostar::after,.wbd_recostarring,.wbd_recoglow{display:none}}

/* 装饰特效默认关闭；鱼缸独立保留。布局用的 transform 不受影响。 */
.wbd_root[data-wbd-effects="off"]::before{content:none}
.wbd_root[data-wbd-effects="off"],
.wbd_root[data-wbd-effects="off"] :not(.wbd_tank):not(.wbd_tank *){
 backdrop-filter:none!important;-webkit-backdrop-filter:none!important;filter:none!important;
 animation:none!important;transition:none!important;will-change:auto!important;
}
.wbd_root[data-wbd-effects="off"] :not(.wbd_tank):not(.wbd_tank *)::before,
.wbd_root[data-wbd-effects="off"] :not(.wbd_tank):not(.wbd_tank *)::after{
 animation:none!important;transition:none!important;filter:none!important;
}
.wbd_root[data-wbd-effects="off"] :is(.wbd_nav,.wbd_panel,.wbd_hero,.wbd_glass){background:var(--dsw-alias-bg-layer-2)!important}
.wbd_root[data-wbd-effects="off"] :is(.wbd_recoglow,.wbd_recostarring){display:none!important}
/* Only the hovered/pressed control itself may lose its motion transform.
   The :hover pseudo-class also matches every ancestor, and the nav uses
   translateX to centre the selector over the settings dialog: stripping that
   layout transform on ancestor hover made the whole selector jump sideways
   for as long as the pointer rested on any of its buttons. */
.wbd_root[data-wbd-effects="off"] :not(.wbd_tank):not(.wbd_tank *):not(.wbd_nav):is(:hover,:active){transform:none!important}
.wbd_root[data-wbd-effects="off"] :is(.wbd_btn,.wbd_starbtn)::after{content:none!important}
.wbd_tank[data-wbd-motion="off"] *{animation-play-state:paused!important}
.wbd_root[data-wbd-active="false"] *,
.wbd_root[data-wbd-active="false"] *::before,
.wbd_root[data-wbd-active="false"] *::after{animation-play-state:paused!important}
@media(prefers-reduced-motion:reduce){
 .wbd_root *,.wbd_root *::before,.wbd_root *::after{animation:none!important;transition:none!important}
}

/* Preserve the upstream horizontal navigation within narrow settings panes. */
.wbd_root.wbd_shell{width:100%;min-width:0;letter-spacing:0}
.wbd_shell .wbd_navbrand{min-width:0;white-space:normal;letter-spacing:0}
.wbd_shell .wbd_tabs{min-width:0}
.wbd_shell .wbd_tab{letter-spacing:0}
.wbd_workspace{min-width:0;max-width:100%;overflow-wrap:anywhere}
.wbd_studio_frame{display:block;width:100%;height:clamp(460px,74vh,1080px);border:1px solid var(--dsw-alias-border-l2);border-radius:16px;box-sizing:border-box;background:var(--dsw-alias-bg-layer-2)}
.wbd_provider_discovery{min-width:0;gap:12px}
.wbd_provider_discovery>.wbd_directoryactions{justify-content:flex-start}
.wbd_directory_status{font-size:12px;line-height:1.6;margin:0;padding:9px 12px;border-radius:10px;background:var(--dsw-alias-bg-layer-2);border-inline-start:3px solid var(--dsw-alias-state-warning-primary,#f0a441);overflow-wrap:anywhere}
.wbd_directory_status[data-status=verified],.wbd_directory_status[data-status=checking]{border-color:var(--wbd-accent)}
.wbd_provider_discovery>.wbd_input{width:100%;box-sizing:border-box;min-width:0}
.wbd_provider_discovery_card{min-width:0;transition:border-color .16s ease,background-color .16s ease}
.wbd_provider_discovery_card:focus-within{border-color:var(--wbd-accent)}
.wbd_provider_model_facts{display:flex;flex-wrap:wrap;gap:5px}
.wbd_provider_models summary{cursor:pointer;font-size:13px;font-weight:600;padding:4px 0}
.wbd_provider_discovery_card .wbd_tagpill{white-space:normal;overflow-wrap:anywhere;flex-shrink:1}
@media(prefers-reduced-motion:reduce){.wbd_provider_discovery_card{transition:none}}
.wbd_workspace>.wbd_page{min-width:0;width:100%}
.wbd_modelworkspace{min-width:0;gap:12px}
.wbd_workspacetabs{display:flex;flex-wrap:wrap;align-items:center;gap:4px;padding-bottom:8px;border-bottom:1px solid var(--dsw-alias-border-l1)}
.wbd_workspacetab{position:relative;font:inherit;font-size:12px;font-weight:600;letter-spacing:0;cursor:pointer;padding:8px 14px;border:1px solid transparent;border-radius:8px;color:var(--dsw-alias-label-secondary);background:transparent;transition:color .18s ease,background-color .18s ease,border-color .18s ease}
.wbd_workspacetab::after{content:"";position:absolute;left:14px;right:14px;bottom:-9px;height:2px;border-radius:2px 2px 0 0;background:var(--dsw-alias-state-business-primary);transform:scaleX(0);transform-origin:center;transition:transform .24s cubic-bezier(.3,.7,.3,1)}
.wbd_workspacetab:hover{background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}
.wbd_workspacetab[aria-selected="true"]{background:var(--dsw-alias-bg-layer-3);border-color:var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary)}
.wbd_workspacetab[aria-selected="true"]::after{transform:scaleX(1)}
.wbd_workspacetab:focus-visible,.wbd_tab:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.wbd_workspaceview{min-width:0;animation:wbd_workspaceview_in .28s ease}
.wbd_workspaceview[hidden]{display:none}
@keyframes wbd_workspaceview_in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.wbd_enginebar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;min-height:32px;margin-bottom:0}
.wbd_enginebar h2{display:flex;align-items:center;gap:9px;margin:0;font-size:18px;font-weight:650}
.wbd_enginebar h2::before{content:"";width:9px;height:9px;border-radius:3px;flex:none;background:linear-gradient(135deg,var(--dsw-alias-state-business-primary),var(--dsw-alias-state-success-primary))}
.wbd_engineworkspace{gap:8px}
.wbd_enginepanel{position:static;display:flex;flex-direction:column;gap:8px;box-sizing:border-box;width:100%;max-width:none;max-height:none;min-width:0;margin:0;padding:0;border:0;background:transparent;color:inherit}
.wbd_enginetools{display:flex;align-items:center;gap:4px;flex:none}
.wbd_engineicon{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:1px solid var(--dsw-alias-border-l1);border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;flex:none;transition:color .16s ease,background-color .16s ease,border-color .16s ease,transform .12s ease,box-shadow .16s ease}
.wbd_engineicon:hover{background:var(--dsw-alias-bg-layer-3);color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-border-l2);transform:translateY(-1px)}
.wbd_engineicon:active{transform:translateY(0) scale(.96)}
.wbd_engineicon:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.wbd_engineicon svg{display:block;width:16px;height:16px;transition:transform .3s ease}
.wbd_engineicon:hover svg{transform:rotate(12deg)}
.wbd_engineframe{display:block;width:100%;height:min(65dvh,clamp(420px,calc(100dvh - 340px),900px));border:1px solid var(--dsw-alias-border-l1);border-radius:10px;background:var(--dsw-alias-bg-layer-1);color-scheme:normal;animation:wbd_engineframe_in .4s ease}
@keyframes wbd_engineframe_in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.wbd_engineempty{display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:var(--wbd-s5) var(--wbd-s4);border:1px solid var(--dsw-alias-border-l1);border-radius:var(--wbd-r-l);background:var(--dsw-alias-bg-layer-2);box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);animation:wbd_workspaceview_in .3s ease}
.wbd_enginestarting{display:inline-flex;align-items:center;gap:9px}
.wbd_enginestarting::before{content:"";width:13px;height:13px;border-radius:50%;flex:none;border:2px solid color-mix(in srgb,var(--dsw-alias-state-business-primary) 32%,transparent);border-top-color:var(--dsw-alias-state-business-primary);animation:wbd_engine_spin .9s linear infinite}
@keyframes wbd_engine_spin{to{transform:rotate(360deg)}}
.wbd_engineoverlay{position:fixed!important;inset:0;z-index:1900!important;display:flex!important;flex-direction:column;box-sizing:border-box;width:100%!important;height:100dvh;max-width:none!important;min-height:0;padding:12px 16px;background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);gap:10px;animation:wbd_engineoverlay_in .26s cubic-bezier(.2,.9,.3,1)}
@keyframes wbd_engineoverlay_in{from{opacity:0;transform:scale(.985)}to{opacity:1;transform:none}}
.wbd_engineoverlay .wbd_enginebar{flex:none}
.wbd_engineoverlay .wbd_engineframe{height:100%;min-height:0;flex:1}
.wbd_optionalbody{display:flex;flex-direction:column;gap:12px;min-width:0}
.wbd_optionalcontrols{display:flex;flex-direction:column;gap:12px;min-width:0}
.wbd_optionalcontrols p{margin:0;overflow-wrap:anywhere}
.wbd_optionalcontrols a{color:var(--dsw-alias-state-business-primary);overflow-wrap:anywhere}
.wbd_optionalmanage>summary{cursor:pointer;font-weight:600;padding:8px 0}
.wbd_optionalstatus{align-items:baseline;justify-content:space-between}
.wbd_optionalreason,.wbd_optionaldigest{overflow-wrap:anywhere;word-break:break-word}
.wbd_optionalheading{font-size:14px;margin:4px 0 0}
.wbd_optionalversions{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(320px,100%),1fr));gap:10px;min-width:0}
.wbd_optionalversions>.wbd_panel{display:flex;flex-direction:column;gap:10px;min-width:0}
.wbd_optionalprogress{display:flex;flex-direction:column;gap:7px;font-size:12px}
.wbd_optionalprogress progress{width:100%;height:9px;accent-color:var(--dsw-alias-state-business-primary)}
.wbd_engineoverlay .wbd_optionalbody{flex:1;min-height:0;overflow:auto;padding:1px}
.wbd_engineoverlay .wbd_optionalbody .wbd_engineframe{flex:none;height:70dvh;min-height:300px}
.wbd_directory>*{animation:ofmrisein .3s ease backwards}
.wbd_directory>*:nth-child(2){animation-delay:.03s}
.wbd_directory>*:nth-child(3){animation-delay:.06s}
.wbd_directory>*:nth-child(4){animation-delay:.09s}
.wbd_directory>*:nth-child(5){animation-delay:.12s}
.wbd_directory>*:nth-child(6){animation-delay:.15s}
.wbd_directory>*:nth-child(n+7){animation-delay:.18s}
.wbd_directory .wbd_chan.compact,.wbd_directory .wbd_provider{transition:border-color .18s ease,box-shadow .18s ease,transform .18s ease}
.wbd_directory .wbd_chan.compact:hover,.wbd_directory .wbd_provider:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 42%,var(--dsw-alias-border-l2));box-shadow:0 4px 16px rgb(0 0 0 / 7%);transform:translateY(-1px)}
.wbd_subaccount{animation:ofmrisein .3s ease backwards}
.wbd_subaccount:nth-child(2){animation-delay:.04s}
.wbd_subaccount:nth-child(3){animation-delay:.08s}
.wbd_subaccount:nth-child(n+4){animation-delay:.12s}
.wbd_subwindow progress{transition:opacity .3s ease}
.wbd_shell .wbd_grid{grid-template-columns:repeat(auto-fill,minmax(min(252px,100%),1fr))}
.wbd_shell :is(input,textarea,select){max-width:100%}
@media(max-width:420px){
 .wbd_shell .wbd_nav{gap:8px;padding:8px}
}
/* ── 扩展市场卡片与详情抽屉（2.8.1 新增页签，其余样式全部复用既有令牌） ── */
.wbd_extcard{gap:10px;padding-left:17px}
.wbd_extcard::before{content:"";position:absolute;left:6px;top:13px;bottom:13px;width:3px;border-radius:999px;background:var(--dsw-alias-state-business-primary);opacity:.75;transition:opacity .2s var(--ease-instrument)}
.wbd_extcard.channel::before{background:linear-gradient(180deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 30%,transparent))}
.wbd_extcard.enhancement::before{background:linear-gradient(180deg,var(--dsw-alias-state-success-primary),color-mix(in srgb,var(--dsw-alias-state-success-primary) 30%,transparent))}
.wbd_extcard:hover::before{opacity:1}
.wbd_extgrid>.wbd_extcard{animation:ofmrisein .4s var(--ease-instrument) backwards;animation-delay:calc(var(--i,0)*45ms)}
/* 骨架与真实卡片同高同节奏：加载完成时网格不跳动 */
.wbd_extskel{position:relative;overflow:hidden;border-radius:13px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 80%,transparent);min-height:172px;padding:16px 16px 14px 17px;display:flex;flex-direction:column;gap:9px;animation:ofmrisein .4s var(--ease-instrument) backwards;animation-delay:calc(var(--i,0)*45ms)}
.wbd_extskel::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(100deg,transparent 30%,color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent) 50%,transparent 70%);transform:translateX(-100%);animation:wbd-skel-shine 1.8s ease-in-out infinite}
.wbd_extskel i{display:block;height:11px;border-radius:6px;background:color-mix(in srgb,var(--dsw-alias-label-secondary) 14%,transparent);animation:ofmpulse 1.8s ease-in-out infinite}
.wbd_extskel i:first-child{height:34px;width:34px !important;border-radius:10px}
.wbd_extdetail{width:min(560px,92vw)}
.wbd_extdetail:focus{outline:none}
.wbd_extcard .wbd_id{white-space:normal;text-overflow:clip;line-height:1.5}
/* 卡片头：字母头像 + 标题列；详情弹层头复用同一行排布（后声明覆盖弹层的纵向列） */
.wbd_exthead{display:flex;flex-direction:row;align-items:center;gap:10px;min-width:0}
.wbd_exttitle{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}
.wbd_extavatar{flex:none;width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:750;color:var(--dsw-alias-label-on-accent,#fff);background:linear-gradient(135deg,var(--dsw-alias-state-business-primary),color-mix(in srgb,var(--dsw-alias-state-business-primary) 55%,#000));box-shadow:inset 0 1px 0 rgb(255 255 255 / 22%),0 2px 6px color-mix(in srgb,var(--dsw-alias-state-business-primary) 30%,transparent);transition:transform .2s var(--ease-instrument)}
.wbd_extavatar.enhancement{background:linear-gradient(135deg,var(--dsw-alias-state-success-primary),color-mix(in srgb,var(--dsw-alias-state-success-primary) 55%,#000));box-shadow:inset 0 1px 0 rgb(255 255 255 / 22%),0 2px 6px color-mix(in srgb,var(--dsw-alias-state-success-primary) 30%,transparent)}
.wbd_extcard:hover .wbd_extavatar{transform:scale(1.06)}
.wbd_extcard .wbd_cardhead{gap:6px}
/* 简介固定两行：等高网格里所有卡片的标签行落在同一水平线 */
.wbd_extblurb{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;min-height:0;height:2.9em;font-size:11.5px;line-height:1.45}
.wbd_extfoot{display:flex;gap:8px;align-items:center;padding-top:9px;margin-top:auto;border-top:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 72%,transparent)}
.wbd_extfoot .wbd_btn+.wbd_btn,.wbd_extfoot .wbd_badge{margin-left:auto}
/* 工具行：搜索框内嵌 / 快捷键角标 */
.wbd_exttoolbar{flex-wrap:wrap}
.wbd_extsearch{position:relative;display:inline-flex;align-items:center}
.wbd_extsearch .wbd_input{padding-right:30px}
.wbd_kbd{position:absolute;right:9px;pointer-events:none;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;line-height:1;padding:3px 6px;border-radius:6px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-tertiary);background:var(--dsw-alias-bg-layer-1);box-shadow:inset 0 -1px 0 var(--dsw-alias-border-l1)}
/* 空态：与页面同语言的中性卡，不再是一圈虚线 */
.wbd_extempty{
  display:flex;flex-direction:column;align-items:center;gap:var(--wbd-s3);
  padding:var(--wbd-s6) var(--wbd-s4);
  border:1px solid var(--dsw-alias-border-l1);border-radius:var(--wbd-r-l);
  background:var(--dsw-alias-bg-layer-2);
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);
}
.wbd_extempty .wbd_note{margin:0;text-align:center;max-width:44ch}
.wbd_extorigins{display:flex;flex-wrap:wrap;gap:6px}
.wbd_extorigins code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;padding:3px 8px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 74%,transparent);color:var(--dsw-alias-label-secondary)}
.wbd_extdetail .wbd_anntitle{font-size:16.5px}
.wbd_extdetail .wbd_annsub{overflow-wrap:anywhere}
.wbd_extdetail .wbd_annfoot .wbd_badge{margin-left:0}
/* 更新内容：详情弹层里的 newest-first 发布说明列表 */
.wbd_changelog{list-style:none;margin:2px 0 0;padding:0;display:flex;flex-direction:column;gap:5px}
.wbd_changelog li{font-size:12px;line-height:1.55;color:var(--dsw-alias-label-secondary);padding:6px 9px;border-radius:8px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 78%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent);overflow-wrap:anywhere}
.wbd_changelog li:first-child{color:var(--dsw-alias-label-primary)}
/* 封面横幅：负 margin 出血到卡片内缘（padding 上 12/右 13/左 17），加载失败由
   组件整块退场；详情弹层第一子元素自然贴顶，仅配内圆角 */
.wbd_extcover{position:relative;height:96px;flex:none;margin:-12px -13px 0 -17px;border-radius:12px 12px 0 0;overflow:hidden;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 55%,transparent);border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 82%,transparent)}
.wbd_extcover img{display:block;width:100%;height:100%;object-fit:cover}
.wbd_extdetail .wbd_extcover{height:150px;margin:0;border-radius:17px 17px 0 0;border-bottom:1px solid var(--dsw-alias-border-l2)}
.wbd_extdetail .wbd_annhead{position:relative}
/* 标签点选浏览 / 接管内置渠道徽标 / 分段控件计数（magpie 市场的分类手势） */
.wbd_tagbtn{cursor:pointer;font:inherit;transition:border-color .18s var(--ease-instrument),color .18s var(--ease-instrument),transform .18s var(--ease-instrument)}
.wbd_tagbtn:hover{border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary) 62%,transparent);color:var(--dsw-alias-state-business-primary);transform:translateY(-1px)}
.wbd_replacetag{flex:none;font-size:10px;font-weight:700;line-height:1;padding:2px 8px;border-radius:999px;white-space:nowrap;color:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f2a65a) 80%,var(--dsw-alias-label-primary));background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f2a65a) 22%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-state-warning-primary,#f2a65a) 52%,transparent)}
.wbd_segcount{margin-left:5px;font-size:9.5px;font-weight:650;color:var(--dsw-alias-label-tertiary);background:color-mix(in srgb,var(--dsw-alias-label-secondary) 10%,transparent);padding:1px 5px;border-radius:999px}
.wbd_seg button[aria-pressed="true"] .wbd_segcount{color:var(--dsw-alias-label-secondary)}
/* 2.10 增补：soak 说明行、索引来源徽标、最近操作行、模型货架、清单导入标签 */
.wbd_soakline{margin:2px 0 0;font-size:11.5px;line-height:1.55;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.wbd_extsource{flex:none;font-size:10.5px;line-height:1;padding:4px 10px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2);color:var(--dsw-alias-label-secondary);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 74%,transparent);white-space:nowrap}
.wbd_importlabel{display:inline-flex;align-items:center}
.wbd_audrows{display:flex;flex-direction:column;gap:4px}
.wbd_audrow{display:flex;align-items:baseline;gap:10px;font-size:12px;flex-wrap:wrap}
.wbd_audrow code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:11px;color:var(--dsw-alias-label-secondary)}
.wbd_audat{flex:none;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.wbd_inlinehint{display:inline-flex;align-items:center;cursor:help}
.wbd_modelshelf{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.wbd_modelchip{font-size:10.5px;line-height:1;padding:4px 9px;border-radius:999px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 82%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 62%,transparent);color:var(--dsw-alias-label-secondary);white-space:nowrap;max-width:210px;overflow:hidden;text-overflow:ellipsis}
/* 封面淡入：字节到位前不占住卡片顶部的视觉重量 */
.wbd_extcover img{opacity:0;transition:opacity .45s var(--ease-instrument)}
.wbd_extcover img.wbd_loaded{opacity:1}
/* ── 反馈与许愿 ──────────────────────────────────────────────────────────── */
/* 设备码：等宽大字号 + 字距，用户要照着念到另一个窗口里 */
.wbd_fbcode{display:flex;flex-direction:column;gap:8px;align-items:flex-start}
.wbd_fbcodeval{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:26px;font-weight:700;letter-spacing:.16em;line-height:1.2;padding:10px 16px;border-radius:12px;border:1px solid var(--dsw-alias-border-l2);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 70%,transparent);color:var(--dsw-alias-label-primary);user-select:all}
.wbd_fbgate{display:flex;flex-direction:column;gap:10px;align-items:flex-start}
.wbd_fbgate h3{margin:0;font-size:15px;font-weight:650;color:var(--dsw-alias-label-primary)}
.wbd_fbform{display:flex;flex-direction:column;gap:12px}
.wbd_fbfield{display:flex;flex-direction:column;gap:6px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary)}
.wbd_fbtext{resize:vertical;min-height:150px;line-height:1.6;font-weight:400}
.wbd_fbfoot{align-items:center}
.wbd_fbfoot .wbd_note{margin-left:auto;font-variant-numeric:tabular-nums}
.wbd_fbreceipt{margin:0;font-size:12px;color:var(--dsw-alias-state-success-primary)}
/* 类型切换：两枚等宽按钮，选中态用底色而不是描边，和导航的滑片语言一致 */
.wbd_fbsegments{display:inline-flex;gap:4px;padding:3px;border-radius:11px;border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 82%,transparent);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 58%,transparent);align-self:flex-start}
.wbd_fbseg{font:inherit;font-size:12px;font-weight:600;padding:6px 14px;border-radius:8px;border:0;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;transition:color .18s ease,background .18s ease}
.wbd_fbseg[data-on="true"]{color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 16%,transparent)}
.wbd_fbseg:hover:not(:disabled){color:var(--dsw-alias-label-primary)}
.wbd_fbseg:disabled{cursor:default;opacity:.6}
.wbd_fbseg:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}

/* ═══════════════════════════════════════════════════════════════════════
   黑白设计系统（2026-12-05 重做）
   思路：层级靠「三层表面 + 描边 + 顶部内高光 + 投影」读出来，不靠彩色堆叠。
   品牌蓝只出现在交互强调位（主按钮、选中态、链接、渠道卡顶线）；
   状态色（绿/橙/红）只留给可用性徽章；其余走中性灰阶。
   这里的规则写在样式表最末尾，是最后一条覆盖层：上面几千行历史样式
   仍然生效，但凡与下述令牌冲突的，一律以这里为准。
   ═══════════════════════════════════════════════════════════════════════ */
.wbd_root{
  /* 中性色阶：--wbd-ink 随宿主明暗翻转，--wbd-paper 永远是它的反面 */
  --wbd-ink:var(--dsw-alias-label-primary);
  --wbd-ink-2:var(--dsw-alias-label-secondary);
  --wbd-ink-3:var(--dsw-alias-label-tertiary);
  --wbd-paper:var(--dsw-alias-bg-layer-1);
  --wbd-well:var(--dsw-alias-bg-layer-2);
  --wbd-hair:var(--dsw-alias-border-l1);
  --wbd-line:var(--dsw-alias-border-l2);
  /* 状态色：只给可用性徽章 */
  --wbd-ok:var(--dsw-alias-state-success-primary);
  --wbd-warn:var(--dsw-alias-state-warning-primary,#f0a441);
  --wbd-bad:var(--dsw-alias-state-error-primary);
  /* 强调色：主按钮 / 选中态 / 链接。默认取宿主品牌蓝，宿主没给就退到中性墨色 */
  --wbd-accent:var(--dsw-alias-state-business-primary,var(--dsw-alias-label-primary));
  --wbd-accent-soft:color-mix(in srgb,var(--wbd-accent) 12%,transparent);
  --wbd-accent-line:color-mix(in srgb,var(--wbd-accent) 42%,transparent);
  /* 间距与圆角节奏：4 的倍数，卡片内边距全站统一 */
  --wbd-s1:4px;--wbd-s2:8px;--wbd-s3:12px;--wbd-s4:16px;--wbd-s5:20px;--wbd-s6:24px;
  --wbd-r-s:8px;--wbd-r-m:12px;--wbd-r-l:16px;--wbd-r-xl:20px;
  /* 动效：进场快、收场慢；位移只用 1–2px，靠缓动曲线给质感 */
  --wbd-out:cubic-bezier(.16,1,.3,1);
  --wbd-spring:cubic-bezier(.34,1.4,.4,1);
  --wbd-t-fast:140ms;--wbd-t:220ms;--wbd-t-slow:320ms;
  /* 三档投影：贴地 / 悬停升起 / 浮层。带一点品牌色偏，暗色下也不发灰 */
  --wbd-shadow-1:0 1px 2px rgb(0 0 0 / 6%),0 2px 6px -2px color-mix(in srgb,var(--wbd-accent) 10%,transparent);
  --wbd-shadow-2:0 10px 28px -14px rgb(0 0 0 / 26%),0 2px 6px -2px color-mix(in srgb,var(--wbd-accent) 16%,transparent);
  --wbd-shadow-3:0 24px 56px -20px rgb(0 0 0 / 38%),0 4px 12px -4px color-mix(in srgb,var(--wbd-accent) 14%,transparent);
  /* 顶部内高光：让平色块读出「被光打到」，是层次感的主要来源 */
  --wbd-sheen:inset 0 1px 0 rgb(255 255 255 / 7%);
  gap:calc(var(--wbd-s4)*1.25);
}
/* 页：整页淡入上移 6px；卡片网格错峰进场 */
.wbd_page{gap:var(--wbd-s5);animation:ofmpagein .38s var(--wbd-out) both}
@keyframes ofmpagein{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes ofmrisein{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}

/* ── 表面：面板 / 卡片 / 浮层 ─────────────────────────────────────────
   统一 1px 描边 + 顶部内高光 + 贴地投影；hover 时描边转深、阴影升起、位移 1px。
   面板比卡片「更高一层」：面板带毛玻璃，卡片是实底。 */
.wbd_root .wbd_panel,
.wbd_root .wbd_card,
.wbd_root .wbd_chan,
.wbd_root .wbd_provider{
  border:1px solid var(--wbd-line);
  border-radius:var(--wbd-r-l);
  background:var(--wbd-paper)!important;
  box-shadow:var(--wbd-shadow-1),var(--wbd-sheen)!important;
  transition:border-color var(--wbd-t) var(--wbd-out),box-shadow var(--wbd-t-slow) var(--wbd-out),transform var(--wbd-t) var(--wbd-out)!important;
}
.wbd_root .wbd_panel{
  background:color-mix(in srgb,var(--wbd-paper) 84%,transparent)!important;
  backdrop-filter:none;-webkit-backdrop-filter:none;
}
.wbd_root .wbd_card,
.wbd_root .wbd_chan,
.wbd_root .wbd_provider{border-radius:var(--wbd-r-m)}
.wbd_root :is(.wbd_card,.wbd_chan,.wbd_provider):hover{
  border-color:color-mix(in srgb,var(--wbd-accent) 46%,var(--wbd-line))!important;
  box-shadow:var(--wbd-shadow-2),var(--wbd-sheen)!important;
  transform:translateY(-1px)!important;
}
/* 渠道卡顶部那条品牌渐变线：类型一眼可辨，也是整页唯一的大面积强调 */
.wbd_root .wbd_chan::before{
  background:linear-gradient(90deg,var(--wbd-accent),color-mix(in srgb,var(--wbd-accent) 24%,transparent));
  opacity:.85;height:2px;
}
.wbd_root .wbd_chan:hover::before{opacity:1}
.wbd_root .wbd_chanlogo{
  background:var(--wbd-accent);color:#fff;
  box-shadow:0 1px 2px color-mix(in srgb,var(--wbd-accent) 40%,transparent);border-radius:var(--wbd-r-s);
}
.wbd_root .wbd_chan:hover .wbd_chanlogo{transform:none}
.wbd_root .wbd_chanstate{border-color:var(--wbd-hair);background:var(--wbd-well)}
.wbd_root .wbd_extcard::before{background:var(--wbd-accent);opacity:.5}
.wbd_root .wbd_extcard:hover::before{opacity:1}
.wbd_root .wbd_extavatar{background:var(--wbd-accent);color:#fff;box-shadow:0 1px 2px color-mix(in srgb,var(--wbd-accent) 36%,transparent)}
.wbd_root .wbd_extavatar.enhancement{
  background:var(--wbd-well);color:var(--wbd-ink-2);
  border:1px solid var(--wbd-line);box-shadow:none;
}
/* 面板标题：小字 + 字距，读作标签而不是标题 */
.wbd_root .wbd_paneltitle{font-size:11px;font-weight:650;letter-spacing:.6px;text-transform:uppercase;color:var(--wbd-ink-3)}
.wbd_root .wbd_sec{gap:var(--wbd-s3)}
.wbd_root .wbd_sechead{padding-bottom:var(--wbd-s2);border-bottom:1px solid var(--wbd-hair);gap:var(--wbd-s2) var(--wbd-s3)}
.wbd_root .wbd_sec_title{font-size:13px;font-weight:680;letter-spacing:-.1px;color:var(--wbd-ink)}
.wbd_root .wbd_sec_hint{font-size:11.5px;color:var(--wbd-ink-3)}

/* ── 页头 hero：克制的径向光晕 + 毛玻璃，比 11 月那版淡一档 ─────────── */
.wbd_root .wbd_hero{
  position:relative;overflow:hidden;
  border:1px solid var(--wbd-line);border-radius:var(--wbd-r-xl);
  background:linear-gradient(165deg,color-mix(in srgb,var(--wbd-well) 86%,transparent),color-mix(in srgb,var(--wbd-paper) 90%,transparent))!important;
  box-shadow:var(--wbd-shadow-1),var(--wbd-sheen)!important;
  backdrop-filter:none;-webkit-backdrop-filter:none;
  padding:var(--wbd-s5);gap:var(--wbd-s4);
}
.wbd_root .wbd_hero::before{
  content:"";position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(120% 150% at 10% -24%,color-mix(in srgb,var(--wbd-accent) 15%,transparent),transparent 58%),
    radial-gradient(90% 120% at 92% 128%,color-mix(in srgb,var(--wbd-ok) 8%,transparent),transparent 60%);
}
.wbd_root .wbd_hero>*{position:relative}
.wbd_root .wbd_pagetitle h2{
  font-size:20px;font-weight:700;letter-spacing:-.4px;
  color:var(--wbd-ink);
}
.wbd_root .wbd_pagesub{font-size:12px;color:var(--wbd-ink-2);max-width:64ch}
.wbd_root .wbd_glass{
  background:color-mix(in srgb,var(--wbd-well) 74%,transparent);
  backdrop-filter:none;-webkit-backdrop-filter:none;
  border-color:var(--wbd-line);
}

/* ── 卡片内部节奏：统一内边距、统一头/身/脚 ─────────────────────────── */
.wbd_root .wbd_card{gap:var(--wbd-s2);padding:var(--wbd-s4) var(--wbd-s4) var(--wbd-s3)}
.wbd_root .wbd_cardhead{gap:6px;min-height:20px}
.wbd_root .wbd_cardname{font-size:13.5px;font-weight:660;letter-spacing:-.15px;color:var(--wbd-ink)}
.wbd_root .wbd_id{font-size:10.5px;color:var(--wbd-ink-3)}
.wbd_root .wbd_tags{gap:4px}
.wbd_root .wbd_metrics{font-size:10.5px;color:var(--wbd-ink-3);gap:var(--wbd-s3)}
/* 卡片脚（开关/按钮行）贴底，等高网格里自然对齐 */
.wbd_root .wbd_card>.wbd_row:last-child,
.wbd_root .wbd_card>.wbd_sec:last-child{margin-top:auto;padding-top:var(--wbd-s2)}

/* ── 网格：等高列，卡片不再大小不均 ─────────────────────────────────── */
.wbd_root .wbd_grid{grid-template-columns:repeat(auto-fill,minmax(min(268px,100%),1fr));gap:var(--wbd-s3);align-items:stretch}
.wbd_root .wbd_grid>.wbd_card{height:100%}
.wbd_root .wbd_chanwrap{grid-template-columns:repeat(auto-fill,minmax(min(330px,100%),1fr));gap:var(--wbd-s3);align-items:stretch}
.wbd_root .wbd_chanwrap>.wbd_chan{height:100%}
.wbd_root .wbd_extgrid{align-items:stretch}

/* ── 徽章/标签：默认中性；只有状态徽章带色 ─────────────────────────── */
.wbd_root :is(.wbd_tag,.wbd_chip,.wbd_pill,.wbd_chantag,.wbd_badge){
  font-size:10.5px;font-weight:560;line-height:1;
  padding:4px 8px;border-radius:999px;
  border:1px solid var(--wbd-hair);background:var(--wbd-well);color:var(--wbd-ink-2);
  box-shadow:none;
}
.wbd_root .wbd_tag.cap,
.wbd_root .wbd_tag.cap.fast,
.wbd_root .wbd_chantag{
  border-color:var(--wbd-line);background:transparent;color:var(--wbd-ink);
  font-weight:620;
}
.wbd_root .wbd_tag.fast{color:var(--wbd-ok);border-color:color-mix(in srgb,var(--wbd-ok) 40%,transparent);background:color-mix(in srgb,var(--wbd-ok) 10%,transparent)}
.wbd_root .wbd_badge{font-weight:620}
.wbd_root .wbd_badge.available{color:var(--wbd-ok);border-color:color-mix(in srgb,var(--wbd-ok) 40%,transparent);background:color-mix(in srgb,var(--wbd-ok) 10%,transparent)}
.wbd_root .wbd_badge.region-blocked{color:var(--wbd-warn);border-color:color-mix(in srgb,var(--wbd-warn) 40%,transparent);background:color-mix(in srgb,var(--wbd-warn) 10%,transparent)}
.wbd_root .wbd_badge.throttled,
.wbd_root .wbd_badge.unavailable{color:var(--wbd-bad);border-color:color-mix(in srgb,var(--wbd-bad) 40%,transparent);background:color-mix(in srgb,var(--wbd-bad) 10%,transparent)}
.wbd_root .wbd_badge.unknown{color:var(--wbd-ink-3);border-color:var(--wbd-hair);background:var(--wbd-well)}
.wbd_root :is(.wbd_newtag,.wbd_hottag){
  background:var(--wbd-ink);color:var(--wbd-paper);box-shadow:none;
  font-size:9.5px;font-weight:700;letter-spacing:.4px;text-transform:uppercase;padding:3px 7px;
}
.wbd_root .wbd_caplabel{font-size:10px;color:var(--wbd-ink-3);letter-spacing:.3px}

/* ── 按钮：黑底主按钮 / 描边次按钮 / 无框幽灵按钮 ────────────────────── */
.wbd_root .wbd_btn{
  font-size:12px;font-weight:600;padding:7px 14px;border-radius:var(--wbd-r-s);
  border:1px solid var(--wbd-line);background:var(--wbd-paper);color:var(--wbd-ink);
  box-shadow:var(--wbd-shadow-1);overflow:hidden;position:relative;
  transition:transform var(--wbd-t-fast) var(--wbd-out),border-color var(--wbd-t) var(--wbd-out),background var(--wbd-t) var(--wbd-out),color var(--wbd-t) var(--wbd-out),box-shadow var(--wbd-t) var(--wbd-out),opacity var(--wbd-t-fast) ease!important;
}
.wbd_root .wbd_btn:hover:not(:disabled){
  border-color:color-mix(in srgb,var(--wbd-ink) 46%,var(--wbd-line));
  background:color-mix(in srgb,var(--wbd-ink) 5%,var(--wbd-paper));
  transform:translateY(-1px);box-shadow:var(--wbd-shadow-2);
}
.wbd_root .wbd_btn:active:not(:disabled){transform:scale(.97);transition-duration:80ms;box-shadow:none}
.wbd_root .wbd_btn:focus-visible{outline:2px solid var(--wbd-ink);outline-offset:2px;box-shadow:0 0 0 4px color-mix(in srgb,var(--wbd-ink) 12%,transparent)}
.wbd_root .wbd_btn.primary{
  background:var(--wbd-accent);border-color:var(--wbd-accent);color:#fff;
  box-shadow:0 1px 2px color-mix(in srgb,var(--wbd-accent) 38%,transparent);
}
.wbd_root .wbd_btn.primary:hover:not(:disabled){
  background:color-mix(in srgb,var(--wbd-accent) 88%,#000);
  border-color:color-mix(in srgb,var(--wbd-accent) 88%,#000);
  box-shadow:0 6px 18px -8px color-mix(in srgb,var(--wbd-accent) 62%,transparent);
}
.wbd_root .wbd_btn.ghost{background:transparent;border-color:transparent;box-shadow:none;color:var(--wbd-ink-2)}
.wbd_root .wbd_btn.ghost:hover:not(:disabled){background:var(--wbd-well);border-color:var(--wbd-hair);color:var(--wbd-ink);box-shadow:none}
.wbd_root .wbd_btn:disabled{opacity:.38;cursor:default;box-shadow:none;transform:none}
/* 「连接」等渠道主动作在无 connection 时是 disabled：保持主按钮形状、只降透明度，
   免得它变成一块看不出是按钮的灰块。 */
.wbd_root .wbd_chan .wbd_btn.primary:disabled{opacity:.5}
/* 按钮扫光条：原来的斜向高光在浅底上会显脏，去掉 */
.wbd_root .wbd_btn::after{content:none!important}

/* ── 输入框 ─────────────────────────────────────────────────────────── */
.wbd_root .wbd_input{
  font-size:12px;padding:7px 10px;border-radius:var(--wbd-r-s);
  border:1px solid var(--wbd-line);background:var(--wbd-well);color:var(--wbd-ink);
  box-shadow:inset 0 1px 2px rgb(0 0 0 / 4%);
  transition:border-color var(--wbd-t-fast) var(--wbd-out),background var(--wbd-t-fast) var(--wbd-out),box-shadow var(--wbd-t) var(--wbd-out);
}
.wbd_root .wbd_input:hover{border-color:color-mix(in srgb,var(--wbd-accent) 34%,var(--wbd-line))}
.wbd_root .wbd_input:focus{
  outline:none;background:var(--wbd-paper);border-color:var(--wbd-accent);
  box-shadow:0 0 0 3px var(--wbd-accent-soft);
}
.wbd_root :is(input,select,textarea):focus-visible{outline:2px solid var(--wbd-accent);outline-offset:1px}

/* ── 开关：选中态走品牌色，切换带一点回弹 ───────────────────────────── */
.wbd_root .wbd_switch{font-size:12px;color:var(--wbd-ink-2);gap:var(--wbd-s2)}
.wbd_root .wbd_switch i{width:34px;height:20px;background:var(--wbd-well);border:1px solid var(--wbd-line);box-shadow:inset 0 1px 2px rgb(0 0 0 / 6%);transition:background var(--wbd-t) var(--wbd-out),border-color var(--wbd-t) var(--wbd-out)}
.wbd_root .wbd_switch i::after{background:var(--wbd-ink-3);box-shadow:0 1px 2px rgb(0 0 0 / 26%);transition:transform var(--wbd-t) var(--wbd-spring),background var(--wbd-t) var(--wbd-out)}
.wbd_root .wbd_switch[aria-checked="true"] i{background:var(--wbd-accent);border-color:var(--wbd-accent)}
.wbd_root .wbd_switch[aria-checked="true"] i::after{background:#fff;transform:translateX(14px)}
.wbd_root .wbd_switch[aria-checked="true"]:active i::after{transform:translateX(11px)}
.wbd_root .wbd_switch:focus-visible i{box-shadow:0 0 0 3px var(--wbd-accent-soft)}
.wbd_root .wbd_switch:hover:not(:disabled) i{border-color:color-mix(in srgb,var(--wbd-accent) 46%,var(--wbd-line))}

/* ── 统计块 / 键值卡 / 表格 ─────────────────────────────────────────── */
.wbd_root :is(.wbd_stat,.wbd_kvc){
  border:1px solid var(--wbd-hair);border-radius:var(--wbd-r-m);background:var(--wbd-well);
  box-shadow:inset 0 1px 0 rgb(255 255 255 / 4%);padding:var(--wbd-s3);
  transition:border-color var(--wbd-t) var(--wbd-out),transform var(--wbd-t) var(--wbd-out),box-shadow var(--wbd-t) var(--wbd-out);
}
.wbd_root :is(.wbd_stat,.wbd_kvc):hover{
  border-color:color-mix(in srgb,var(--wbd-accent) 32%,var(--wbd-line));
  transform:translateY(-1px);box-shadow:var(--wbd-shadow-1);
}
.wbd_root .wbd_stat b{font-size:17px;font-weight:680;letter-spacing:-.4px;color:var(--wbd-ink)}
.wbd_root .wbd_stat span{font-size:10.5px;color:var(--wbd-ink-3);letter-spacing:.2px}
.wbd_root .wbd_table th{color:var(--wbd-ink-3);border-bottom:1px solid var(--wbd-line);letter-spacing:.5px}
.wbd_root .wbd_table td{border-bottom:1px solid var(--wbd-hair)}
.wbd_root .wbd_table tbody tr:hover td{background:var(--wbd-accent-soft)}
.wbd_root .wbd_table tbody tr td:first-child::before{background:var(--wbd-accent)}

/* ── 浮层（弹窗/公告/详情抽屉）：更深阴影 + 毛玻璃 ──────────────────── */
.wbd_root .wbd_scrim{background:color-mix(in srgb,var(--wbd-ink) 42%,transparent);backdrop-filter:none;-webkit-backdrop-filter:none}
.wbd_root :is(.wbd_ann,.wbd_modal){
  border:1px solid var(--wbd-line);border-radius:var(--wbd-r-xl);
  background:color-mix(in srgb,var(--wbd-paper) 92%,transparent)!important;
  box-shadow:var(--wbd-shadow-3),var(--wbd-sheen)!important;
  backdrop-filter:none;-webkit-backdrop-filter:none;
}
.wbd_root .wbd_annhead{background:transparent;border-bottom:1px solid var(--wbd-hair)}
.wbd_root .wbd_annfoot{background:var(--wbd-well);border-top:1px solid var(--wbd-hair)}
.wbd_root .wbd_anntitle{font-size:17px;font-weight:700;letter-spacing:-.3px}


/* ── Star 按钮：描边 + 品牌色图标，hover 才铺品牌底 ────────────────── */
.wbd_root .wbd_starbtn{
  border:1px solid color-mix(in srgb,var(--wbd-accent) 40%,var(--wbd-line));
  background:transparent;color:var(--wbd-accent);
  box-shadow:none;font-size:12px;font-weight:620;padding:6px 13px;
}
.wbd_root .wbd_starbtn:hover{
  background:var(--wbd-accent-soft);color:var(--wbd-accent);
  box-shadow:0 6px 16px -8px color-mix(in srgb,var(--wbd-accent) 52%,transparent);transform:translateY(-1px);
}
.wbd_root .wbd_starbtn:focus-visible{outline:2px solid var(--wbd-accent);outline-offset:2px}

/* ── 分段控件 / 筛选 chip：选中态用品牌浅底，不铺整块实色 ───────────── */
.wbd_root .wbd_seg{border:1px solid var(--wbd-hair);background:var(--wbd-well);box-shadow:inset 0 1px 2px rgb(0 0 0 / 4%);border-radius:var(--wbd-r-s);padding:3px}
.wbd_root .wbd_seg button{border-radius:6px;font-weight:600;color:var(--wbd-ink-2)}
.wbd_root .wbd_seg button[aria-pressed="true"]{
  background:var(--wbd-paper);color:var(--wbd-accent);
  box-shadow:0 1px 2px rgb(0 0 0 / 8%),inset 0 0 0 1px var(--wbd-accent-line);
}
.wbd_root .wbd_chip[aria-pressed="true"]{
  border-color:var(--wbd-accent-line);background:var(--wbd-accent-soft);color:var(--wbd-accent);
}
.wbd_root .wbd_fbsegments{border:1px solid var(--wbd-hair);background:var(--wbd-well)}
.wbd_root .wbd_fbseg[data-on="true"]{background:var(--wbd-paper);color:var(--wbd-accent);box-shadow:inset 0 0 0 1px var(--wbd-accent-line)}

/* ── 骨架屏 / 加载 ─────────────────────────────────────────────────── */
.wbd_root .wbd_skel{border-radius:var(--wbd-r-m);border-color:var(--wbd-hair);background:var(--wbd-well)}

/* ── 鱼缸：水位是功能读数，水体恢复品牌蓝 / 橙 / 红三档 ─────────────── */
.wbd_root .wbd_tank{
  background:linear-gradient(180deg,color-mix(in srgb,var(--wbd-accent) 8%,var(--wbd-well)),var(--wbd-well));
  box-shadow:inset 0 0 0 1px var(--wbd-hair),inset 0 -14px 28px rgb(0 0 0 / 5%);
}
.wbd_root .wbd_tank.ok .wbd_tankwater{
  background:linear-gradient(180deg,color-mix(in srgb,var(--wbd-accent) 62%,transparent),var(--wbd-accent));
}
.wbd_root .wbd_tank.busy .wbd_tankwater{
  background:linear-gradient(180deg,color-mix(in srgb,var(--wbd-warn) 66%,transparent),var(--wbd-warn));
}
.wbd_root .wbd_tank.over .wbd_tankwater{
  background:linear-gradient(180deg,color-mix(in srgb,var(--wbd-bad) 66%,transparent),var(--wbd-bad));
}
.wbd_root .wbd_wave{background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 8' preserveAspectRatio='none'%3E%3Cpath d='M0 4 Q15 0 30 4 T60 4 T90 4 T120 4 V8 H0Z' fill='rgba(255,255,255,.55)'/%3E%3C/svg%3E") repeat-x;background-size:60px 7px}
.wbd_root .wbd_bubble{background:color-mix(in srgb,var(--wbd-paper) 70%,transparent)}
.wbd_root .wbd_fish svg{fill:color-mix(in srgb,var(--wbd-paper) 86%,transparent)}
.wbd_root .wbd_tankglass{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--wbd-ink) 12%,transparent),inset 0 18px 32px rgb(255 255 255 / 5%),inset 0 -12px 24px rgb(0 0 0 / 6%)}
.wbd_root .wbd_tankrays{background:repeating-linear-gradient(104deg,color-mix(in srgb,var(--wbd-paper) 8%) 0 9px,transparent 9px 30px);mix-blend-mode:normal}
.wbd_root .wbd_tankshine{background:linear-gradient(196deg,color-mix(in srgb,var(--wbd-paper) 12%) 0%,transparent 32%)}
/* 水位徽章：档位仍用颜色，但底色收敛成描边 */
.wbd_root .wbd_poolbadge{border-color:var(--wbd-line);background:var(--wbd-paper);box-shadow:none;font-size:12px}
.wbd_root .wbd_poolbadge.ok{color:var(--wbd-ok);border-color:color-mix(in srgb,var(--wbd-ok) 40%,transparent)}
.wbd_root .wbd_poolbadge.busy{color:var(--wbd-warn);border-color:color-mix(in srgb,var(--wbd-warn) 40%,transparent)}
.wbd_root .wbd_poolbadge.over{color:var(--wbd-bad);border-color:color-mix(in srgb,var(--wbd-bad) 40%,transparent)}
.wbd_root .wbd_pooldot{background:currentColor}
.wbd_root .wbd_poolstats{gap:var(--wbd-s2)}
.wbd_root .wbd_poolstats .wbd_stat{flex:1 1 84px;min-width:0;padding:var(--wbd-s2) var(--wbd-s3)}
.wbd_root .wbd_poolstats .wbd_stat b{font-size:16px}

/* ── 小按钮（.wbd_minibtn）：次级动作 ─────────────────────────────────── */
.wbd_root .wbd_minibtn{
  font-size:11px;font-weight:600;padding:4px 10px;border-radius:7px;
  border:1px solid var(--wbd-line);background:var(--wbd-paper);color:var(--wbd-ink-2);
  box-shadow:var(--wbd-shadow-1);
  transition:transform var(--wbd-t-fast) var(--wbd-out),border-color var(--wbd-t) var(--wbd-out),color var(--wbd-t) var(--wbd-out),background var(--wbd-t) var(--wbd-out),box-shadow var(--wbd-t) var(--wbd-out);
}
.wbd_root .wbd_minibtn:hover:not(:disabled){
  border-color:color-mix(in srgb,var(--wbd-accent) 46%,var(--wbd-line));
  color:var(--wbd-ink);background:var(--wbd-well);transform:translateY(-1px);box-shadow:var(--wbd-shadow-1);
}
.wbd_root .wbd_minibtn:active:not(:disabled){transform:scale(.96)}
.wbd_root .wbd_minibtn.danger:hover:not(:disabled){border-color:color-mix(in srgb,var(--wbd-bad) 50%,transparent);color:var(--wbd-bad);background:color-mix(in srgb,var(--wbd-bad) 8%,transparent)}
/* 渠道卡里的「连接」是主动作，和全站 primary 一致 */
.wbd_root .wbd_chan .wbd_btn.primary{background:var(--wbd-accent);border-color:var(--wbd-accent);color:#fff}
.wbd_root .wbd_chan .wbd_btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--wbd-accent) 88%,#000);border-color:color-mix(in srgb,var(--wbd-accent) 88%,#000)}

/* ── 卡片内部：等高网格里把「内容」和「动作」分成两段 ──────────────────
   卡片高度不一的根因是每张卡的内容量不同（有的有状态说明、有的有性能条、
   有的只有一个开关）。做法：网格拉伸成等高，卡片自身 flex 纵向铺满，
   最后一行动作组用 margin-top:auto 钉在底部，于是同一行卡片的开关和按钮
   永远落在同一条基线上。
   单列布局（窄窗）里没有「同一行」这回事，钉底只会在内容与按钮之间留出
   一片死空间 —— 所以在单列断点把 margin-top 收回去，让内容自然流动。 */
.wbd_root .wbd_grid>.wbd_card,
.wbd_root .wbd_chanwrap>.wbd_chan,
.wbd_root .wbd_extgrid>.wbd_extcard{height:100%;min-width:0}
.wbd_root .wbd_card{display:flex;flex-direction:column;gap:var(--wbd-s2);padding:var(--wbd-s4)}
.wbd_root .wbd_card>.wbd_row:last-child,
.wbd_root .wbd_card>.wbd_sec:last-child,
.wbd_root .wbd_card>.wbd_perf:last-child{margin-top:auto;padding-top:var(--wbd-s3)}
/* 卡片头：徽章靠右、名称独占一行，名称永远不被徽章挤掉 */
.wbd_root .wbd_cardhead{gap:5px;row-gap:4px}
.wbd_root .wbd_cardname{font-size:14px;font-weight:660;letter-spacing:-.2px;line-height:1.3;white-space:normal;overflow:visible;text-overflow:clip}
.wbd_root .wbd_card .wbd_id{margin-top:-2px}
/* 标签区：规格标签（灰）与能力标签（描边）分成两块，不再糊成一坨 */
.wbd_root .wbd_card .wbd_tags{gap:4px}
.wbd_root .wbd_card .wbd_captags{margin-top:0;padding-top:var(--wbd-s2);border-top:1px solid var(--wbd-hair)}
.wbd_root .wbd_card .wbd_caplabel{flex-basis:100%;margin-bottom:-1px}
/* 性能条：卡片里的次要信息，降一档字重与颜色 */
.wbd_root .wbd_card .wbd_perf{border-top:1px solid var(--wbd-hair);padding-top:var(--wbd-s3);gap:6px 10px}
.wbd_root .wbd_card .wbd_perfstats{gap:6px 12px;font-size:11px}
.wbd_root .wbd_card .wbd_perflabel{font-size:10px;color:var(--wbd-ink-3)}
.wbd_root .wbd_card .wbd_perfnum{font-size:12px;font-weight:650;color:var(--wbd-ink)}
.wbd_root .wbd_card .wbd_perfnum.wide{font-size:12px}
.wbd_root .wbd_card .wbd_perfbars{gap:1px}
.wbd_root .wbd_card .wbd_perfbar{width:3px;border-radius:1px}
.wbd_root .wbd_card .wbd_perfmore{font-size:10.5px;font-weight:600;color:var(--wbd-ink-2);padding:3px 8px;border-radius:6px;border:1px solid var(--wbd-hair);background:transparent}
.wbd_root .wbd_card .wbd_perfmore:hover{background:var(--wbd-well);color:var(--wbd-ink)}
.wbd_root .wbd_card .wbd_perfnote{font-size:10px;color:var(--wbd-ink-3);margin:0}
/* 状态说明（为什么不可用）比正文更轻 */
.wbd_root .wbd_card>.wbd_note{font-size:11px;line-height:1.5;color:var(--wbd-ink-3);margin:0}
/* EAC 网络诊断：嵌在授权卡片里的次级信息块，保持卡片节奏但不重复抬升层级 */
.wbd_root .wbd_eacdiag{gap:var(--wbd-s3);padding:var(--wbd-s3);border-color:var(--wbd-hair);border-radius:var(--wbd-r-m);background:color-mix(in srgb,var(--wbd-well) 54%,var(--wbd-paper));box-shadow:var(--wbd-sheen)}
.wbd_root .wbd_eacdiagbody{gap:var(--wbd-s3);padding-top:var(--wbd-s3);border-top-color:var(--wbd-hair)}
.wbd_root .wbd_eacdiagreadings{gap:var(--wbd-s2) var(--wbd-s3)}
.wbd_root .wbd_eacdiagreadings dt{color:var(--wbd-ink-3)}
.wbd_root .wbd_eacdiagreadings dd{color:var(--wbd-ink)}
/* 开关行：标签与控件对齐 */
.wbd_root .wbd_card .wbd_sec{gap:var(--wbd-s2)}
.wbd_root .wbd_card .wbd_switch{font-size:11.5px;color:var(--wbd-ink-2)}

/* ── 渠道卡：等高 + 底部动作组对齐 ───────────────────────────────────── */
.wbd_root .wbd_chan{display:flex;flex-direction:column;gap:var(--wbd-s3);padding:var(--wbd-s4)}
.wbd_root .wbd_chan>.wbd_chanacts:last-child{margin-top:auto;padding-top:var(--wbd-s2)}
.wbd_root .wbd_chanhead{gap:var(--wbd-s3)}
.wbd_root .wbd_chanid b{font-size:14px;font-weight:680;letter-spacing:-.2px;color:var(--wbd-ink)}
.wbd_root .wbd_chanid span{font-size:11px;color:var(--wbd-ink-3)}
.wbd_root .wbd_chanmeta{gap:var(--wbd-s3);font-size:11px;color:var(--wbd-ink-3)}
.wbd_root .wbd_chanmeta b{color:var(--wbd-ink-2);font-weight:620}
.wbd_root .wbd_chanstate{font-size:10.5px;font-weight:600;padding:3px 9px;border-radius:999px;border:1px solid var(--wbd-hair);background:var(--wbd-well);color:var(--wbd-ink-2)}
.wbd_root .wbd_acct{border-color:var(--wbd-hair);background:var(--wbd-well);border-radius:var(--wbd-r-s);padding:8px 10px}
.wbd_root .wbd_acct:hover{border-color:var(--wbd-accent-line);background:color-mix(in srgb,var(--wbd-accent) 5%,var(--wbd-well))}
.wbd_root .wbd_modelrow{background:transparent;border:1px solid var(--wbd-hair);border-radius:var(--wbd-r-s);padding:6px 9px}
.wbd_root .wbd_modelrow:hover{background:var(--wbd-well);border-color:var(--wbd-line)}

/* ── 列表行与可选卡：hover 过渡统一走同一条缓动，按压给一点回弹 ────────── */
.wbd_root :is(.wbd_pickrow,.wbd_member,.wbd_lane,.wbd_subaccount){
  transition:border-color var(--wbd-t) var(--wbd-out),background var(--wbd-t) var(--wbd-out),
    transform var(--wbd-t-fast) var(--wbd-out),box-shadow var(--wbd-t) var(--wbd-out);
}
.wbd_root .wbd_pickrow:hover:not(:disabled){
  border-color:var(--wbd-accent-line);background:color-mix(in srgb,var(--wbd-accent) 5%,var(--wbd-paper));
  transform:translateY(-1px);box-shadow:var(--wbd-shadow-1);
}
.wbd_root .wbd_pickrow[aria-pressed="true"]{
  border-color:var(--wbd-accent-line);background:var(--wbd-accent-soft);
}
.wbd_root .wbd_pickrow:active:not(:disabled){transform:scale(.995)}
.wbd_root .wbd_audrow{padding:2px 0;transition:background var(--wbd-t) var(--wbd-out)}
.wbd_root .wbd_audrow:hover{background:color-mix(in srgb,var(--wbd-accent) 4%,transparent)}

/* ── 页面骨架：区块之间统一间距；标题与副标题的层级拉开 ───────────────── */
.wbd_root .wbd_page{gap:var(--wbd-s5)}
.wbd_root .wbd_sechead{padding-bottom:var(--wbd-s2);margin-bottom:0}
.wbd_root .wbd_sec_title{font-size:13px;font-weight:680}
.wbd_root .wbd_sec_hint{font-size:11px}
.wbd_root .wbd_row{gap:var(--wbd-s2)}
/* 面板：统一内边距与间距 */
.wbd_root .wbd_panel{padding:var(--wbd-s4);gap:var(--wbd-s3);border-radius:var(--wbd-r-l)}
.wbd_root .wbd_paneltitle{font-size:11px;font-weight:650;letter-spacing:.6px;text-transform:uppercase;color:var(--wbd-ink-3)}

/* ═══════════════════════════════════════════════════════════════════════
   窄窗错落（2026-12-05 重做）
   DSH 插件窗常驻 360–440px。这里的每条规则都对应一个实测出来的「挤在一起」：
   · 5 个 KPI 用 flex 换行 → 3+2，第二行只剩两格、右侧空一块
   · 扩展市场的搜索 / 类型 / 排序 / 自动更新 → 四条各自左对齐的散行
   · 单列网格里卡片把动作行钉底 → 内容和按钮之间留一片死空间
   · 导航五个分组挤到换行 → 顶部撑成三行
   ═══════════════════════════════════════════════════════════════════════ */

/* ── KPI：恒定一行、等分，永不产生孤儿行 ─────────────────────────────── */
.wbd_root .wbd_poolstats{
  display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);
  gap:var(--wbd-s2);align-items:stretch;
}
.wbd_root .wbd_poolstats .wbd_stat{
  flex:none;min-width:0;padding:var(--wbd-s2) var(--wbd-s3);
  display:flex;flex-direction:column;justify-content:center;gap:2px;
}
.wbd_root .wbd_poolstats .wbd_stat b{font-size:16px;line-height:1.1}
.wbd_root .wbd_poolstats .wbd_stat span{
  font-size:10px;line-height:1.2;letter-spacing:0;
  white-space:normal;overflow-wrap:anywhere;
  display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;
}

/* ── 扩展市场工具栏：窄窗改单列，每个控件铺满整行 ───────────────────── */
.wbd_root .wbd_exttoolbar{gap:var(--wbd-s2);align-items:center}
.wbd_root .wbd_extsearch{flex:1 1 200px;min-width:0}
.wbd_root .wbd_extsearch .wbd_input{width:100%}

@media (max-width:560px){
  /* 单列网格：没有「同一行」可比，钉底只留死空间 —— 收回 margin-top */
  .wbd_root .wbd_grid>.wbd_card>.wbd_row:last-child,
  .wbd_root .wbd_grid>.wbd_card>.wbd_sec:last-child,
  .wbd_root .wbd_grid>.wbd_card>.wbd_perf:last-child,
  .wbd_root .wbd_extgrid>.wbd_extcard>.wbd_row:last-child{margin-top:0;padding-top:var(--wbd-s2)}

  .wbd_root .wbd_exttoolbar{display:grid;grid-template-columns:minmax(0,1fr);width:100%}
  .wbd_root .wbd_exttoolbar>.wbd_extsearch,
  .wbd_root .wbd_exttoolbar>.wbd_seg,
  .wbd_root .wbd_exttoolbar>.wbd_btn{width:100%}
  .wbd_root .wbd_exttoolbar .wbd_seg{display:flex;justify-content:stretch}
  .wbd_root .wbd_exttoolbar .wbd_seg>button{flex:1 1 0;min-width:0;justify-content:center;text-align:center;padding-left:6px;padding-right:6px}
  /* 来源 / 标签筛选这类元信息不再和开关抢一行，也不拉满整行 */
  .wbd_root .wbd_exttoolbar>.wbd_extsource{width:auto;justify-self:start;white-space:normal}
  .wbd_root .wbd_exttoolbar>.wbd_inlinehint{width:100%}

  /* hero：标题区与 pills 各自整行，pills 左对齐不再被 margin-left:auto 甩到右边 */
  .wbd_root .wbd_pagehead{flex-direction:column;align-items:stretch;gap:var(--wbd-s3)}
  .wbd_root .wbd_pills{margin-left:0;width:100%}
  /* 直接挂在 pagehead 上的动作按钮与开关不该被拉满整行 */
  .wbd_root .wbd_pagehead>.wbd_btn,
  .wbd_root .wbd_pagehead>.wbd_switch{align-self:flex-start}
  .wbd_root .wbd_hero{padding:var(--wbd-s4)}
  .wbd_root .wbd_pagetitle h2{font-size:18px}


  .wbd_root .wbd_page{gap:var(--wbd-s4)}
  .wbd_root .wbd_card,
  .wbd_root .wbd_chan{padding:var(--wbd-s3);gap:var(--wbd-s2)}
  .wbd_root .wbd_panel{padding:var(--wbd-s3)}
  .wbd_root .wbd_grid{gap:var(--wbd-s2)}
  .wbd_root .wbd_eacdiag{gap:var(--wbd-s2);padding:var(--wbd-s3)}
  .wbd_root .wbd_eacdiagbody{gap:var(--wbd-s2);padding-top:var(--wbd-s2)}
  .wbd_root .wbd_eacdiagreadings{grid-template-columns:minmax(0,1fr);gap:3px}
  .wbd_root .wbd_eacdiagreadings dt:not(:first-child){margin-top:var(--wbd-s2)}
  /* 设置面板里的开关行：标签收一档字号，让「开关 + 说明徽章」留在同一行，
     而不是把徽章挤成一行孤儿 */
  .wbd_root .wbd_panel .wbd_switch{font-size:11px}
  .wbd_root .wbd_panel .wbd_row>.wbd_effect{margin-left:auto}
}

/* ── 更窄（DSH 插件窗实测 360px）：导航分组收一档，保持一行 ──────────── */
@media (max-width:440px){
  .wbd_root .wbd_navgroup{padding:6px 8px;font-size:11.5px}
  .wbd_root .wbd_nav .wbd_tab{padding:6px 10px;font-size:11.5px}
  .wbd_root .wbd_poolstats{gap:4px}
  .wbd_root .wbd_poolstats .wbd_stat{padding:var(--wbd-s2) 3px;align-items:center;text-align:center}
  .wbd_root .wbd_poolstats .wbd_stat b{font-size:15px}
  .wbd_root .wbd_poolstats .wbd_stat span{
    font-size:9px;letter-spacing:-.15px;white-space:nowrap;
    -webkit-line-clamp:1;overflow:hidden;
  }
}

/* ── 焦点环统一走品牌色 ─────────────────────────────────────────────── */
.wbd_root :focus-visible{outline:2px solid var(--wbd-accent);outline-offset:2px;box-shadow:0 0 0 4px var(--wbd-accent-soft)}
.wbd_root ::selection{background:color-mix(in srgb,var(--wbd-accent) 20%,transparent)}
.wbd_root ::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--wbd-ink-3) 38%,transparent)}
.wbd_root ::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--wbd-ink-3) 62%,transparent)}

/* ── 动效降级：系统要求减少动态时全部收敛 ───────────────────────────── */
@media (prefers-reduced-motion:reduce){
  .wbd_root *,
  .wbd_root *::before,
  .wbd_root *::after{
    animation-duration:.01ms!important;animation-iteration-count:1!important;
    transition-duration:.01ms!important;
  }
  .wbd_root :is(.wbd_card,.wbd_chan,.wbd_extcard):hover{transform:none!important}
}


/* ── 暗色：页面底色比卡片更深，卡片改用 layer-2 才读得出「浮起来」 ─────
   投影在暗底上几乎不可见，所以暗色里靠「更亮的表面 + 更明显的内高光 +
   更亮的描边」表达层级，而不是靠阴影。 */
@media (prefers-color-scheme: dark){
  .wbd_root{
    --wbd-paper:var(--dsw-alias-bg-layer-2);
    --wbd-well:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 72%,transparent);
    --wbd-sheen:inset 0 1px 0 rgb(255 255 255 / 9%);
    --wbd-line:color-mix(in srgb,var(--dsw-alias-border-l2) 88%,transparent);
  }
  .wbd_root .wbd_panel{background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 88%,transparent)!important}
  .wbd_root .wbd_hero{
    background:linear-gradient(165deg,color-mix(in srgb,var(--dsw-alias-bg-layer-3) 82%,transparent),color-mix(in srgb,var(--dsw-alias-bg-layer-2) 90%,transparent))!important;
  }
  .wbd_root :is(.wbd_ann,.wbd_modal){background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 96%,transparent)!important}
  .wbd_root .wbd_extskel{background:color-mix(in srgb,var(--dsw-alias-bg-layer-3) 74%,transparent)}
  .wbd_root .wbd_extempty{background:var(--dsw-alias-bg-layer-2)}
}

/* ═══════════════════════════════════════════════════════════════════════
   灵动胶囊导航 + ⌘K 快捷跳页（Dynamic Island Capsule）
   平时仅占单行悬浮胶囊（~46px）：左品牌+当前页指示、中 5 大主分组、右 ⌘K 按钮；
   鼠标悬停或点击分组时，下方居中丝滑弹射出该分组的子页签气泡条（不占文档流高度）；
   交互动效（滑片、呼吸点、气泡弹簧展开、按钮微缩放、光晕追随）独立保留，
   即使默认 data-wbd-effects="off" 也不被杀掉（仅跟随系统 prefers-reduced-motion）。
   ═══════════════════════════════════════════════════════════════════════ */
@keyframes wbd-island-pulse{
  0%,100%{transform:scale(1);box-shadow:0 0 0 0 color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 60%,transparent)}
  50%{transform:scale(1.18);box-shadow:0 0 0 4px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 0%,transparent)}
}
@keyframes wbd-tab-stagger{
  from{opacity:0;transform:translateY(-4px) scale(.95)}
  to{opacity:1;transform:none}
}
@keyframes wbd-cmd-pop{
  from{opacity:0;transform:translateY(-10px) scale(.96)}
  to{opacity:1;transform:none}
}
@keyframes wbd-cmd-scrim{
  from{opacity:0}
  to{opacity:1}
}
@keyframes wbd-sheen-sweep{
  0%{transform:translateX(-140%) skewX(-22deg)}
  100%{transform:translateX(260%) skewX(-22deg)}
}
.wbd_root .wbd_nav{
  position:sticky;top:6px;z-index:40;
  container-type:inline-size;container-name:wbd-nav;
  display:flex;flex-direction:column;align-items:center;gap:0;
  width:100%;max-width:100%;margin-inline:0;
  padding:0;border:0;border-radius:0;
  background:transparent!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  box-shadow:none!important;overflow:visible;
}
.wbd_root .wbd_island{
  position:relative;z-index:2;
  display:inline-flex;align-items:center;gap:6px;
  max-width:100%;min-width:0;padding:5px 7px 5px 9px;
  border-radius:999px;overflow:hidden;
  border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 86%,transparent);
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 86%,transparent)!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  box-shadow:
    0 10px 30px -10px rgb(0 0 0 / 28%),
    0 2px 8px -2px rgb(0 0 0 / 12%),
    inset 0 1px 0 rgb(255 255 255 / 13%);
  transition:border-color .24s cubic-bezier(.16,1,.3,1),box-shadow .28s cubic-bezier(.16,1,.3,1),transform .28s cubic-bezier(.34,1.56,.64,1)!important;
}
/* 指针追随柔光 */
.wbd_root .wbd_island::before{
  content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:radial-gradient(160px circle at var(--wbd-mx,50%) var(--wbd-my,50%),color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 22%,transparent),transparent 70%);
  opacity:0;
  transition:opacity .28s ease!important;
}
.wbd_root .wbd_island:hover::before,
.wbd_root .wbd_nav[data-dock="open"] .wbd_island::before{opacity:1}
/* 胶囊顶部流光扫影 */
.wbd_root .wbd_island::after{
  content:"";position:absolute;top:0;bottom:0;left:0;width:36%;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgb(255 255 255 / 8%),transparent);
  transform:translateX(-140%) skewX(-22deg);
}
.wbd_root .wbd_nav[data-dock="open"] .wbd_island::after{
  animation:wbd-sheen-sweep .75s cubic-bezier(.16,1,.3,1) 1!important;
}
.wbd_root .wbd_nav[data-dock="open"] .wbd_island,
.wbd_root .wbd_island:hover{
  border-color:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 44%,var(--dsw-alias-border-l2));
  box-shadow:
    0 14px 38px -10px rgb(0 0 0 / 34%),
    0 0 0 1px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 16%,transparent),
    inset 0 1px 0 rgb(255 255 255 / 16%);
}
.wbd_root .wbd_navbrand{
  position:relative;z-index:1;
  display:inline-flex;align-items:center;gap:7px;flex:0 0 auto;min-width:0;
  padding:3px 9px 3px 3px;border:0;border-radius:999px;background:transparent;
  color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;font-weight:660;
  cursor:pointer;white-space:nowrap;
  transition:background .18s ease,transform .18s cubic-bezier(.34,1.56,.64,1)!important;
}
.wbd_root .wbd_navbrand:hover{background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent)}
.wbd_root .wbd_navbrand:active{transform:scale(.96)!important}
.wbd_root .wbd_navmark{
  width:24px;height:24px;border-radius:999px;flex:none;
  transition:transform .32s cubic-bezier(.34,1.56,.64,1)!important;
}
.wbd_root .wbd_navbrand:hover .wbd_navmark{transform:rotate(-8deg) scale(1.08)!important}
.wbd_root .wbd_navhere{
  display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:132px;
  overflow:hidden;text-overflow:ellipsis;white-space:nowrap;
  font-size:12px;font-weight:620;color:var(--dsw-alias-label-primary);
}
.wbd_root .wbd_navdot{
  width:6px;height:6px;border-radius:999px;flex:none;
  background:var(--wbd-accent,var(--dsw-alias-state-business-primary));
  animation:wbd-island-pulse 2.4s ease-in-out infinite!important;
}
.wbd_root .wbd_navsep{
  position:relative;z-index:1;width:1px;height:16px;flex:none;
  background:color-mix(in srgb,var(--dsw-alias-border-l2) 78%,transparent);
}
.wbd_root .wbd_navgroups{
  position:relative;z-index:1;display:flex;flex-wrap:nowrap;align-items:center;gap:2px;
  padding:2px;max-width:100%;min-width:0;overflow-x:auto;scrollbar-width:none;
  border:0;border-radius:999px;background:transparent;box-shadow:none;
}
.wbd_root .wbd_navgroups::-webkit-scrollbar{display:none}
.wbd_root .wbd_navgroup{
  position:relative;z-index:1;flex:0 0 auto;display:inline-flex;align-items:center;gap:4px;
  font:inherit;font-size:12px;font-weight:600;
  padding:6px 12px;border-radius:999px;border:0;background:transparent;
  color:var(--dsw-alias-label-secondary);cursor:pointer;white-space:nowrap;
  transition:color .2s ease,transform .16s cubic-bezier(.34,1.56,.64,1)!important;
}
.wbd_root .wbd_navgroup:hover{color:var(--dsw-alias-label-primary)}
.wbd_root .wbd_navgroup:active{transform:scale(.95)!important}
.wbd_root .wbd_navgroup[data-on="true"]{color:var(--dsw-alias-label-primary)}
.wbd_root .wbd_navgroup[data-current="true"]::before{
  content:"";width:4px;height:4px;border-radius:999px;
  background:var(--wbd-accent,var(--dsw-alias-state-business-primary));
  box-shadow:0 0 6px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 80%,transparent);
}
.wbd_root .wbd_groupglider{
  position:absolute;top:0;left:0;border-radius:999px;box-sizing:border-box;
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 22%,var(--dsw-alias-bg-layer-3));
  border:1px solid color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 40%,transparent);
  box-shadow:0 2px 12px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 22%,rgb(0 0 0 / 18%)),inset 0 1px 0 rgb(255 255 255 / 16%);
  transition:transform .36s cubic-bezier(.34,1.42,.56,1),width .34s cubic-bezier(.34,1.42,.56,1),height .34s cubic-bezier(.34,1.42,.56,1)!important;
  pointer-events:none;
}
.wbd_root .wbd_cmdbtn{
  position:relative;z-index:1;
  display:inline-flex;align-items:center;gap:6px;flex:0 0 auto;
  height:30px;padding:0 10px;border-radius:999px;
  border:1px solid color-mix(in srgb,var(--dsw-alias-border-l2) 72%,transparent);
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 66%,transparent);
  color:var(--dsw-alias-label-secondary);font:inherit;font-size:11.5px;font-weight:600;
  cursor:pointer;white-space:nowrap;
  transition:color .2s ease,border-color .2s ease,background .2s ease,transform .18s cubic-bezier(.34,1.56,.64,1)!important;
}
.wbd_root .wbd_cmdbtn:hover{
  color:var(--dsw-alias-label-primary);
  border-color:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 52%,var(--dsw-alias-border-l2));
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 12%,var(--dsw-alias-bg-layer-2));
  transform:translateY(-1px)!important;
}
.wbd_root .wbd_cmdbtn:active{transform:scale(.94)!important}
.wbd_root .wbd_cmdbtn svg{width:13px;height:13px;flex:none;opacity:.85;transition:transform .24s cubic-bezier(.34,1.56,.64,1)!important}
.wbd_root .wbd_cmdbtn:hover svg{transform:scale(1.12) rotate(-8deg)!important}
.wbd_root .wbd_cmdkbd{
  font-family:ui-monospace,'Cascadia Mono',Consolas,SFMono-Regular,Menlo,monospace;
  font-size:10.5px;font-weight:650;
  padding:1px 5px;border-radius:5px;
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 8%,transparent);
  color:var(--dsw-alias-label-secondary);letter-spacing:.15px;
}
/* 悬停/点击时从胶囊正下方居中弹簧展开的子页签气泡条
   关键：不用 translateX(-50%) 居中（避免与 hover transform:none 冲突导致右跳）；
   用全宽 flex 居中定位 + 内部气泡做 scale/translateY 弹簧动效！ */
.wbd_root .wbd_navdock{
  position:absolute;top:100%;left:0;right:0;z-index:1;
  display:flex;justify-content:center;
  padding-top:10px;
  pointer-events:none;
}
.wbd_root .wbd_nav .wbd_tabs{
  position:relative;display:inline-flex;flex-wrap:nowrap;justify-content:flex-start;align-items:center;
  gap:2px;width:fit-content;max-width:100%;min-width:0;padding:4px;
  border-radius:999px;
  border:1px solid color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 26%,var(--dsw-alias-border-l2));
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 92%,transparent)!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  box-shadow:
    0 18px 42px -10px rgb(0 0 0 / 38%),
    0 4px 14px -4px rgb(0 0 0 / 18%),
    inset 0 1px 0 rgb(255 255 255 / 14%);
  overflow-x:auto;scrollbar-width:none;
  transform:translateY(-10px) scale(.94);
  transform-origin:top center;
  opacity:0;pointer-events:none;
  transition:opacity .2s cubic-bezier(.16,1,.3,1),transform .34s cubic-bezier(.34,1.45,.64,1)!important;
}
.wbd_root .wbd_nav[data-dock="open"] .wbd_navdock{
  pointer-events:auto;
}
.wbd_root .wbd_nav[data-dock="open"] .wbd_tabs{
  transform:translateY(0) scale(1)!important;
  opacity:1;pointer-events:auto;
}
.wbd_root .wbd_nav .wbd_tabs::-webkit-scrollbar{display:none}
.wbd_root .wbd_nav .wbd_tab{
  flex:0 0 auto;padding:6px 13px;border-radius:999px;
  font-size:12px;font-weight:560;
  color:var(--dsw-alias-label-secondary);
  transition:color .18s ease,background .18s ease,transform .16s cubic-bezier(.34,1.56,.64,1)!important;
}
.wbd_root .wbd_nav[data-dock="open"] .wbd_tab{
  animation:wbd-tab-stagger .26s cubic-bezier(.16,1,.3,1) backwards!important;
  animation-delay:calc(var(--ti,0) * 28ms)!important;
}
.wbd_root .wbd_nav .wbd_tab:hover{
  color:var(--dsw-alias-label-primary);
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 6%,transparent);
}
.wbd_root .wbd_nav .wbd_tab:active{transform:scale(.95)!important}
.wbd_root .wbd_nav .wbd_tab[data-on="true"]{color:var(--dsw-alias-label-primary);font-weight:650;background:transparent}
.wbd_root .wbd_nav .wbd_tab[aria-selected="true"]::after{content:none}
.wbd_root .wbd_nav .wbd_tab .wbd_tabnum{
  margin-left:5px;font-size:10.5px;font-weight:620;
  padding:1px 6px;border-radius:999px;
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);
  color:var(--dsw-alias-label-tertiary);
  transition:background .2s ease,color .2s ease!important;
}
.wbd_root .wbd_nav .wbd_tab[data-on="true"] .wbd_tabnum{
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 22%,transparent);
  color:var(--dsw-alias-label-primary);
}
.wbd_root .wbd_nav .wbd_tabglider{
  position:absolute;top:0;left:0;border-radius:999px;box-sizing:border-box;
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 18%,var(--dsw-alias-bg-layer-3));
  border:1px solid color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 36%,transparent);
  box-shadow:0 2px 10px rgb(0 0 0 / 16%),inset 0 1px 0 rgb(255 255 255 / 14%);
  transition:transform .34s cubic-bezier(.34,1.42,.56,1),width .32s cubic-bezier(.34,1.42,.56,1),height .32s cubic-bezier(.34,1.42,.56,1),opacity .18s ease!important;
  pointer-events:none;
}
/* ⌘K 命令面板（全站 14 页毛玻璃快捷跳页） */
.wbd_root .wbd_cmdscrim{
  position:fixed;inset:0;z-index:1600;
  display:flex;align-items:flex-start;justify-content:center;
  padding:min(14vh,96px) 16px 24px;box-sizing:border-box;
  background:rgb(0 0 0 / 42%);
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  animation:wbd-cmd-scrim .16s ease!important;
}
.wbd_root .wbd_cmdbox{
  width:min(520px,100%);max-height:min(70vh,520px);
  display:flex;flex-direction:column;overflow:hidden;
  border-radius:18px;
  border:1px solid color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 28%,var(--dsw-alias-border-l2));
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 92%,transparent)!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  box-shadow:0 28px 70px -16px rgb(0 0 0 / 50%),inset 0 1px 0 rgb(255 255 255 / 14%);
  animation:wbd-cmd-pop .24s cubic-bezier(.34,1.36,.64,1)!important;
}
.wbd_root .wbd_cmdhead{
  display:flex;align-items:center;gap:10px;
  padding:13px 16px;
  border-bottom:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 82%,transparent);
}
.wbd_root .wbd_cmdhead svg{width:16px;height:16px;flex:none;color:var(--dsw-alias-label-tertiary)}
.wbd_root .wbd_cmdinput{
  flex:1;min-width:0;border:0;outline:none;background:transparent;
  color:var(--dsw-alias-label-primary);font:inherit;font-size:14px;
}
.wbd_root .wbd_cmdinput::placeholder{color:var(--dsw-alias-label-tertiary)}
.wbd_root .wbd_cmdlist{
  flex:1;min-height:0;overflow-y:auto;padding:8px;
  display:flex;flex-direction:column;gap:2px;
}
.wbd_root .wbd_cmdsec{
  font-size:10.5px;font-weight:650;letter-spacing:.4px;
  color:var(--dsw-alias-label-tertiary);
  padding:8px 10px 4px;
}
.wbd_root .wbd_cmditem{
  width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:9px 11px;border:0;border-radius:10px;background:transparent;
  color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;font-weight:560;
  text-align:left;cursor:pointer;
  transition:background .14s ease,color .14s ease,transform .16s cubic-bezier(.34,1.56,.64,1)!important;
}
.wbd_root .wbd_cmditem:hover,
.wbd_root .wbd_cmditem[data-active="true"]{
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 16%,transparent);
  color:var(--dsw-alias-label-primary);
  transform:translateX(2px)!important;
}
.wbd_root .wbd_cmditem_left{display:flex;align-items:center;gap:9px;min-width:0}
.wbd_root .wbd_cmditem_dot{
  width:6px;height:6px;border-radius:999px;flex:none;
  background:color-mix(in srgb,var(--dsw-alias-label-tertiary) 45%,transparent);
  transition:transform .2s cubic-bezier(.34,1.56,.64,1),background .2s ease!important;
}
.wbd_root .wbd_cmditem[data-current="true"] .wbd_cmditem_dot{
  background:var(--wbd-accent,var(--dsw-alias-state-business-primary));
  box-shadow:0 0 8px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 75%,transparent);
}
.wbd_root .wbd_cmditem[data-active="true"] .wbd_cmditem_dot{transform:scale(1.3)!important}
.wbd_root .wbd_cmditem_meta{display:flex;align-items:center;gap:6px;flex:none;font-size:11px;color:var(--dsw-alias-label-tertiary)}
.wbd_root .wbd_cmdbadge{
  font-variant-numeric:tabular-nums;padding:1px 6px;border-radius:999px;
  background:color-mix(in srgb,var(--dsw-alias-label-primary) 7%,transparent);
}
.wbd_root .wbd_cmdempty{padding:28px 16px;text-align:center;font-size:12.5px;color:var(--dsw-alias-label-tertiary)}
.wbd_root .wbd_cmdfoot{
  display:flex;align-items:center;justify-content:space-between;gap:12px;
  padding:8px 14px;font-size:11px;color:var(--dsw-alias-label-tertiary);
  border-top:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 75%,transparent);
  background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 45%,transparent);
}
/* 窄窗/容器自适应：按导航容器真实宽度收敛（兼容 Windows 125%/150% DPI 缩放及侧栏窄窗） */
@container wbd-nav (max-width:640px){
  .wbd_root .wbd_navhere,.wbd_root .wbd_navsep{display:none}
  .wbd_root .wbd_navbrand{padding:3px}
  .wbd_root .wbd_island{gap:4px;padding:4px 6px}
  .wbd_root .wbd_navgroup{padding:5px 10px}
  .wbd_root .wbd_cmdbtn{padding:0 8px}
}
@container wbd-nav (max-width:460px){
  .wbd_root .wbd_navgroup{padding:5px 8px;font-size:11.5px}
  .wbd_root .wbd_nav .wbd_tab{padding:5px 10px;font-size:11.5px}
  .wbd_root .wbd_cmdkbd{display:none}
}
@media (max-width:680px){
  .wbd_root .wbd_navhere,.wbd_root .wbd_navsep{display:none}
  .wbd_root .wbd_navbrand{padding:3px}
  .wbd_root .wbd_island{gap:4px;padding:4px 6px}
  .wbd_root .wbd_cmdbtn{padding:0 8px}
}
@media (max-width:440px){
  .wbd_root .wbd_navgroup{padding:5px 8px;font-size:11.5px}
  .wbd_root .wbd_nav .wbd_tab{padding:5px 10px;font-size:11.5px}
  .wbd_root .wbd_cmdkbd{display:none}
}
/* Settings surface: keep the top selector at its original position in the
   settings content column, with the slightly longer, roomier silhouette. */
@container wbd-nav (max-width:640px){
  .wbd_root .wbd_island{gap:5px;padding:6px 10px}
  .wbd_root .wbd_navbrand{padding:4px}
  .wbd_root .wbd_navmark{width:26px;height:26px}
  .wbd_root .wbd_navgroup{padding:6px 14px;font-size:13px;letter-spacing:.15px}
}
/* Windows 关闭透明效果或无 backdrop-filter 支持时提高不透明度，保证清晰可读 */
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  .wbd_root .wbd_island,
  .wbd_root .wbd_nav .wbd_tabs,
  .wbd_root .wbd_cmdbox{
    background:color-mix(in srgb,var(--dsw-alias-bg-layer-2) 97%,transparent)!important;
  }
}
@media (prefers-reduced-motion:reduce){
  .wbd_root .wbd_nav *,.wbd_root .wbd_nav *::before,.wbd_root .wbd_nav *::after,
  .wbd_root .wbd_cmdscrim,.wbd_root .wbd_cmdscrim *{
    animation:none!important;transition:none!important;
  }
}

/* ══ 任务选模指南：复用统一卡片、控件与弹层令牌 ═══════════════════════ */
.wbd_guide{
  display:grid;grid-template-columns:minmax(0,1fr);align-content:start;
  gap:var(--wbd-s5,20px);min-width:0;overflow-wrap:anywhere;
}
.wbd_guidebackdrop{padding:clamp(12px,3vw,24px);overscroll-behavior:contain}
.wbd_guidecompare{
  width:min(1040px,100%);max-width:none;
  max-height:calc(100dvh - clamp(24px,6vw,48px));
}
.wbd_guidecompare .wbd_annbody{max-height:min(72vh,720px);padding-bottom:20px}
.wbd_guidetable{
  overflow-x:auto;max-width:100%;min-width:0;
  border:1px solid var(--wbd-hair,var(--dsw-alias-border-l1));
  border-radius:var(--wbd-r-m,12px);
  background:var(--wbd-paper,var(--dsw-alias-bg-layer-1));
}
.wbd_guidetable table{
  width:100%;min-width:560px;border-collapse:collapse;table-layout:fixed;
  font-size:12px;color:var(--wbd-ink,var(--dsw-alias-label-primary));
}
.wbd_guidetable th,.wbd_guidetable td{
  padding:11px 12px;text-align:left;vertical-align:top;
  border-bottom:1px solid var(--wbd-hair,var(--dsw-alias-border-l1));
  overflow-wrap:anywhere;
}
.wbd_guidetable thead th{
  color:var(--wbd-ink-2,var(--dsw-alias-label-secondary));
  font-weight:620;background:var(--wbd-well,var(--dsw-alias-bg-layer-2));
}
.wbd_guidetable tbody th{
  width:28%;color:var(--wbd-ink-2,var(--dsw-alias-label-secondary));font-weight:520;
}
.wbd_guidetable tbody tr:last-child th,
.wbd_guidetable tbody tr:last-child td{border-bottom:0}
.wbd_guidetable tbody tr:hover>*{
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 5%,transparent);
}
.wbd_guideactions,.wbd_guidetasks{
  display:flex;align-items:center;gap:var(--wbd-s2,8px);flex-wrap:wrap;min-width:0;
}
.wbd_root .wbd_pagehead>.wbd_guideactions{margin-left:auto}
.wbd_guidetasks{padding:2px 0}
.wbd_guidetasks .wbd_btn,
.wbd_guidefilters>.wbd_btn{min-height:36px}
.wbd_guidetasks .wbd_btn[aria-pressed="true"],
.wbd_guidecard .wbd_btn[aria-pressed="true"]{
  border-color:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 56%,var(--wbd-line,var(--dsw-alias-border-l2)));
  background:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 11%,var(--wbd-paper,var(--dsw-alias-bg-layer-1)));
  color:var(--wbd-ink,var(--dsw-alias-label-primary));box-shadow:none;
}
.wbd_guidefilters{
  display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));
  align-items:end;gap:var(--wbd-s3,12px);padding:var(--wbd-s4,16px);
  border:1px solid var(--wbd-line,var(--dsw-alias-border-l2));
  border-radius:var(--wbd-r-l,16px);
  background:var(--wbd-paper,var(--dsw-alias-bg-layer-1));
  box-shadow:var(--wbd-shadow-1),var(--wbd-sheen);
}
.wbd_guidefilters label{
  display:grid;gap:6px;min-width:0;font-size:11px;font-weight:620;
  color:var(--wbd-ink-2,var(--dsw-alias-label-secondary));
}
.wbd_guidefilters select,.wbd_guidefilters input{
  width:100%;min-height:36px;padding:7px 10px;
  border:1px solid var(--wbd-line,var(--dsw-alias-border-l2));
  border-radius:var(--wbd-r-s,8px);
  background:var(--wbd-well,var(--dsw-alias-bg-layer-2));
  color:var(--wbd-ink,var(--dsw-alias-label-primary));
  font:inherit;font-size:12px;box-shadow:inset 0 1px 2px rgb(0 0 0 / 4%);
}
.wbd_guidefilters select:hover,.wbd_guidefilters input:hover{
  border-color:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 34%,var(--wbd-line,var(--dsw-alias-border-l2)));
}
.wbd_guidefilters select:focus,.wbd_guidefilters input:focus{
  border-color:var(--wbd-accent,var(--dsw-alias-state-business-primary));
  box-shadow:0 0 0 3px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 15%,transparent);
}
.wbd_guidefilters>.wbd_btn{align-self:end;justify-self:start}
.wbd_guideskeleton{
  display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));
  gap:var(--wbd-s3,12px);
}
.wbd_guideskeleton span{
  display:block;min-height:180px;border-radius:var(--wbd-r-l,16px);
  border:1px solid var(--wbd-hair,var(--dsw-alias-border-l1));
  background:var(--wbd-well,var(--dsw-alias-bg-layer-2));
  animation:ofmpulse 1.8s ease-in-out infinite;
}
.wbd_guidecards{
  display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));
  gap:var(--wbd-s3,12px);align-items:stretch;
}
.wbd_guidecard{
  position:relative;display:flex;flex-direction:column;gap:10px;min-width:0;
  padding:var(--wbd-s4,16px);
  border:1px solid var(--wbd-line,var(--dsw-alias-border-l2));
  border-radius:var(--wbd-r-l,16px);
  background:var(--wbd-paper,var(--dsw-alias-bg-layer-1));
  box-shadow:var(--wbd-shadow-1),var(--wbd-sheen);
  animation:ofmrisein .3s var(--wbd-out,cubic-bezier(.16,1,.3,1)) both;
  transition:border-color var(--wbd-t,220ms) var(--wbd-out,cubic-bezier(.16,1,.3,1)),box-shadow var(--wbd-t-slow,320ms) var(--wbd-out,cubic-bezier(.16,1,.3,1)),transform var(--wbd-t,220ms) var(--wbd-out,cubic-bezier(.16,1,.3,1));
}
.wbd_guidecard:hover{
  border-color:color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 46%,var(--wbd-line,var(--dsw-alias-border-l2)));
  box-shadow:var(--wbd-shadow-2,var(--wbd-shadow-1));transform:translateY(-1px);
}
.wbd_guidecard h3{
  margin:0;font-size:14px;font-weight:680;letter-spacing:-.15px;line-height:1.35;
  color:var(--wbd-ink,var(--dsw-alias-label-primary));overflow-wrap:anywhere;
}
.wbd_guideid{
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;
  line-height:1.45;color:var(--wbd-ink-3,var(--dsw-alias-label-tertiary));overflow-wrap:anywhere;
}
.wbd_guidereason{
  margin:0;padding-left:10px;min-height:1.65em;
  border-left:2px solid color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 38%,var(--wbd-line,var(--dsw-alias-border-l2)));
  color:var(--wbd-ink-2,var(--dsw-alias-label-secondary));font-size:11.5px;line-height:1.65;
}
.wbd_guidecard dl{display:grid;gap:7px;margin:0}
.wbd_guidecard dl>div{
  display:grid;grid-template-columns:minmax(88px,.8fr) minmax(0,1.2fr);
  align-items:start;gap:8px;font-size:11.5px;
}
.wbd_guidecard dt{min-width:0;color:var(--wbd-ink-3,var(--dsw-alias-label-tertiary))}
.wbd_guidecard dd{
  min-width:0;margin:0;overflow-wrap:anywhere;color:var(--wbd-ink,var(--dsw-alias-label-primary));
  font-variant-numeric:tabular-nums;
}
.wbd_guidecardactions{
  display:flex;align-items:center;gap:var(--wbd-s2,8px);flex-wrap:wrap;
  margin-top:auto;padding-top:var(--wbd-s3,12px);
  border-top:1px solid var(--wbd-hair,var(--dsw-alias-border-l1));
}
.wbd_guidecardactions .wbd_btn{min-height:34px}
.wbd_guidemore{display:flex;align-items:center;gap:var(--wbd-s3,12px);flex-wrap:wrap;min-width:0}
.wbd_guidemore .wbd_note{margin:0;font-variant-numeric:tabular-nums}
.wbd_guidecomparebar{min-width:0}
.wbd_guidecomparebar h3,.wbd_guideprompt h3{
  margin:0;font-size:13px;font-weight:680;color:var(--wbd-ink,var(--dsw-alias-label-primary));
}
.wbd_guidecomparebar ul{display:grid;gap:var(--wbd-s2,8px);margin:0;padding:0;list-style:none}
.wbd_guidecomparebar li{
  display:flex;align-items:center;gap:10px;flex-wrap:wrap;min-width:0;
  padding:8px 10px;border:1px solid var(--wbd-hair,var(--dsw-alias-border-l1));
  border-radius:var(--wbd-r-s,8px);background:var(--wbd-well,var(--dsw-alias-bg-layer-2));
}
.wbd_guidecomparebar li>span{
  min-width:0;overflow-wrap:anywhere;font-weight:620;
  color:var(--wbd-ink,var(--dsw-alias-label-primary));
}
.wbd_guidecomparebar li>code{
  min-width:0;overflow-wrap:anywhere;color:var(--wbd-ink-3,var(--dsw-alias-label-tertiary));
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;
}
.wbd_guidecomparebar li>.wbd_btn{margin-left:auto}
.wbd_guideprompt{min-width:0}
.wbd_guideprompt textarea{
  width:100%;min-height:128px;resize:vertical;padding:12px;
  border:1px solid var(--wbd-line,var(--dsw-alias-border-l2));
  border-radius:var(--wbd-r-m,12px);
  background:var(--wbd-well,var(--dsw-alias-bg-layer-2));
  color:var(--wbd-ink,var(--dsw-alias-label-primary));
  font:inherit;font-size:12px;line-height:1.75;box-shadow:inset 0 1px 2px rgb(0 0 0 / 4%);
}
.wbd_guideprompt textarea:focus{
  border-color:var(--wbd-accent,var(--dsw-alias-state-business-primary));
  box-shadow:0 0 0 3px color-mix(in srgb,var(--wbd-accent,var(--dsw-alias-state-business-primary)) 15%,transparent);
}
@media (max-width:600px){
  .wbd_guideactions,.wbd_guidetasks{width:100%}
  .wbd_root .wbd_pagehead>.wbd_guideactions{margin-left:0}
  .wbd_guideactions>.wbd_btn,.wbd_guidetasks>.wbd_btn,
  .wbd_guidecardactions>.wbd_btn,.wbd_guideprompt>.wbd_guideactions>.wbd_btn{flex:1 1 100%}
  .wbd_guidefilters{grid-template-columns:minmax(0,1fr);padding:var(--wbd-s3,12px)}
  .wbd_guidefilters>.wbd_btn{width:100%}
  .wbd_guidecard{padding:var(--wbd-s3,12px)}
  .wbd_guidecomparebar li{align-items:stretch;flex-direction:column}
  .wbd_guidecomparebar li>.wbd_btn{margin-left:0}
  .wbd_guidebackdrop{padding:12px}
  .wbd_guidecompare{max-height:calc(100dvh - 24px)}
  .wbd_guidecompare .wbd_annbody{max-height:calc(100dvh - 170px)}
}

/* Shared rules include portals mounted outside the settings root. */
.wbd_root :is(.wbd_panel,.wbd_hero,.wbd_glass,.wbd_island,.wbd_nav .wbd_tabs),
.wbd_ann,.wbd_modal,.wbd_toast,.wbd_root .wbd_cmdbox{
  background:var(--dsw-alias-bg-layer-2,#202124)!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
}
.wbd_scrim,.wbd_root .wbd_cmdscrim{
  background:rgb(0 0 0 / 48%)!important;
  backdrop-filter:none!important;-webkit-backdrop-filter:none!important;
  overflow:auto;overscroll-behavior:contain;
}
.wbd_ann,.wbd_modal,.wbd_root .wbd_cmdbox{min-height:0;max-height:calc(100dvh - 48px)}
.wbd_annbody,.wbd_modalbody,.wbd_cmdlist,.wbd_toastbody{min-height:0;overscroll-behavior:contain}
.wbd_ann,.wbd_modal,.wbd_engineoverlay{overscroll-behavior:contain}
@supports not (backdrop-filter:blur(1px)){
  .wbd_glass,.wbd_ann,.wbd_modal,.wbd_toast,.wbd_root :is(.wbd_island,.wbd_nav .wbd_tabs,.wbd_cmdbox){
    background:var(--dsw-alias-bg-layer-2,#202124)!important;
  }
}
.wbd_root button,.wbd_root [role="tab"],.wbd_scrim button,.wbd_toasts button,
.wbd_scrim .wbd_btn,.wbd_scrim .wbd_linkbtn,.wbd_root .wbd_btn{
  min-width:44px;box-sizing:border-box;touch-action:manipulation;
}
.wbd_root .wbd_nav .wbd_tab::before{content:"";position:absolute;inset:-6px -2px}
.wbd_root .wbd_nav .wbd_navgroup::after{content:"";position:absolute;inset:-7px -4px}
.wbd_root .wbd_cmdbtn,.wbd_root .wbd_engineicon{height:44px}
.wbd_root :is(.wbd_tabs,.wbd_navgroups,.wbd_workspacetabs){
  scroll-snap-type:x proximity;scroll-padding-inline:4px;overscroll-behavior-x:contain;touch-action:pan-y pinch-zoom;
}
.wbd_root :is(.wbd_tabs,.wbd_navgroups,.wbd_workspacetabs) [role="tab"]{scroll-snap-align:center;scroll-margin-inline:4px}
.wbd_root [data-wbd-dragging="true"]{scroll-snap-type:none;user-select:none;cursor:grabbing}
.wbd_root :is(.wbd_tabglider,.wbd_groupglider)[data-wbd-positioned="true"]{
  transform:translate(var(--wbd-glider-x,0px),var(--wbd-glider-y,0px))!important;
  width:var(--wbd-glider-width,0px)!important;height:var(--wbd-glider-height,0px)!important;
  opacity:var(--wbd-glider-opacity,0)!important;will-change:auto!important;
}
.wbd_root .wbd_island::before{background-position:center;display:none!important}
.wbd_root [aria-busy="true"],.wbd_scrim [aria-busy="true"],.wbd_toasts [aria-busy="true"]{cursor:progress}
.wbd_scrim :focus-visible,.wbd_toasts :focus-visible{outline:2px solid var(--dsw-alias-state-business-primary);outline-offset:2px}
.wbd_scrim .wbd_btn[aria-busy="true"]{opacity:.65}
.wbd_root .wbd_directory>*,.wbd_root .wbd_extgrid>.wbd_extcard,.wbd_root .wbd_chanwrap>.wbd_chan{
  content-visibility:auto;contain-intrinsic-size:auto 260px;
}
.wbd_root .wbd_directory>*{contain-intrinsic-size:auto 96px}
.wbd_root :is(.wbd_directory>*,.wbd_chanwrap>.wbd_chan):has(.wbd_scrim){content-visibility:visible;contain-intrinsic-size:none}
.wbd_root .wbd_cmdlist>.wbd_cmditem{content-visibility:auto;contain-intrinsic-size:auto 44px}
.wbd_root .wbd_tablewrap{overscroll-behavior-x:contain}
html[data-wbd-visible="false"] :is(.wbd_root,.wbd_scrim,.wbd_toasts),
html[data-wbd-visible="false"] :is(.wbd_root,.wbd_scrim,.wbd_toasts) *,
html[data-wbd-visible="false"] :is(.wbd_root,.wbd_scrim,.wbd_toasts) *::before,
html[data-wbd-visible="false"] :is(.wbd_root,.wbd_scrim,.wbd_toasts) *::after{
  animation-play-state:paused!important;
}
html[data-wbd-visible="false"] .wbd_root :is(.wbd_dot.ok,.wbd_navdot){animation-play-state:paused!important}
html[data-wbd-quality="low"] :is(.wbd_root,.wbd_scrim,.wbd_toasts),
html[data-wbd-quality="low"] :is(.wbd_root,.wbd_scrim,.wbd_toasts) *,
html[data-wbd-quality="low"] :is(.wbd_root,.wbd_scrim,.wbd_toasts) *::before,
html[data-wbd-quality="low"] :is(.wbd_root,.wbd_scrim,.wbd_toasts) *::after{
  animation:none!important;transition:none!important;will-change:auto!important;
}
html[data-wbd-quality="low"] .wbd_root :is(.wbd_bubble,.wbd_fish,.wbd_tankrays,.wbd_recoglow,.wbd_recostarring){display:none!important}
html[data-wbd-quality="low"] .wbd_root :is(.wbd_dot.ok,.wbd_navdot),
html[data-wbd-quality="low"] .wbd_root .wbd_nav[data-dock] .wbd_tab{animation:none!important}
html[data-wbd-quality="low"] .wbd_root .wbd_nav[data-dock] *,
html[data-wbd-quality="low"] .wbd_root .wbd_nav[data-dock] *::before,
html[data-wbd-quality="low"] .wbd_root .wbd_nav[data-dock] *::after,
html[data-wbd-quality="low"] .wbd_root .wbd_cmdscrim,
html[data-wbd-quality="low"] .wbd_root .wbd_cmdscrim *{animation:none!important;transition:none!important}
html[data-wbd-quality="low"] .wbd_root::before{content:none!important}
@media(prefers-reduced-motion:reduce){
  .wbd_root,.wbd_root::before,.wbd_root::after,.wbd_root.wbd_root.wbd_root *,.wbd_root.wbd_root.wbd_root *::before,.wbd_root.wbd_root.wbd_root *::after,
  .wbd_scrim,.wbd_scrim *,.wbd_scrim *::before,.wbd_scrim *::after,
  .wbd_toasts,.wbd_toasts *,.wbd_toasts *::before,.wbd_toasts *::after{
    animation:none!important;transition:none!important;scroll-behavior:auto!important;will-change:auto!important;
  }
  .wbd_root .wbd_dot.ok,.wbd_root .wbd_navdot,.wbd_root .wbd_nav[data-dock] .wbd_tab{animation:none!important}
  .wbd_root .wbd_nav[data-dock] *,.wbd_root .wbd_nav[data-dock] *::before,.wbd_root .wbd_nav[data-dock] *::after,
  .wbd_root .wbd_cmdscrim,.wbd_root .wbd_cmdscrim *{animation:none!important;transition:none!important}
  .wbd_root :is(.wbd_bubble,.wbd_fish,.wbd_tankrays,.wbd_recoglow,.wbd_recostarring){display:none!important}
}
/* Stable controls: hovering or pressing a button/card must never move it under
   the pointer. Feedback stays in colour, border and shadow changes only. */
.wbd_root.wbd_root .wbd_btn:hover:not(:disabled),.wbd_root.wbd_root .wbd_btn:active:not(:disabled),
.wbd_root.wbd_root .wbd_minibtn:hover:not(:disabled),.wbd_root.wbd_root .wbd_minibtn:active:not(:disabled),
.wbd_root.wbd_root .wbd_starbtn:hover,.wbd_root.wbd_root .wbd_starbtn:active,
.wbd_root.wbd_root .wbd_pickrow:hover:not(:disabled),.wbd_root.wbd_root .wbd_pickrow:active,
.wbd_root.wbd_root .wbd_engineicon:hover,.wbd_root.wbd_root .wbd_engineicon:active,
.wbd_root.wbd_root .wbd_tagbtn:hover,.wbd_root.wbd_root .wbd_tagbtn:active,
.wbd_root.wbd_root .wbd_recostar:hover,.wbd_root.wbd_root .wbd_recostar:active,
.wbd_root.wbd_root .wbd_recogo:hover,.wbd_root.wbd_root .wbd_recochip:hover,
.wbd_root.wbd_root .wbd_updateprompt_close:hover:not(:disabled),
.wbd_root.wbd_root .wbd_cmdbtn:hover,.wbd_root.wbd_root .wbd_cmdbtn:active,
.wbd_root.wbd_root .wbd_navbrand:active,.wbd_root.wbd_root .wbd_navgroup:active,.wbd_root.wbd_root .wbd_tab:active,
.wbd_root.wbd_root .wbd_card:hover,.wbd_root.wbd_root .wbd_chan:hover,.wbd_root.wbd_root .wbd_provider:hover,
.wbd_root.wbd_root .wbd_kpi:hover,.wbd_root.wbd_root .wbd_kvc:hover,.wbd_root.wbd_root .wbd_stat:hover,
.wbd_root.wbd_root .wbd_guidecard:hover,.wbd_root.wbd_root .wbd_newsitem:hover,.wbd_root.wbd_root .wbd_extcard:hover{transform:none!important}
` 
    // ── helpers ───────────────────────────────────────────────────────────────
    // 用页面 base 解析，而不是 origin-absolute 的「/api/...」：DSH 挂在反向代理
    // 子路径下（https://<host>/<prefix>/）时，前导斜杠会把 <prefix> 丢掉，请求
    // 直接打到站点根被前置网关 404，设置面板报「无法连接插件后端」（#54）。
    // 相对路径随页面 base 走，根路径部署下与原值完全一致。解析不了（无 document
    // 的宿主、非常规 base）就退回根路径原值——行为不比修复前差。
    const API = (() => {
      try { return new URL('api/wb-deepseek', document.baseURI).pathname } catch { return '/api/wb-deepseek' }
    })()
    const SEASON = ['#4C8DFF', '#3ECFA0', '#F2A65A', '#E36AA6', '#8B7BF0', '#39B8C4', '#D9743E', '#7BB24A']

    async function api(path, options) {
      // 8 秒超时兜底：后端路由未注册/挂起时 fetch 不再永久挂起——此前全部 api 调用
      // （onboarding /announcement、设置页 /announcements /update/status、面板 /summary /stats
      // /forward/key 等）无任何超时，一个不响应端点即可阻塞 settings.onboarding 协调流程
      // 并长期占用同源连接池。超时按 AbortError 抛给调用方，走各自 .catch 降级路径。
      // 慢路由按需放宽（options.timeout，毫秒）：/bench 要等一整段真实生成（本车道
      // 首帧动辄数十秒），/update/apply 要下载+校验+安装整包，/refresh /reprobe 要
      // 跑完一整轮探测——8 秒兜底套在它们身上只会“前端报失败、后端继续烧”，
      // 测速按钮因此几乎必失败而配额照付。
      const { timeout = 8000, signal, ...fetchOptions } = options ?? {}
      const ctrl = new AbortController()
      const cancel = () => ctrl.abort()
      if (signal?.aborted) cancel()
      else signal?.addEventListener('abort', cancel, { once: true })
      const timer = setTimeout(() => ctrl.abort(), timeout)
      try {
        const response = await fetch(`${API}${path}`, { ...fetchOptions, redirect: 'error', signal: ctrl.signal })
        const text = await response.text()
        let payload
        try { payload = text === '' ? {} : JSON.parse(text) } catch { payload = { error: text.slice(0, 200) } }
        if (!response.ok) throw Object.assign(new Error(typeof payload?.error === 'string' ? payload.error : `HTTP ${response.status}`), {
          status: response.status,
          code: typeof payload?.code === 'string' && /^[A-Z][A-Z0-9_]{0,63}$/.test(payload.code) ? payload.code : '',
          detail: typeof payload?.detail === 'string' && /^[A-Za-z][A-Za-z0-9_]{0,63}$/.test(payload.detail) ? payload.detail : '',
          gatewayStatus: Number.isInteger(payload?.gatewayStatus) ? payload.gatewayStatus : undefined,
        })
        return payload
      } finally {
        clearTimeout(timer)
        signal?.removeEventListener('abort', cancel)
      }
    }

    const post = (path, body, timeout) => api(path, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      ...body === undefined ? {} : { body: JSON.stringify(body) },
      ...timeout === undefined ? {} : { timeout },
    })

    function useAsync(loader, deps) {
      const [state, setState] = useState({ status: 'loading', data: undefined, error: '' })
      const owner = useRef(null)
      const latest = useRef(null)
      const run = useCallback(async () => {
        if (owner.current !== run) return
        const request = {}
        latest.current = request
        setState(current => ({ ...current, status: 'loading' }))
        try {
          const data = await loader()
          if (latest.current === request) setState({ status: 'ready', data, error: '' })
        } catch (error) {
          if (latest.current === request) setState({ status: 'error', data: undefined, error: String(error?.message ?? error) })
        }
      }, deps)
      useEffect(() => {
        owner.current = run
        void run()
        // Cleanup owns manual reloads too, including callbacks retained by an old dependency set.
        return () => { owner.current = null; latest.current = null }
      }, [run])
      return { ...state, reload: run }
    }

    function kilo(value) {
      const n = Math.round(Number(value) || 0)
      if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`
      if (n >= 1000) return `${(n / 1000).toFixed(n >= 10_000 ? 0 : 1)}K`
      return String(n)
    }

    /**
     * A money balance, in the currency's own units.
     *
     * `kilo()` is a *token* formatter: it rounds to an integer and appends K/M.
     * Running a dollar balance through it turned $5.00 into "5" and $1234.56
     * into "1.2K", which reads as a token count, not a balance (issue #821).
     * Cline is the channel that declares `unit: 'dollars'`.
     */
    function money(value, locale) {
      const n = Number(value)
      if (!Number.isFinite(n)) return '—'
      const digits = Math.abs(n) >= 100 ? 0 : 2
      try {
        return n.toLocaleString(locale === 'zh' ? 'zh-CN' : locale === 'ru' ? 'ru-RU' : 'en-US',
          { minimumFractionDigits: digits, maximumFractionDigits: digits })
      } catch { return n.toFixed(digits) }
    }

    /** Format a balance with the formatter its declared unit calls for. */
    function balanceText(value, capability, locale, full = false) {
      if (capability?.unit === 'dollars') return money(value, locale)
      if (full) {
        const number = Number(value)
        if (!Number.isFinite(number)) return '—'
        return number.toLocaleString(String(locale).toLowerCase().startsWith('zh') ? 'zh-CN' : 'en-US', { maximumFractionDigits: 6 })
      }
      return kilo(value)
    }

    /** Russian relative time through Intl, so "5 минут назад" stays grammatical. */
    function ruRelative(seconds, future, round = Math.round) {
      const rtf = new Intl.RelativeTimeFormat('ru', { numeric: 'auto' })
      const sign = future ? 1 : -1
      if (seconds < 60) return rtf.format(sign * seconds, 'second')
      if (seconds < 3600) return rtf.format(sign * round(seconds / 60), 'minute')
      if (seconds < 86400) return rtf.format(sign * round(seconds / 3600), 'hour')
      return rtf.format(sign * round(seconds / 86400), 'day')
    }
    function ago(ts, locale) {
      if (!ts) return '—'
      const zh = String(locale ?? '').toLowerCase().startsWith('zh')
      // A future timestamp is a deadline, not an age: the lane breaker's
      // `retryAt` is in the future by definition, and reading it through the
      // past-tense branch printed "1 秒前" for a window still nineteen hours
      // out. `until(…)` below is the honest reading of the same instant.
      if (ts > Date.now()) return until(ts, locale)
      if (String(locale ?? '').toLowerCase().startsWith('ru')) return ruRelative(Math.max(1, Math.round((Date.now() - ts) / 1000)), false)
      const seconds = Math.max(1, Math.round((Date.now() - ts) / 1000))
      if (seconds < 60) return zh ? `${seconds} 秒前` : `${seconds}s ago`
      const minutes = Math.round(seconds / 60)
      if (minutes < 60) return zh ? `${minutes} 分钟前` : `${minutes}m ago`
      const hours = Math.round(minutes / 60)
      if (hours < 24) return zh ? `${hours} 小时前` : `${hours}h ago`
      return zh ? `${Math.round(hours / 24)} 天前` : `${Math.round(hours / 24)}d ago`
    }

    /** Count forward to a deadline: "还有 19 小时" / "in 19h". */
    function until(ts, locale) {
      if (!ts) return '—'
      const zh = String(locale ?? '').toLowerCase().startsWith('zh')
      // Floor, not round: a deadline 90 minutes out is "1 小时后", and rounding
      // it up to "2 小时后" would overstate the wait by up to half a unit. `ago`
      // rounds because an age is a summary; a countdown is a promise.
      const seconds = Math.max(1, Math.floor((ts - Date.now()) / 1000))
      if (String(locale ?? '').toLowerCase().startsWith('ru')) return ruRelative(seconds, true, Math.floor)
      if (seconds < 60) return zh ? `${seconds} 秒后` : `in ${seconds}s`
      const minutes = Math.floor(seconds / 60)
      if (minutes < 60) return zh ? `${minutes} 分钟后` : `in ${minutes}m`
      const hours = Math.floor(minutes / 60)
      if (hours < 24) return zh ? `${hours} 小时后` : `in ${hours}h`
      return zh ? `${Math.floor(hours / 24)} 天后` : `in ${Math.floor(hours / 24)}d`
    }

    function copy(text, done) {
      const finish = ok => done(ok)
      if (navigator?.clipboard?.writeText !== undefined) {
        navigator.clipboard.writeText(text).then(() => finish(true), () => finish(legacy(text)))
        return
      }
      finish(legacy(text))
    }
    function legacy(text) {
      try {
        const area = document.createElement('textarea')
        area.value = text
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        const ok = document.execCommand('copy')
        document.body.removeChild(area)
        return ok
      } catch { return false }
    }

    // ── announcement HTML: strict allowlist, no innerHTML sink ───────────────
    // The feed is authored by the repository owner, but rendering is a trust
    // boundary of its own: the feed URL can be pointed anywhere, and a
    // compromised repository must never become script execution. Nothing here
    // hands a string to the HTML engine — the tokenizer walks the text, drops
    // everything off the allowlist, and builds a virtual tree that both React
    // and plain DOM can materialize. The same parser is exercised headlessly
    // by scripts/sanitize-test.mjs.
    const ALLOWED_TAGS = new Set(['a', 'abbr', 'b', 'blockquote', 'br', 'caption', 'code', 'dd', 'del', 'details', 'div', 'dl', 'dt', 'em', 'figcaption', 'figure', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'ins', 'kbd', 'li', 'mark', 'ol', 'p', 'pre', 'q', 's', 'small', 'span', 'strong', 'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul'])
    /** Everything these elements contain is dropped, closing tag included. */
    const DROP_CONTENT_TAGS = new Set(['script', 'style', 'iframe', 'object', 'embed', 'noscript', 'template', 'textarea', 'title', 'svg', 'math', 'form', 'input', 'button', 'select', 'option', 'video', 'audio', 'canvas', 'link', 'meta', 'base'])
    const VOID_TAGS = new Set(['br', 'hr', 'img'])
    const MAX_HTML_NODES = 4000
    const ALLOWED_STYLE_PROPS = new Set(['color', 'background-color', 'text-align', 'font-weight', 'font-style', 'text-decoration'])
    const STYLE_CAMEL = { 'background-color': 'backgroundColor', 'text-align': 'textAlign', 'font-weight': 'fontWeight', 'font-style': 'fontStyle', 'text-decoration': 'textDecoration', color: 'color' }

    /** http(s), mailto and in-page fragments only; images additionally accept inline PNG/JPEG/GIF/WebP. */
    function safeUrl(raw, isImage) {
      const value = String(raw ?? '').trim()
      if (value === '' || value.length > 2000) return undefined
      const lower = value.toLowerCase()
      if (/^https?:\/\//.test(lower)) return value
      if (lower.startsWith('mailto:') && /^[^@\s]+@[^@\s]+$/.test(value.slice(7))) return value
      if (lower.startsWith('#')) return value
      if (isImage && /^data:image\/(png|jpe?g|gif|webp);base64,[a-z0-9+/=]+$/i.test(value)) return value
      return undefined
    }

    function sanitizeStyle(raw) {
      const out = {}
      for (const decl of String(raw ?? '').split(';')) {
        const idx = decl.indexOf(':')
        if (idx === -1) continue
        const prop = decl.slice(0, idx).trim().toLowerCase()
        const value = decl.slice(idx + 1).trim()
        if (!ALLOWED_STYLE_PROPS.has(prop) || value === '' || value.length > 120) continue
        if (/url\(|expression|javascript:|@|<|>/.test(value.toLowerCase())) continue
        out[STYLE_CAMEL[prop]] = value
      }
      return out
    }

    function sanitizeAttrs(tag, attrText) {
      const props = {}
      const attrRe = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
      let match
      while ((match = attrRe.exec(attrText ?? '')) !== null) {
        const key = match[1].toLowerCase()
        const value = match[3] ?? match[4] ?? match[5] ?? ''
        if (key === 'style') {
          const style = sanitizeStyle(value)
          if (Object.keys(style).length > 0) props.style = style
          continue
        }
        if (tag === 'a' && key === 'href') {
          const url = safeUrl(value)
          if (url !== undefined) {
            props.href = url
            props.target = '_blank'
            props.rel = 'noopener noreferrer'
          }
          continue
        }
        if (tag === 'img' && key === 'src') {
          const url = safeUrl(value, true)
          if (url !== undefined) props.src = url
          continue
        }
        if ((tag === 'img' || tag === 'a') && key === 'title') { props.title = value.slice(0, 300); continue }
        if (tag === 'img' && key === 'alt') { props.alt = value.slice(0, 300); continue }
        if ((key === 'width' || key === 'height') && /^\d{1,4}$/.test(value)) { props[key] = Number(value); continue }
      }
      return props
    }

    /**
     * Tokenize announcement HTML into a virtual tree of
     * `{type:'el', tag, props, children}` and `{type:'text', text}` nodes.
     * Disallowed elements are unwrapped (their children survive); the content
     * of raw-text elements such as `<script>` is dropped entirely.
     */
    function parseSafeHtml(html) {
      if (typeof html !== 'string' || html.trim() === '') return []
      const root = { type: 'root', children: [] }
      const stack = [root]
      const top = () => stack[stack.length - 1]
      let nodes = 0
      let skipUntil = null
      const tokenRe = /<!--[\s\S]*?-->|<\/\s*([a-zA-Z][a-zA-Z0-9-]*)\s*>|<\s*([a-zA-Z][a-zA-Z0-9-]*)((?:"[^"]*"|'[^']*'|[^>"'])*)>|([^<]+)/g
      let match
      while ((match = tokenRe.exec(html)) !== null) {
        if (nodes >= MAX_HTML_NODES) break
        if (match[0].startsWith('<!--')) continue
        if (match[4] !== undefined) {
          if (skipUntil === null) {
            const text = match[4]
            if (text.trim() !== '' || (top().children.length > 0 && typeof top().children[top().children.length - 1] !== 'string')) {
              top().children.push(text)
            }
          }
          continue
        }
        const name = (match[1] ?? match[2] ?? '').toLowerCase()
        if (name === '') continue
        if (match[1] !== undefined) {
          // closing tag
          if (skipUntil !== null) {
            if (name === skipUntil) skipUntil = null
            continue
          }
          if (!ALLOWED_TAGS.has(name)) continue
          let depth = stack.length - 1
          while (depth > 0 && stack[depth].tag !== name) depth -= 1
          if (depth === 0) continue
          while (stack.length - 1 > depth) {
            const dropped = stack.pop()
            top().children.push(...dropped.children)
          }
          const frame = stack.pop()
          top().children.push({ type: 'el', tag: frame.tag, props: frame.props, children: frame.children })
          nodes += 1
          continue
        }
        // opening tag
        if (skipUntil !== null) continue
        if (DROP_CONTENT_TAGS.has(name)) { skipUntil = name; continue }
        if (!ALLOWED_TAGS.has(name)) continue
        const props = sanitizeAttrs(name, match[3])
        if (name === 'img' && props.src === undefined) continue
        if (VOID_TAGS.has(name)) {
          top().children.push({ type: 'el', tag: name, props, children: [] })
          nodes += 1
          continue
        }
        stack.push({ tag: name, props, children: [] })
      }
      while (stack.length > 1) {
        const frame = stack.pop()
        top().children.push(...frame.children)
      }
      return root.children
    }

    /** Materialize the virtual tree as React elements (keys are positional). */
    function htmlToReact(nodes) {
      return nodes.map((node, index) => typeof node === 'string'
        ? node
        : h(node.tag, { key: index, ...node.props }, ...htmlToReact(node.children ?? [])))
    }

    /** Materialize the virtual tree as DOM nodes (for toasts and modals). */
    function htmlToDom(nodes) {
      return nodes.map(node => {
        if (typeof node === 'string') return document.createTextNode(node)
        const el = document.createElement(node.tag)
        for (const [key, value] of Object.entries(node.props ?? {})) {
          if (key === 'style') { Object.assign(el.style, value); continue }
          el.setAttribute(key, String(value))
        }
        for (const child of htmlToDom(node.children ?? [])) el.appendChild(child)
        return el
      })
    }

    function installClientInteractions() {
      const root = document.documentElement
      const scope = '.wbd_root,.wbd_scrim,.wbd_toasts,[data-wbd-announcement-root],[data-wbd-extension-detail-root]'
      const dialogSelector = '.wbd_scrim [aria-modal="true"],.wbd_cmdscrim[aria-modal="true"],.wbd_engineoverlay[aria-modal="true"]'
      const tablistSelector = '.wbd_root :is(.wbd_tabs,.wbd_navgroups,.wbd_workspacetabs)'
      const focusSelector = 'button:not(:disabled),a[href],input:not(:disabled):not([type="hidden"]),select:not(:disabled),textarea:not(:disabled),iframe,[tabindex]:not([tabindex="-1"])'
      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')
      const dialogs = new Map()
      const tablists = new Set()
      const observedTabs = new Map()
      const tabsToMeasure = new Set()
      const inertNodes = new Map()
      const listeners = []
      let frame = 0
      let focusFrame = 0
      let gestureFrame = 0
      let gesture
      let suppressedClick
      let scrollLock
      let lastFocus = document.activeElement
      let composing = false
      let compositionEnded = 0
      const previousQuality = root.getAttribute('data-wbd-quality')
      const previousVisibility = root.getAttribute('data-wbd-visible')
      const listen = (target, type, callback, options) => {
        target.addEventListener(type, callback, options)
        listeners.push(() => target.removeEventListener(type, callback, options))
      }
      const scoped = target => target instanceof Element && target.closest(scope)
      const focusable = dialog => [...dialog.querySelectorAll(focusSelector)].filter(node =>
        node.tabIndex >= 0 && !node.matches(':disabled') && !node.closest('[hidden],[inert],[aria-hidden="true"]') && node.getClientRects().length > 0)
      const topDialog = () => [...dialogs.keys()].at(-1)
      const focusInside = dialog => {
        const targets = focusable(dialog)
        const target = targets.find(node => node.hasAttribute('autofocus')) ?? targets.find(node => node.matches('input')) ?? targets[0] ?? dialog
        target.focus({ preventScroll: true })
      }
      const restoreAttribute = (node, name, value) => value === null ? node.removeAttribute(name) : node.setAttribute(name, value)
      const setAttribute = (node, name, value) => { if (node.getAttribute(name) !== value) node.setAttribute(name, value) }
      const syncMotion = () => {
        const quality = root.dataset.quality ?? root.dataset.ofmQuality
        setAttribute(root, 'data-wbd-quality', ['low', 'balanced', 'high'].includes(quality) ? quality : 'balanced')
        setAttribute(root, 'data-wbd-visible', document.hidden ? 'false' : 'true')
      }
      const restoreInert = () => {
        for (const [node, wasInert] of inertNodes) node.inert = wasInert
        inertNodes.clear()
      }
      const syncScrollLock = dialog => {
        restoreInert()
        if (!dialog) {
          if (!scrollLock) return
          for (const [node, saved] of scrollLock) {
            for (const [name, value, priority] of saved) value === '' ? node.style.removeProperty(name) : node.style.setProperty(name, value, priority)
          }
          scrollLock = undefined
          return
        }
        if (!scrollLock) scrollLock = []
        const viewportBar = Math.max(0, window.innerWidth - root.clientWidth)
        const targets = new Set([root, document.body])
        for (let node = dialog.parentElement; node && node !== document.body; node = node.parentElement) targets.add(node)
        const locks = []
        for (const node of targets) {
          if (scrollLock.some(([locked]) => locked === node)) continue
          const computed = window.getComputedStyle(node)
          if (node !== root && node !== document.body && !/(auto|scroll)/.test(`${computed.overflowX} ${computed.overflowY}`)) continue
          const width = node === document.body ? viewportBar : node === root ? 0
            : Math.max(0, node.offsetWidth - node.clientWidth - (parseFloat(computed.borderLeftWidth) || 0) - (parseFloat(computed.borderRightWidth) || 0))
          locks.push({ node, width, padding: parseFloat(computed.paddingRight) || 0 })
          scrollLock.push([node, ['overflow', 'padding-right'].map(name =>
            [name, node.style.getPropertyValue(name), node.style.getPropertyPriority(name)])])
        }
        for (const { node, width, padding } of locks) {
          node.style.setProperty('overflow', 'hidden', 'important')
          if (width > 0) node.style.setProperty('padding-right', `${padding + width}px`, 'important')
        }
        // Inert siblings along the portal path, never an ancestor of the dialog.
        for (let node = dialog; node?.parentElement; node = node.parentElement) {
          for (const sibling of node.parentElement.children) {
            if (sibling === node || !(sibling instanceof HTMLElement)) continue
            inertNodes.set(sibling, sibling.inert)
            sibling.inert = true
          }
          if (node.parentElement === document.body) break
        }
      }
      const resize = typeof ResizeObserver === 'function' ? new ResizeObserver(entries => {
        for (const entry of entries) {
          const list = entry.target.matches(tablistSelector) ? entry.target : entry.target.closest(tablistSelector)
          if (list) tabsToMeasure.add(list)
        }
        schedule()
      }) : null
      const syncDialogs = () => {
        const current = [...document.querySelectorAll(dialogSelector)].filter(node => !node.closest('[hidden]'))
        let changed = false
        let restoreFocus
        for (const [dialog, state] of dialogs) {
          if (current.includes(dialog)) continue
          dialogs.delete(dialog)
          restoreAttribute(dialog, 'tabindex', state.tabindex)
          if (state.focus?.isConnected) restoreFocus = state.focus
          changed = true
        }
        for (const dialog of current) {
          if (dialogs.has(dialog)) continue
          const previous = topDialog()
          const focused = previous?.contains(document.activeElement) ? document.activeElement : lastFocus
          dialogs.set(dialog, { focus: focused, tabindex: dialog.getAttribute('tabindex') })
          if (!dialog.hasAttribute('tabindex')) dialog.tabIndex = -1
          changed = true
        }
        if (!changed) return
        const top = topDialog()
        syncScrollLock(top)
        cancelAnimationFrame(focusFrame)
        focusFrame = requestAnimationFrame(() => {
          focusFrame = 0
          if (top && dialogs.has(top)) {
            if (restoreFocus?.isConnected && top.contains(restoreFocus)) restoreFocus.focus?.({ preventScroll: true })
            else if (!top.contains(document.activeElement)) focusInside(top)
          } else if (restoreFocus?.isConnected && !restoreFocus.closest?.('[inert]')) restoreFocus.focus?.({ preventScroll: true })
        })
      }
      const syncTabs = () => {
        for (const list of tablists) {
          if (list.isConnected) continue
          resize?.unobserve(list)
          for (const tab of observedTabs.get(list) ?? []) resize?.unobserve(tab)
          observedTabs.delete(list)
          tablists.delete(list)
        }
        for (const list of document.querySelectorAll(tablistSelector)) {
          if (tablists.has(list)) continue
          tablists.add(list)
          resize?.observe(list)
          tabsToMeasure.add(list)
        }
        const writes = []
        for (const list of tabsToMeasure) {
          if (!list.isConnected) continue
          const tabs = [...list.querySelectorAll('[role="tab"]')]
          for (const tab of observedTabs.get(list) ?? []) if (!tabs.includes(tab)) resize?.unobserve(tab)
          for (const tab of tabs) resize?.observe(tab)
          observedTabs.set(list, tabs)
          const active = tabs.find(tab => tab.getAttribute('aria-selected') === 'true')
          const glider = list.querySelector('.wbd_tabglider,.wbd_groupglider')
          const geometry = active && glider ? [active.offsetLeft, active.offsetTop, active.offsetWidth, active.offsetHeight] : [0, 0, 0, 0]
          const scroll = active && list.dataset.ofmSelected !== active.id
            ? [active.offsetLeft, active.offsetWidth, list.clientWidth, list.scrollLeft] : undefined
          writes.push(() => {
            for (const tab of tabs) tab.tabIndex = tab === active ? 0 : -1
            if (glider) {
              for (const [index, name] of ['x', 'y', 'width', 'height'].entries()) glider.style.setProperty(`--wbd-glider-${name}`, `${geometry[index]}px`)
              glider.style.setProperty('--wbd-glider-opacity', geometry[2] > 0 ? '1' : '0')
              glider.setAttribute('data-wbd-positioned', 'true')
            }
            if (scroll) {
              const [left, width, viewport, offset] = scroll
              if (left < offset || left + width > offset + viewport) list.scrollTo({ left: Math.max(0, left - (viewport - width) / 2), behavior: reduced?.matches || root.dataset.ofmQuality === 'low' ? 'instant' : 'smooth' })
            }
            list.dataset.ofmSelected = active?.id ?? ''
          })
        }
        tabsToMeasure.clear()
        for (const write of writes) write()
      }
      const flush = () => { frame = 0; syncDialogs(); syncTabs() }
      function schedule() { if (!frame) frame = requestAnimationFrame(flush) }
      const mutations = new MutationObserver(records => {
        let relevant = false
        for (const record of records) {
          const target = record.target instanceof Element ? record.target : record.target.parentElement
          if (!target) continue
          if (target === root) { syncMotion(); continue }
          if (scoped(target) || [...record.addedNodes, ...record.removedNodes].some(node => node instanceof Element && (node.matches(scope) || node.querySelector(scope)))) relevant = true
          const list = target.closest(tablistSelector)
          if (list) { tabsToMeasure.add(list); relevant = true }
        }
        if (relevant) schedule()
      })
      mutations.observe(root, { subtree: true, childList: true, attributes: true,
        attributeFilter: ['aria-selected', 'aria-modal', 'hidden', 'data-dock', 'data-quality', 'data-wbd-quality'] })
      const keydown = event => {
        const dialog = topDialog()
        const inScope = scoped(event.target)
        if (!inScope && !dialog) return
        const buffered = composing || event.isComposing || event.keyCode === 229 || performance.now() - compositionEnded < 40
        if (buffered) { event.stopImmediatePropagation(); return }
        const editing = event.target instanceof Element && event.target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="textbox"]')
        if (editing && ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k' || event.key === '/' && !event.target.closest('.wbd_cmdscrim'))) {
          event.stopImmediatePropagation()
          return
        }
        if (event.repeat && ['Enter', ' '].includes(event.key) && event.target.closest?.('button,[role="tab"]')) {
          event.preventDefault()
          event.stopImmediatePropagation()
          return
        }
        if (dialog && event.key === 'Tab') {
          const targets = focusable(dialog)
          const index = targets.indexOf(document.activeElement)
          if (targets.length === 0 || index < 0 || event.shiftKey && index === 0 || !event.shiftKey && index === targets.length - 1) {
            event.preventDefault()
            event.stopImmediatePropagation()
            const next = (event.shiftKey ? targets.at(-1) : targets[0]) ?? dialog
            next.focus({ preventScroll: true })
          }
          return
        }
        if (dialog && event.key === 'Escape') {
          event.preventDefault()
          event.stopImmediatePropagation()
          if (dialog.matches('.wbd_cmdscrim')) dialog.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }))
          else if (dialog.matches('.wbd_extdetail') || dialog.querySelector('.wbd_loginbody')) {
            dialog.querySelector('.wbd_annfoot button:last-child,.wbd_modalfoot button:last-child')?.click()
          } else if (dialog.matches('.wbd_engineoverlay')) dialog.dispatchEvent(new Event('cancel', { bubbles: false, cancelable: true }))
          else if (dialog.closest('[data-wbd-urgent]')) dialog.querySelector('.wbd_modalfoot button:not(:disabled)')?.click()
          else if (dialog.matches('.wbd_updateprompt')) dialog.querySelector('[data-wbd-update-close]:not(:disabled)')?.click()
          return
        }
        const tab = event.target instanceof Element ? event.target.closest('[role="tab"]') : null
        const list = tab?.closest(tablistSelector)
        if (!list || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return
        event.preventDefault()
        event.stopImmediatePropagation()
        const tabs = [...list.querySelectorAll('[role="tab"]')].filter(node => !node.disabled)
        const index = tabs.indexOf(tab)
        const backwards = event.key === 'ArrowLeft' || event.key === 'ArrowUp'
        const next = event.key === 'Home' ? tabs[0] : event.key === 'End' ? tabs.at(-1) : tabs[(index + (backwards ? -1 : 1) + tabs.length) % tabs.length]
        next?.click()
        next?.focus({ preventScroll: true })
      }
      const endGesture = cancelled => {
        if (!gesture) return
        const current = gesture
        gesture = undefined
        cancelAnimationFrame(gestureFrame)
        gestureFrame = 0
        if (current.dragging) {
          current.list.scrollLeft = cancelled ? current.startScroll : current.nextScroll
          suppressedClick = { target: current.list, expires: performance.now() + 500 }
        }
        current.list.removeAttribute('data-wbd-dragging')
        if (current.list.hasPointerCapture?.(current.id)) current.list.releasePointerCapture(current.id)
      }
      listen(document, 'pointerdown', event => {
        if (!scoped(event.target)) return
        lastFocus = document.activeElement
        suppressedClick = undefined
        const list = event.target.closest(tablistSelector)
        if (!list || event.isPrimary === false || event.button !== 0) return
        endGesture(true)
        gesture = { list, id: event.pointerId, x: event.clientX, y: event.clientY, startScroll: list.scrollLeft,
          nextScroll: list.scrollLeft, maxScroll: Math.max(0, list.scrollWidth - list.clientWidth), dragging: false }
      }, true)
      listen(document, 'pointermove', event => {
        if (!gesture || gesture.id !== event.pointerId) return
        const dx = event.clientX - gesture.x
        const dy = event.clientY - gesture.y
        if (!gesture.dragging) {
          if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { endGesture(true); return }
          if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return
          gesture.dragging = true
          gesture.list.setPointerCapture?.(gesture.id)
          gesture.list.setAttribute('data-wbd-dragging', 'true')
        }
        event.preventDefault()
        gesture.nextScroll = Math.max(0, Math.min(gesture.maxScroll, gesture.startScroll - dx))
        if (!gestureFrame) gestureFrame = requestAnimationFrame(() => {
          gestureFrame = 0
          if (gesture) gesture.list.scrollLeft = gesture.nextScroll
        })
      }, { capture: true, passive: false })
      listen(document, 'pointerup', event => { if (gesture?.id === event.pointerId) endGesture(false) }, true)
      listen(document, 'pointercancel', event => { if (gesture?.id === event.pointerId) endGesture(true) }, true)
      listen(document, 'lostpointercapture', event => { if (gesture?.id === event.pointerId) endGesture(true) }, true)
      listen(window, 'blur', () => endGesture(true))
      listen(document, 'click', event => {
        if (!scoped(event.target)) return
        const control = event.target.closest('button,[role="tab"]')
        const dragged = suppressedClick && suppressedClick.expires >= performance.now() && suppressedClick.target.contains(event.target)
        if (dragged || control?.getAttribute('aria-busy') === 'true' || control && event.detail > 1) {
          event.preventDefault()
          event.stopImmediatePropagation()
        }
      }, true)
      // The island's page handler reads its bounds on every emulated mousemove.
      listen(document, 'mousemove', event => { if (event.target instanceof Element && event.target.closest('.wbd_root .wbd_island')) event.stopImmediatePropagation() }, true)
      listen(document, 'mouseover', event => { if (gesture?.dragging) event.stopImmediatePropagation() }, true)
      listen(document, 'keydown', keydown, true)
      listen(document, 'compositionstart', () => { composing = true }, true)
      listen(document, 'compositionend', () => { composing = false; compositionEnded = performance.now() }, true)
      listen(document, 'focusin', event => {
        const dialog = topDialog()
        if (dialog && !dialog.contains(event.target)) { focusInside(dialog); return }
        if (!dialog && !event.target.closest?.(dialogSelector)) lastFocus = event.target
      }, true)
      listen(document, 'visibilitychange', () => { syncMotion(); if (document.hidden) endGesture(true); else schedule() })
      listen(window, 'resize', () => { for (const list of tablists) tabsToMeasure.add(list); schedule() })
      reduced?.addEventListener?.('change', syncMotion)
      syncMotion()
      schedule()
      return () => {
        mutations.disconnect()
        resize?.disconnect()
        for (const remove of listeners) remove()
        reduced?.removeEventListener?.('change', syncMotion)
        cancelAnimationFrame(frame)
        cancelAnimationFrame(focusFrame)
        endGesture(true)
        syncScrollLock(undefined)
        for (const [dialog, state] of dialogs) restoreAttribute(dialog, 'tabindex', state.tabindex)
        for (const list of tablists) {
          delete list.dataset.ofmSelected
          list.querySelectorAll('[data-wbd-positioned]').forEach(glider => glider.removeAttribute('data-wbd-positioned'))
        }
        restoreAttribute(root, 'data-wbd-quality', previousQuality)
        restoreAttribute(root, 'data-wbd-visible', previousVisibility)
      }
    }

    // ── toasts: a vanilla-DOM host so pushes surface on every page ───────────
    // Slot content only exists where the shell mounts it; a toast that lived
    // inside the settings section would be invisible everywhere else. This
    // host attaches to document.body, outside the app root, and needs no
    // react-dom — the body renders through the same allowlist parser.
    function toastHost() {
      let host = document.querySelector('.wbd_toasts')
      if (host === null) {
        host = document.createElement('div')
        host.className = 'wbd_toasts'
        document.body.appendChild(host)
      }
      return host
    }

    function releaseUrl(version) {
      return 'https://github.com/kongmingice/DSH-Wb-DeepSeek/releases/tag/release-' + encodeURIComponent(version)
    }

    let activeUpdatePrompt

    /** Whether this status should interrupt the user now. Snooze and never
     *  travel with the exact version they were chosen for, so a newer release
     *  becomes eligible again without clearing the old preference. */
    function updatePromptDue(data, now = Date.now()) {
      if (data === null || typeof data !== 'object' || data.managed === true || data.available !== true) return false
      const latest = typeof data.latest === 'string' ? data.latest.trim() : ''
      if (latest === '') return false
      const prompt = data.prompt
      if (prompt !== null && typeof prompt === 'object') {
        if (prompt.never === true) return false
        if (Number(prompt.snoozedUntil) > now) return false
        if (prompt.shouldPrompt === false) return false
      }
      return true
    }

    function updatePromptPhaseLabel(t, phase) {
      if (phase === 'download') return t('updatePrompt.phase.download')
      if (phase === 'install') return t('updatePrompt.phase.install')
      if (phase === 'reload') return t('updatePrompt.phase.reload')
      return ''
    }

    function updatePromptErrorCopy(error, t) {
      const raw = String(error?.message ?? error ?? '')
      if (/signature|digest|sha256|integrity|verification/i.test(raw)) return t('upgrade.integrity')
      if (/UPDATE_FILE_LOCKED|EPERM|EBUSY|EACCES/i.test(raw)) return t('upgrade.busyFile')
      if (/network|fetch failed|timed? ?out|timeout|ECONN|ETIMEDOUT|EAI_AGAIN/i.test(raw)) return t('upgrade.network')
      return t('upgrade.retryHint')
    }

    function dismissUpdateToasts() {
      try {
        for (const node of document.querySelectorAll('.wbd_toast[data-wbd-update-toast="true"]')) node.remove()
      } catch { /* best effort */ }
    }

    function dismissUpdatePrompt() {
      try { activeUpdatePrompt?.dispose() } catch { /* best effort */ }
    }

    function updateNode(tag, className, text) {
      const node = document.createElement(tag)
      if (className !== undefined) node.className = className
      if (text !== undefined) node.textContent = text
      return node
    }

    function showUpdateToast(data, t) {
      if (data === null || typeof data !== 'object' || typeof data.latest !== 'string' || data.latest === '') return
      const body = t('toast.updateBody').replace('{latest}', data.latest ?? '').replace('{current}', data.current ?? '')
      const card = showToast({ title: t('toast.updateTitle'), body, tone: 'update', holdMs: 0 })
      if (!card) return
      card.setAttribute('data-wbd-update-toast', 'true')
      let timer = setTimeout(() => card.remove(), 16000)
      timer.unref?.()
      const open = () => {
        clearTimeout(timer)
        card.remove()
        showUpdatePrompt(data, t)
      }
      card.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('a,button,summary,details')) return
        open()
      })
      const notes = parseSafeHtml(data.notes)
      if (notes.length === 0) {
        const link = document.createElement('a')
        link.href = releaseUrl(data.latest)
        link.target = '_blank'
        link.rel = 'noopener noreferrer'
        link.textContent = t('upgrade.release')
        card.appendChild(link)
      } else {
        const details = document.createElement('details')
        const summary = document.createElement('summary')
        const area = document.createElement('div')
        summary.textContent = t('upgrade.expand')
        area.className = 'wbd_toastbody'
        details.appendChild(summary)
        details.appendChild(area)
        details.addEventListener('toggle', () => {
          summary.textContent = t(details.open ? 'upgrade.less' : 'upgrade.expand')
          if (!details.open) return
          clearTimeout(timer)
          if (!area.firstChild) for (const node of htmlToDom(notes)) area.appendChild(node)
        })
        card.appendChild(details)
      }
      const row = document.createElement('div')
      row.className = 'wbd_toastactions'
      const view = document.createElement('button')
      view.type = 'button'
      view.className = 'wbd_btn primary'
      view.textContent = t('updatePrompt.view')
      view.addEventListener('click', event => {
        event.stopPropagation()
        open()
      })
      row.appendChild(view)
      card.appendChild(row)
    }

    /** Rich update prompt for an available plugin release. Later and never are
     *  persisted server-side for the exact version shown; a newer release opens
     *  its own prompt. */
    function showUpdatePrompt(data, t, options = {}) {
      if (data === null || typeof data !== 'object' || data.managed === true || data.available !== true
        || typeof data.latest !== 'string' || data.latest === '') return undefined
      if (activeUpdatePrompt?.version === data.latest && activeUpdatePrompt.element?.isConnected === true) {
        activeUpdatePrompt.focus()
        return activeUpdatePrompt
      }
      activeUpdatePrompt?.dispose()

      const current = String(data.current ?? '') || '—'
      const latest = String(data.latest)
      const scrim = updateNode('div', 'wbd_scrim')
      scrim.setAttribute('data-wbd-update-prompt', 'true')
      const modal = updateNode('div', 'wbd_updateprompt')
      modal.setAttribute('role', 'dialog')
      modal.setAttribute('aria-modal', 'true')
      modal.setAttribute('aria-labelledby', 'wbd-update-title')
      modal.setAttribute('aria-describedby', 'wbd-update-sub')

      const glow = updateNode('span', 'wbd_updateprompt_glow')
      glow.setAttribute('aria-hidden', 'true')
      const head = updateNode('div', 'wbd_updateprompt_head')
      const mark = updateNode('span', 'wbd_updateprompt_mark', '↑')
      mark.setAttribute('aria-hidden', 'true')
      const heading = updateNode('div', 'wbd_updateprompt_heading')
      heading.appendChild(updateNode('span', 'wbd_updateprompt_eyebrow', t('updatePrompt.eyebrow')))
      const title = updateNode('h2', 'wbd_updateprompt_title', `${t('updatePrompt.title')} · v${latest}`)
      title.id = 'wbd-update-title'
      const subtitle = updateNode('p', 'wbd_updateprompt_sub',
        t('updatePrompt.subtitle').replace('{current}', current).replace('{latest}', latest))
      subtitle.id = 'wbd-update-sub'
      heading.appendChild(title)
      heading.appendChild(subtitle)
      const close = updateNode('button', 'wbd_updateprompt_close', '✕')
      close.type = 'button'
      close.setAttribute('data-wbd-update-close', 'true')
      close.setAttribute('aria-label', t('updatePrompt.close'))
      close.title = t('updatePrompt.close')
      head.appendChild(mark)
      head.appendChild(heading)
      head.appendChild(close)

      const versions = updateNode('div', 'wbd_updateprompt_versions')
      const currentTile = updateNode('div', 'wbd_updateprompt_version')
      currentTile.appendChild(updateNode('span', 'wbd_updateprompt_vlabel', t('updatePrompt.current')))
      currentTile.appendChild(updateNode('strong', 'wbd_updateprompt_vvalue', `v${current}`))
      const arrow = updateNode('span', 'wbd_updateprompt_arrow', '→')
      arrow.setAttribute('aria-hidden', 'true')
      const latestTile = updateNode('div', 'wbd_updateprompt_version wbd_updateprompt_latest')
      latestTile.appendChild(updateNode('span', 'wbd_updateprompt_vlabel', t('updatePrompt.latest')))
      latestTile.appendChild(updateNode('strong', 'wbd_updateprompt_vvalue', `v${latest}`))
      latestTile.appendChild(updateNode('span', 'wbd_updateprompt_newdot', 'NEW'))
      versions.appendChild(currentTile)
      versions.appendChild(arrow)
      versions.appendChild(latestTile)

      const body = updateNode('div', 'wbd_updateprompt_body')
      const notesHead = updateNode('div', 'wbd_updateprompt_noteshead')
      notesHead.appendChild(updateNode('h3', 'wbd_updateprompt_notes_title', t('updatePrompt.notesTitle')))
      const notesMeta = updateNode('div', 'wbd_updateprompt_notesmeta')
      notesMeta.appendChild(updateNode('span', 'wbd_updateprompt_source', t('updatePrompt.source')))
      const release = updateNode('a', 'wbd_updateprompt_release', t('updatePrompt.release'))
      release.href = releaseUrl(latest)
      release.target = '_blank'
      release.rel = 'noopener noreferrer'
      notesMeta.appendChild(release)
      notesHead.appendChild(notesMeta)
      const notes = updateNode('div', 'wbd_updateprompt_notes wbd_newsbody')
      const parsed = parseSafeHtml(data.notes)
      if (parsed.length > 0) for (const node of htmlToDom(parsed)) notes.appendChild(node)
      else notes.appendChild(updateNode('p', 'wbd_updateprompt_empty', t('updatePrompt.notesEmpty')))
      body.appendChild(notesHead)
      body.appendChild(notes)

      const statusBox = updateNode('div', 'wbd_updateprompt_status')
      statusBox.hidden = true
      const phaseText = updateNode('div', 'wbd_updateprompt_phase')
      phaseText.setAttribute('role', 'status')
      phaseText.setAttribute('aria-live', 'polite')
      const progress = updateNode('div', 'wbd_updateprompt_progress')
      progress.hidden = true
      progress.setAttribute('role', 'progressbar')
      progress.setAttribute('aria-label', t('updatePrompt.applying'))
      progress.appendChild(document.createElement('i'))
      const errorBox = updateNode('div', 'wbd_updateprompt_error')
      errorBox.hidden = true
      errorBox.setAttribute('role', 'alert')
      statusBox.appendChild(phaseText)
      statusBox.appendChild(progress)
      statusBox.appendChild(errorBox)

      const foot = updateNode('div', 'wbd_updateprompt_foot')
      const scope = updateNode('span', 'wbd_updateprompt_scope',
        t('updatePrompt.snoozeNote').replace('{latest}', latest))
      const actions = updateNode('div', 'wbd_updateprompt_actions')
      const later = updateNode('button', 'wbd_btn', t('updatePrompt.later'))
      later.type = 'button'
      later.setAttribute('data-wbd-update-action', 'later')
      const never = updateNode('button', 'wbd_btn ghost', t('updatePrompt.never'))
      never.type = 'button'
      never.title = t('updatePrompt.neverHint')
      never.setAttribute('data-wbd-update-action', 'never')
      const apply = updateNode('button', 'wbd_btn primary', t('updatePrompt.apply'))
      apply.type = 'button'
      apply.setAttribute('data-wbd-update-action', 'apply')
      apply.setAttribute('autofocus', '')
      actions.appendChild(later)
      actions.appendChild(never)
      actions.appendChild(apply)
      foot.appendChild(scope)
      foot.appendChild(actions)

      modal.appendChild(glow)
      modal.appendChild(head)
      modal.appendChild(versions)
      modal.appendChild(body)
      modal.appendChild(statusBox)
      modal.appendChild(foot)
      scrim.appendChild(modal)

      let disposed = false
      let busy = false
      let completed = false
      let phase = ''
      let doneAction = ''
      let doneLabel = ''
      let errorText = ''
      let phaseTimers = []
      const clearPhaseTimers = () => {
        for (const timer of phaseTimers) clearTimeout(timer)
        phaseTimers = []
      }
      const sync = () => {
        if (disposed) return
        const pending = phase !== ''
        const blocked = pending || busy
        close.disabled = blocked
        later.hidden = completed
        never.hidden = completed
        scope.hidden = completed
        later.disabled = blocked
        never.disabled = blocked
        if (blocked) {
          apply.disabled = true
          if (pending) apply.setAttribute('aria-busy', 'true')
          else apply.removeAttribute('aria-busy')
          return
        }
        apply.removeAttribute('aria-busy')
        if (completed) {
          apply.disabled = false
          apply.textContent = doneAction === 'refresh' ? t('updatePrompt.refresh') : t('updatePrompt.close')
          apply.setAttribute('data-wbd-update-action', doneAction)
          statusBox.hidden = false
          statusBox.setAttribute('data-state', 'success')
          progress.hidden = true
          phaseText.textContent = doneLabel
          errorBox.hidden = true
          return
        }
        apply.disabled = false
        apply.textContent = errorText === '' ? t('updatePrompt.apply') : t('updatePrompt.retry')
        apply.setAttribute('data-wbd-update-action', 'apply')
        statusBox.removeAttribute('data-state')
        progress.hidden = true
        if (errorText === '') {
          statusBox.hidden = true
          phaseText.textContent = ''
          errorBox.hidden = true
        } else {
          statusBox.hidden = false
          phaseText.textContent = ''
          errorBox.textContent = errorText
          errorBox.hidden = false
        }
      }
      const setPhase = next => {
        phase = next
        apply.textContent = t('updatePrompt.applying')
        statusBox.hidden = false
        progress.hidden = false
        phaseText.textContent = updatePromptPhaseLabel(t, next)
        errorBox.hidden = true
        sync()
      }
      const applyUpgrade = async () => {
        if (busy || completed) return
        busy = true
        errorText = ''
        setPhase('download')
        phaseTimers.push(setTimeout(() => { if (!disposed && phase === 'download') setPhase('install') }, 1400))
        phaseTimers.push(setTimeout(() => { if (!disposed && (phase === 'download' || phase === 'install')) setPhase('reload') }, 4500))
        try {
          const result = await post('/update/apply', {}, 600_000)
          if (disposed) return
          clearPhaseTimers()
          busy = false
          phase = ''
          completed = true
          doneAction = result?.restartRequired === true ? 'close' : 'refresh'
          doneLabel = result?.restartRequired === true
            ? t('updatePrompt.restart')
            : t('updatePrompt.success').replace('{version}', String(result?.version ?? latest))
          dismissUpdateToasts()
          sync()
          options.onUpgraded?.(result)
        } catch (error) {
          if (disposed) return
          clearPhaseTimers()
          busy = false
          phase = ''
          errorText = t('updatePrompt.error').replace('{message}', updatePromptErrorCopy(error, t))
          sync()
        }
      }
      const promptAction = async action => {
        if (busy) return
        busy = true
        errorText = ''
        sync()
        try {
          const result = await post('/update/prompt', { action })
          if (disposed) return
          dismissUpdateToasts()
          options.onResolved?.(action, result?.status)
          dispose()
          showToast({
            title: t('toast.updateTitle'),
            body: action === 'later' ? t('updatePrompt.laterDone') : t('updatePrompt.neverDone'),
            holdMs: 6000,
          })
        } catch {
          if (disposed) return
          busy = false
          errorText = t('updatePrompt.actionFailed')
          sync()
        }
      }

      const dispose = () => {
        if (disposed) return
        disposed = true
        clearPhaseTimers()
        scrim.remove()
        if (activeUpdatePrompt === controller) activeUpdatePrompt = undefined
        options.onClose?.()
      }
      const controller = {
        version: latest,
        element: modal,
        dispose,
        focus: () => {
          if (phase === '' && busy === false && completed === false) apply.focus({ preventScroll: true })
          else modal.focus?.({ preventScroll: true })
        },
      }
      activeUpdatePrompt = controller

      close.addEventListener('click', () => { if (!busy && phase === '') dispose() })
      scrim.addEventListener('click', event => { if (event.target === scrim && !busy && phase === '') dispose() })
      later.addEventListener('click', () => { void promptAction('later') })
      never.addEventListener('click', () => { void promptAction('never') })
      apply.addEventListener('click', () => {
        const action = apply.getAttribute('data-wbd-update-action')
        if (action === 'refresh') {
          try { window.location.reload() } catch { dispose() }
          return
        }
        if (action === 'close') { dispose(); return }
        void applyUpgrade()
      })

      document.body.appendChild(scrim)
      sync()
      return controller
    }

    function showToast({ title, body, html, tone, actions = [], holdMs = 10000 }) {
      try {
        const host = toastHost()
        const card = document.createElement('div')
        card.className = 'wbd_toast' + (tone === undefined ? '' : ` ${tone}`)
        card.setAttribute('role', tone === 'urgent' || tone === 'warn' ? 'alert' : 'status')
        const head = document.createElement('div')
        head.className = 'wbd_toasttitle'
        head.appendChild(document.createTextNode(title ?? ''))
        const close = document.createElement('button')
        close.type = 'button'
        close.className = 'wbd_toastclose'
        // No locale lookup in here on purpose: showToast also runs from the
        // push subscription before any `t` binding is in scope, and a throw
        // inside this try/catch would silently swallow the whole toast.
        close.setAttribute('aria-label', 'close')
        close.title = '✕'
        close.textContent = '✕'
        close.addEventListener('click', () => card.remove())
        head.appendChild(close)
        card.appendChild(head)
        if (body !== undefined && body !== '') {
          const area = document.createElement('div')
          area.className = 'wbd_toastbody'
          area.textContent = String(body)
          card.appendChild(area)
        } else if (html !== undefined) {
          const area = document.createElement('div')
          area.className = 'wbd_toastbody'
          for (const node of htmlToDom(parseSafeHtml(html))) area.appendChild(node)
          card.appendChild(area)
        }
        if (actions.length > 0) {
          const row = document.createElement('div')
          row.className = 'wbd_toastactions'
          for (const action of actions) {
            const btn = document.createElement('button')
            btn.type = 'button'
            btn.className = 'wbd_btn'
            btn.textContent = action.label
            let pending = false
            btn.addEventListener('click', async () => {
              if (pending) return
              pending = true
              btn.disabled = true
              btn.setAttribute('aria-busy', 'true')
              try { await action.onClick?.(); card.remove() }
              catch (error) { showToast({ title, body: String(error?.message ?? error), tone: 'warn' }) }
              finally { pending = false; btn.disabled = false; btn.removeAttribute('aria-busy') }
            })
            row.appendChild(btn)
          }
          card.appendChild(row)
        }
        host.appendChild(card)
        while (host.children.length > 4) host.firstElementChild?.remove()
        if (holdMs > 0) {
          const timer = setTimeout(() => card.remove(), holdMs)
          timer.unref?.()
        }
        return card
      } catch { /* a toast must never break its caller */ }
      return undefined
    }

    /** Urgent announcement ids already shown on this page. Both the arrival
     *  push and the boot re-check consult it, so one announcement opens one
     *  modal per page load — a replace, never a stack. */
    const urgentShownIds = new Set()
    let clearUrgentModal

    /** Modal surface for `urgent` announcements; dismiss runs the ack callback.
     *
     *  `holdMs` keeps the close control locked for that long with a visible
     *  countdown: an announcement that must be read should not be dismissible
     *  by reflex. The timer is one-shot and cleared with the modal. The hint
     *  text travels in from the caller like `confirmLabel` — this function
     *  predates any `t` binding and must not grow one (same rule as
     *  showToast's comment below). */
    function showUrgentModal({ title, html, confirmLabel, onClose, holdMs = 0, holdHint = '' }) {
      try {
        clearUrgentModal?.()
        const scrim = document.createElement('div')
        scrim.className = 'wbd_scrim'
        scrim.setAttribute('data-wbd-urgent', 'true')
        const modal = document.createElement('div')
        modal.className = 'wbd_modal'
        modal.setAttribute('role', 'alertdialog')
        modal.setAttribute('aria-modal', 'true')
        const head = document.createElement('div')
        head.className = 'wbd_modalhead'
        head.id = 'wbd-urgent-title'
        head.textContent = title ?? ''
        modal.setAttribute('aria-labelledby', head.id)
        const body = document.createElement('div')
        body.className = 'wbd_modalbody'
        for (const node of htmlToDom(parseSafeHtml(html ?? ''))) body.appendChild(node)
        const foot = document.createElement('div')
        foot.className = 'wbd_modalfoot'
        const ok = document.createElement('button')
        ok.type = 'button'
        ok.className = 'wbd_btn primary'
        ok.textContent = confirmLabel ?? 'OK'
        let pending = false
        ok.addEventListener('click', async () => {
          if (ok.disabled === true || pending) return
          pending = true
          ok.disabled = true
          ok.setAttribute('aria-busy', 'true')
          try { await onClose?.(); dispose() }
          catch (error) { showToast({ title, body: String(error?.message ?? error), tone: 'warn' }) }
          finally { pending = false; ok.disabled = false; ok.removeAttribute('aria-busy') }
        })
        foot.appendChild(ok)
        let remaining = Math.max(0, Math.round(Number(holdMs) || 0))
        let holdTimer
        const dispose = () => {
          if (holdTimer !== undefined) { clearTimeout(holdTimer); holdTimer = undefined }
          scrim.remove()
          if (clearUrgentModal === dispose) clearUrgentModal = undefined
        }
        clearUrgentModal = dispose
        const settle = () => {
          ok.disabled = false
          ok.textContent = confirmLabel ?? 'OK'
          hint?.remove()
          hint = undefined
        }
        // 倒计时提示行：告诉用户这不是坏的按钮，是刻意的三秒。
        let hint = remaining > 0 ? document.createElement('span') : undefined
        if (hint !== undefined) {
          hint.className = 'wbd_holdhint'
          hint.setAttribute('aria-live', 'polite')
          foot.appendChild(hint)
        }
        const tick = () => {
          if (remaining <= 0) { settle(); return }
          ok.disabled = true
          hint.textContent = String(holdHint ?? '').replace('{s}', String(Math.ceil(remaining / 1000)))
          holdTimer = setTimeout(() => { remaining = Math.max(0, remaining - 250); tick() }, 250)
        }
        tick()
        modal.appendChild(head)
        modal.appendChild(body)
        modal.appendChild(foot)
        scrim.appendChild(modal)
        document.body.appendChild(scrim)
      } catch { /* a modal must never break its caller */ }
    }

    /** OS-level notification, only when the user both opted in and granted. */
    function osNotify(title, body) {
      try {
        if (typeof Notification !== 'function' || Notification.permission !== 'granted') return
        new Notification(title, { body: String(body ?? '').slice(0, 200) })
      } catch { /* the in-app toast still fires */ }
    }

    function useControlAction(action, disabled) {
      const pending = useRef(false)
      const mounted = useRef(true)
      const [busy, setBusy] = useState(false)
      useEffect(() => {
        mounted.current = true
        return () => { mounted.current = false }
      }, [])
      const invoke = event => {
        if (disabled || pending.current || typeof action !== 'function') return
        pending.current = true
        const release = () => {
          pending.current = false
          if (mounted.current) setBusy(false)
        }
        const fail = error => showToast({ title: 'Wb-DeepSeek', body: String(error?.message ?? error), tone: 'warn' })
        try {
          const result = action(event)
          if (typeof result?.then !== 'function') { queueMicrotask(release); return }
          setBusy(true)
          void Promise.resolve(result).catch(fail).finally(release)
        } catch (error) { release(); fail(error) }
      }
      return { busy, invoke }
    }

    function Switch(props) {
      const action = useControlAction(props.onChange, props.disabled || props.busy)
      return h('button', {
        type: 'button',
        className: 'wbd_switch',
        role: 'switch',
        'aria-label': props.label,
        'aria-checked': props.checked ? 'true' : 'false',
        disabled: props.disabled === true || props.busy === true || action.busy,
        'aria-busy': props.busy || action.busy ? 'true' : undefined,
        onClick: action.invoke,
      }, h('i'), props.label === undefined ? null : h('span', null, props.label))
    }

    const Pill = (props) => h('span', { className: `wbd_pill${props.strong ? ' strong' : ''}` },
      props.tone === undefined ? null : h('span', { className: `wbd_dot ${props.tone}` }),
      props.children)

    function Button(props) {
      const action = useControlAction(props.onClick, props.disabled || props.busy || props['aria-busy'] === 'true')
      return h('button', {
        type: 'button',
        className: 'wbd_btn' + (props.kind === undefined ? '' : ' ' + props.kind),
        disabled: props.disabled || props.busy || action.busy,
        onClick: action.invoke,
        title: props.title,
        'aria-label': props['aria-label'],
        'aria-busy': props.busy === true || action.busy ? 'true' : props['aria-busy'],
      }, props.children)
    }

    function Section(props) {
      return h('section', { className: 'wbd_sec' },
        h('div', { className: 'wbd_sechead' },
          h('span', { className: 'wbd_sec_title' }, props.title),
          props.hint === undefined ? null : h('span', { className: 'wbd_sec_hint' }, props.hint)),
        props.children)
    }

    const EFFECT_LABEL = t => ({
      live: t('effect.live'),
      nextRequest: t('effect.nextRequest'),
      nextCycle: t('effect.nextCycle'),
      reconnect: t('effect.reconnect'),
      nextConnection: t('effect.nextConnection'),
      futureAction: t('effect.futureAction'),
      hostDefined: t('effect.hostDefined'),
    })
    const EFFECT_HINT = t => ({
      live: t('effect.live.hint'),
      nextRequest: t('effect.nextRequest.hint'),
      nextCycle: t('effect.nextCycle.hint'),
      reconnect: t('effect.reconnect.hint'),
      nextConnection: t('effect.nextConnection.hint'),
      futureAction: t('effect.futureAction.hint'),
      hostDefined: t('effect.hostDefined.hint'),
    })
    const EffectBadge = ({ t, kind }) => h('span', {
      className: 'wbd_effect',
      title: EFFECT_HINT(t)[kind] ?? '',
      'aria-label': `${EFFECT_LABEL(t)[kind] ?? kind}: ${EFFECT_HINT(t)[kind] ?? ''}`,
    }, EFFECT_LABEL(t)[kind] ?? kind)

    function Panel(props) {
      return h('div', { className: 'wbd_panel' },
        props.title === undefined ? null : h('div', { className: 'wbd_paneltitle' }, props.title, props.hint === undefined ? null : h('span', { className: 'wbd_sec_hint' }, props.hint)),
        props.children)
    }

    // ── charts (hand-drawn SVG; the shell ships no plotting primitive) ────────
    function Heatmap(props) {
      const { days, t } = props
      const cells = useMemo(() => buildHeatCells(days), [days])
      const peak = cells.reduce((max, cell) => Math.max(max, cell.total), 0)
      if (cells.length === 0) return h('p', { className: 'wbd_note' }, t('heat.empty'))
      const level = value => value === 0 ? '' : peak === 0 ? '' : value / peak > 0.66 ? 'l4' : value / peak > 0.4 ? 'l3' : value / peak > 0.16 ? 'l2' : 'l1'
      return h(Fragment, null,
        h('div', { className: 'wbd_heat', role: 'img', 'aria-label': t('heat.title') },
          cells.map((cell, index) => h('div', {
            key: `${cell.day}-${index}`,
            className: 'wbd_cell ' + level(cell.total),
            title: `${cell.day} · ${cell.total.toLocaleString()} tokens${cell.models.length ? ` · ${cell.models.join(', ')}` : ''}`,
          }))),
        h('div', { className: 'wbd_scale' }, t('heat.legend'),
          ['l1', 'l2', 'l3', 'l4'].map(cls => h('span', { key: cls, className: `wbd_cell ${cls}` })),
          t('heat.legendMore')))
    }

    /** Column-major local-calendar weeks, from Sunday through today (17 weeks by default). */
    function buildHeatCells(days, span = 119) {
      if (days.length === 0) return []
      const byDay = new Map(days.map(row => [row.day, row]))
      const end = new Date()
      // Noon avoids midnight DST transitions shifting subsequent dates to 01:00.
      end.setHours(12, 0, 0, 0)
      const cells = []
      const start = new Date(end)
      start.setDate(start.getDate() - end.getDay() - (Math.ceil(span / 7) - 1) * 7)
      for (let cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
        const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, '0')}-${String(cursor.getDate()).padStart(2, '0')}`
        const row = byDay.get(key)
        cells.push({ day: key, total: row?.total ?? 0, models: (row?.models ?? []).filter(m => m.output > 0).map(m => m.model) })
      }
      return cells
    }

    function TrendChart(props) {
      const { series, metric, mode } = props
      const width = 900
      const height = 168
      const pad = { top: 12, right: 8, bottom: 18, left: 40 }
      const rows = series.length === 0 ? [{ day: '', total: 0 }] : series
      const valueOf = row => mode === 'requests'
        ? row.models.reduce((sum, m) => sum + m.calls, 0)
        : metric === 'total' ? row.total : (row.models.find(m => m.model === metric)?.output ?? 0)
      const points = rows.map((row, index) => ({ x: rows.length === 1 ? width / 2 : pad.left + (index / (rows.length - 1)) * (width - pad.left - pad.right), y: 0, value: valueOf(row), day: row.day }))
      const peak = Math.max(1, ...points.map(p => p.value))
      for (const point of points) point.y = pad.top + (1 - point.value / peak) * (height - pad.top - pad.bottom)
      const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
      const area = `${line} L${points[points.length - 1].x.toFixed(1)},${height - pad.bottom} L${points[0].x.toFixed(1)},${height - pad.bottom} Z`
      const color = metric === 'total' ? 'var(--dsw-alias-state-business-primary)' : (props.color ?? 'var(--dsw-alias-state-business-primary)')
      const ticks = [0, 0.5, 1].map(frac => ({ y: pad.top + frac * (height - pad.top - pad.bottom), label: kilo(peak * (1 - frac)) }))
      return h('svg', { className: 'wbd_svg', viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'none', role: 'img' },
        h('defs', null, h('linearGradient', { id: 'ofmFill', x1: '0', y1: '0', x2: '0', y2: '1' },
          h('stop', { offset: '0%', 'stop-color': color, 'stopOpacity': '0.32' }),
          h('stop', { offset: '100%', 'stop-color': color, 'stopOpacity': '0.02' }))),
        ticks.map(tick => h('g', { key: tick.y },
          h('line', { x1: pad.left, x2: width - pad.right, y1: tick.y, y2: tick.y, stroke: 'var(--dsw-alias-border-l1)', strokeWidth: 1, strokeDasharray: tick.label === '0' ? undefined : '3 4' }),
          h('text', { x: pad.left - 6, y: tick.y + 3.5, textAnchor: 'end', fontSize: 9.5, fill: 'var(--dsw-alias-label-tertiary)' }, tick.label))),
        h('path', { d: area, fill: 'url(#ofmFill)' }),
        h('path', { d: line, fill: 'none', stroke: color, strokeWidth: 1.9, strokeLinejoin: 'round', strokeLinecap: 'round', vectorEffect: 'non-scaling-stroke' }),
        rows.length > 1 ? [rows[0], rows[Math.floor(rows.length / 2)], rows[rows.length - 1]].map((row, i) => h('text', {
          key: `x${i}`,
          x: points[Math.min(points.length - 1, Math.round((i === 0 ? 0 : i === 1 ? (rows.length - 1) / 2 : rows.length - 1)))].x,
          y: height - 4, textAnchor: i === 0 ? 'start' : i === 2 ? 'end' : 'middle', fontSize: 9.5, fill: 'var(--dsw-alias-label-tertiary)',
        }, row.day.slice(5))) : null)
    }

    function Sparkline(props) {
      const values = props.values
      if (values.length < 2) return h('span', { className: 'wbd_note' }, props.t('speed.none'))
      const width = 150
      const height = 30
      const peak = Math.max(...values, 1)
      const floor = Math.min(...values, 0)
      const span = Math.max(1e-6, peak - floor)
      const line = values.map((value, index) => `${index === 0 ? 'M' : 'L'}${(index / (values.length - 1) * width).toFixed(1)},${(height - ((value - floor) / span) * (height - 4) - 2).toFixed(1)}`).join(' ')
      return h('svg', { className: 'wbd_svg', viewBox: `0 0 ${width} ${height}`, preserveAspectRatio: 'none', style: { height } },
        h('path', { d: line, fill: 'none', stroke: props.color ?? 'var(--dsw-alias-state-business-primary)', strokeWidth: 1.6, strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' }))
    }

    // ── model roster ──────────────────────────────────────────────────────────
    // The display label must never replace the routing key in requests.
    const eacDisplayName = (value, catalog = false) => typeof value === 'string'
      ? (catalog === true || value.startsWith('eac_models/') || value.startsWith('eac/') || /\/nemotron-/i.test(value)
        ? value.slice(value.lastIndexOf('/') + 1) : value)
      : value
    function freshEacCatalog(auth) {
      const age = Date.now() - auth?.checkedAt
      return auth?.available === true && auth.mode === 'worker' && auth.authorized === true
        && auth.starred === true && auth.unverified !== true && auth.verificationFailure == null
        && auth.regionUnavailable !== true && Number.isFinite(auth.checkedAt) && age >= 0 && age <= 30_000
    }

    function useEacCatalogAccess(auth) {
      const [, tick] = useState(0)
      const granted = freshEacCatalog(auth)
      useEffect(() => {
        if (!granted) return
        const timer = setTimeout(() => tick(n => n + 1), Math.max(1, auth.checkedAt + 30_001 - Date.now()))
        return () => clearTimeout(timer)
      }, [granted, auth?.checkedAt])
      return granted
    }

    function ModelCard(props) {
      const { model: m, t, onBench, bench, locked, nvidiaNimLocked, eacModelsLocked, eacLogin, onVisibility, busy, perf, eacRegionUnavailable, sourceLabel, benchBlocked } = props
      const [perfOpen, setPerfOpen] = useState(false)
      useEffect(() => bench?.cancel, [bench?.cancel])
      // Catalog rows may omit providerId, so retain the stable provider id as
      // a display-layer fallback instead of coupling this lock to model names.
      const isNvidiaNim = isNvidiaNimModel(m)
      const isEacModels = m.providerId === 'eac_models' || (typeof m.id === 'string' && m.id.startsWith('eac_models/'))
      const cardLocked = locked === true || (isNvidiaNim && nvidiaNimLocked === true) || (isEacModels && eacModelsLocked === true)
      const listed = m.availabilitySource === 'listing'
      const manual = m.availabilitySource === 'manual'
      const stateKey = `state.${m.availability}`
      const dim = !listed && m.availability !== 'available'
      const blockedByBroadRule = m.hiddenByGroup === true || m.hiddenByLane === true
      const visibleChoice = m.hiddenByUser !== true && m.hiddenByAllowlist !== true && !blockedByBroadRule
      const rung = (m.budgets ?? []).find(row => row.isDefault === true)
      // A model that declares its own thinking levels shows them beside the
      // ceiling tag, so the card names what the composer's Effort menu offers.
      // Each id is looked up with a literal call so the dictionary lint can see
      // the key, and an id with no translation falls back to the id itself.
      const levelName = id => id === 'disabled' || id === 'none' ? t('effort.off')
        : id === 'minimal' ? t('effort.minimal')
          : id === 'low' ? t('effort.low')
            : id === 'medium' ? t('effort.medium')
              : id === 'high' ? t('effort.high')
                : id === 'xhigh' ? t('effort.xhigh')
                  : id === 'max' ? t('effort.max') : id
      const levels = Array.isArray(m.efforts) && m.efforts.length > 0
        ? m.efforts.map(levelName).join(' / ')
        : undefined
      // Capability tags, translated from the ids the catalog derives. Every id
      // is looked up with a literal call so the dictionary lint can see the key
      // (an id with no entry is skipped rather than rendered raw).
      const CAPABILITY_TAGS = {
        'long-context': { label: () => t('tag.longContext'), title: () => t('tag.longContextTitle') },
        'long-output': { label: () => t('tag.longOutput'), title: () => t('tag.longOutputTitle') },
        vision: { label: () => t('tag.vision'), title: () => t('tag.visionTitle') },
        reasoning: { label: () => t('tag.thinking'), title: () => t('tag.thinkingTitle') },
        'thinking-levels': { label: () => t('tag.thinkingLevels'), title: () => t('tag.thinkingLevelsTitle') },
        fast: { label: () => t('tag.fast'), title: () => t('tag.fastTitle') },
        eac: { label: () => t('tag.eac'), title: () => t('tag.eacTitle') },
      }
      const capabilityTags = Array.isArray(m.tags) && m.tags.length > 0
        ? m.tags.map(id => CAPABILITY_TAGS[id] === undefined ? null : {
          id, label: CAPABILITY_TAGS[id].label(), title: CAPABILITY_TAGS[id].title(),
        }).filter(tag => tag !== null)
        : undefined
      return h('article', { className: 'wbd_card' + (dim ? ' dim' : '') + (m.pinned === true ? ' pinned' : '') },
        // Two rows, not one: the chips row carries the channel tag and the
        // badges, and the model name gets a full-width row of its own. They
        // used to share one flex line, where the name was the only child that
        // could shrink — so a card with EAC + NEW + 爆 + a status badge left it
        // about seven pixels and the name rendered as "EA…". A name is the one
        // thing on the card that must never be the thing that gives way.
        h('div', { className: 'wbd_cardhead' },
          sourceLabel ? h('span', { className: 'wbd_chantag' }, sourceLabel) : null,
          m.channel === 'eac' ? h('span', { className: 'wbd_chantag', title: t('tag.eacChannel') }, 'EAC') : null,
          cardLocked ? h('span', { className: 'wbd_chantag', title: isEacModels || isNvidiaNim ? t('eacModels.lockedTitle') : t('eac.lockedTitle') }, '🔒') : null,
          m.channel === 'kilo' ? h('span', { className: 'wbd_chantag', title: t('tag.kiloChannel') }, 'Kilo') : null,
          m.isNew === true ? h('span', { className: 'wbd_newtag', title: t('tag.newTitle') }, t('tag.new')) : null,
          m.hot === true ? h('span', { className: 'wbd_hottag', title: t('tag.hotTitle') }, t('tag.hot')) : null,
          eacRegionUnavailable
            ? h('span', { className: 'wbd_badge region-blocked', title: t('eac.pillUnreachable') }, t('eac.regionUnavailable'))
            : h('span', { className: 'wbd_badge ' + (listed ? 'unknown' : m.availability), title: listed ? t('hint.listed') : undefined }, listed ? t('state.listed') : t(stateKey))),
        h('div', { className: 'wbd_cardname', title: eacDisplayName(m.name) }, eacDisplayName(m.name)),
        h('div', { className: 'wbd_id', title: eacDisplayName(m.id, m.channel === 'eac') }, eacDisplayName(m.label ?? m.id, m.channel === 'eac')),
        h('div', { className: 'wbd_tags' },
          m.hiddenByUser === true ? h('span', { className: 'wbd_tag' }, t('visibility.hidden')) : null,
          m.hiddenByAllowlist === true ? h('span', { className: 'wbd_tag' }, t('visibility.notSelected')) : null,
          m.hiddenByLane === true ? h('span', { className: 'wbd_tag' }, t('visibility.laneHidden')) : null,
          m.fast === true ? h('span', { className: 'wbd_tag fast', title: t('tag.fastTitle') }, t('tag.fast')) : null,
          h('span', { className: 'wbd_tag' }, m.vision ? t('tag.vision') : t('tag.text')),
          m.reasoning ? h('span', { className: 'wbd_tag' }, m.canDisableThinking === false ? t('tag.thinkingShared') : t('tag.thinking')) : null,
          h('span', { className: 'wbd_tag' }, `${t('tag.context')} ${m.contextWindow > 0 ? kilo(m.contextWindow) : '—'}`),
          h('span', { className: 'wbd_tag' }, `${t('tag.output')} ${m.maxOutput > 0 ? kilo(m.maxOutput) : '—'}`),
          rung === undefined ? null
            : h('span', { className: 'wbd_tag', title: t('tag.rungTitle').replace('{ladder}', m.budgets.map(row => `${row.name} ${kilo(row.tokens)}`).join(' · ')) },
              `${t('tag.rung')} ${kilo(rung.tokens)}`),
          levels === undefined ? null
            : h('span', { className: 'wbd_tag', title: t('tag.levelsTitle') }, `${t('tag.levels')} ${levels}`)),
        // Capability tags answer a different question from the spec tags above:
        // those say "how big are its limits", these say "what is it good at"
        // (issue #869). Derived from the entry's own fields by
        // `capabilityTagsOf`, so a model with no declared facts gets no claim.
        capabilityTags === undefined ? null : h('div', { className: 'wbd_tags wbd_captags' },
          h('span', { className: 'wbd_caplabel' }, t('tag.capabilities')),
          capabilityTags.map(tag => h('span', {
            className: `wbd_tag cap ${tag.id}`,
            key: tag.id,
            title: tag.title,
          }, tag.label))),
        m.channel === 'eac' && locked === true
          ? h(Fragment, null,
            h('p', { className: 'wbd_note' }, t('eac.lockedNote')),
            eacLogin === undefined ? null : h('div', { className: 'wbd_row' },
              h(Button, { kind: 'primary', disabled: eacLogin.busy || eacLogin.pending !== null, onClick: eacLogin.login },
                eacLogin.busy ? t('eac.starting') : t('eac.login'))))
          : null,
        (isEacModels && eacModelsLocked === true) || (isNvidiaNim && nvidiaNimLocked === true)
          ? h(Fragment, null,
            h('p', { className: 'wbd_note' }, t('eacModels.lockedNote')),
            h('div', { className: 'wbd_row' },
              eacLogin === undefined ? null : h(Button, {
                kind: 'primary', disabled: eacLogin.busy || eacLogin.pending !== null, onClick: eacLogin.login,
              }, eacLogin.busy ? t('eac.starting') : t('eac.login')),
              h(StarButton, { t })))
          : null,
        listed ? h('p', { className: 'wbd_note' }, t('hint.listed'))
          : manual && m.availability !== 'available' ? h('p', { className: 'wbd_note' }, m.detail || t(stateKey))
          : m.availability === 'region-blocked' ? h('p', { className: 'wbd_note' }, t('hint.region'))
          : m.availabilityState === 'transport-unavailable'
            ? h('p', { className: 'wbd_note' }, m.detail || t('hint.transportUnavailable'))
          : m.availability === 'unknown' ? h('p', { className: 'wbd_note' }, t('hint.unknown'))
            : m.availability === 'unavailable' ? h('p', { className: 'wbd_note', title: m.detail ?? '' }, t('hint.hidden'))
              : h('div', { className: 'wbd_metrics' },
                m.ttftMs === undefined || m.ttftMs === 0 ? null : h('span', null, t('tag.latency'), ' ', h('b', null, Math.round(m.ttftMs)), ' ms'),
                h('span', null, manual ? t('pref.measuredAt') : t('pref.probedAt'), ' ', h('b', null, ago(m.probedAt, t.locale)))),
        m.canDisableThinking === false ? h('p', { className: 'wbd_note' }, t('hint.sharedBudget')) : null,
        perf === undefined || perf.settling === true ? null : h(Fragment, null,
          // The site's own performance strip, reproduced: a 24-tick success bar
          // under its rate, then latency and throughput, then 详情. The bar is
          // the whole point — it shows the shape of the day, not just its
          // average, so a model that was fine this morning and is failing now
          // cannot hide behind a healthy-looking mean.
          h('div', { className: 'wbd_perf' },
            h('dl', { className: 'wbd_perfstats' },
              h('div', { className: 'wbd_perfcol status' },
                h('dt', { className: 'wbd_perflabel', title: t('perf.rateTitle') },
                  h('span', null, t('perf.rate')),
                  h('span', { className: 'wbd_perfnum' }, `${perf.rate.toFixed(2)}%`)),
                h('dd', { className: 'wbd_perfbars', title: t('perf.barsTitle'), role: 'img',
                  'aria-label': t('perf.barsTitle') },
                  (perf.ticks ?? []).map((tick, i) => h('span', {
                    key: i, className: 'wbd_perfbar ' + perfTone(tick),
                  })))),
              h('div', { className: 'wbd_perfcol value' },
                h('dt', { className: 'wbd_perflabel' }, t('perf.latency')),
                h('dd', { className: 'wbd_perfnum wide' }, formatLatency(perf.latencyMs))),
              h('div', { className: 'wbd_perfcol value' },
                h('dt', { className: 'wbd_perflabel' }, t('perf.speed')),
                h('dd', { className: 'wbd_perfnum wide' }, formatSpeed(perf.speed)))),
            h('button', {
              type: 'button', className: 'wbd_perfmore', 'aria-expanded': perfOpen ? 'true' : 'false',
              onClick: () => setPerfOpen(open => !open),
            }, perfOpen ? t('perf.less') : t('perf.more'), h('span', { className: 'wbd_perfchev' }, perfOpen ? '▴' : '▾')),
            // The window the figures describe. Without it a reader has to guess
            // whether "92%" is this hour or the whole day — and the bar's shape
            // is only meaningful once you know how far back it reaches.
            h('p', { className: 'wbd_perfnote' },
              t('perf.windowNote').replace('{h}', String(perf.windowHours ?? 24)))),
          perfOpen ? h(PerfCharts, { modelId: m.id, t }) : null),
        onVisibility === undefined ? null : h('div', { className: 'wbd_sec' },
          h(Switch, { checked: visibleChoice, label: t('visibility.showModel'),
            disabled: busy || blockedByBroadRule, onChange: () => onVisibility(m) }),
          m.hiddenByGroup === true ? h('p', { className: 'wbd_note' }, t('visibility.groupHidden')) : null,
          m.hiddenByLane === true ? h('p', { className: 'wbd_note' }, t('visibility.laneHidden')) : null,
          m.hiddenByUser === true && (m.visibleIds ?? []).length > 0 ? h('p', { className: 'wbd_note' }, t('visibility.selectedBlocked')) : null),
        onBench === undefined ? null : h('div', { className: 'wbd_row' },
          bench?.running && bench.cancel
            ? h(Button, { key: 'cancel', kind: 'ghost', onClick: bench.cancel, 'aria-label': `${t('bench.cancel')} · ${m.name || m.id}` }, t('bench.cancel'))
            : h(Button, { key: 'test', disabled: bench?.running === true || cardLocked || benchBlocked, onClick: () => onBench(m),
              'aria-label': `${t('bench.run')} · ${m.name || m.id}` }, t('bench.run')),
          h('span', { className: 'wbd_note', role: 'status', style: { overflowWrap: 'anywhere' } }, bench?.running ? t('bench.running') : bench?.result)))
    }

    /**
     * The site's own per-model performance figures, for the roster's capsules.
     *
     * One read per roster mount, keyed by catalog id. It is best-effort by
     * design: a failure leaves the map empty and every card renders exactly as
     * it did before this feature — a card must never fail to draw because a
     * metrics endpoint was slow. The server hop exists because the site's
     * endpoint sends no CORS headers (see index.js `/perf`).
     */
    function usePerfFigures() {
      const [figures, setFigures] = useState({})
      useEffect(() => {
        let alive = true
        api('/perf').then(payload => {
          if (!alive) return
          const models = payload?.models
          setFigures(models !== null && typeof models === 'object' ? models : {})
        }).catch(() => { /* no figures: every card renders without a capsule */ })
        return () => { alive = false }
      }, [])
      return figures
    }

    /**
     * The panel 详情 opens: the site's two trend charts.
     *
     * Latency over time (blue) and availability over time (green, with the
     * sub-band samples marked red). Both read one hourly series; when the site
     * has none, a single line says so rather than an empty box.
     */
    function PerfCharts(props) {
      const { modelId, t } = props
      const { status, series } = usePerfSeries(modelId, true)
      if (status === 'loading') return h('p', { className: 'wbd_perfnote' }, t('perf.loading'))
      if (series === null) return h('p', { className: 'wbd_perfnote' }, t('perf.noSeries'))
      return h('div', { className: 'wbd_charts' },
        h('div', { className: 'wbd_chartblock' },
          h('div', { className: 'wbd_charthead' },
            h('span', { className: 'wbd_charttitle' }, t('perf.latencyTrend')),
            h('span', { className: 'wbd_chartsub' }, t('perf.latencySub'))),
          h(PerfTrendChart, {
            points: series, pick: point => point.latencyMs, min: 0, unit: ' ms',
            color: '#2563eb', t, label: t('perf.latencyTrend'),
          })),
        h('div', { className: 'wbd_chartblock' },
          h('div', { className: 'wbd_charthead' },
            h('span', { className: 'wbd_charttitle' }, t('perf.rateTrend')),
            h('span', { className: 'wbd_chartsub' }, t('perf.rateSub'))),
          h(PerfTrendChart, {
            points: series, pick: point => point.rate, min: 0, max: 100, unit: '%',
            color: '#10b981', t, label: t('perf.rateTrend'),
            // The site marks a sub-band sample in the error colour; a dip is
            // the whole reason this chart exists beside the average.
            tone: point => (point.rate !== null && point.rate < 90 ? '#ef4444' : '#10b981'),
          })))
    }

    /**
     * One model's hourly series, fetched when its 详情 is opened.
     *
     * Lazy on purpose: the roster shows twelve strips, and the charts behind
     * them would cost twelve extra requests to draw something nobody has asked
     * to see. `enabled` is false until the card expands.
     */
    function usePerfSeries(modelId, enabled) {
      const [state, setState] = useState({ status: 'idle', series: null })
      useEffect(() => {
        if (enabled !== true || typeof modelId !== 'string' || modelId === '') return undefined
        let alive = true
        setState({ status: 'loading', series: null })
        api(`/perf/series?model=${encodeURIComponent(modelId)}`, { timeout: 12000 }).then(payload => {
          if (!alive) return
          const series = Array.isArray(payload?.series) ? payload.series : null
          setState({ status: series === null ? 'none' : 'ready', series })
        }).catch(() => { if (alive) setState({ status: 'none', series: null }) })
        return () => { alive = false }
      }, [modelId, enabled])
      return state
    }

    /**
     * The site's two trend charts, drawn as SVG.
     *
     * The site renders them to a canvas; SVG is used here so the lines stay
     * crisp at any density and the theme's own text colours apply. The shape
     * matches: 60px of Y-axis labels, horizontal gridlines, a line with a dot
     * per sample, and hour labels along the bottom. The availability chart
     * marks the samples that fell below the healthy band in the error colour,
     * which is how the site shows an incident at a glance.
     */
    function PerfTrendChart(props) {
      const { points, pick, min, max, unit, color, t, tone } = props
      const W = 300
      const H = 116
      const pad = { left: 34, right: 6, top: 8, bottom: 18 }
      const rows = points.filter(point => pick(point) !== null && pick(point) !== undefined)
      if (rows.length < 2) return h('p', { className: 'wbd_perfnote' }, t('perf.noSeries'))
      const lo = min === undefined ? 0 : min
      const hi = max === undefined ? Math.max(...rows.map(pick)) : max
      // Five gridlines on a round ladder, the way the site labels its axis
      // (0 / 60k / 120k / 180k / 240k / 300k) — not the raw peak, which would
      // print 20303 and 60908. The line scales to the same top the axis shows,
      // so a point never floats above its own gridline.
      const top = max === undefined ? niceCeil(hi) : hi
      const span = top - lo || 1
      const x = i => pad.left + (i / (rows.length - 1)) * (W - pad.left - pad.right)
      const y = v => pad.top + (1 - (v - lo) / span) * (H - pad.top - pad.bottom)
      const path = rows.map((point, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(pick(point)).toFixed(1)}`).join(' ')
      const ticks = Array.from({ length: 5 }, (_, i) => lo + (span * i) / 4)
      const tickLabel = value => unit === '%'
        ? `${Math.round(value)}%`
        : value >= 1000 ? `${Math.round(value / 1000)}k ms` : `${Math.round(value)} ms`
      const hourLabel = ts => {
        const d = new Date(ts * 1000)
        return `${String(d.getHours()).padStart(2, '0')}:00`
      }
      return h('svg', { className: 'wbd_chart', viewBox: `0 0 ${W} ${H}`, role: 'img',
        'aria-label': props.label },
        ticks.map((tick, i) => h('g', { key: i },
          h('line', { x1: pad.left, x2: W - pad.right, y1: y(tick), y2: y(tick),
            className: 'wbd_chartgrid', strokeDasharray: i === 0 ? undefined : '3 3' }),
          h('text', { x: pad.left - 5, y: y(tick) + 3, className: 'wbd_chartaxis', textAnchor: 'end' },
            tickLabel(tick)))),
        h('path', { d: path, fill: 'none', stroke: color, strokeWidth: 1.6,
          strokeLinejoin: 'round', strokeLinecap: 'round' }),
        rows.map((point, i) => h('circle', {
          key: i, cx: x(i), cy: y(pick(point)), r: 1.9,
          fill: tone === undefined ? color : tone(point),
          className: 'wbd_chartdot',
        })),
        // Four hour labels across the window, as the site spaces them.
        [0, Math.floor(rows.length / 3), Math.floor((rows.length * 2) / 3), rows.length - 1].map((idx, i) => h('text', {
          key: `x${i}`, x: x(idx), y: H - 5, className: 'wbd_chartaxis',
          textAnchor: i === 0 ? 'start' : i === 3 ? 'end' : 'middle',
        }, hourLabel(rows[idx].ts))))
    }

    /**
     * One bar's colour, using the site's own thresholds.
     *
     * The model square colours each hourly tick emerald at 99 and above, amber
     * from 90, red below — and grey for an hour with no sample. Copying those
     * cut-offs is the point: the same day must look the same in both places.
     */
    function perfTone(rate) {
      if (rate === null || rate === undefined) return 'none'
      const n = Number(rate)
      if (!Number.isFinite(n)) return 'none'
      if (n >= 99) return 'good'
      if (n >= 90) return 'fair'
      return 'poor'
    }

    /**
     * The next round number at or above `value`, for an axis top.
     *
     * 60908 → 70000, 300000 → 300000, 96 → 100. One significant-figure step
     * above the data, so the top gridline is always a number a reader can hold
     * in their head rather than the exact peak of the sample.
     */
    function niceCeil(value) {
      const n = Number(value)
      if (!Number.isFinite(n) || n <= 0) return 1
      const magnitude = 10 ** Math.floor(Math.log10(n))
      for (const step of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
        const candidate = step * magnitude
        if (candidate >= n) return candidate
      }
      return 10 * magnitude
    }

    /** The strip's latency figure, in the site's own spelling (`144.96s`). */
    function formatLatency(ms) {
      const n = Number(ms)
      if (!Number.isFinite(n) || n < 0) return '—'
      return `${(n / 1000).toFixed(2)}s`
    }

    /** The strip's throughput figure, in the site's own spelling (`55.9t/s`). */
    function formatSpeed(tps) {
      const n = Number(tps)
      if (!Number.isFinite(n) || n < 0) return '—'
      return `${n.toFixed(1)}t/s`
    }

    function isFreePoolModel(model) {
      return !model.channel || model.channel === 'anonymous' || model.channel === 'kilo' || model.channel === 'extension'
    }

    function freePoolView(data) {
      const rows = (data.catalog ?? []).filter(isFreePoolModel)
      const counts = { available: 0, 'region-blocked': 0, unavailable: 0, throttled: 0, unknown: 0 }
      for (const model of rows) {
        const state = model.availabilitySource === 'listing' ? 'unknown' : model.availability
        counts[Object.hasOwn(counts, state) ? state : 'unknown']++
      }
      // 选择器可能保留暂时限流的模型；这些已知受阻模型不应抬高水位。
      const blocked = new Set(['throttled', 'unavailable', 'region-blocked'])
      const selectable = data.settings?.enabled === false ? 0 : rows.filter(model => {
        const state = model.availabilitySource === 'listing' ? 'unknown' : model.availability
        return !blocked.has(state) && !model.hiddenByUser && !model.hiddenByGroup && !model.hiddenByLane && !model.hiddenByAllowlist &&
          (model.route === 'wb-deepseek' ||
            (model.route === 'wb-deepseek-region' && data.settings?.exposeRegionModels !== false))
      }).length
      return { rows, counts, total: rows.length, selectable,
        anonymous: rows.filter(model => model.channel !== 'kilo').length,
        kilo: rows.filter(model => model.channel === 'kilo').length }
    }

    /** Keep the same freshness window as freshNvidiaAuthorization in src/aggregate.js. */
    function discoveryAccessStatus(auth, now = Date.now()) {
      if (auth?.verificationFailure === 'gateway-unreachable' || auth?.network?.gateway === 'unreachable') return 'unreachable'
      if (!auth || auth.unverified || auth.verificationFailure != null) return 'unverified'
      if (auth.available === false || auth.mode === null || auth.mode === 'direct') return 'noLane'
      if (auth.reason === 'unstarred') return 'needStar'
      if (auth.authorized === false && (!auth.local || auth.reason)) return 'loginRequired'
      if (auth.starred === false && (auth.local || auth.authorized === true)) return 'needStar'
      if (auth.authorized === false) return 'loginRequired'
      const age = now - auth.checkedAt
      if (auth.available === true && auth.mode === 'worker' && auth.authorized === true && auth.starred === true
          && Number.isFinite(auth.checkedAt) && age >= 0 && age <= 30_000) return 'verified'
      return 'unverified'
    }

    function isNvidiaNimModel(model) {
      return model.providerId === 'nvidia_nim' || (typeof model.id === 'string' && model.id.startsWith('nvidia_nim/'))
    }

    function modelTestBlocked(model, auth, settings) {
      if (settings?.enabled === false || model.needsReauth === true || model.available === false || model.kind === 'embedding') return true
      if (model.routable === false && !model.hiddenByUser && !model.hiddenByGroup && !model.hiddenByLane && !model.hiddenByAllowlist) return true
      if (isNvidiaNimModel(model)) return discoveryAccessStatus(auth) !== 'verified'
      if (model.channel !== 'eac' || auth?.mode === 'direct') return false
      return !auth?.authorized || auth.unverified === true || !!auth.verificationFailure || auth.starred === false || auth.regionUnavailable === true
    }
    function createPoolController({ readPool, publish, setInterval, clearInterval }) {
      let started = false
      let disposed = false
      let timer
      const load = async () => {
        if (disposed) return
        let snapshot
        try {
          const data = await readPool()
          snapshot = { pool: data?.pool != null ? data : null, poolError: '' }
        } catch (error) {
          const code = /\(([^)]+)\)\s*$/.exec(String(error?.message ?? ''))?.[1] ?? ''
          snapshot = { pool: null, poolError: code }
        }
        if (!disposed) publish(snapshot)
      }
      return {
        start() {
          if (started || disposed) return
          started = true
          void load()
          if (!disposed) timer = setInterval(load, 30_000)
        },
        dispose() {
          if (disposed) return
          disposed = true
          if (timer !== undefined) clearInterval(timer)
        },
      }
    }
    const POOL_REPO_URL = 'https://github.com/kongmingice/DSH-Wb-DeepSeek'
    const FISH_PATH = 'M1 7c2.5-3.5 7-5 11-3.2L18.5 1v12L12 10.2C8 12 3.5 10.5 1 7zm16.4 0l5.1-3.4v6.8L17.4 7zM8.4 5.6a1 1 0 11-2 0 1 1 0 012 0z'

    /**
     * The aquarium itself: water level, waves, bubbles, three fish and a glass
     * frame. It is deliberately a *pure* visual — every page that shows one
     * decides what the level means (free lane: share of models reachable;
     * EAC lane: the co-paid pool's 24h pressure), because a tank whose meaning
     * changes with the caller is the only way to put the same object at the top
     * of two pages without either one lying about its numbers.
     */
    function Tank(props) {
      const { pct, level = 'ok', size, label } = props
      const filled = Number(pct) > 0
      const tankRef = useRef(null)
      const [visible, setVisible] = useState(true)
      useEffect(() => {
        if (!filled || typeof IntersectionObserver !== 'function' || !tankRef.current) return undefined
        const observer = new IntersectionObserver(entries => setVisible(entries.some(entry => entry.isIntersecting)))
        observer.observe(tankRef.current)
        return () => observer.disconnect()
      }, [filled])
      const fish = ['f1', 'f2', 'f3'].map(name => h('i', { className: `wbd_fish ${name}`, key: name },
        h('svg', { viewBox: '0 0 24 14' }, h('path', { d: FISH_PATH }))))
      const bubbles = ['b1', 'b2', 'b3', 'b4', 'b5'].map(name => h('i', { className: `wbd_bubble ${name}`, key: name }))
      if (pct === null || pct === undefined) return null
      return h('div', {
        className: `wbd_tank ${level}${size === 'xl' ? ' xl' : ''}`,
        ref: tankRef,
        'data-wbd-motion': filled && visible ? 'on' : 'off',
        role: 'img',
        'aria-label': label ?? `${pct}%`,
        style: { '--lvl': `${Math.max(0, Math.min(100, pct))}%` },
      },
        h('div', { className: 'wbd_tankwater' },
          h('div', { className: 'wbd_tankdeep' }, ...bubbles, ...fish),
          h('i', { className: 'wbd_wave w1' }),
          h('i', { className: 'wbd_wave w2' })),
        h('i', { className: 'wbd_tankrays' }),
        h('i', { className: 'wbd_tankshine' }),
        h('div', { className: 'wbd_tankglass' }))
    }

    /**
     * The co-paid pool snapshot, shared by the EAC page's tank and its detail
     * panel. One hook so the page and the panel never disagree: both read the
     * same 30-second poll. `pool === undefined` means "still loading", `null`
     * means "the host has no lane or the gateway is dark" — the caller decides
     * whether that is a muted line or nothing at all.
     */
    function usePool() {
      const [pool, setPool] = useState(undefined)
      const [poolError, setPoolError] = useState('')
      useEffect(() => {
        const controller = createPoolController({
          readPool: () => api('/pool', { timeout: 25_000 }),
          publish: snapshot => { setPool(snapshot.pool); setPoolError(snapshot.poolError) },
          setInterval, clearInterval,
        })
        controller.start()
        return () => controller.dispose()
      }, [])
      return { pool, poolError }
    }

    /** The pool's load verdict and the numbers behind it, from one snapshot. */
    function poolReading(pool) {
      const active = Number.isFinite(pool.active24h) ? pool.active24h : null
      const capacityKnown = Number.isFinite(pool.pool) && pool.pool > 0
      // Two readings, on purpose: the tank cannot hold more than full, but the
      // page must not round a pool running at 147% of its provisioned capacity
      // down to "100%" — that reads as "exactly at capacity", which is a
      // different, calmer sentence than what the gateway is saying.
      const rawPct = capacityKnown && active !== null ? Math.round(100 * active / pool.pool) : null
      const pct = rawPct === null ? null : Math.max(0, Math.min(100, rawPct))
      // A gateway build that predates the level verdict answers without one.
      // The plugin then applies the same default thresholds locally, so an
      // upgraded panel never reads a calm color off an unupgraded server —
      // and once the gateway does send its verdict, that one wins.
      const level = pool.level === 'over' || (pool.level === undefined && pool.inflight >= 80) ? 'over'
        : pool.level === 'busy' || (pool.level === undefined && pool.inflight >= 30) ? 'busy' : 'ok'
      return { active, capacityKnown, pct, rawPct, level }
    }

    /** The GitHub star every call to action on this page carries. */
    const STAR_GLYPH = 'M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z'

    /** The repository every page's star button points at, opened in a new tab. */
    function StarButton(props) {
      const { t, repo = POOL_REPO_URL } = props
      const label = t('star.cta')
      return h('a', {
        className: 'wbd_starbtn',
        href: `https://github.com/${repo.replace(/^https?:\/\/github\.com\//, '')}`,
        target: '_blank',
        rel: 'noreferrer noopener',
        title: `${t('star.title')} · ${repo}`,
      }, h('svg', { viewBox: '0 0 16 16', 'aria-hidden': 'true' },
        h('path', { d: STAR_GLYPH })),
        label)
    }
    /** Where the pool's capacity number comes from, in one sentence. */
    function capacityText(pool, t) {
      if (pool.poolSource === 'formula') return t('pool.formula').replace('{stars}', String(pool.stars ?? '—'))
      if (pool.poolSource === 'configured') return t('pool.configured')
      return t('pool.capacityUnknown')
    }

    // ── EAC 渠道授权（GitHub 登录 + Star） ────────────────────────────────────
    // 闸门在服务器：网关拒绝没有用户令牌的对话，而这个面板是取得令牌的唯一入口。
    // 三种状态如实呈现——未登录 / 已登录但未 star / 已授权——并且登录全程无需
    // 复制粘贴：后端把授权页交给系统浏览器，前端轮询网关领取令牌。令牌本身从不
    // 到达浏览器，这里只显示登录名与判定结果。
    //
    // 登录流（发起、轮询、busy/notice）住在 SettingsPage 级的 hook 里：页头的
    // 未授权按钮、上锁模型卡的「去授权」和这个面板必须共享同一个进行中的会话，
    // 各挂一份轮询会互相抢令牌的领取权。
    const EAC_LOGIN_TTL = 10 * 60_000
    const EAC_LOGIN_KEY = `wbd.eac.pending:${API}`
    function rememberEacLogin(pending) {
      try {
        if (pending === null) sessionStorage.removeItem(EAC_LOGIN_KEY)
        else sessionStorage.setItem(EAC_LOGIN_KEY, JSON.stringify(pending))
      } catch { /* restricted browser storage: this mounted page can still log in */ }
    }
    function restoreEacLogin() {
      try {
        const value = JSON.parse(sessionStorage.getItem(EAC_LOGIN_KEY))
        if (value !== null && /^[A-Za-z0-9_-]{16,64}$/.test(value.link)
          && typeof value.url === 'string' && /^https?:\/\//.test(value.url)
          && Number.isFinite(value.startedAt) && value.startedAt <= Date.now()
          && Date.now() - value.startedAt < EAC_LOGIN_TTL) return value
      } catch { /* absent or malformed */ }
      rememberEacLogin(null)
      return null
    }
    function eacFailureText(error, t) {
      const reason = String(error?.error ?? error?.message ?? error ?? '')
      const code = error?.code ?? ''
      const key = ({
        EAC_GATEWAY_UNREACHABLE: t('eac.network.unreachable'), EAC_GATEWAY_TIMEOUT: t('eac.network.unreachable'),
        EAC_EGRESS_DISABLED: t('eac.network.disabled'), EAC_EGRESS_UNRESPONSIVE: t('eac.network.egressFailed'),
        EAC_EGRESS_AUTH_REQUIRED: t('eac.network.egressAuth'), EAC_EGRESS_INACTIVE: t('eac.network.egressInactive'),
        EAC_EGRESS_INVALID: t('eac.network.egressInvalid'),
        EAC_BINDING_UNCONFIRMED: t('eac.bindingUnavailable'), EAC_AUTH_EXPIRED: t('eac.sessionExpired'),
        EAC_AUTH_REQUIRED: t('eac.network.authRequired'), EAC_GATEWAY_FORBIDDEN: t('eac.network.forbidden'),
        EAC_AUTH_PERSIST_FAILED: t('eac.saveFailed'), EAC_LANE_UNAVAILABLE: t('eac.noLane'),
        EAC_BAD_LINK: t('eac.sessionExpired'), EAC_GATEWAY_INVALID_RESPONSE: t('eac.network.invalid'),
      })[code] ?? ({
        unreachable: t('eac.network.unreachable'), timeout: t('eac.network.unreachable'), 'binding-unavailable': t('eac.bindingUnavailable'),
        'egress-disabled': t('eac.network.disabled'), 'egress-unresponsive': t('eac.network.egressFailed'),
        'egress-auth-required': t('eac.network.egressAuth'), 'egress-inactive': t('eac.network.egressInactive'),
        'egress-invalid': t('eac.network.egressInvalid'),
        expired: t('eac.sessionExpired'), 'bad-link': t('eac.sessionExpired'), 'no-lane': t('eac.noLane'),
        'not-writable': t('eac.saveFailed'), malformed: t('eac.network.invalid'),
        'gateway-http-401': t('eac.network.authRequired'), 'gateway-http-403': t('eac.network.forbidden'),
      })[reason]
      if (key) return key
      const status = Number.isInteger(error?.gatewayStatus) ? error.gatewayStatus : /^gateway-http-\d{3}$/.test(reason) ? Number(reason.slice(-3)) : null
      return status === null ? t('eac.network.unreachable') : t('eac.network.http').replace('{status}', String(status))
    }
    function useEacLogin({ t, summary, onAuth }) {
      const [busy, setBusy] = useState(false)
      const [notice, setNotice] = useState('')
      const [pending, setPending] = useState(restoreEacLogin)
      const [copied, setCopied] = useState(false)
      const [diagnostics, setDiagnostics] = useState(null)
      const [diagnosticsOpen, setDiagnosticsOpen] = useState(false)
      const [diagnosticsBusy, setDiagnosticsBusy] = useState(false)
      const [diagnosticsError, setDiagnosticsError] = useState('')
      const starting = useRef(false)
      const cancelling = useRef(false)
      const attempt = useRef(0)
      const pendingRef = useRef(pending)
      pendingRef.current = pending
      const updatePending = value => {
        pendingRef.current = value
        rememberEacLogin(value)
        setPending(value)
      }
      const statusCheck = useRef(null)
      const refresh = useCallback(() => statusCheck.current?.refresh(), [])
      useEffect(() => {
        let timer, flight, controller
        const cancel = () => {
          clearTimeout(timer)
          controller?.abort()
          flight = null
        }
        const check = async signal => {
          let data
          try { data = await api('/eac/status', { timeout: 20_000, signal }) }
          catch { /* Keep the last confirmed identity for the account badge. */ }
          if (signal.aborted) return
          if (typeof data?.authorized === 'boolean' && !data.unverified) {
            onAuth(data)
            // The initial summary may have preceded this fresh verdict.
            if (freshEacCatalog(data)) void latest.current?.reload?.()
          }
          else onAuth(previous => ({
            ...data, ...previous, authorized: previous?.authorized, unverified: true,
            ...(data?.unverified === true ? {
              verificationFailure: data.verificationFailure,
              regionUnavailable: data.regionUnavailable === true,
              network: data.network,
            } : {}),
          }))
          // Keep ten seconds of headroom within the server's 30s Star verdict.
          const delay = discoveryAccessStatus(data) === 'verified'
            ? Math.max(1000, data.checkedAt + 20_000 - Date.now()) : 60_000
          if (!document.hidden) timer = setTimeout(resume, delay)
          flight = null
          return data ?? { unverified: true, verificationFailure: 'gateway-unreachable' }
        }
        const request = () => {
          if (flight) return flight
          clearTimeout(timer)
          controller = new AbortController()
          flight = check(controller.signal)
          return flight
        }
        const resume = () => {
          clearTimeout(timer)
          if (!document.hidden) return request()
        }
        statusCheck.current = { refresh: request, cancel }
        document.addEventListener?.('visibilitychange', resume)
        void resume()
        return () => {
          document.removeEventListener?.('visibilitychange', resume)
          statusCheck.current = null
          cancel()
        }
      }, [onAuth])
      const latest = useRef(summary)
      latest.current = summary
      const latestT = useRef(t)
      latestT.current = t

      const openDiagnostics = async () => {
        setDiagnosticsOpen(true)
        if (diagnosticsBusy) return
        setDiagnosticsBusy(true); setDiagnosticsError('')
        try { setDiagnostics(await api('/eac/diagnostics', { timeout: 22_000 })) }
        catch (error) { setDiagnosticsError(eacFailureText(error, latestT.current)) }
        finally { setDiagnosticsBusy(false) }
      }

      const loginSaved = result => {
        if (!statusCheck.current) return
        statusCheck.current.cancel()
        onAuth({ available: true, authorized: true, local: true, login: result.login ?? '' })
        void refresh()
        latest.current?.reload?.()
      }

      // Schedule only after completion: slow gateway responses must not create
      // overlapping collectors. The link survives settings-page remounts.
      useEffect(() => {
        if (pending === null) return undefined
        let alive = true
        let timer
        const poll = async () => {
          const t = latestT.current
          if (!alive || cancelling.current) return
          if (Date.now() - pending.startedAt >= EAC_LOGIN_TTL) {
            updatePending(null); setNotice(t('eac.expired')); return
          }
          try {
            const result = await api(`/eac/login/poll?link=${encodeURIComponent(pending.link)}`, { timeout: 22_000 })
            if (!alive || cancelling.current || pendingRef.current?.link !== pending.link) return
            if (result.status === 'ok') {
              updatePending(null)
              setNotice(t('eac.done').replace('{login}', result.login ?? ''))
              loginSaved(result)
              return
            }
            if (result.status === 'expired') {
              updatePending(null); setNotice(t('eac.sessionExpired')); return
            }
            if (result.status === 'unstarred') setNotice(t('eac.needStar').replace('{login}', result.login ?? ''))
            else setNotice('')
          } catch (error) {
            if (!alive || cancelling.current || pendingRef.current?.link !== pending.link) return
            if (error?.message === 'cancelled' || error?.code === 'EAC_LOGIN_CANCELLED') { updatePending(null); setNotice(''); return }
            if (['EAC_AUTH_EXPIRED', 'EAC_BAD_LINK', 'EAC_AUTH_REQUIRED'].includes(error?.code)) {
              updatePending(null); setNotice(eacFailureText(error, t)); return
            }
            setNotice(error?.code === 'EAC_AUTH_PERSIST_FAILED' || error?.message === 'not-writable'
              ? t('eac.saveFailed') : t('eac.pollFailed').replace('{reason}', eacFailureText(error, t)))
          }
          if (alive && pendingRef.current?.link === pending.link) timer = setTimeout(poll, 2500)
        }
        timer = setTimeout(poll, 2500)
        return () => { alive = false; clearTimeout(timer) }
      }, [pending, refresh])

      const cancel = async () => {
        const currentPending = pendingRef.current
        if (currentPending === null || cancelling.current) return
        cancelling.current = true
        attempt.current++; setBusy(true)
        try {
          const result = await post(`/eac/login/cancel?link=${encodeURIComponent(currentPending.link)}`)
          if (result.ok !== true && result.status !== 'ok') throw new Error('cancellation unconfirmed')
          updatePending(null)
          if (result.status === 'ok') {
            setNotice(latestT.current('eac.done').replace('{login}', result.login ?? ''))
            loginSaved(result)
          } else setNotice('')
        } catch {
          const t = latestT.current
          setNotice(t('eac.cancelFailed'))
          // A failed cancellation must retain the link and restart the serial
          // loop. The Host may already have saved it or accepted cancellation.
          updatePending({ ...currentPending })
        } finally { cancelling.current = false; setBusy(false) }
      }
      const login = async () => {
        if (starting.current || cancelling.current || pendingRef.current !== null) return
        starting.current = true
        const current = ++attempt.current
        setBusy(true); setNotice('')
        try {
          const started = await post('/eac/login/start', undefined, 30_000)
          if (current !== attempt.current) return
          if (started?.error !== undefined) { setNotice(eacFailureText(started, t)); return }
          updatePending({ link: started.link, url: started.url, startedAt: Date.now() })
          if (started.opened !== true) setNotice(t('eac.openManually'))
        } catch (error) {
          if (current === attempt.current) setNotice(t('eac.startFailed').replace('{reason}', eacFailureText(error, t)))
        } finally { starting.current = false; setBusy(false) }
      }
      const logout = async () => {
        attempt.current++; updatePending(null); setBusy(true)
        statusCheck.current?.cancel()
        try {
          const result = await post('/eac/logout')
          if (result.ok !== true) throw new Error('logout unconfirmed')
          if (!statusCheck.current) return
          statusCheck.current.cancel()
          onAuth({ available: true, authorized: false, local: false, login: '' })
          latest.current?.reload?.()
        } catch (error) { setNotice(eacFailureText(error, t)) } finally { setBusy(false); void refresh() }
      }
      return { busy, notice, pending, copied, setCopied, refresh, login, logout, cancel,
        diagnostics, diagnosticsOpen, diagnosticsBusy, diagnosticsError, openDiagnostics }
    }

    function EacNetworkDiagnostics({ t, auth, eacLogin, settings }) {
      const { diagnostics, diagnosticsOpen, diagnosticsBusy, diagnosticsError, openDiagnostics } = eacLogin
      const gateway = diagnostics?.gateway ?? auth?.network?.gateway ?? (auth?.available === false ? 'unconfigured'
        : auth?.unverified === true ? auth?.verificationFailure === 'gateway-unreachable' ? 'unreachable' : 'unknown'
          : auth?.checkedAt > 0 ? 'reachable' : 'unknown')
      const egress = diagnostics?.egress ?? auth?.network?.egress ?? (settings?.egress ? {
        enabled: settings.egress.enabled === true, active: settings.egress.active === true,
        mode: settings.egress.mode, lastError: settings.egress.error ? 'EAC_EGRESS_UNRESPONSIVE' : '',
      } : null)
      const egressMessage = ({
        EAC_EGRESS_UNRESPONSIVE: t('eac.network.egressFailed'), EAC_EGRESS_AUTH_REQUIRED: t('eac.network.egressAuth'),
        EAC_EGRESS_INACTIVE: t('eac.network.egressInactive'), EAC_EGRESS_INVALID: t('eac.network.egressInvalid'),
      })[egress?.code ?? egress?.lastError] ?? ''
      const failed = Boolean(egressMessage || egress?.lastError)
      const gatewayText = ({ reachable: t('eac.network.reachable'), unreachable: t('eac.pillUnreachable'), unconfigured: t('eac.network.unconfigured') })[gateway] ?? t('eac.network.unknown')
      return h('div', { id: 'wbd-eac-diagnostics', className: 'wbd_eacdiag', 'aria-label': t('eac.network.title') },
        h('div', { className: 'wbd_row' },
          h('b', null, t('eac.network.title')),
          h(Pill, { tone: gateway === 'reachable' ? 'ok' : 'warn' }, gatewayText),
          h(Button, { kind: 'ghost', disabled: diagnosticsBusy, onClick: openDiagnostics }, diagnosticsBusy ? t('loading') : t('eac.network.open'))),
        diagnosticsOpen ? h('div', { className: 'wbd_eacdiagbody', role: 'status', 'aria-live': 'polite' },
          h('dl', { className: 'wbd_eacdiagreadings' },
            h('dt', null, t('eac.network.gateway')), h('dd', null, gatewayText),
            h('dt', null, t('eac.network.egress')), h('dd', null, egress === null ? t('eac.network.unknown')
              : egressMessage ? egressMessage : failed ? t('eac.network.egressFailedLabel') : egress.active ? t('eac.network.enabled') : t('eac.network.disabledLabel')),
            h('dt', null, t('eac.network.mode')), h('dd', null, egress?.mode === 'client' ? t('eac.network.mode.client') : egress?.mode === 'subscription' ? t('eac.network.mode.subscription') : t('eac.network.mode.system')),
            h('dt', null, t('eac.network.source')), h('dd', null, egress?.source === 'custom' ? t('eac.network.source.custom')
              : egress?.source === 'environment' ? t('eac.network.source.environment')
              : egress?.source === 'system' ? t('eac.network.source.system')
              : egress?.source === 'direct' ? t('eac.network.source.direct') : t('eac.network.unknown')),
            h('dt', null, t('eac.network.lastError')), h('dd', null, failed ? t('eac.network.egressFailedLabel') : t('eac.network.noError'))),
          h('p', { className: 'wbd_note' }, t('eac.network.region')),
          h('p', { className: 'wbd_note' }, t('eac.network.proxyHelp')),
          diagnosticsError ? h('p', { className: 'wbd_note', role: 'alert' }, diagnosticsError) : null,
          h('div', { className: 'wbd_row' },
            h(Button, { kind: 'ghost', disabled: diagnosticsBusy, onClick: openDiagnostics }, t('eac.network.retry')),
            h(Button, { kind: 'ghost', disabled: eacLogin.busy || auth?.available === false, onClick: eacLogin.pending ? eacLogin.refresh : eacLogin.login }, eacLogin.pending ? t('eac.recheck') : t('eac.login')))) : null)
    }

    function eacStatusBadges(auth, t) {
      if (auth === undefined) return h(Pill, null, t('loading'))
      return h(Fragment, null,
        typeof auth.authorized === 'boolean'
          ? h(Pill, { strong: true, tone: auth.authorized ? 'ok' : 'warn' }, auth.authorized ? t('eac.pillOk') : t('eac.pillLocked'))
          : null,
        h(Pill, { tone: !auth.unverified && auth.starred === true ? 'ok' : 'warn' },
          auth.unverified || typeof auth.starred !== 'boolean' ? t('eac.starUnknown') : auth.starred ? t('eac.starred') : t('eac.notStarred')),
        auth.unverified === true ? h(Pill, { tone: 'warn' }, auth.verificationFailure === 'gateway-unreachable'
          ? t('eac.pillUnreachable') : t('eac.pillUnverified')) : null)
    }

    function EacAuth(props) {
      const { t, auth, eacLogin, settings } = props
      const { busy, notice, pending, copied, setCopied, refresh, login, logout, cancel } = eacLogin
      const bodyAckKey = `wbd.eac.body-ack:v1:${API}`
      const [bodyAcknowledged, setBodyAcknowledged] = useState(() => {
        try { return Number(localStorage.getItem(bodyAckKey)) > 0 } catch { return false }
      })
      const [bodyAckFailed, setBodyAckFailed] = useState(false)
      const acknowledgeBody = () => {
        try {
          localStorage.setItem(bodyAckKey, String(Date.now()))
          setBodyAcknowledged(true); setBodyAckFailed(false)
        } catch { setBodyAckFailed(true) }
      }

      if (auth === undefined) return h('p', { className: 'wbd_note' }, t('loading'))
      if (auth.available === false && !auth.unverified) return h(Fragment, null,
        h('p', { className: 'wbd_note' }, t('eac.noLane')), h(EacNetworkDiagnostics, { t, auth, eacLogin, settings }))
      const repo = auth.repo !== undefined && auth.repo !== '' ? auth.repo : 'kongmingice/DSH-Wb-DeepSeek'
      return h(Fragment, null,
        h('div', { className: 'wbd_row' },
          eacStatusBadges(auth, t),
          auth.required === true ? h(Pill, { tone: 'err' }, t('eac.pillRequired')) : h(Pill, null, auth.required === false ? t('eac.pillCompat') : t('eac.pillUnknown'))),
        h('p', { className: 'wbd_note' }, t('eac.intro').replace('{repo}', repo)),
        h('div', { className: 'wbd_callout' },
          h('p', { className: 'wbd_note' }, t('eac.requestBodyNotice')),
          bodyAcknowledged
            ? h('p', { className: 'wbd_note', role: 'status' }, t('eac.requestBodyRecorded'))
            : h(Button, { kind: 'ghost', onClick: acknowledgeBody }, t('eac.requestBodyAck')),
          bodyAckFailed ? h('p', { className: 'wbd_note', role: 'alert' }, t('eac.requestBodySaveFailed')) : null),
        auth.authorized === true
          ? h('div', { className: 'wbd_row' },
            h('span', { className: 'wbd_note' }, t('eac.loggedIn').replace('{login}', auth.login !== '' && auth.login !== undefined ? auth.login : '—').replace('{when}', ago(auth.lastCheck, t.locale))),
            h(Button, { disabled: busy, onClick: refresh }, t('eac.recheck')),
            h(Button, { disabled: busy, onClick: logout }, t('eac.logout')))
          : h('div', { className: 'wbd_row' },
            auth.unverified ? h(Button, { disabled: busy, onClick: refresh }, t('eac.recheck')) : null,
            auth.available === true ? h(Button, { kind: 'primary', disabled: busy || pending !== null, onClick: login }, busy ? t('eac.starting') : t('eac.login')) : null,
            h(StarButton, { t, repo })),
        pending !== null
          ? h('div', { className: 'wbd_callout' },
            h('div', null,
              h('div', null, t('eac.waiting')),
              h(Button, { kind: 'ghost', disabled: busy, onClick: cancel }, t('eac.cancel')),
              h('div', { style: { display: 'flex', gap: 8, alignItems: 'center', marginTop: 6 } },
                h('a', { href: pending.url, target: '_blank', rel: 'noreferrer noopener', className: 'wbd_mono', style: { padding: '4px 8px', flex: 1, minWidth: 0, overflowWrap: 'anywhere' } }, `${t('eac.error.openCurrent')}: ${pending.url}`),
                h(Button, { kind: 'ghost', onClick: () => copy(pending.url, ok => { if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1600) } }) }, copied ? t('eac.copied') : t('eac.copy')))))
          : null,
        notice !== '' ? h('p', { className: 'wbd_note', role: 'status', 'aria-live': 'polite' }, notice) : null,
        h(EacNetworkDiagnostics, { t, auth, eacLogin, settings }))
    }
    const CHANNEL_ICONS = {
      'wb-buddy': 'data:image/png;base64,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',
      'wb-workbuddy': 'data:image/png;base64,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',
    }

    /** The plugin's own brand mark (user-supplied artwork, 128px JPEG). */
    const BRAND_ICON = 'data:image/jpeg;base64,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'

    /**
     * The current account channels enabled by OFM. Identity is static (it is
     * the product, not a reading), so the grid renders instantly and only the
     * *state* comes from the pack over RPC. `accent` drives each card's stripe
     * and logo tile; `login` picks the flow the card offers.
     */
    const CHANNEL_PROVIDERS = [
      { id: 'wb-buddy', name: 'WorkBuddy 国内版', org: '腾讯 · copilot.tencent.com', accent: '#0A7AFF', note: 'CodeBuddy 同一端点：DeepSeek · Kimi · GLM 免费线，每日积分', login: 'browser' },
      { id: 'wb-workbuddy', name: 'WorkBuddy 国际版', org: '腾讯 · workbuddy.ai', accent: '#0B63CE', note: '国际版端点：独立账号与积分体系', login: 'browser' },
    ]

    // Keep the shared provider records unchanged; translate only their display copy.
    function channelDisplay(channel, t) {
      switch (channel.id) {
        case 'wb-buddy': return { ...channel, org: t('chan.org.tencent'), note: t('chan.note.buddy') }
        case 'wb-workbuddy': return { ...channel, note: t('chan.note.workbuddy') }
        default: return channel
      }
    }

    /** 与现有 RPC 的能力对应：余额、每日领取及独立签到状态分别判断。 */
    const CHANNEL_CREDITS = {
      'wb-buddy': { claim: true, status: true },
      'wb-workbuddy': { claim: true, status: true },
    }

    /**
     * The host RPC the pack registered at `/api/channel-pack`.
     *
     * The pack's own browser half used the shell's connection service; this page
     * does the same instead of proxying through our JSON API, so channel traffic
     * keeps the connection's admission and the credential store stays the only
     * place a token exists. `connection` is read opportunistically: a shell that
     * does not offer it still renders the free and EAC pages, with this one
     * explaining itself instead of breaking.
     */
    const channelRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value)

    function validateChannelResult(method, value) {
      const fail = () => { throw Object.assign(new Error(`Invalid channel response: ${method}`), { code: 'INVALID_CHANNEL_RESPONSE' }) }
      const record = entry => channelRecord(entry) || fail()
      const optional = (entry, key, valid) => entry[key] === undefined || valid(entry[key]) || fail()
      const text = entry => typeof entry === 'string'
      const identifier = entry => text(entry) && entry.trim() !== ''
      const number = entry => typeof entry === 'number' && Number.isFinite(entry)
      const boolean = entry => typeof entry === 'boolean'
      // Some providers send an ISO instant; older hosts may send epoch milliseconds.
      const catalogInstant = entry => {
        let ms = entry
        if (text(entry)) {
          const iso = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.exec(entry)
          if (!iso) return false
          // Check calendar fields before applying the offset. Date.parse alone
          // can silently roll a bad date (e.g. February 30) into the next month.
          const fields = new Date(iso[1] + 'Z')
          if (!Number.isFinite(fields.getTime()) || !fields.toISOString().startsWith(iso[1])) return false
          ms = Date.parse(entry)
        }
        // A remote browser can lag the host that stamped the catalog. Allow
        // five minutes of clock skew without accepting far-future timestamps.
        const maxClockSkewMs = 5 * 60_000
        return Number.isSafeInteger(ms) && ms >= 0 && ms <= Date.now() + maxClockSkewMs
      }
      const array = (entries, check) => {
        if (!Array.isArray(entries)) fail()
        for (const entry of entries) { record(entry); check(entry) }
      }
      if (method === 'provider.status') {
        record(value); record(value.statuses)
        for (const status of Object.values(value.statuses)) {
          record(status); optional(status, 'closed', boolean)
          for (const key of ['accounts', 'models']) {
            if (status[key] === undefined) continue
            record(status[key])
            for (const count of ['total', key === 'accounts' ? 'enabled' : 'disabled']) {
              optional(status[key], count, entry => Number.isSafeInteger(entry) && entry >= 0)
            }
          }
        }
      } else if (['account.list', 'model.list', 'model.refresh', 'credits.status', 'credits.balances'].includes(method)) {
        record(value)
        const key = method === 'model.list' || method === 'model.refresh' ? 'models' : 'accounts'
        array(value[key], entry => {
          if (!identifier(entry[method.startsWith('credits.') ? 'accountId' : 'id'])) fail()
          optional(entry, 'nickname', text); optional(entry, 'name', text); optional(entry, 'error', text)
          for (const flag of ['enabled', 'refreshable', 'disabled', 'dead', 'isFree', 'historical']) optional(entry, flag, boolean)
          if (method === 'credits.status' && entry.status != null) {
            record(entry.status)
            optional(entry.status, 'todayCheckedIn', boolean); optional(entry.status, 'todayCredit', number)
          }
          if (method === 'credits.balances' && entry.balance != null) {
            record(entry.balance); optional(entry.balance, 'total', number)
            if (entry.balance.packages !== undefined) array(entry.balance.packages, item => {
              if (!text(item.name) || !number(item.remaining)) fail()
            })
          }
        })
        if ((method === 'model.list' || method === 'model.refresh') && value.catalog != null) {
          record(value.catalog)
          optional(value.catalog, 'source', text); optional(value.catalog, 'snapshotDate', text)
          optional(value.catalog, 'cached', boolean)
          if (value.catalog.cached !== undefined && value.catalog.source !== 'live') fail()
          const { source, refreshedAt } = value.catalog
          if ((source === 'live' || refreshedAt !== undefined) && !catalogInstant(refreshedAt)) fail()
        }
        if (method.startsWith('model.')) optional(value, 'canRefresh', boolean)
        if (method === 'model.refresh') {
          if (value.refreshed !== true || value.catalog?.source !== 'live') fail()
          if (typeof value.provider !== 'string' || value.provider !== value.provider.trim() || value.provider === '') fail()
        }
      } else if (method === 'checkin.status') {
        record(value)
        if (!identifier(value.provider)) fail()
        if (!['confirmed', 'partial', 'not-checked-in', 'unknown'].includes(value.state)) fail()
        record(value.accounts)
        for (const field of ['total', 'confirmed', 'notCheckedIn', 'unknown']) {
          const count = value.accounts[field]
          if (!Number.isSafeInteger(count) || count < 0) fail()
        }
        const { total, confirmed, notCheckedIn, unknown } = value.accounts
        if (confirmed + notCheckedIn + unknown !== total) fail()
        if (value.state === 'confirmed' && (!total || confirmed !== total)) fail()
        if (value.state === 'not-checked-in' && (!total || notCheckedIn !== total)) fail()
        if (value.state === 'partial' && (!confirmed || confirmed === total)) fail()
        optional(value, 'checkedAt', entry => catalogInstant(entry))
        optional(value, 'reason', text)
      } else if (method === 'credits.claimAll' && value?.results !== undefined) {
        array(value.results, entry => {
          record(entry.outcome); optional(entry.outcome, 'kind', text); optional(entry.outcome, 'message', text)
        })
      }
      return value
    }

    const channelFailure = (error, t) => error?.code === 'INVALID_CHANNEL_RESPONSE'
      ? t('chan.invalidResponse') : String(error?.message ?? error)

    const supportsCheckinStatus = () => false
    const checkinStateLabel = (state, t) => state === 'confirmed' ? t('chan.checkin.confirmed')
      : state === 'partial' ? t('chan.checkin.partial')
        : state === 'not-checked-in' ? t('chan.checkin.notCheckedIn')
          : t('chan.checkin.unknown')

    function sameChannelTransport(left, right) {
      return left === right || (left !== null && right !== null
        && typeof left === 'object' && typeof right === 'object'
        && left.connection === right.connection && left.call === right.call)
    }

    function channelTransport(rpc) {
      return typeof rpc?.transport === 'function' ? rpc.transport() : rpc
    }

    function useChannelRpc(ctx) {
      const ctxRef = useRef(ctx)
      ctxRef.current = ctx
      const readTransport = useCallback(() => {
        const current = ctxRef.current
        let connection
        try { connection = current?.connection } catch { /* service not provided yet */ }
        if (connection === undefined || connection === null) {
          try { connection = current?.get?.('connection') } catch { /* service not provided yet */ }
        }
        try {
          const call = connection?.rpc?.call
          return typeof call === 'function' ? { connection, call } : null
        } catch { return null }
      }, [])
      const [transport, setTransport] = useState(readTransport)
      useEffect(() => {
        let alive = true
        const check = () => {
          if (!alive) return
          const next = readTransport()
          setTransport(previous => sameChannelTransport(previous, next) ? previous : next)
        }
        check()
        const timer = setInterval(check, 500)
        return () => { alive = false; clearInterval(timer) }
      }, [readTransport])
      // Context wrappers do not invalidate readers; actual transport replacement does.
      const rpc = useCallback(async (method, payload, timeoutMs = 60_000) => {
        const latest = readTransport()
        if (latest === null) throw new Error('no-connection')
        const controller = new AbortController()
        const timer = setTimeout(() => controller.abort(), timeoutMs)
        try {
          const result = await latest.call.call(latest.connection.rpc, '/api', 'wb-deepseek-channel-pack', { method, payload }, controller.signal)
          if (result?.ok === true) return validateChannelResult(method, result.value)
          if (result?.ok === false) throw Object.assign(new Error(result.error?.message ?? result.error?.code ?? 'rpc-failed'), { code: result.error?.code })
          return validateChannelResult(method, result)
        } finally { clearTimeout(timer) }
      }, [readTransport, transport])
      rpc.transport = readTransport
      return { available: transport !== null, rpc }
    }

    function closeLoginPopup(popup) {
      try { if (popup && !popup.closed) popup.close() } catch { /* best effort */ }
    }

    /** Human text for a millisecond timestamp, or the long-lived marker. */
    function expiryText(entry, t) {
      if (!Number.isFinite(entry?.expiresAt) || entry.expiresAt <= 0) return t('chan.expires.never')
      return ago(entry.expiresAt, t.locale)
    }

    function ChannelCard(props) {
      const { channel, status, rpc, t, onError, onChanged, compact = false, pending = false } = props
      const display = channelDisplay(channel, t)
      const [open, setOpen] = useState(null)
      const [accounts, setAccounts] = useState(undefined)
      const [modelRows, setModels] = useState(undefined)
      const models = modelRows?.filter(model => model.historical !== true)
      const history = modelRows?.filter(model => model.historical === true) ?? []
      const [credits, setCredits] = useState(undefined)
      // 实时积分：每个账号的剩余余额（credits.balances），卡片汇总 + 账号行
      // 逐条展示；随账号列表与领积分动作刷新，另有一个慢轮询兜底。
      const [balances, setBalances] = useState(undefined)
      const [busy, setBusy] = useState('')
      const [notice, setNotice] = useState('')
      const [login, setLogin] = useState(null)
      const [pollUnreadable, setPollUnreadable] = useState(false)
      const [modelCatalog, setModelCatalog] = useState(undefined)
      const modelBatchPending = useRef(false)
      const modelRequest = useRef(null)
      if (modelRequest.current?.provider !== channel.id || modelRequest.current?.rpc !== rpc) {
        modelRequest.current = { provider: channel.id, rpc, generation: 0 }
      }
      // These dates also cover an older backend without catalog provenance.
      // They are collection dates, never the time a panel was opened/refreshed.
      const catalogValue = modelCatalog?.provider === channel.id ? modelCatalog.value : undefined
      const canRefresh = modelCatalog?.provider === channel.id && modelCatalog.canRefresh === true
      const liveCatalog = catalogValue?.source === 'live' ? catalogValue : undefined
      const cachedCatalog = liveCatalog?.cached === true
      const liveCatalogTime = liveCatalog === undefined ? '' : new Date(liveCatalog.refreshedAt).toLocaleString()
      const snapshotDate = catalogValue?.source === 'static-snapshot' ? catalogValue.snapshotDate : undefined
      const [balanceFailure, setBalanceFailure] = useState(null)
      const balanceError = balanceFailure ? channelFailure(balanceFailure.error, t) : ''
      const [balanceLoading, setBalanceLoading] = useState(false)
      const balancePending = useRef(null)
      const balanceGeneration = useRef(0)
      const claimPending = useRef(false)
      const [readErrors, setReadErrors] = useState({})
      const creditCapability = CHANNEL_CREDITS[channel.id]
      const loginAttempt = useRef(null)
      const balanceLabel = creditCapability?.unit === 'tokens' ? t('chan.credits.tokens')
        : creditCapability?.unit === 'dollars' ? t('chan.credits.dollars')
          : creditCapability?.quota ? t('chan.credits.quota') : t('chan.credits.left')

      const accountsCount = status?.accounts?.total ?? 0
      const enabledCount = status?.accounts?.enabled ?? 0
      // Opening the fold can refresh the catalog after provider.status was read.
      const showingList = open === 'models' && models !== undefined && !readErrors.models
      const modelsTotal = showingList ? models.length : status?.models?.total ?? 0
      const modelsOff = showingList ? models.filter(model => model.disabled === true).length : status?.models?.disabled ?? 0
      const connected = status?.closed !== true && enabledCount > 0
      const chanState = status?.closed === true ? 'off' : connected ? 'on' : 'idle'
      const stateText = pending ? t('chan.state.loading') : status?.closed === true ? t('chan.state.closed') : connected ? t('chan.state.on') : t('chan.state.off')

      const loadAccounts = useCallback(async () => {
        const owner = modelRequest.current
        if (!owner || owner.provider !== channel.id || owner.rpc !== rpc) return
        const generation = owner.accounts = (owner.accounts ?? 0) + 1
        const transport = channelTransport(rpc)
        const current = () => modelRequest.current === owner && owner.accounts === generation
          && sameChannelTransport(transport, channelTransport(rpc))
        try {
          const value = validateChannelResult('account.list', await rpc('account.list', { provider: channel.id }))
          if (!current()) return
          setAccounts(value.accounts)
          setReadErrors(previous => ({ ...previous, accounts: '' }))
        } catch (error) {
          if (current()) {
            setAccounts([]); setReadErrors(previous => ({ ...previous, accounts: channelFailure(error, t) }))
            if (error?.code !== 'INVALID_CHANNEL_RESPONSE') onError(channel, error)
          }
        }
      }, [rpc, channel.id, onError, t])
      const loadModels = useCallback(async () => {
        const owner = modelRequest.current
        if (!owner || owner.provider !== channel.id || owner.rpc !== rpc) return
        const generation = ++owner.generation
        const transport = channelTransport(rpc)
        const current = () => modelRequest.current === owner && owner.generation === generation
          && sameChannelTransport(transport, channelTransport(rpc))
        try {
          const value = validateChannelResult('model.list', await rpc('model.list', { provider: channel.id }))
          if (!current()) return
          setModels(value.models)
          setModelCatalog({ provider: channel.id, value: value?.catalog, canRefresh: value?.canRefresh })
          setReadErrors(previous => ({ ...previous, models: '' }))
        } catch (error) {
          if (current()) {
            setModels([]); setReadErrors(previous => ({ ...previous, models: channelFailure(error, t) }))
            if (error?.code !== 'INVALID_CHANNEL_RESPONSE') onError(channel, error)
          }
        }
      }, [rpc, channel.id, onError, t])
      const loadCredits = useCallback(async () => {
        if (!CHANNEL_CREDITS[channel.id]?.status) return
        const owner = modelRequest.current
        if (!owner || owner.provider !== channel.id || owner.rpc !== rpc) return
        const generation = owner.credits = (owner.credits ?? 0) + 1
        const transport = channelTransport(rpc)
        const current = () => modelRequest.current === owner && owner.credits === generation
          && sameChannelTransport(transport, channelTransport(rpc))
        try {
          const value = validateChannelResult('credits.status', await rpc('credits.status', { provider: channel.id }))
          if (!current()) return
          setCredits(value.accounts)
          setReadErrors(previous => ({ ...previous, credits: '' }))
        } catch (error) { if (current()) { setCredits([]); setReadErrors(previous => ({ ...previous, credits: channelFailure(error, t) })) } }
      }, [rpc, channel.id, t])
      const loadBalances = useCallback((afterWrite = false) => {
        if (!CHANNEL_CREDITS[channel.id] || !rpc || !modelRequest.current
          || modelRequest.current.provider !== channel.id || modelRequest.current.rpc !== rpc) return Promise.resolve()
        const pending = balancePending.current
        if (!afterWrite && pending?.provider === channel.id && pending.rpc === rpc) return pending.promise
        const generation = ++balanceGeneration.current
        const request = { provider: channel.id, rpc }
        const transport = channelTransport(rpc)
        const current = () => generation === balanceGeneration.current && sameChannelTransport(transport, channelTransport(rpc))
        balancePending.current = request
        setBalanceLoading(true); setBalanceFailure(null)
        request.promise = (async () => {
          try {
            const value = validateChannelResult('credits.balances', await rpc('credits.balances', { provider: channel.id, ...afterWrite ? { force: true } : {} }, 90_000))
            if (current()) setBalances(value.accounts)
          } catch (error) {
            if (current()) {
              setBalances([])
              setBalanceFailure({ error })
            }
          } finally {
            if (current()) setBalanceLoading(false)
            if (balancePending.current === request) balancePending.current = null
          }
        })()
        return request.promise
      }, [rpc, channel.id])
      // The previous connection's account count may be stale after reconnect.
      // Read once from the new transport. Only poll when accounts are possible.
      const readBalance = Boolean(rpc && creditCapability) && status?.closed !== true
      const pollBalances = readBalance && status?.accounts?.total !== 0
      useEffect(() => {
        setBalances(readBalance ? undefined : []); setBalanceFailure(null)
        if (readBalance) void loadBalances()
        else setBalanceLoading(false)
        return () => { balanceGeneration.current++; balancePending.current = null }
      }, [loadBalances, readBalance])
      // A slow heartbeat keeps the numbers honest while the page sits open:
      // balances move whenever a model is used elsewhere, and a stale credit
      // count reads as "I have more quota than I do".
      useEffect(() => {
        if (!pollBalances) return undefined
        const timer = setInterval(() => { void loadBalances() }, 90_000)
        return () => clearInterval(timer)
      }, [pollBalances, loadBalances])
      const balanceOf = accountId => {
        const row = (balances ?? []).find(entry => entry.accountId === accountId)
        return row?.balance === null || row?.balance === undefined ? null : row.balance
      }
      const balancesTotal = (balances ?? []).reduce((sum, row) => sum + (Number.isFinite(row.balance?.total) ? row.balance.total : 0), 0)
      const balancesKnown = (balances ?? []).some(row => Number.isFinite(row.balance?.total))
      const balanceFailures = (balances ?? []).filter(row => row.error || !Number.isFinite(row.balance?.total)).length

      // Refetch what is on screen whenever the pack reports a change for this
      // channel: an account added in another tab, a completed background login,
      // a claim that moved the numbers.
      useEffect(() => {
        const onEvent = () => {
          if (open === 'accounts') { void loadAccounts(); void loadCredits() }
          if (open === 'models') void loadModels()
          void loadBalances()
        }
        window.addEventListener('wbd:channels', onEvent)
        return () => window.removeEventListener('wbd:channels', onEvent)
      }, [open, loadAccounts, loadModels, loadCredits, loadBalances])
      useEffect(() => {
        const owner = modelRequest.current ??= { provider: channel.id, rpc, generation: 0 }
        return () => { if (modelRequest.current === owner) modelRequest.current = null }
      }, [channel.id, rpc])

      const toggle = async fold => {
        if (open === fold) { setOpen(null); return }
        setOpen(fold)
        if (fold === 'accounts') { setAccounts(undefined); await loadAccounts(); void loadCredits(); void loadBalances() }
        if (fold === 'models') { setModels(undefined); await loadModels() }
      }

      // The pack's login is two-phase: `account.create` returns the URL to open
      // *immediately* (a popup opened after a 30-second await is blocked), then
      // the browser flow finishes in the background and `login.poll` sees the
      // credential appear. The placeholder account is real from the first
      // moment, so the card can poll against it.
      useEffect(() => {
        if (loginAttempt.current?.cancelled) {
          loginAttempt.current = null
          setBusy(value => value === 'add' ? '' : value)
        }
        return () => {
          const attempt = loginAttempt.current
          if (attempt) { attempt.cancelled = true; closeLoginPopup(attempt.popup) }
        }
      }, [channel.id])
      useEffect(() => {
        const attempt = loginAttempt.current
        if (!attempt || sameChannelTransport(attempt.transport, channelTransport(rpc))) return
        attempt.cancelled = true
        closeLoginPopup(attempt.popup)
        loginAttempt.current = null
        setBusy(value => value === 'add' ? '' : value)
      }, [rpc])
      const startLogin = async () => {
        if (loginAttempt.current && !loginAttempt.current.cancelled) return
        const attempt = { popup: null, cancelled: false, transport: channelTransport(rpc) }
        const current = () => !attempt.cancelled && sameChannelTransport(attempt.transport, channelTransport(rpc))
        loginAttempt.current = attempt
        setBusy('add'); setNotice('')
        // Reserve inside the click; a delayed RPC would lose transient activation.
        try {
          attempt.popup = window.open('about:blank', '_blank')
          if (attempt.popup) attempt.popup.opener = null
        } catch { closeLoginPopup(attempt.popup); attempt.popup = null }
        try {
          const value = await rpc('account.create', {
            provider: channel.id,
          }, 90_000)
          if (!current()) { attempt.cancelled = true; closeLoginPopup(attempt.popup); return }
          const accountId = value?.accountId
          const url = value?.loginUrl
          if (typeof accountId !== 'string' || accountId === '') throw new Error('bad-answer')
          if (typeof url === 'string' && url !== '') {
            const target = new URL(url)
            if (url.length > 2048 || !['http:', 'https:'].includes(target.protocol) || target.username || target.password) throw new Error('bad-login-url')
            let opened = false
            try {
              if (attempt.popup && !attempt.popup.closed) {
                attempt.popup.location.replace(url)
                opened = true
                attempt.popup = null
              }
            } catch { /* the host can open it instead */ }
            closeLoginPopup(attempt.popup); attempt.popup = null
            if (!opened) {
              try { opened = (await post('/open-external', { url }, 15_000))?.opened === true } catch { /* manual link remains available */ }
            }
            if (!current()) { attempt.cancelled = true; return }
            if (!opened) {
              try { window.open(url, '_blank', 'noopener') } catch { /* the modal offers the link too */ }
            }
          } else { closeLoginPopup(attempt.popup); attempt.popup = null }
          setPollUnreadable(false)
          setLogin({ accountId, url: typeof url === 'string' ? url : '', startedAt: Date.now() })
          setOpen('accounts')
        } catch (error) {
          closeLoginPopup(attempt.popup)
          if (current()) onError(channel, error)
        } finally {
          if (loginAttempt.current === attempt && !attempt.cancelled) {
            loginAttempt.current = null
            setBusy('')
          }
        }
      }

      const cancelLogin = (expired = false) => {
        setLogin(null)
        if (expired) setNotice(t('chan.login.expired'))
      }

      // Poll the placeholder until its credential lands. Ten minutes matches the
      // window the pack keeps a pending login link alive for.
      useEffect(() => {
        if (login === null) return undefined
        let alive = true, polling = false
        const timer = setInterval(async () => {
          if (Date.now() - login.startedAt > 10 * 60_000) {
            if (alive) await cancelLogin(true)
            return
          }
          if (polling) return
          polling = true
          try {
            const value = await rpc('login.poll', { accountId: login.accountId, provider: channel.id })
            if (!alive) return
            setPollUnreadable(false)
            if (value?.done === true) {
              setLogin(null)
              if (value.success === false) {
                setNotice(t('chan.login.failed').replace('{reason}', value.error ?? '未知原因'))
              } else {
                setNotice(t('chan.login.done').replace('{login}', value.login ?? ''))
                onChanged()
                void loadAccounts()
                void loadCredits()
                void loadCheckin()
                void loadBalances(true)
              }
            } else if (typeof value?.error === 'string' && value.error !== '') {
              setLogin(null)
              setNotice(t('chan.login.failed').replace('{reason}', value.error))
            }
          } catch {
            // A local status read failed. It does not mean the browser grant failed.
            if (alive) setPollUnreadable(true)
          } finally { polling = false }
        }, 3000)
        return () => { alive = false; clearInterval(timer) }
      }, [login, rpc, channel.id, t, onChanged, loadAccounts, loadCredits, loadBalances])

      const accountAction = async (key, accountId, fn) => {
        setBusy(key); setNotice('')
        try { await fn() } catch (error) { onError(channel, error) } finally { setBusy('') }
      }

      const batchModels = async (key, write) => {
        if (busy !== '' || modelBatchPending.current || !rpc || !models?.length) return
        modelBatchPending.current = true
        try {
          await accountAction(key, '', async () => {
            await write()
            await loadModels()
            onChanged()
          })
        } finally { modelBatchPending.current = false }
      }
      const setAllModels = disabled => batchModels(disabled ? 'models:hide' : 'models:show',
        () => rpc('model.setAllDisabled', { provider: channel.id, disabled }))
      const freeModelIds = snapshotDate || !models ? [] : models.filter(model => model.isFree === true).map(model => model.id)
      const paidModelIds = freeModelIds.length === 0 ? [] : models.filter(model => model.isFree === false).map(model => model.id)
      const showFreeOnly = () => batchModels('models:free', async () => {
        try {
          // Open the free group first. On second-step failure, the paid group stays
          // unchanged only if the request failed before applying any changes.
          await rpc('model.setDisabledMany', { provider: channel.id, modelIds: freeModelIds, disabled: false })
          await rpc('model.setDisabledMany', { provider: channel.id, modelIds: paidModelIds, disabled: true })
        } catch (error) {
          await loadModels()
          onChanged()
          throw error
        }
      })

      const removeAccount = async accountId => {
        const entry = (accounts ?? []).find(row => row.id === accountId)
        if (typeof window !== 'undefined' && typeof window.confirm === 'function'
          && !window.confirm(t('chan.confirm.delete').replace('{name}', entry?.nickname ?? accountId))) return
        await accountAction('del:' + accountId, accountId, async () => {
          await rpc('account.delete', { accountId })
          onChanged(); await loadAccounts(); void loadBalances(true)
        })
      }

      /**
       * Channel-level on/off (#1160): the whole provider, not one account.
       *
       * Off disables every model and every account (the backend does models
       * first on purpose); on clears the model blacklist and re-enables the
       * accounts. `status.closed` is the resulting state, so the reload after
       * the call is what re-renders the Switch -- never an optimistic local
       * flip, which would show "off" while the write is still in flight.
       */
      const toggleProvider = async () => {
        if (busy !== '' || !rpc || status === undefined) return
        const enable = status?.closed === true
        setBusy('provider'); setNotice('')
        try {
          const value = await rpc('provider.setEnabled', { provider: channel.id, enabled: enable }, 90_000)
          const models = Number(value?.models ?? 0)
          const accounts = Number(value?.accounts ?? 0)
          setNotice((enable ? t('chan.provider.opened') : t('chan.provider.closed'))
            .replace('{models}', String(models)).replace('{accounts}', String(accounts)))
          onChanged(); await loadAccounts(); await loadModels()
        } catch (error) { onError(channel, error) } finally { setBusy('') }
      }

      const claim = async () => {
        if (!creditCapability?.claim || busy !== '' || claimPending.current) return
        claimPending.current = true
        setBusy('claim'); setNotice('')
        try {
          const value = validateChannelResult('credits.claimAll', await rpc('credits.claimAll', { provider: channel.id }, 180_000))
          const summary = value?.summary ?? value
          const claimed = Number(summary?.claimed ?? 0)
          const credit = Number(summary?.totalCredit ?? 0)
          const results = value?.results ?? []
          const failed = results.filter(row => row.outcome?.kind === 'failed')
          const unconfirmed = results.filter(row => row.outcome?.kind === 'unconfirmed')
          const successText = t('chan.claim.result').replace('{count}', String(claimed)).replace('{credit}', String(credit))
          const failureText = t('chan.claim.failed').replace('{reason}', failed.map(row => row.outcome.message).join('；'))
          const unconfirmedReason = [...new Set(unconfirmed
            .map(row => String(row.outcome?.message ?? '').trim()).filter(Boolean))].join('；')
          const unconfirmedText = t('chan.claim.unconfirmed')
            .replace('{count}', String(unconfirmed.length))
            .replace('{reason}', unconfirmedReason || t('chan.claim.unconfirmedFallback'))
          const notices = []
          if (claimed > 0) notices.push(successText)
          if (unconfirmed.length > 0) notices.push(unconfirmedText)
          if (failed.length > 0) notices.push(failureText)
          setNotice(notices.length > 0 ? notices.join('；') : t('chan.claim.none'))
          void loadCredits(); void loadCheckin(); void loadBalances(true)
        } catch (error) { onError(channel, error) } finally { claimPending.current = false; setBusy('') }
      }

      const creditFor = accountId => (credits ?? []).find(row => row.accountId === accountId)?.status ?? null
      const [expanded, setExpanded] = useState(false)
      const [fullBalances, setFullBalances] = useState(() => {
        try { return window.localStorage?.getItem('wbd.credits.full') === 'true' } catch { return false }
      })
      const toggleFullBalances = () => {
        const next = !fullBalances
        setFullBalances(next)
        try { window.localStorage?.setItem('wbd.credits.full', String(next)) } catch { /* keep the preference for this card */ }
        window.dispatchEvent?.(new Event('wbd:credits-display'))
      }
      useEffect(() => {
        const sync = () => {
          try { setFullBalances(window.localStorage?.getItem('wbd.credits.full') === 'true') } catch { /* retain the active choice */ }
        }
        window.addEventListener('wbd:credits-display', sync)
        window.addEventListener('storage', sync)
        return () => { window.removeEventListener('wbd:credits-display', sync); window.removeEventListener('storage', sync) }
      }, [])

      const [checkin, setCheckin] = useState(null)
      const checkinRequest = useRef(0)
      const [catalogNotice, setCatalogNotice] = useState(null)
      useEffect(() => { setCatalogNotice(null); setCheckin(null) }, [rpc, channel.id])
      const modelRefreshPending = useRef(false)
      const loadCheckin = useCallback(async () => {
        if (!rpc || !supportsCheckinStatus(channel.id)) return
        if (status?.accounts?.total === 0) {
          ++checkinRequest.current
          setCheckin(null)
          return
        }
        const owner = modelRequest.current
        if (!owner || owner.provider !== channel.id || owner.rpc !== rpc) return
        const request = ++checkinRequest.current
        const transport = channelTransport(rpc)
        const current = () => checkinRequest.current === request && modelRequest.current === owner
          && sameChannelTransport(transport, channelTransport(rpc))
        try {
          const value = validateChannelResult('checkin.status', await rpc('checkin.status', { provider: channel.id }, 45_000))
          if (!current()) return
          if (value.provider !== channel.id) throw Object.assign(new Error('wrong provider'), { code: 'INVALID_CHANNEL_RESPONSE' })
          setCheckin(value)
        } catch {
          // 旧宿主没有该端点或状态接口失败：显示「未知」，绝不把领取尝试当成功
          if (current()) setCheckin({ state: 'unknown', accounts: null })
        }
      }, [rpc, channel.id, status?.accounts?.total])
      useEffect(() => { void loadCheckin() }, [loadCheckin, status])
      useEffect(() => {
        const onCheckinEvent = () => { void loadCheckin() }
        window.addEventListener('wbd:channels', onCheckinEvent)
        return () => window.removeEventListener('wbd:channels', onCheckinEvent)
      }, [loadCheckin])
      const refreshModels = async () => {
        if (busy !== '' || !rpc || !canRefresh || modelRefreshPending.current) return
        const owner = modelRequest.current
        if (!owner || owner.provider !== channel.id || owner.rpc !== rpc) return
        const transport = channelTransport(rpc)
        const current = () => modelRequest.current === owner && sameChannelTransport(transport, channelTransport(rpc))
        ++owner.generation // Ignore any earlier model.list still in progress.
        const oldTime = liveCatalogTime || snapshotDate || ''
        modelRefreshPending.current = true
        setBusy('models:refresh'); setCatalogNotice(null)
        try {
          const value = validateChannelResult('model.refresh', await rpc('model.refresh', { provider: channel.id }, 90_000))
          if (!current()) return
          if (value.provider !== channel.id) throw Object.assign(new Error('wrong provider'), { code: 'INVALID_CHANNEL_RESPONSE' })
          ++owner.generation
          setModels(value.models)
          setModelCatalog({ provider: channel.id, value: value.catalog, canRefresh: true })
          setReadErrors(previous => ({ ...previous, models: '' }))
          const newTime = value.catalog.refreshedAt === undefined ? '' : new Date(value.catalog.refreshedAt).toLocaleString()
          setCatalogNotice({ ok: true, text: t('chan.model.refreshed').replace('{time}', newTime) })
          onChanged()
        } catch (error) {
          if (!current()) return
          const reason = error?.code === 'INVALID_CHANNEL_RESPONSE' ? t('chan.invalidResponse') : String(error?.message ?? error)
          setModelCatalog(previous => previous?.provider === channel.id && previous.value?.source === 'live'
            && previous.value.cached !== true
            ? { ...previous, value: { ...previous.value, cached: true } } : previous)
          setCatalogNotice({ ok: false, text: oldTime
            ? t('chan.model.refreshKept').replace('{time}', oldTime).replace('{reason}', reason)
            : t('chan.model.refreshKeptNoTime').replace('{reason}', reason) })
        } finally {
          modelRefreshPending.current = false
          setBusy('')
        }
      }
      const checkinState = checkin?.provider === channel.id && ['confirmed', 'partial', 'not-checked-in'].includes(checkin?.state) ? checkin.state : 'unknown'
      const checkinLabel = checkinStateLabel(checkinState, t)
      const checkinDetail = checkin?.provider === channel.id && checkin?.accounts
        ? t('chan.checkin.detail')
            .replace('{confirmed}', String(checkin.accounts.confirmed))
            .replace('{total}', String(checkin.accounts.total))
            .replace('{unknown}', String(checkin.accounts.unknown))
        : checkinLabel

      const card = h('article', {
        className: `wbd_chan ${compact ? 'compact' : 'wbd_glass'}${status?.closed === true ? ' off' : ''}`,
        'data-state': chanState,
        'data-channel': channel.id,
        style: { '--chan-accent': channel.accent },
      },
        h('div', { className: 'wbd_chanhead' },
          h('span', { className: 'wbd_chanlogo', 'aria-hidden': 'true' },
            CHANNEL_ICONS[channel.id] !== undefined
              ? h('img', { src: CHANNEL_ICONS[channel.id], alt: '' })
              : display.name.slice(0, 2).toUpperCase()),
          h('span', { className: 'wbd_chanid' },
            h('b', null, display.name),
            h('span', null, display.org)),
          h('span', { className: 'wbd_chanstate' },
            h('span', { className: `wbd_dot ${connected ? 'ok' : status?.closed === true ? 'err' : ''}` }),
            stateText),
          // Channel-level off switch (#1160). The backend already implements
          // provider.setEnabled -- off disables every model AND every account,
          // on clears the blacklist and re-enables them -- but the page had no
          // control for it, so the only way to stop a channel was per-account.
          // Same Switch the auto-check-in row uses; status.closed is its state.
          h(Switch, {
            checked: status?.closed !== true,
            label: t('chan.providerSwitch'),
            disabled: busy !== '' || !rpc || status === undefined,
            onChange: () => void toggleProvider(),
          })),
        h('p', { className: 'wbd_note' }, display.note),
        snapshotDate ? h('p', { className: 'wbd_note', 'data-model-catalog': 'static-snapshot' },
          t('chan.model.snapshot').replace('{date}', snapshotDate)) : null,
        liveCatalog ? h('p', { className: 'wbd_note', 'data-model-catalog': cachedCatalog ? 'cached' : 'live' },
          cachedCatalog ? t('chan.model.cached').replace('{time}', liveCatalogTime)
            : t('chan.model.live').replace('{time}', liveCatalogTime)) : null,
        h('div', { className: 'wbd_chanmeta' },
          h('span', null, `${t('chan.meta.accounts')} `, h('b', null, `${enabledCount}/${accountsCount}`)),
          h('span', null, `${t('chan.meta.models')} `, h('b', null, modelsTotal === 0 ? '—' : `${modelsTotal - modelsOff}/${modelsTotal}`)),
          supportsCheckinStatus(channel.id) ? h('span', {
            className: `wbd_tagpill wbd_checkin${checkinState === 'confirmed' ? ' free' : ''}`,
            'data-checkin-state': checkinState,
            role: 'status',
            title: checkinDetail,
          }, `${t('chan.checkin.label')} `, h('b', null, checkinLabel)) : null,
          creditCapability ? h('span', { className: 'wbd_creditsummary' },
            h('span', { className: 'wbd_credittotal' },
              `${balanceLabel} `,
              h('b', null, balanceLoading ? '…' : balancesKnown
                ? creditCapability.quota ? t('chan.credits.loaded').replace('{count}', String((balances ?? []).filter(row => Number.isFinite(row.balance?.total)).length)) : balanceText(balancesTotal, creditCapability, t.locale, fullBalances)
                : balances === undefined ? '…' : '—')),
            !creditCapability.quota && creditCapability.unit !== 'dollars' ? h('button', {
              type: 'button', className: 'wbd_minibtn', disabled: busy !== '', 'aria-pressed': fullBalances, onClick: toggleFullBalances,
            }, t('chan.credits.full')) : null) : null),
        balanceError !== '' ? h('div', { className: 'wbd_balanceerror', role: 'alert' },
          h('span', null, t('chan.credits.failed').replace('{reason}', balanceError)),
          h('button', { type: 'button', className: 'wbd_btn ghost', disabled: balanceLoading || busy !== '' || !rpc, onClick: () => void loadBalances(true) }, t('retry'))) : null,
        compact ? h('div', { className: 'wbd_directoryactions' },
          h('span', { className: 'wbd_id' }, channel.id),
          h('button', {
            type: 'button', className: `wbd_btn ${accountsCount > 0 || expanded ? 'ghost' : 'primary'}`,
            disabled: !rpc || busy !== '', 'aria-expanded': expanded,
            'aria-controls': `wbd-channel-${channel.id}`,
            onClick: () => {
              if (expanded) { setExpanded(false); return }
              setExpanded(true)
              if (accountsCount > 0) { if (open !== 'accounts') void toggle('accounts') }
              else void startLogin()
            },
          }, expanded ? t('chan.collapse') : accountsCount > 0 ? t('chan.manage') : t('chan.connect'))) : null,
        !compact || expanded ? h('div', {
          className: compact ? 'wbd_directorydetail' : undefined, id: `wbd-channel-${channel.id}`,
        },
        h('div', { className: 'wbd_chanacts' },
          h('button', { type: 'button', className: 'wbd_btn', disabled: busy !== '' || !rpc, 'aria-busy': busy === 'add' ? 'true' : undefined, onClick: startLogin }, busy === 'add' ? '…' : t('chan.act.add')),
          // The same operation as the header Switch, also offered as a button
          // for the closed state, where the card body is the only place users
          // look for "turn it back on".
          status?.closed === true ? h('button', {
            type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc, 'aria-busy': busy === 'provider' ? 'true' : undefined,
            onClick: () => void toggleProvider(),
          }, busy === 'provider' ? '…' : t('chan.act.providerOn')) : null,
          accountsCount > 0 ? h('button', {
            type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc, 'aria-busy': busy === 'refreshAll' ? 'true' : undefined,
            onClick: () => accountAction('refreshAll', '', async () => {
              for (const row of accounts ?? await rpc('account.list', { provider: channel.id }).then(value => validateChannelResult('account.list', value).accounts)) {
                try { await rpc('account.refresh', { accountId: row.id }, 90_000) } catch (error) { onError(channel, error) }
              }
              onChanged(); await loadAccounts(); void loadBalances(true)
            }),
          }, busy === 'refreshAll' ? '…' : t('chan.act.refresh')) : null,
          creditCapability ? h('button', {
            type: 'button', className: 'wbd_btn ghost', disabled: balanceLoading || busy !== '' || !rpc,
            'aria-busy': balanceLoading ? 'true' : undefined, onClick: () => void loadBalances(true),
          }, balanceLoading ? t('chan.credits.loading') : t('chan.credits.refresh')) : null,
          creditCapability?.claim ? h('button', {
            type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc, 'aria-busy': busy === 'claim' ? 'true' : undefined,
            onClick: claim,
          }, busy === 'claim' ? '…' : t('chan.act.claim')) : null,
          h('button', { type: 'button', className: 'wbd_foldtoggle', disabled: !rpc, 'data-open': open === 'accounts' ? 'true' : 'false', onClick: () => void toggle('accounts') },
            h('svg', { viewBox: '0 0 12 12', 'aria-hidden': 'true' }, h('path', { d: 'M3 1.5l6 4.5-6 4.5z' })),
            t('chan.fold.accounts'), accounts === undefined ? null : ` (${accounts.length})`),
          h('button', { type: 'button', className: 'wbd_foldtoggle', disabled: !rpc, 'data-open': open === 'models' ? 'true' : 'false', onClick: () => void toggle('models') },
            h('svg', { viewBox: '0 0 12 12', 'aria-hidden': 'true' }, h('path', { d: 'M3 1.5l6 4.5-6 4.5z' })),
            t('chan.fold.models'), models === undefined || readErrors.models ? null : ` (${modelsTotal})`)),
        notice !== '' ? h('p', { className: 'wbd_note' }, notice) : null,
        ...Object.entries(readErrors).filter(([, reason]) => reason).map(([key, reason]) => h('div', { key, className: 'wbd_callout wbd_error', role: 'alert' },
          h('span', null, t('chan.error').replace('{reason}', reason)),
          h('button', { type: 'button', className: 'wbd_btn ghost', disabled: !rpc || busy !== '', onClick: () => void ({ accounts: loadAccounts, models: loadModels, credits: loadCredits })[key]() }, t('retry')))),
        balanceError === '' && balanceFailures > 0 ? h('p', { className: 'wbd_balanceerror', role: 'status' },
            t('chan.credits.partial').replace('{count}', String(balanceFailures))) : null,
        open === 'accounts' ? h('div', { className: 'wbd_chanfold' },
          accounts === undefined ? h('div', { className: 'wbd_skel', style: { minHeight: 44 } })
            : accounts.length === 0 ? readErrors.accounts ? null : h('p', { className: 'wbd_note' }, t('chan.noAccount'))
              : h('div', { className: 'wbd_acctlist' }, accounts.map((row, index) => {
                const credit = creditFor(row.id)
                const pending = row.refreshable !== true && !Number.isFinite(row.expiresAt)
                // 账号顺序就是自动选号与限流换号的候选优先级（见 account-pool.ts 的
                // reorderAccounts）。面板给一对上/下按钮把这件事暴露出来：后端
                // account.reorder 早就实现了，只是一直没有入口。
                const moveAccount = to => accountAction(`move:${row.id}`, row.id, async () => {
                  const ids = accounts.map(account => account.id)
                  const from = ids.indexOf(row.id)
                  if (from < 0 || to < 0 || to >= ids.length || to === from) return
                  ids.splice(to, 0, ids.splice(from, 1)[0])
                  await rpc('account.reorder', { provider: channel.id, orderedIds: ids })
                  onChanged()
                  await loadAccounts()
                })
                return h('div', { className: 'wbd_acct' + (pending ? ' pending' : ''), key: row.id },
                  h('span', { className: 'wbd_acctname', title: row.nickname ?? row.id }, row.nickname ?? row.id),
                  h('span', { className: 'wbd_acctmeta' }, row.enabled === false ? t('chan.disabled') : t('chan.enabled'), ' · ', expiryText(row, t)),
                  credit?.todayCheckedIn === true && Number.isFinite(credit.todayCredit) ? h('span', { className: 'wbd_creditbadge' },
                    t('chan.credit.today').replace('{credit}', String(credit.todayCredit))) : null,
                  (() => {
                    const balance = balanceOf(row.id)
                    if (!creditCapability) return null
                    if (balanceLoading) return h('span', { className: 'wbd_note' }, t('chan.credits.loading'))
                    const result = (balances ?? []).find(entry => entry.accountId === row.id)
                    if (balance === null || !Number.isFinite(balance.total)) return h('span', { className: 'wbd_balanceerror' },
                      balanceError ? t('chan.credits.failed').replace('{reason}', balanceError)
                        : result?.error || t('chan.credits.unavailable'))
                    const reading = creditCapability.quota
                      ? (balance.packages ?? []).map(pkg => `${pkg.name} ${pkg.remaining}%`).join(' · ') || '—'
                      : balanceText(balance.total, creditCapability, t.locale, fullBalances)
                    return h('span', { className: 'wbd_creditbadge strong', title: balanceLabel },
                      `${balanceLabel} ${reading}`)
                  })(),
                  h('span', { className: 'wbd_acctacts' },
                    index > 0 ? h('button', {
                      type: 'button', className: 'wbd_minibtn',
                      disabled: busy !== '' || !rpc, title: t('chan.act.moveUpHint'),
                      'aria-label': t('chan.act.moveUpHint'),
                      onClick: () => void moveAccount(index - 1),
                    }, t('chan.act.moveUp')) : null,
                    index < accounts.length - 1 ? h('button', {
                      type: 'button', className: 'wbd_minibtn',
                      disabled: busy !== '' || !rpc, title: t('chan.act.moveDownHint'),
                      'aria-label': t('chan.act.moveDownHint'),
                      onClick: () => void moveAccount(index + 1),
                    }, t('chan.act.moveDown')) : null,
                    h('button', {
                      type: 'button', className: 'wbd_minibtn', disabled: busy !== '' || !rpc,
                      onClick: () => accountAction('test:' + row.id, row.id, async () => {
                        const value = await rpc('account.test', { accountId: row.id }, 90_000)
                        // The RPC envelope is `ok: true` here even when the probe
                        // failed — `account.test` reports the outcome *inside*
                        // `value`, so a failed probe lands on this branch with its
                        // reason in `value.message`. Reading `value.error` (which
                        // the server never sets) printed an empty reason: the
                        // user saw "测试失败：" and nothing else (#681).
                        setNotice(value?.ok === false
                          ? t('chan.test.failed').replace('{reason}', value?.error ?? value?.message ?? '')
                          : t('chan.test.ok').replace('{ms}', String(value?.ms ?? value?.latencyMs ?? '—')))
                      }),
                    }, t('chan.act.test')),
                    h('button', {
                      type: 'button', className: 'wbd_minibtn', disabled: busy !== '' || !rpc,
                      onClick: () => accountAction('refresh:' + row.id, row.id, async () => {
                        await rpc('account.refresh', { accountId: row.id }, 90_000)
                        onChanged(); await loadAccounts(); void loadBalances(true)
                      }),
                    }, t('chan.act.refresh')),
                    h('button', {
                      type: 'button', className: 'wbd_minibtn', disabled: busy !== '' || !rpc,
                      onClick: () => accountAction('toggle:' + row.id, row.id, async () => {
                        await rpc('account.update', { accountId: row.id, patch: { enabled: row.enabled === false } })
                        onChanged(); await loadAccounts()
                      }),
                    }, row.enabled === false ? t('chan.act.enable') : t('chan.act.disable')),
                    h('button', {
                      type: 'button', className: 'wbd_minibtn danger', disabled: busy !== '' || !rpc,
                      onClick: () => void removeAccount(row.id),
                    }, t('chan.act.delete'))))
              }))) : null,
        open === 'models' ? h('div', { className: 'wbd_chanfold' },
          snapshotDate && !canRefresh ? h('p', { className: 'wbd_note', role: 'status' }, t('chan.model.refreshUnavailable'))
            : liveCatalog ? h('p', { className: 'wbd_note', role: 'status', 'data-model-catalog': cachedCatalog ? 'cached' : 'live' },
              cachedCatalog ? t('chan.model.cachedNote') : t('chan.model.liveNote'))
              : null,
          catalogNotice ? h('p', { className: 'wbd_note', role: catalogNotice.ok ? 'status' : 'alert', 'data-model-refresh': catalogNotice.ok ? 'ok' : 'kept' }, catalogNotice.text) : null,
          canRefresh ? h('p', { className: 'wbd_note', 'data-model-refresh-guide': 'true' }, t('chan.model.refreshGuide')) : null,
          models === undefined ? h('div', { className: 'wbd_skel', style: { minHeight: 44 } })
            : h(Fragment, null,
                h('div', { className: 'wbd_row' },
                  models.length > 0 ? h('span', { className: 'wbd_note' }, t('chan.model.enabledCount')
                    .replace('{enabled}', String(modelsTotal - modelsOff))
                    .replace('{total}', String(modelsTotal))) : null,
                  canRefresh ? h('button', {
                    type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc,
                    title: t('chan.model.refreshHint'), 'aria-busy': busy === 'models:refresh' ? 'true' : undefined,
                    onClick: () => void refreshModels(),
                  }, busy === 'models:refresh' ? t('chan.model.refreshing') : t('chan.model.refresh')) : null,
                  models.length > 0 ? h('button', {
                    type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc,
                    title: t('chan.model.allScope'), 'aria-busy': busy === 'models:show' ? 'true' : undefined,
                    onClick: () => void setAllModels(false),
                  }, t('chan.model.enableAll')) : null,
                  models.length > 0 ? h('button', {
                    type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc,
                    title: t('chan.model.allScope'), 'aria-busy': busy === 'models:hide' ? 'true' : undefined,
                    onClick: () => void setAllModels(true),
                  }, t('chan.model.disableAll')) : null,
                  models.length > 0 && paidModelIds.length > 0 ? h('button', {
                    type: 'button', className: 'wbd_btn ghost', disabled: busy !== '' || !rpc,
                    title: t('chan.model.freeOnlyHint'), 'aria-busy': busy === 'models:free' ? 'true' : undefined,
                    onClick: () => void showFreeOnly(),
                  }, t('chan.model.freeOnly')) : null),
                models.length === 0 ? h('p', { className: 'wbd_note' }, '—') : renderModels(models),
                history.length ? h('details', { className: 'wbd_note' },
                  h('summary', null, t('chan.model.history').replace('{count}', String(history.length))),
                  h('p', null, t('chan.model.historyHint')), renderModels(history)) : null
              )) : null) : null)

      function renderModels(rows) {
        return h('div', { className: 'wbd_modellist' }, rows.map(model => h('div', {
                className: 'wbd_modelrow' + (model.disabled === true ? ' off' : ''),
                key: model.id,
              },
                h('span', { className: 'wbd_id', title: model.id }, model.historical ? model.id : snapshotDate
                  ? t('chan.model.snapshotPrice').replace('{name}', model.name ?? model.id)
                  : liveCatalog
                    ? (cachedCatalog
                      ? t('chan.model.cachedPrice').replace('{name}', model.name ?? model.id)
                      : t('chan.model.livePrice').replace('{name}', model.name ?? model.id))
                    : model.name ?? model.id),
                model.isFree === true && !snapshotDate ? h('span', { className: 'wbd_tagpill free' }, t('chan.model.free')) : null,
                model.dead === true ? h('span', { className: 'wbd_tagpill dead' }, t('chan.model.dead')) : null,
                model.disabled === true ? h('span', { className: 'wbd_tagpill' }, t('chan.model.hidden')) : null,
                h('button', {
                  type: 'button', className: 'wbd_minibtn', disabled: busy !== '' || !rpc,
                  onClick: () => accountAction('model:' + model.id, '', async () => {
                    if (model.dead === true) await rpc('model.clearDead', { provider: channel.id, modelId: model.id })
                    else await rpc('model.setDisabled', { provider: channel.id, modelId: model.id, disabled: model.disabled !== true })
                    await loadModels(); onChanged()
                  }),
                }, model.dead === true ? t('chan.model.restore') : model.historical ? t('chan.model.unhideHistory')
                  : model.disabled === true ? t('chan.model.on') : t('chan.model.off')))))
      }

      const modal = login === null ? null : h('div', { className: 'wbd_scrim' },
        h('div', { className: 'wbd_modal', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('chan.login.title').replace('{name}', display.name) },
          h('div', { className: 'wbd_modalhead' }, t('chan.login.title').replace('{name}', display.name)),
          h('div', { className: 'wbd_modalbody wbd_loginbody' },
            h('div', { className: 'wbd_loginstep' }, h('b', null, '1'), h('span', null, t('chan.login.step1'))),
            h('div', { className: 'wbd_loginstep' }, h('b', null, '2'), h('span', null, t('chan.login.step2'))),
            login.url === '' ? null : h('code', { className: 'wbd_mono', style: { wordBreak: 'break-all', whiteSpace: 'pre-wrap' } }, login.url),
            h('p', { role: 'status', className: pollUnreadable ? undefined : 'wbd_note wbd_scanline' },
              pollUnreadable ? t('chan.login.statusUnavailable') : t('chan.login.waiting'))),
          h('div', { className: 'wbd_modalfoot' },
            login.url === '' ? null : h('a', { className: 'wbd_btn primary', href: login.url, target: '_blank', rel: 'noreferrer noopener' }, t('chan.login.open')),
            h('button', { type: 'button', className: 'wbd_btn ghost', onClick: () => cancelLogin() }, t('chan.login.cancel')))))

      return h(Fragment, null, card, modal)
    }

    const CHANNEL_BACKUP_MAX_BYTES = 8 * 1024 * 1024

    function ChannelBackupTools({ t, rpc, enabled, onChanged }) {
      const [busy, setBusy] = useState('')
      const [notice, setNotice] = useState(null)
      const input = useRef(null)
      const pending = useRef(null)
      const downloads = useRef(new Map())
      useEffect(() => {
        setBusy(''); setNotice(null)
        return () => {
          if (pending.current) pending.current.cancelled = true
          pending.current = null
          for (const [url, timer] of downloads.current) { clearTimeout(timer); URL.revokeObjectURL(url) }
          downloads.current.clear()
        }
      }, [rpc])
      // Guard before React's next render as well as while buttons are disabled.
      // Payloads stay local to the operation; only fixed copy and counts reach UI.
      const run = async (kind, action) => {
        if (!enabled || !rpc || pending.current) return
        const request = { transport: channelTransport(rpc), cancelled: false }
        const current = () => pending.current === request && !request.cancelled
          && sameChannelTransport(request.transport, channelTransport(rpc))
        pending.current = request
        setBusy(kind); setNotice(null)
        const report = (key, values = {}, error = false) => {
          if (current()) setNotice({ key, values, error })
        }
        try { await action({ current, report }) }
        catch { report(`chan.backup.${kind}Failed`, {}, true) }
        finally {
          if (pending.current === request) {
            pending.current = null
            if (!request.cancelled) setBusy('')
          }
        }
      }
      const exportFile = () => run('export', async ({ current, report }) => {
        const value = await rpc('backup.export', {})
        if (!current()) return
        if (!value?.payload || typeof value.payload !== 'object') throw new Error('invalid-backup-response')
        const blob = new Blob([JSON.stringify(value.payload, null, 2)], { type: 'application/json' })
        if (blob.size > CHANNEL_BACKUP_MAX_BYTES) { report('chan.backup.tooBig', {}, true); return }
        const url = URL.createObjectURL(blob)
        try {
          const link = document.createElement('a')
          link.href = url
          link.download = `wbd-channels-${new Date().toISOString().slice(0, 10)}.json`
          link.click()
          const timer = setTimeout(() => { URL.revokeObjectURL(url); downloads.current.delete(url) }, 60_000)
          downloads.current.set(url, timer)
        } catch (error) { URL.revokeObjectURL(url); throw error }
        report('chan.backup.exported', { warnings: Array.isArray(value.warnings) ? value.warnings.length : 0 })
      })
      const importFile = event => {
        const selected = event.target.files?.[0]
        event.target.value = ''
        if (!selected) return
        return run('import', async ({ current, report }) => {
          if (selected.size > CHANNEL_BACKUP_MAX_BYTES) { report('chan.backup.tooBig', {}, true); return }
          let payload
          try { payload = JSON.parse(await selected.text()) }
          catch { report('chan.backup.invalidJson', {}, true); return }
          if (!current() || !window.confirm(t('chan.backup.confirm'))) return
          const value = await rpc('backup.import', { payload })
          if (!current()) return
          const count = value => Number.isInteger(value) && value >= 0 ? value : 0
          report('chan.backup.imported', {
            accounts: count(value?.accountsImported), credentials: count(value?.credentialsImported),
            expired: count(value?.expiredAccounts), missing: count(value?.missingCredentials),
            skipped: Array.isArray(value?.skipped) ? value.skipped.length : 0,
          })
          onChanged()
        })
      }
      const message = notice ? Object.entries(notice.values).reduce((text, [key, value]) => text.replace(`{${key}}`, String(value)), t(notice.key)) : ''
      const warning = notice?.key === 'chan.backup.exported' && notice.values.warnings > 0
        ? t('chan.backup.exportWarnings').replace('{count}', String(notice.values.warnings))
        : notice?.key === 'chan.backup.imported' && (notice.values.expired + notice.values.missing + notice.values.skipped) > 0
          ? Object.entries(notice.values).reduce((text, [key, value]) => text.replace(`{${key}}`, String(value)), t('chan.backup.importWarnings')) : ''
      return h('section', { className: 'wbd_wb_backup', 'aria-label': t('chan.backup.title') },
        h('div', { className: 'wbd_row' },
          h('button', {
            type: 'button', className: 'wbd_btn ghost', disabled: !enabled || busy !== '',
            'aria-busy': busy === 'export' ? 'true' : undefined, 'aria-describedby': 'wbd-channel-backup-note', onClick: exportFile,
          }, t('chan.backup.export')),
          h('button', {
            type: 'button', className: 'wbd_btn ghost', disabled: !enabled || busy !== '',
            'aria-busy': busy === 'import' ? 'true' : undefined, 'aria-describedby': 'wbd-channel-backup-note',
            onClick: () => { if (enabled && !pending.current) input.current?.click() },
          }, t('chan.backup.import')),
          h('input', { ref: input, type: 'file', hidden: true, disabled: !enabled || busy !== '', accept: '.json,application/json', onChange: importFile })),
        h('p', { className: 'wbd_note', id: 'wbd-channel-backup-note' }, t('chan.backup.note')),
        notice ? h('p', { className: 'wbd_note', role: notice.error ? 'alert' : 'status' }, message, warning ? ` ${warning}` : '') : null)
    }

    function RateLimitSpreadControls({ t, rpc, enabled }) {
      const [config, setConfig] = useState(null)
      const [saving, setSaving] = useState(false)
      const [failed, setFailed] = useState(false)
      const owner = useRef(null)
      const valid = data => typeof data?.delay === 'boolean' && typeof data?.rotation === 'boolean'
      useEffect(() => {
        const current = { rpc, pending: false }
        owner.current = current
        setFailed(false); setSaving(false); setConfig(null)
        if (enabled && rpc) {
          void rpc('rateLimit.spread', {}, 30_000).then(value => {
            if (owner.current === current && valid(value?.rateLimitSpread)) setConfig(value.rateLimitSpread)
          }).catch(() => { /* Older packs do not expose these controls. */ })
        }
        return () => { if (owner.current === current) owner.current = null }
      }, [enabled, rpc])
      if (!enabled || !config || owner.current?.rpc !== rpc) return null
      const toggle = async key => {
        const current = owner.current
        if (!current || current.rpc !== rpc || current.pending) return
        current.pending = true
        setSaving(true); setFailed(false)
        try {
          const value = await rpc('rateLimit.spread', { [key]: !config[key] }, 60_000)
          if (owner.current !== current) return
          if (!valid(value?.rateLimitSpread)) throw new Error('invalid spread response')
          setConfig(value.rateLimitSpread)
        } catch {
          if (owner.current === current) setFailed(true)
        } finally {
          current.pending = false
          if (owner.current === current) setSaving(false)
        }
      }
      return h('div', { className: 'wbd_wb_spread', 'data-rate-limit-spread': '', 'aria-busy': saving },
        h('div', { className: 'wbd_wb_toggleline', title: t('chan.spread.delayHint') },
          h(Switch, { checked: config.delay, disabled: saving, label: t('chan.spread.delay'), onChange: () => toggle('delay') })),
        h('div', { className: 'wbd_wb_toggleline', title: t('chan.spread.rotationHint') },
          h(Switch, { checked: config.rotation, disabled: saving, label: t('chan.spread.rotation'), onChange: () => toggle('rotation') })),
        failed ? h('span', { className: 'wbd_note', role: 'alert' }, t('chan.spread.saveFailed')) : null)
    }

    function ChannelsPage(props) {
      const { t, ctx, summary, embedded = false, art = null } = props
      const { available, rpc } = useChannelRpc(ctx)
      // The pack runs a daily auto check-in engine across the credit channels;
      // this page is where it is switched and watched (usage.autoCheckin).
      const [auto, setAuto] = useState(undefined)
      const loadAuto = useCallback(async () => {
        if (!available) return
        try { const value = await rpc('usage.autoCheckin', {}, 30_000); setAuto(value?.autoCheckin ?? null) } catch { setAuto(null) }
      }, [available, rpc])
      useEffect(() => { void loadAuto() }, [loadAuto])
      const toggleAuto = async () => {
        try { const value = await rpc('usage.autoCheckin', { enabled: auto?.enabled !== true }, 60_000); setAuto(value?.autoCheckin ?? null) } catch { /* the status refresh tells */ }
      }
      const [statuses, setStatuses] = useState(undefined)
      const [error, setError] = useState('')
      const pack = summary?.channels ?? { state: 'pending', error: '' }
      // The pack is what answers this page's RPC, so *the RPC answering* is the
      // readiness signal — the summary's `channels` bit can be a step behind:
      // it is read when the page mounts, while the pack's dynamic import may
      // still be in flight, and a page that trusted it would show an empty grid
      // for as long as that stale read lasted. The summary state is then only
      // the failure *reason* when the probes never come back.
      const [ready, setReady] = useState(pack.state === 'ready')

      const statusGeneration = useRef(0)
      const statusRetry = useRef(null)
      const statusRequest = useRef(0)
      const statusApplied = useRef(0)
      const loadStatus = useCallback(async (attempt = 0, generation = statusGeneration.current) => {
        if (attempt === 0) { clearTimeout(statusRetry.current); statusRetry.current = null }
        if (!available) return
        const request = ++statusRequest.current
        const transport = channelTransport(rpc)
        const current = () => generation === statusGeneration.current && request >= statusApplied.current
          && sameChannelTransport(transport, channelTransport(rpc))
        try {
          const value = validateChannelResult('provider.status', await rpc('provider.status', { providers: CHANNEL_PROVIDERS.map(row => row.id) }))
          if (!current()) return
          statusApplied.current = request
          setStatuses(value.statuses)
          setReady(true)
          setError('')
        } catch (err) {
          if (!current()) return
          // The pack imports asynchronously on a cold start; retry a bounded
          // few times before believing the failure and surfacing the reason.
          if (attempt < 4 && err?.code !== 'INVALID_CHANNEL_RESPONSE') {
            clearTimeout(statusRetry.current)
            statusRetry.current = setTimeout(() => { if (current()) void loadStatus(attempt + 1, generation) }, 4000)
            return
          }
          statusApplied.current = request
          setError(channelFailure(err, t))
        }
      }, [available, rpc, t])

      useEffect(() => {
        void loadStatus()
        return () => { statusGeneration.current++; clearTimeout(statusRetry.current); statusRetry.current = null }
      }, [loadStatus])
      // A second poll loop, slow: the pack pushes nothing for accounts changed
      // in another window, and a stale count on this page is the kind of quiet
      // wrongness that reads as a bug. Local actions refresh immediately.
      useEffect(() => {
        if (!available) return undefined
        const timer = setInterval(() => { void loadStatus() }, 45_000)
        return () => clearInterval(timer)
      }, [available, loadStatus])

      const onChanged = useCallback(() => {
        void loadStatus()
        try { window.dispatchEvent(new CustomEvent('wbd:channels')) } catch { /* no window */ }
      }, [loadStatus])

      const onError = useCallback((channel, err) => {
        const reason = channelFailure(err, t)
        showToast({ title: t('chan.error').replace('{reason}', reason).slice(0, 120), body: channelDisplay(channel, t).name, tone: 'warn' })
      }, [t])

      const stateOf = channel => !available ? 'disconnected' : statuses?.[channel.id]?.closed === true ? 'closed'
        : (statuses?.[channel.id]?.accounts?.enabled ?? 0) > 0 ? 'connected' : 'disconnected'
      const connected = CHANNEL_PROVIDERS.filter(row => stateOf(row) === 'connected').length
      // Keep the fixed presentation order (domestic first, international second).
      // A channel with every account/model switched off is still a normal state;
      // it must not be sorted below an active channel.
      const rows = [...CHANNEL_PROVIDERS]
      const failed = !ready && pack.state === 'failed'

      const statusPills = h('div', { className: 'wbd_pills wbd_wb_pills' },
        h(EffectBadge, { t, kind: 'live' }),
        h(Pill, { strong: true, tone: ready ? 'ok' : failed ? 'err' : 'warn' },
          ready ? `${connected}/${CHANNEL_PROVIDERS.length} ${t('chan.state.on')}` : t('chan.state.off')),
        h(Pill, null, `${t('chan.meta.accounts')} ${statuses === undefined ? '—' : CHANNEL_PROVIDERS.reduce((sum, row) => sum + (statuses[row.id]?.accounts?.enabled ?? 0), 0)}`))

      const backupTools = h(ChannelBackupTools, { t, rpc, enabled: available && ready, onChanged })

      return h('div', { className: embedded ? 'wbd_channels_embed' : 'wbd_page' },
        h('header', { className: `wbd_directoryhero${art ? ' wbd_directoryhero_art' : ''}` },
          h('div', { className: 'wbd_wb_top' },
            h('div', { className: 'wbd_wb_intro' },
              h('div', { className: 'wbd_pagetitle' },
                h('h2', null, t('chan.title')),
                h('p', { className: 'wbd_pagesub' }, t('chan.sub'))),
              h('div', { className: 'wbd_wb_controls' },
                auto == null ? null : h('div', { className: 'wbd_wb_control' },
                  h('div', { className: 'wbd_wb_toggleline' },
                    h(Switch, { checked: auto.enabled === true, label: t('chan.auto.title'), onChange: () => void toggleAuto() }),
                    h(Pill, { tone: auto.running === true ? 'warn' : auto.ranToday === true ? 'ok' : '' },
                      auto.running === true ? t('chan.auto.running') : auto.ranToday === true ? t('chan.auto.ran') : t('chan.auto.off')))),
                h(RateLimitSpreadControls, { t, rpc, enabled: available && ready }))),
            art
              ? h('div', { className: 'wbd_wb_visual' },
                  h('div', { className: 'wbd_chan_art', 'aria-hidden': 'true' }, art),
                  statusPills)
              : statusPills),
          typeof auto?.lastResult === 'string' && auto.lastResult !== '' ? h('span', { className: 'wbd_note wbd_wb_autonote', title: auto.lastResult }, t('chan.auto.last').replace('{result}', auto.lastResult.length > 60 ? `${auto.lastResult.slice(0, 60)}…` : auto.lastResult)) : null,
          ),
        failed ? h('div', { className: 'wbd_callout wbd_error' },
          h('div', null, t('chan.pack.failed').replace('{reason}', pack.error ?? ''), h('div', { className: 'wbd_note' }, t('chan.pack.hint')))) : null,
        !available ? h('div', { className: 'wbd_callout' }, h('div', null, t('chan.rpc.unavailable'))) : null,
        h('div', { className: 'wbd_wb_directory' }, rows.map(channel => h('div', { className: 'wbd_wb_col', key: channel.id },
          h(ChannelCard, {
            channel,
            status: available ? statuses?.[channel.id] : undefined,
            rpc: available && ready ? rpc : null,
            compact: true,
            pending: available && statuses === undefined && !failed && error === '',
            t,
            onError,
            onChanged,
          }),
          channel.id === 'wb-workbuddy' ? h('div', { className: 'wbd_wb_under' }, backupTools) : null))),
        error !== '' && !failed ? h('div', { className: 'wbd_callout wbd_error', role: 'alert' },
          h('span', null, t('chan.error').replace('{reason}', error)),
          h('button', { type: 'button', className: 'wbd_btn ghost', onClick: () => void loadStatus() }, t('retry'))) : null)
    }

    // ── 数据看板 / 运行日志 / 网关设置 ────────────────────────────────────────
    // The absorbed pack keeps a per-request token ledger (channel → provider →
    // account → model trees, plus a ring of individual requests). These three
    // pages are its reading surface, modelled on the standalone gateway
    // consoles users already know: KPI cards, an account pivot, a model
    // performance table, a paginated request log and the gateway's switches.
    const LEDGER_EMPTY = () => ({ requests: 0, reportedRequests: 0, inputTokens: 0, outputTokens: 0, cacheReadTokens: 0, cacheWriteTokens: 0, reasoningTokens: 0, errors: 0 })

    /** Weighted merge of tree rows: averages are re-weighted by request count
     *  so a cross-day or cross-account merge never pretends a heavy day and a
     *  light day average to their mean. */
    function mergeLedgerRows(rows) {
      const out = LEDGER_EMPTY()
      let ttftSum = 0; let ttftN = 0; let tpsSum = 0; let tpsN = 0
      for (const row of rows) {
        out.requests += row.requests ?? 0
        out.reportedRequests += row.reportedRequests ?? 0
        out.inputTokens += row.inputTokens ?? 0
        out.outputTokens += row.outputTokens ?? 0
        out.cacheReadTokens += row.cacheReadTokens ?? 0
        out.cacheWriteTokens += row.cacheWriteTokens ?? 0
        out.reasoningTokens += row.reasoningTokens ?? 0
        out.errors += row.errors ?? 0
        if (Number.isFinite(row.avgTtftMs) && (row.requests ?? 0) > 0) { ttftSum += row.avgTtftMs * row.requests; ttftN += row.requests }
        if (Number.isFinite(row.avgTps) && (row.requests ?? 0) > 0) { tpsSum += row.avgTps * row.requests; tpsN += row.requests }
      }
      out.avgTtftMs = ttftN > 0 ? Math.round(ttftSum / ttftN) : null
      out.avgTps = tpsN > 0 ? Math.round((tpsSum / tpsN) * 10) / 10 : null
      return out
    }

    /** Flatten the channel→provider→account tree into account rows. */
    function ledgerAccountRows(channels) {
      const rows = []
      for (const ch of channels ?? []) {
        for (const provider of ch.providers ?? []) {
          for (const account of provider.accounts ?? []) {
            rows.push({ channel: ch.channel, provider: provider.provider, accountId: account.accountId, ...mergeLedgerRows([account.totals ?? {}]), models: account.models ?? [] })
          }
        }
      }
      return rows
    }

    /** Aggregate the same tree into per-model rows (across accounts). */
    function ledgerModelRows(channels) {
      const map = new Map()
      for (const ch of channels ?? []) {
        for (const provider of ch.providers ?? []) {
          for (const account of provider.accounts ?? []) {
            for (const model of account.models ?? []) {
              const key = model.model
              const row = map.get(key) ?? { model: key, providers: new Set(), rows: [] }
              row.providers.add(provider.provider)
              row.rows.push(model)
              map.set(key, row)
            }
          }
        }
      }
      return [...map.values()].map(row => ({ model: row.model, providers: [...row.providers], ...mergeLedgerRows(row.rows) }))
    }

    /** Flatten history days into one merged tree (the 全部历史 view). */
    function mergedHistoryChannels(days) {
      const map = new Map()
      for (const day of days ?? []) {
        for (const ch of day.channels ?? []) {
          const slot = map.get(ch.channel) ?? { channel: ch.channel, providers: [] }
          for (const provider of ch.providers ?? []) {
            let pslot = slot.providers.find(row => row.provider === provider.provider)
            if (pslot === undefined) { pslot = { provider: provider.provider, accounts: [] }; slot.providers.push(pslot) }
            for (const account of provider.accounts ?? []) {
              let aslot = pslot.accounts.find(row => row.accountId === account.accountId)
              if (aslot === undefined) { aslot = { accountId: account.accountId, models: [] }; pslot.accounts.push(aslot) }
              aslot.models.push(...(account.models ?? []))
            }
          }
          map.set(ch.channel, slot)
        }
      }
      // Re-aggregate the piled-up model lists into proper totals per account.
      for (const ch of map.values()) {
        for (const provider of ch.providers) {
          for (const account of provider.accounts) {
            const byModel = new Map()
            for (const model of account.models) {
              const row = byModel.get(model.model) ?? { model: model.model, rows: [] }
              row.rows.push(model); byModel.set(model.model, row)
            }
            account.models = [...byModel.values()].map(row => ({ model: row.model, ...mergeLedgerRows(row.rows) }))
            account.totals = mergeLedgerRows(account.models)
          }
        }
      }
      return [...map.values()]
    }

    function todayKey() {
      const now = new Date()
      return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
    }

    const fmtInt = value => Number.isFinite(value) ? value.toLocaleString() : '—'
    const fmtPct = (part, whole) => whole > 0 ? `${Math.round(100 * part / whole)}%` : '—'
    const fmtMs = value => Number.isFinite(value) && value > 0 ? `${value >= 1000 ? `${(value / 1000).toFixed(2)} s` : `${Math.round(value)} ms`}` : '—'
    const fmtTps = value => Number.isFinite(value) && value > 0 ? `${value.toFixed(1)} tok/s` : '—'

    function useLedger(props) {
      const { available, rpc } = useChannelRpc(props.ctx)
      const [state, setState] = useState({ status: 'loading', history: [], snapshot: null, error: '' })
      const load = useCallback(async () => {
        if (!available) { setState(current => ({ ...current, status: 'unavailable', error: 'no-connection' })); return }
        try {
          const [ledger, history] = await Promise.all([
            rpc('usage.tokenLedger', { limit: 400 }, 60_000),
            rpc('usage.tokenLedgerHistory', { sinceDays: 90 }, 60_000),
          ])
          setState({ status: 'ready', snapshot: ledger?.snapshot ?? null, history: history?.history ?? [], totals: history?.totals ?? null, error: '' })
        } catch (error) { setState(current => ({ ...current, status: 'error', error: String(error?.message ?? error) })) }
      }, [available, rpc])
      useEffect(() => { void load() }, [load])
      return { ...state, reload: load }
    }

    /** KPI cards: one reading per card, exactly like the gateway consoles. */
    function KpiCard(props) {
      const { label, value, sub, tone } = props
      return h('div', { className: `wbd_kpi wbd_glass${tone ? ` ${tone}` : ''}` },
        h('span', { className: 'wbd_kpilabel' }, label),
        h('b', { className: 'wbd_kpivalue' }, value),
        sub === undefined ? null : h('span', { className: 'wbd_kpisub' }, sub))
    }

    function LedgerPage(props) {
      const { t, ctx } = props
      const ledger = useLedger(props)
      const [scope, setScope] = useState('today')
      const loaded = ledger.status === 'ready'
      // 今日 = the pack's live snapshot (its in-memory day tree); 全部 = the
      // persisted day aggregation, merged back into one tree. The grand
      // cumulative number always reads the history total — even on 今日 —
      // because "累计" that resets at midnight is a lie.
      const channels = scope === 'today'
        ? (ledger.snapshot?.channels ?? [])
        : mergedHistoryChannels(ledger.history)
      const totals = scope === 'today'
        ? mergeLedgerRows([ledger.snapshot?.totals ?? {}])
        : mergeLedgerRows((ledger.history ?? []).map(day => day.totals ?? {}))
      const cumulative = ledger.totals ?? ledger.snapshot?.totals ?? {}
      const accounts = ledgerAccountRows(channels)
      const models = ledgerModelRows(channels).sort((a, b) => (b.inputTokens + b.outputTokens) - (a.inputTokens + a.outputTokens))
      // The pack's ring is already newest-first (`token-ledger.ts`: "最近明细
      // （最新在前）", built with `unshift`), so it is used as served. Reversing it
      // here put the oldest request at the top of the table — and, behind the log
      // page's pagination, the request the user just made on the last page.
      const entries = ledger.snapshot?.entries ?? []
      const tokenTotal = totals.inputTokens + totals.outputTokens
      const cacheBase = totals.inputTokens + totals.cacheReadTokens

      if (ledger.status === 'unavailable') {
        return h('div', { className: 'wbd_page' },
          h(PageHero, { title: t('dash.title'), sub: t('dash.sub') }),
          h('div', { className: 'wbd_callout' }, h('div', null, t('chan.rpc.unavailable'))))
      }
      return h('div', { className: 'wbd_page' },
        h(PageHero, { t, titleKey: 'dash.title', subKey: 'dash.sub' },
          h('div', { className: 'wbd_seg', role: 'tablist' },
            ['today', 'all'].map(key => h('button', {
              key, type: 'button', 'aria-pressed': scope === key ? 'true' : 'false',
              onClick: () => setScope(key),
            }, key === 'today' ? t('dash.today') : t('dash.all')))),
          h(Button, { onClick: () => void ledger.reload() }, t('dash.refresh'))),
        !loaded ? h('div', { className: 'wbd_chanwrap' }, [0, 1, 2].map(i => h('div', { className: 'wbd_skel', key: i, style: { minHeight: 120 } }))) : null,
        loaded ? h('div', { className: 'wbd_kpis' },
          h(KpiCard, { label: scope === 'today' ? t('dash.kpiToday') : t('dash.kpiScopeAll'), value: fmtInt(tokenTotal), sub: `${t('dash.input')} ${fmtInt(totals.inputTokens)} · ${t('dash.output')} ${fmtInt(totals.outputTokens)} · ${t('dash.reasoning')} ${fmtInt(totals.reasoningTokens)}` }),
          h(KpiCard, { label: t('dash.kpiCumulative'), value: fmtInt((cumulative.inputTokens ?? 0) + (cumulative.outputTokens ?? 0)), sub: `${t('dash.input')} ${fmtInt(cumulative.inputTokens)} · ${t('dash.output')} ${fmtInt(cumulative.outputTokens)} · ${t('dash.reasoning')} ${fmtInt(cumulative.reasoningTokens)}` }),
          h(KpiCard, { label: t('dash.kpiSpeed'), value: fmtTps(totals.avgTps), sub: `${t('dash.ttft')} ${fmtMs(totals.avgTtftMs)}` }),
          h(KpiCard, { label: t('dash.kpiCache'), value: fmtPct(totals.cacheReadTokens, cacheBase), sub: `${t('dash.cacheTokens')} ${fmtInt(totals.cacheReadTokens)}` }),
          h(KpiCard, { label: t('dash.kpiRequests'), value: fmtInt(totals.requests), sub: `${t('dash.successRate')} ${fmtPct(totals.requests - totals.errors, totals.requests)} · ${t('dash.failed')} ${fmtInt(totals.errors)}`, tone: totals.errors > 0 ? 'warn' : '' })) : null,
        loaded ? h(Section, { title: t('dash.recentTitle'), hint: t('dash.recentHint') },
          entries.length === 0 ? h('p', { className: 'wbd_note' }, t('dash.empty'))
            : h('div', { className: 'wbd_tablewrap' }, h('table', { className: 'wbd_table' },
                h('thead', null, h('tr', null,
                h('th', { key: 'time' }, t('log.time')),
                h('th', { key: 'chan' }, t('chan.titleSingle')),
                h('th', { key: 'model' }, t('log.model')),
                h('th', { key: 'account' }, t('log.account')),
                h('th', { key: 'via' }, t('log.via')),
                h('th', { key: 'result' }, t('log.result')),
                h('th', { key: 'duration' }, t('log.duration')),
                h('th', { key: 'ttft' }, t('log.ttft')),
                h('th', { key: 'speed' }, t('log.speed')),
                h('th', { key: 'input' }, t('log.input')),
                h('th', { key: 'output' }, t('log.output')),
                h('th', { key: 'reasoning' }, t('log.reasoning')),
                h('th', { key: 'cache' }, t('log.cache')),
                h('th', { key: 'total' }, t('log.total')))),
              h('tbody', null, entries.slice(0, 12).map((entry, index) => h('tr', { key: index },
                h('td', null, new Date(entry.ts).toLocaleString()),
                h('td', null, entry.provider),
                h('td', null, entry.model),
                h('td', null, entry.accountId || '—'),
                h('td', null, entry.channel === 'gateway' ? t('log.viaGateway') : t('log.viaDirect')),
                h('td', null, entry.error ? h('span', { className: 'wbd_badge unavailable', title: entry.error }, t('log.failed')) : h('span', { className: 'wbd_badge available' }, t('log.ok'))),
                h('td', { className: 'wbd_num' }, fmtMs(entry.durationMs)),
                h('td', { className: 'wbd_num' }, fmtMs(entry.ttftMs)),
                h('td', { className: 'wbd_num' }, fmtTps(entry.tps)),
                h('td', { className: 'wbd_num' }, fmtInt(entry.inputTokens)),
                h('td', { className: 'wbd_num' }, fmtInt(entry.outputTokens)),
                h('td', { className: 'wbd_num' }, Number.isFinite(entry.reasoningTokens) ? fmtInt(entry.reasoningTokens) : '—'),
                h('td', { className: 'wbd_num' }, Number.isFinite(entry.cacheReadTokens) ? fmtInt(entry.cacheReadTokens) : '—'),
                h('td', { className: 'wbd_num' }, h('b', null, fmtInt(entry.inputTokens + entry.outputTokens))))))))) : null,
        loaded ? h(Section, { title: t('dash.accountsTitle'), hint: t('dash.accountsHint') },
          accounts.length === 0 ? h('p', { className: 'wbd_note' }, t('dash.empty'))
            : h('div', { className: 'wbd_tablewrap' }, h('table', { className: 'wbd_table' },
              h('thead', null, h('tr', null,
                h('th', { key: 'account' }, t('log.account')),
                h('th', { key: 'chan' }, t('chan.titleSingle')),
                h('th', { key: 'requests' }, t('log.requests')),
                h('th', { key: 'total' }, t('log.total')),
                h('th', { key: 'input' }, t('log.input')),
                h('th', { key: 'output' }, t('log.output')),
                h('th', { key: 'reasoning' }, t('log.reasoning')),
                h('th', { key: 'cache' }, t('log.cache')),
                h('th', { key: 'mix' }, t('log.modelMix')))),
              h('tbody', null, accounts.sort((a, b) => b.requests - a.requests).map((row, index) => h('tr', { key: index },
                h('td', null, h('b', null, row.accountId || t('log.unattributed'))),
                h('td', null, row.provider),
                h('td', { className: 'wbd_num' }, fmtInt(row.requests)),
                h('td', { className: 'wbd_num' }, fmtInt(row.inputTokens + row.outputTokens)),
                h('td', { className: 'wbd_num' }, fmtInt(row.inputTokens)),
                h('td', { className: 'wbd_num' }, fmtInt(row.outputTokens)),
                h('td', { className: 'wbd_num' }, fmtInt(row.reasoningTokens)),
                h('td', { className: 'wbd_num' }, fmtInt(row.cacheReadTokens)),
                h('td', null, (row.models ?? []).slice().sort((a, b) => ((b.inputTokens ?? 0) + (b.outputTokens ?? 0)) - ((a.inputTokens ?? 0) + (a.outputTokens ?? 0))).slice(0, 2).map(model => `${model.model} · ${fmtInt((model.inputTokens ?? 0) + (model.outputTokens ?? 0))}`).join('，') || '—'))))))) : null,
        loaded ? h(Section, { title: t('dash.modelsTitle'), hint: t('dash.modelsHint') },
          models.length === 0 ? h('p', { className: 'wbd_note' }, t('dash.empty'))
            : h('div', { className: 'wbd_tablewrap' }, h('table', { className: 'wbd_table' },
              h('thead', null, h('tr', null,
                h('th', { key: 'model' }, t('log.model')),
                h('th', { key: 'chan' }, t('chan.titleSingle')),
                h('th', { key: 'requests' }, t('log.requests')),
                h('th', { key: 'failed' }, t('log.failed')),
                h('th', { key: 'total' }, t('log.total')),
                h('th', { key: 'slash' }, t('log.inputSlash')),
                h('th', { key: 'ttft' }, t('log.ttft')),
                h('th', { key: 'speed' }, t('log.speed')),
                h('th', { key: 'hit' }, t('log.cacheHit')),
                h('th', { key: 'share' }, t('log.share')))),
              h('tbody', null, models.map(row => h('tr', { key: row.model },
                h('td', null, h('b', null, row.model)),
                h('td', null, row.providers.join('，')),
                h('td', { className: 'wbd_num' }, fmtInt(row.requests)),
                h('td', { className: 'wbd_num' }, row.errors > 0 ? h('span', { className: 'wbd_badge unavailable' }, fmtInt(row.errors)) : fmtInt(0)),
                h('td', { className: 'wbd_num' }, fmtInt(row.inputTokens + row.outputTokens)),
                h('td', { className: 'wbd_num' }, `${fmtInt(row.inputTokens)} / ${fmtInt(row.outputTokens)} / ${fmtInt(row.reasoningTokens)}`),
                h('td', { className: 'wbd_num' }, fmtMs(row.avgTtftMs)),
                h('td', { className: 'wbd_num' }, fmtTps(row.avgTps)),
                h('td', { className: 'wbd_num' }, fmtPct(row.cacheReadTokens, row.inputTokens + row.cacheReadTokens)),
                h('td', { className: 'wbd_num' }, `${fmtPct(row.inputTokens + row.outputTokens, tokenTotal)}`))))))) : null)
    }

    /** The log page: the same request ring, at full width and full detail. */
    function LogsPage(props) {
      const { t, ctx } = props
      const ledger = useLedger(props)
      const [pageSize, setPageSize] = useState(20)
      const [auto, setAuto] = useState(false)
      const reload = ledger.reload
      useEffect(() => {
        if (auto !== true) return undefined
        const timer = setInterval(() => { void reload() }, 10_000)
        return () => clearInterval(timer)
      }, [auto, reload])
      // Newest first, as the pack serves it — see the note in LedgerPage.
      const entries = ledger.snapshot?.entries ?? []
      const pages = Math.max(1, Math.ceil(entries.length / pageSize))
      const [page, setPage] = useState(1)
      const safePage = Math.min(page, pages)
      const rows = entries.slice((safePage - 1) * pageSize, safePage * pageSize)
      return h('div', { className: 'wbd_page' },
        h(PageHero, { title: t('logs.title'), sub: t('logs.sub') },
          h('div', { className: 'wbd_seg' }, [10, 20, 50, 100].map(size => h('button', {
            key: size, type: 'button', 'aria-pressed': pageSize === size ? 'true' : 'false',
            onClick: () => { setPageSize(size); setPage(1) },
          }, String(size)))),
          h(Switch, { checked: auto, label: t('logs.auto'), onChange: () => setAuto(value => !value) }),
          h(Button, { onClick: () => void reload() }, t('dash.refresh'))),
        ledger.status === 'unavailable' ? h('div', { className: 'wbd_callout' }, h('div', null, t('chan.rpc.unavailable'))) : null,
        ledger.status === 'loading' ? h('div', { className: 'wbd_skel', style: { minHeight: 200 } }) : null,
        ledger.status === 'ready' ? h(Section, {
          title: t('logs.title'),
          hint: t('logs.count').replace('{shown}', String(rows.length)).replace('{total}', String(entries.length)),
        },
          entries.length === 0 ? h('p', { className: 'wbd_note' }, t('logs.empty'))
            : h('div', { className: 'wbd_tablewrap' }, h('table', { className: 'wbd_table' },
              h('thead', null, h('tr', null,
                h('th', { key: 'time' }, t('log.time')),
                h('th', { key: 'chan' }, t('chan.titleSingle')),
                h('th', { key: 'model' }, t('log.model')),
                h('th', { key: 'account' }, t('log.account')),
                h('th', { key: 'via' }, t('log.via')),
                h('th', { key: 'result' }, t('log.result')),
                h('th', { key: 'duration' }, t('log.duration')),
                h('th', { key: 'ttft' }, t('log.ttft')),
                h('th', { key: 'speed' }, t('log.speed')),
                h('th', { key: 'input' }, t('log.input')),
                h('th', { key: 'output' }, t('log.output')),
                h('th', { key: 'reasoning' }, t('log.reasoning')),
                h('th', { key: 'cache' }, t('log.cache')),
                h('th', { key: 'total' }, t('log.total')))),
              h('tbody', null, rows.map((entry, index) => h('tr', { key: index, className: entry.error ? 'wbd_logfailed' : '' },
                h('td', null, new Date(entry.ts).toLocaleString()),
                h('td', null, entry.provider),
                h('td', null, entry.model),
                h('td', null, entry.accountId || '—'),
                h('td', null, entry.channel === 'gateway' ? t('log.viaGateway') : t('log.viaDirect')),
                h('td', null, entry.error ? h('span', { className: 'wbd_badge unavailable', title: entry.error }, t('log.failed')) : h('span', { className: 'wbd_badge available' }, t('log.ok'))),
                h('td', { className: 'wbd_num' }, fmtMs(entry.durationMs)),
                h('td', { className: 'wbd_num' }, fmtMs(entry.ttftMs)),
                h('td', { className: 'wbd_num' }, fmtTps(entry.tps)),
                h('td', { className: 'wbd_num' }, fmtInt(entry.inputTokens)),
                h('td', { className: 'wbd_num' }, fmtInt(entry.outputTokens)),
                h('td', { className: 'wbd_num' }, Number.isFinite(entry.reasoningTokens) ? fmtInt(entry.reasoningTokens) : '—'),
                h('td', { className: 'wbd_num' }, Number.isFinite(entry.cacheReadTokens) ? fmtInt(entry.cacheReadTokens) : '—'),
                h('td', { className: 'wbd_num' }, h('b', null, fmtInt(entry.inputTokens + entry.outputTokens)))))))),
          pages > 1 ? h('div', { className: 'wbd_row' },
            h(Button, { kind: 'ghost', disabled: safePage <= 1, onClick: () => setPage(value => Math.max(1, value - 1)) }, '‹'),
            h('span', { className: 'wbd_note' }, t('logs.page').replace('{page}', String(safePage)).replace('{pages}', String(pages))),
            h(Button, { kind: 'ghost', disabled: safePage >= pages, onClick: () => setPage(value => Math.min(pages, value + 1)) }, '›')) : null,
          h('p', { className: 'wbd_note' }, t('logs.windowNote'))) : null)
    }

    /** The gateway page: the pack's OpenAI endpoint plus this plugin's relay. */
    function GatewayPage(props) {
      const { t, ctx } = props
      const { available, rpc } = useChannelRpc(ctx)
      const [status, setStatus] = useState(undefined)
      const [busy, setBusy] = useState(false)
      const [notice, setNotice] = useState('')
      const [keyShown, setKeyShown] = useState(false)
      const [relay, setRelay] = useState(undefined)
      const [relayKey, setRelayKey] = useState('')
      const [relayBusy, setRelayBusy] = useState(false)
      // 免费车道转发端口的接入配方。它和上面这块网关是两条独立监听：这里的地址与
      // 密钥由宿主按实际绑定的端口生成，端口没开就只给一句说明而不是一堆会骗人的
      // 配方（未启用时 /clients 回的是占位端口与占位 Key）。
      const clients = usePanel(() => api('/clients'), [])

      const loadGateway = useCallback(async () => {
        if (!available) return
        try { setStatus(await rpc('gateway.getEnabled', {}, 30_000)) } catch (error) { setNotice(String(error?.message ?? error)) }
      }, [available, rpc])
      const loadRelay = useCallback(async () => {
        try { setRelay(await api('/chan-gateway')) } catch { setRelay(null) }
      }, [])
      useEffect(() => { void loadGateway(); void loadRelay() }, [loadGateway, loadRelay])

      const toggleGateway = async enabled => {
        setBusy(true); setNotice('')
        try { setStatus(await rpc('gateway.setEnabled', { enabled }, 60_000)) } catch (error) { setNotice(String(error?.message ?? error)) } finally { setBusy(false) }
      }
      const applyRelay = async patch => {
        setRelayBusy(true); setNotice('')
        try { setRelay(await post('/chan-gateway/apply', patch)) } catch (error) { setNotice(String(error?.message ?? error)) } finally { setRelayBusy(false) }
      }
      const showRelayKey = async () => {
        try { setRelayKey((await api('/chan-gateway/key')).key ?? '') } catch { setRelayKey('') }
      }

      // The RPC returns structured values, not strings: `address` is
      // { host, port } and `apiKey` is { value, fromEnv, path } — rendering
      // either directly hands React an object, which is a crash (#31), not a
      // wrong sentence.
      const address = status?.address ?? null
      const gatewayUrl = address !== null && typeof address === 'object'
        ? `http://${address.host}:${address.port}/v1`
        : ''
      const apiKeyInfo = typeof status?.apiKey === 'object' && status?.apiKey !== null ? status.apiKey : null
      const apiKeyValue = apiKeyInfo?.value ?? ''
      const models = status?.models ?? []
      return h('div', { className: 'wbd_page' },
        h(PageHero, { title: t('gw.title'), sub: t('gw.sub') },
          h(Button, { onClick: () => { void loadGateway(); void loadRelay() } }, t('dash.refresh'))),
        notice !== '' ? h('div', { className: 'wbd_callout wbd_error' }, h('div', null, notice)) : null,
        h(Section, { title: t('gw.gatewayTitle'), hint: t('gw.gatewayHint') },
          status === undefined ? h('div', { className: 'wbd_skel', style: { minHeight: 96 } })
            : h('div', { className: 'wbd_panel' },
              h('div', { className: 'wbd_row' },
                h(Pill, { strong: true, tone: status.running === true ? 'ok' : 'warn' }, status.running === true ? t('gw.running') : t('gw.stopped')),
                status.blockedByEnv === true ? h(Pill, { tone: 'err' }, t('gw.envBlocked')) : null,
                h(Switch, { checked: status.enabled === true, label: t('gw.switch'), onChange: () => void toggleGateway(status.enabled !== true), disabled: busy })),
              h('div', { className: 'wbd_row' },
                h('span', { className: 'wbd_note' }, t('gw.endpoint')),
                gatewayUrl === '' ? h('span', { className: 'wbd_note' }, '—')
                  : h(Fragment, null, h('code', { className: 'wbd_mono' }, gatewayUrl), h(Button, { kind: 'ghost', onClick: () => copy(gatewayUrl, () => {}) }, t('eac.copy')))),
              h('div', { className: 'wbd_row' },
                h('span', { className: 'wbd_note' }, t('gw.key')),
                apiKeyValue === '' ? h('span', { className: 'wbd_note' }, t('gw.keyNone'))
                  : h(Fragment, null,
                    h('code', { className: 'wbd_mono' }, keyShown ? apiKeyValue : '••••••••••••••••'),
                    h(Button, { kind: 'ghost', onClick: () => setKeyShown(value => !value) }, keyShown ? t('gw.hide') : t('gw.show')),
                    h(Button, { kind: 'ghost', onClick: () => copy(apiKeyValue, () => {}) }, t('eac.copy'))),
                h('span', { className: 'wbd_note' }, apiKeyInfo === null ? t('gw.keyNoneHint') : t('gw.keyNote'))),
              h('div', { className: 'wbd_row' },
                h('span', { className: 'wbd_note' }, `${t('gw.models')} ${models.length}`),
                h('span', { className: 'wbd_note' }, t('gw.portNote'))))),
        h(Section, { title: t('gw.relayTitle'), hint: t('gw.relayHint') },
          /* `loadRelay` records a failed read as `null`, not `undefined` — an
             older host without /chan-gateway used to crash the whole page on
             `relay.relay`. Null means "the host does not expose it", which is a
             sentence, not a skeleton and not a dereference. */
          relay === null ? h('p', { className: 'wbd_note' }, t('gw.relayUnavailable'))
            : relay === undefined ? h('div', { className: 'wbd_skel', style: { minHeight: 96 } })
            : h('div', { className: 'wbd_panel' },
              h('div', { className: 'wbd_row' },
                h(Pill, { strong: true, tone: relay.relay?.running === true ? 'ok' : 'warn' }, relay.relay?.running === true ? t('gw.running') : t('gw.stopped')),
                h(Switch, {
                  checked: relay.relay?.enabled === true, label: t('gw.relaySwitch'), disabled: relayBusy,
                  onChange: () => void applyRelay({ enabled: relay.relay?.enabled !== true }),
                })),
              relay.relay?.error ? h('div', { className: 'wbd_callout wbd_error' }, h('div', null, relay.relay.error)) : null,
              h('div', { className: 'wbd_row' },
                h('div', { className: 'wbd_field' }, h('span', null, t('gw.relayBind')),
                  h('select', {
                    className: 'wbd_input', value: relay.relay?.host ?? '127.0.0.1',
                    onChange: event => void applyRelay({ host: event.target.value }),
                  },
                  h('option', { value: '127.0.0.1' }, t('gw.bindLocal')),
                  h('option', { value: '0.0.0.0' }, t('gw.bindLan')))),
                h('div', { className: 'wbd_field' }, h('span', null, t('gw.relayPort')),
                  h('input', {
                    className: 'wbd_input', type: 'number', min: 0, max: 65535, style: { width: 120 },
                    defaultValue: relay.relay?.port ?? 18326,
                    onBlur: event => { const port = Number(event.target.value); if (Number.isInteger(port) && port >= 0 && port <= 65535 && port !== (relay.relay?.port ?? 0)) void applyRelay({ port }) },
                  }))),
              relay.relay?.running === true ? h('div', { className: 'wbd_row' },
                h('span', { className: 'wbd_note' }, t('gw.relayUrl')),
                h('code', { className: 'wbd_mono' }, `http://${relay.relay.host === '0.0.0.0' || relay.relay.host === '::' ? '<lan-ip>' : relay.relay.host}:${relay.relay.port}/v1`),
                h(Button, { kind: 'ghost', onClick: () => copy(`http://${relay.relay.host}:${relay.relay.port}/v1`, () => {}) }, t('eac.copy'))) : null,
              h('div', { className: 'wbd_row' },
                h('span', { className: 'wbd_note' }, t('gw.relayKey')),
                h('code', { className: 'wbd_mono' }, relayKey === '' ? '••••••••••••••••' : relayKey),
                h(Button, { kind: 'ghost', onClick: () => void showRelayKey() }, t('gw.show')),
                relayKey === '' ? null : h(Button, { kind: 'ghost', onClick: () => copy(relayKey, () => {}) }, t('eac.copy')),
                h(Button, {
                  kind: 'ghost', disabled: relayBusy,
                  onClick: async () => { try { setRelayKey((await post('/chan-gateway/rotate')).key ?? '') } catch (error) { setNotice(String(error?.message ?? error)) } },
                }, t('gw.rotate'))),
              h('p', { className: 'wbd_note' }, t('gw.relayNote')),
              h('p', { className: 'wbd_note' }, t('gw.freeLaneNote')))),
        h(Section, { title: t('gw.clientsTitle'), hint: t('gw.clientsHint') },
          clients.status === 'loading' ? h('div', { className: 'wbd_skel', style: { minHeight: 96 } })
            : clients.status === 'error'
              ? h(PanelError, { t, title: t('gw.clientsTitle'), message: clients.error, onRetry: clients.reload })
              // The recipes are generated from the port that actually bound, so a
              // listener that is off has nothing honest to print: the route answers
              // with a placeholder port and a placeholder key, and a pasted
              // placeholder is a client that silently fails to connect.
              : clients.data?.running !== true
                ? h('div', { className: 'wbd_callout wbd_rise' },
                  h('div', null, h('b', null, t('gw.clientsOff')), h('div', null, t('gw.clientsOffHint'))))
                : h('div', { className: 'wbd_panel wbd_rise' },
                  h('div', { className: 'wbd_row' },
                    h('span', { className: 'wbd_note' }, t('forward.baseUrl')),
                    h('code', { className: 'wbd_mono' }, clients.data.baseUrl),
                    h(CopyButton, { t, text: clients.data.baseUrl }),
                    h('span', { className: 'wbd_note' }, t('gw.clientsModels').replace('{n}', String((clients.data.models ?? []).length)))),
                  clients.data.lanUrl === '' ? null
                    : h('div', { className: 'wbd_row' },
                      h('span', { className: 'wbd_note' }, t('forward.lanUrl')),
                      h('code', { className: 'wbd_mono' }, clients.data.lanUrl),
                      h(CopyButton, { t, text: clients.data.lanUrl })),
                  h('div', { className: 'wbd_duo' }, (clients.data.snippets ?? []).map((snippet, index) => h('div', {
                    key: snippet.id, className: 'wbd_card wbd_rise',
                    style: { animationDelay: `${Math.min(index, 8) * 22}ms` },
                  },
                  h('div', { className: 'wbd_cardhead' },
                    h('span', { className: 'wbd_cardname' }, snippet.name),
                    h('span', { className: 'wbd_tag' }, snippet.language)),
                  h('pre', { className: 'wbd_snippet' }, snippet.body),
                  h('div', { className: 'wbd_row' }, h(CopyButton, { t, text: snippet.body }))))))))
    }

    /** Shared page hero for the three gateway-console pages. The caller
     *  renders the copy: literal t() calls stay visible to the copy lint. */
    // Shared page primitives used by the remaining settings pages. These used to
    // live inside the retired aggregate-channels fragment; they are kept here on
    // their own so Saver, Routing, Subscriptions, Gateway, Logs, Ledger, Upgrade
    // and Roster keep working without carrying the aggregate page itself.
    function PageHero(props) {
      const { title, sub, children } = props
      return h('header', { className: 'wbd_hero wbd_glass' },
        h('div', { className: 'wbd_pagehead' },
          h('div', { className: 'wbd_pagetitle' },
            h('h2', null, title),
            h('p', { className: 'wbd_pagesub' }, sub)),
          children))
    }

    /**
     * One panel fetch per page, plus the merge for what a write answers with.
     * `patch` folds a POST answer into the held payload without a full re-read.
     */
    function usePanel(loader, deps) {
      const [state, setState] = useState({ status: 'loading', data: undefined, error: '' })
      const run = useCallback(() => {
        let alive = true
        setState(current => ({ status: current.data === undefined ? 'loading' : 'ready', data: current.data, error: '' }))
        loader()
          .then(data => { if (alive) setState({ status: 'ready', data, error: '' }) })
          .catch(error => {
            if (!alive) return
            setState(current => current.data === undefined
              ? { status: 'error', data: undefined, error: String(error?.message ?? error) }
              : { status: 'ready', data: current.data, error: String(error?.message ?? error) })
          })
        return () => { alive = false }
      }, deps)
      useEffect(() => run(), [run])
      const patch = useCallback(update => setState(current => current.data === undefined
        ? current
        : { ...current, data: typeof update === 'function' ? update(current.data) : { ...current.data, ...update } }), [])
      return { ...state, reload: run, patch }
    }

    /** First-fetch placeholder: three shimmering cards, not one grey line. */
    function PanelSkeleton() {
      return h('div', { className: 'wbd_grid', 'aria-hidden': 'true' },
        h('div', { className: 'wbd_skel' }), h('div', { className: 'wbd_skel' }), h('div', { className: 'wbd_skel' }))
    }

    /** A load failure that names what failed and offers the retry. */
    function PanelError(props) {
      const { t, title, message, onRetry } = props
      return h('div', { className: 'wbd_callout wbd_error wbd_rise' },
        h('div', { style: { flex: 1, minWidth: 0 } },
          h('b', null, title),
          h('div', null, message)),
        h(Button, { kind: 'ghost', onClick: onRetry }, t('retry')))
    }

    /** Copy-to-clipboard that answers the click, so a copy is never silent. */
    function CopyButton(props) {
      const { t, text } = props
      const [done, setDone] = useState(false)
      useEffect(() => {
        if (!done) return
        const timer = setTimeout(() => setDone(false), 1400)
        return () => clearTimeout(timer)
      }, [done])
      return h(Button, {
        kind: 'ghost',
        onClick: () => copy(text, ok => { if (ok) setDone(true) }),
      }, done ? t('eac.copied') : t('eac.copy'))
    }

    const SAVER_LEVEL = t => ({
      off: t('saver.level.off'),
      lite: t('saver.level.lite'),
      full: t('saver.level.full'),
      ultra: t('saver.level.ultra'),
      'wenyan-lite': t('saver.level.wenyanLite'),
      wenyan: t('saver.level.wenyan'),
      'wenyan-ultra': t('saver.level.wenyanUltra'),
    })
    /** Compact labelled metric cell used by the Saver page. */
    const stat = (value, label) => h('div', { className: 'wbd_stat' }, h('b', null, value), h('span', null, label))
    function LevelPicker(props) {
      const { t, levels, value, disabled, onChange } = props
      const labels = SAVER_LEVEL(t)
      return h('div', { className: 'wbd_seg', role: 'group' },
        levels.map(level => h('button', {
          key: level, type: 'button', disabled, 'aria-pressed': level === value ? 'true' : 'false',
          onClick: () => { if (!disabled && level !== value) onChange(level) },
        }, labels[level] ?? level)))
    }

    /** The savings bar: it grows into place once the first measurement lands, so
     *  the number reads as a measurement rather than as decoration. */
    function SavingsMeter(props) {
      const { t, percent } = props
      const [live, setLive] = useState(0)
      useEffect(() => {
        const timer = setTimeout(() => setLive(Math.max(0, Math.min(100, percent))), 60)
        return () => clearTimeout(timer)
      }, [percent])
      return h('div', { style: { display: 'flex', flexDirection: 'column', gap: 6, minWidth: 0 } },
        h('div', { className: 'wbd_row' },
          h('span', { className: 'wbd_note' }, t('saver.percent')),
          h('b', { className: 'wbd_kpivalue', style: { fontSize: 20 } }, `${percent}%`)),
        h('div', {
          className: 'wbd_meter', role: 'progressbar',
          'aria-valuenow': percent, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': t('saver.percent'),
        }, h('i', { style: { width: `${live}%` } })))
    }

    /**
     * 省 Token: the three savers and what they have actually saved.
     *
     * Every control posts and then renders the host's own answer; nothing here
     * shows a switch state the settings file does not have. The dashboard reads
     * the measurement the host keeps, and says so explicitly when there is none —
     * an empty meter is not a claim that nothing was saved, it is the absence of a
     * measurement.
     */
    function SaverPage(props) {
      const { t } = props
      const panel = usePanel(() => Promise.all([api('/token-saver'), api('/local-optimize')])
        .then(([saver, local]) => ({ saver, local })), [])
      const [busy, setBusy] = useState('')
      const [error, setError] = useState('')
      const saver = panel.data?.saver
      const local = panel.data?.local
      const savings = saver?.savings ?? null
      // The URL and timeout are edited as a pair and committed on blur, so the
      // inputs bind to a draft instead of the stored answer: posting per
      // keystroke would save half a URL. The draft re-syncs whenever the host's
      // answer changes, which keeps a second tab from leaving stale text behind.
      const storedHeadroom = saver?.headroom ?? {}
      const [headroomDraft, setHeadroomDraft] = useState({ url: '', timeoutMs: 3000 })
      useEffect(() => {
        setHeadroomDraft({ url: storedHeadroom.url ?? '', timeoutMs: storedHeadroom.timeoutMs ?? 3000 })
      }, [storedHeadroom.url, storedHeadroom.timeoutMs])
      const [probe, setProbe] = useState(null)
      const [probing, setProbing] = useState(false)
      const testHeadroom = async () => {
        setProbing(true)
        try {
          // The URL on the form, not the stored one: the page is asking whether
          // *this* address answers, and the stored value may not exist yet.
          const answer = await post('/token-saver/headroom-test', { url: headroomDraft.url })
          setProbe(answer)
          showToast({ title: t('saver.headroomTest'), body: t('saver.headroomProbed'), holdMs: 2800 })
        } catch (failure) {
          setProbe({ ok: false, message: String(failure?.message ?? failure) })
        } finally { setProbing(false) }
      }

      const write = async (kind, action) => {
        setBusy(kind)
        setError('')
        try { await action() } catch (failure) {
          // The route refuses an unknown level with a 400 and a sentence naming
          // the legal ones; showing it is more useful than swallowing it.
          setError(String(failure?.message ?? failure))
          showToast({ title: t('saver.failed'), body: String(failure?.message ?? failure), tone: 'warn', holdMs: 6000 })
        } finally { setBusy('') }
      }
      const saveSaver = patch => write('saver', async () => {
        const answer = await post('/token-saver', patch)
        // The POST answer carries the stored switches; the measurement is the
        // host's own tally and is only served by the GET, so it is kept as-is.
        panel.patch(current => ({ ...current, saver: { ...answer.tokenSaver, savings: current.saver?.savings } }))
        showToast({ title: t('saver.saved'), body: t('saver.savedBody'), holdMs: 3200 })
      })
      const saveLocal = patch => write('local', async () => {
        const answer = await post('/local-optimize', patch)
        panel.patch(current => ({ ...current, local: answer.localOptimize }))
        showToast({ title: t('saver.saved'), body: t('saver.savedBody'), holdMs: 3200 })
      })

      return h('div', { className: 'wbd_page' },
        h(PageHero, { title: t('saver.title'), sub: t('saver.sub') },
          h('div', { className: 'wbd_pills' },
            h(EffectBadge, { t, kind: 'nextRequest' }),
            h(Pill, { strong: true, tone: saver?.enabled === false ? 'warn' : 'ok' },
              saver?.enabled === false ? t('agg.disabled') : t('agg.enabled')))),
        panel.status === 'loading' ? h(PanelSkeleton) : null,
        panel.status === 'error'
          ? h(PanelError, { t, title: t('saver.loadFailed'), message: panel.error, onRetry: panel.reload })
          : null,
        error === '' ? null : h('div', { className: 'wbd_callout wbd_error wbd_rise' }, h('div', null, error)),
        panel.status === 'ready'
          ? h(Fragment, null,
            // The master switch governs all three savers, so it stands on its own
            // above them: inside the prompt-shaping section it read as that
            // section's switch, which is the one thing it is not.
            h('div', { className: 'wbd_panel wbd_rise' },
              h('div', { className: 'wbd_row' },
                h(Switch, {
                  checked: saver.enabled !== false, label: t('saver.master'), disabled: busy !== '',
                  onChange: () => { if (busy === '') saveSaver({ enabled: saver.enabled === false }) },
                }),
                h('span', { className: 'wbd_note' }, t('saver.masterHint')))),
            h(Section, { title: t('saver.dashTitle'), hint: t('saver.dashHint') },
              savings === null
                ? h('p', { className: 'wbd_note' }, t('saver.noData'))
                : h('div', { className: 'wbd_panel wbd_rise' },
                  h('div', { className: 'wbd_stats' },
                    stat(`${fmtInt(savings.bytesBefore)} B`, t('saver.bytesBefore')),
                    stat(`${fmtInt(savings.bytesAfter)} B`, t('saver.bytesAfter')),
                    stat(`${fmtInt(savings.saved)} B`, t('saver.bytesSaved')),
                    stat(String(savings.blocks), t('saver.blocks')),
                    stat(String(savings.calls), t('saver.calls')),
                    stat(String(savings.promptCalls), t('saver.promptCalls'))),
                  savings.bytesBefore > 0
                    ? h(SavingsMeter, { t, percent: savings.percent })
                    : h('p', { className: 'wbd_note' }, t('saver.noData')),
                  savings.summary === undefined || savings.summary === ''
                    ? null
                    : h('p', { className: 'wbd_note' }, `${t('saver.report')} · ${savings.summary}`))),
            h(Section, { title: t('saver.promptTitle'), hint: t('saver.promptHint') },
              h('div', { className: 'wbd_panel wbd_rise' },
                h('div', { className: 'wbd_duo' },
                  h('div', { className: 'wbd_field' },
                    h('span', null, t('saver.caveman')),
                    h(LevelPicker, {
                      t, levels: saver.cavemanLevels ?? [], value: saver.prompts?.caveman, disabled: busy !== '',
                      onChange: level => saveSaver({ prompts: { caveman: level } }),
                    }),
                    h('span', null, t('saver.cavemanWhat'))),
                  h('div', { className: 'wbd_field' },
                    h('span', null, t('saver.ponytail')),
                    h(LevelPicker, {
                      t, levels: saver.ponytailLevels ?? [], value: saver.prompts?.ponytail, disabled: busy !== '',
                      onChange: level => saveSaver({ prompts: { ponytail: level } }),
                    }),
                    h('span', null, t('saver.ponytailWhat')))),
                h('p', { className: 'wbd_note' }, t('saver.voiceWarn')))),
            h(Section, { title: t('saver.rtk'), hint: t('saver.rtkWhat') },
              h('div', { className: 'wbd_panel wbd_rise' },
                h('div', { className: 'wbd_row' },
                  h(Switch, {
                    checked: saver.rtk === true, label: t('saver.rtk'), disabled: busy !== '',
                    onChange: () => { if (busy === '') saveSaver({ rtk: saver.rtk !== true }) },
                  })),
                h('p', { className: 'wbd_note' }, t('saver.rtkSafety')))),
            h(Section, { title: t('saver.headroomTitle'), hint: t('saver.headroomWhat') },
              h('div', { className: 'wbd_panel wbd_rise' },
                h('div', { className: 'wbd_row' },
                  h(Switch, {
                    checked: saver.headroom?.enabled === true, label: t('saver.headroom'), disabled: busy !== '',
                    onChange: () => { if (busy === '') saveSaver({ headroom: { enabled: saver.headroom?.enabled !== true } }) },
                  }),
                  h('span', { className: 'wbd_pill' },
                    h('span', { className: 'wbd_dot ' + (probe === null ? '' : probe.ok === true ? 'ok' : 'err') }),
                    probing === true ? t('saver.headroomTesting')
                      : probe === null ? t('saver.headroomUntested')
                        : probe.ok === true ? t('saver.headroomOk') : t('saver.headroomFailed')),
                  h(Button, { kind: 'ghost', disabled: busy !== '' || probing === true, onClick: testHeadroom }, t('saver.headroomTest'))),
                probe !== null && typeof probe.message === 'string' && probe.message !== ''
                  ? h('p', { className: 'wbd_note' }, probe.message)
                  : null,
                h('div', { className: 'wbd_duo' },
                  h('div', { className: 'wbd_field' },
                    h('span', null, t('saver.headroomUrl')),
                    h('input', {
                      className: 'wbd_input', placeholder: t('saver.headroomUrlPlaceholder'), value: headroomDraft.url,
                      onChange: event => setHeadroomDraft(current => ({ ...current, url: event.target.value })),
                      onBlur: () => {
                        if (busy === '' && headroomDraft.url !== (saver.headroom?.url ?? '')) {
                          saveSaver({ headroom: { url: headroomDraft.url } })
                        }
                      },
                    })),
                  h('div', { className: 'wbd_field' },
                    h('span', null, t('saver.headroomTimeout')),
                    h('input', {
                      className: 'wbd_input', inputMode: 'numeric', value: String(headroomDraft.timeoutMs),
                      onChange: event => setHeadroomDraft(current => ({ ...current, timeoutMs: Number(event.target.value.replace(/\D/g, '')) || 0 })),
                      onBlur: () => {
                        if (busy === '' && headroomDraft.timeoutMs !== (saver.headroom?.timeoutMs ?? 3000)) {
                          saveSaver({ headroom: { timeoutMs: headroomDraft.timeoutMs } })
                        }
                      },
                    }))),
                h('div', { className: 'wbd_field' },
                  h(Switch, {
                    checked: saver.headroom?.compressUserMessages === true, label: t('saver.headroomUsers'), disabled: busy !== '',
                    onChange: () => { if (busy === '') saveSaver({ headroom: { compressUserMessages: saver.headroom?.compressUserMessages !== true } }) },
                  }),
                  h('span', null, t('saver.headroomUsersHint'))))),
            h(Section, { title: t('saver.localTitle'), hint: t('saver.localHint') },
              h('div', { className: 'wbd_panel wbd_rise' },
                h('div', { className: 'wbd_row' },
                  h(Switch, {
                    checked: local.enabled !== false, label: t('saver.local.enabled'), disabled: busy !== '',
                    onChange: () => { if (busy === '') saveLocal({ enabled: local.enabled === false }) },
                  })),
                h('div', { className: 'wbd_duo' },
                  h('div', { className: 'wbd_field' },
                    h(Switch, {
                      checked: local.quota !== false, label: t('saver.local.quota'), disabled: busy !== '',
                      onChange: () => { if (busy === '') saveLocal({ quota: local.quota === false }) },
                    }),
                    h('span', null, t('saver.local.quotaHint'))),
                  h('div', { className: 'wbd_field' },
                    h(Switch, {
                      checked: local.prefix !== false, label: t('saver.local.prefix'), disabled: busy !== '',
                      onChange: () => { if (busy === '') saveLocal({ prefix: local.prefix === false }) },
                    }),
                    h('span', null, t('saver.local.prefixHint'))),
                  h('div', { className: 'wbd_field' },
                    h(Switch, {
                      checked: local.title !== false, label: t('saver.local.title'), disabled: busy !== '',
                      onChange: () => { if (busy === '') saveLocal({ title: local.title === false }) },
                    }),
                    h('span', null, t('saver.local.titleHint'))),
                  h('div', { className: 'wbd_field' },
                    h(Switch, {
                      checked: local.suggestion !== false, label: t('saver.local.suggestion'), disabled: busy !== '',
                      onChange: () => { if (busy === '') saveLocal({ suggestion: local.suggestion === false }) },
                    }),
                    h('span', null, t('saver.local.suggestionHint'))),
                  h('div', { className: 'wbd_field' },
                    h(Switch, {
                      checked: local.filepath !== false, label: t('saver.local.filepath'), disabled: busy !== '',
                      onChange: () => { if (busy === '') saveLocal({ filepath: local.filepath === false }) },
                    }),
                    h('span', null, t('saver.local.filepathHint')))))))
          : null)
    }

    /** The chain editor's member picker: searchable, and it shows the lane and
     *  the vision flag, because those are what decide a chain's order. */
    function SettingsPage(props) {
      const tagged = props.locale === undefined ? props.t : Object.assign(x => props.t(x), { locale: props.locale })
      const t = tagged
      const [busy, setBusy] = useState(false)
      const [benches, setBenches] = useState({})
      const tests = useRef(new Map())
      useEffect(() => {
        const pending = tests.current
        return () => {
          for (const controller of pending.values()) controller.abort()
          pending.clear()
        }
      }, [])
      const summary = useAsync(() => api('/summary'), [])
      const stats = useAsync(() => api('/stats'), [])
      // GitHub 授权状态由这一层持有：模型卡的锁标记与 EAC 面板必须看到同一个
      // 判定，登录 / 退出后两边同时更新；60 秒轮询兜住别处（另一台机器）的变动。
      const [eacAuth, setEacAuth] = useState(undefined)
      // 登录流只有这一份：EAC 面板、页头的未授权按钮、上锁模型卡的「去授权」
      // 共享同一个进行中的会话（同一轮询、同一条提示），见 useEacLogin。
      const eacLogin = useEacLogin({ t, summary, onAuth: setEacAuth })

      const apply = async patch => {
        setBusy(true)
        try {
          await post('/settings', patch)
          summary.reload(); stats.reload()
        } catch (error) {
          // The route can refuse a patch — a routable forward bind, for one — and a
          // rejection nobody shows is a button that appears to do nothing.
          showToast({ title: t('settings.failed'), body: String(error?.message ?? error), tone: 'warn' })
        } finally { setBusy(false) }
      }
      const bench = async model => {
        const id = model.testModelId ?? model.id
        if (tests.current.has(id) || modelTestBlocked(model, eacAuth, summary.data?.settings)) return
        const controller = new AbortController()
        tests.current.set(id, controller)
        const finish = result => {
          if (tests.current.get(id) !== controller) return
          tests.current.delete(id)
          setBenches(current => ({ ...current, [id]: { running: false, result } }))
          if (!controller.signal.aborted) summary.reload()
        }
        const cancel = () => {
          controller.abort()
          finish(t('bench.cancelled'))
        }
        setBenches(current => ({ ...current, [id]: { running: true, cancel } }))
        try {
          // 默认档（balanced）而不是 deep：测速要回答的是“这个模型日常多快”，
          // 默认档就是日常档；deep 每次最多烧 32K 输出 token，且经常把固定
          // bench 会话自己打到 429。
          // The backend owns the 300s total budget; leave 30s for its final response.
          const result = await api('/bench', {
            method: 'POST', headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ model: id }), signal: controller.signal, timeout: 330_000,
          })
          const metrics = t('bench.result').replace('{ttft}', result.ttftMs ?? '—')
            .replace('{tps}', result.tokensPerSecond ?? '—').replace('{reasoning}', result.reasoningTokens ?? '—')
          finish(metrics + (result.persisted === false ? ' · ' + t('bench.notSaved') : ''))
        } catch (error) {
          finish(error?.name === 'AbortError' ? t('bench.timeout') : String(error?.message ?? error))
        }
      }

      if (summary.status === 'loading' && summary.data === undefined) return h('div', { className: 'wbd_root' }, h('p', { className: 'wbd_note' }, t('loading')))
      if (summary.status === 'error') {
        return h('div', { className: 'wbd_root' },
          h('div', { className: 'wbd_callout wbd_error' }, h('div', null, h('b', null, t('loadFailed')), h('div', null, summary.error))),
          h('div', null, h(Button, { onClick: () => summary.reload() }, t('retry'))))
      }
      const data = summary.data
      // 匿名免费与 Kilo 共用状态统计；清单条目不会被当成实测成功。
      const counts = freePoolView(data).counts
      return h(Shell, {
        t: tagged, data, counts, summary, stats, eacAuth, setEacAuth, eacLogin,
        busy, setBusy, apply, bench, benches, ctx: props.ctx,
      })
    }

    // ── the three-page shell ──────────────────────────────────────────────────
    // The settings section used to be one long scroll. It is now three pages
    // behind one glass navigation bar, because the three lanes answer three
    // different questions and mixing them pushed the model roster — the thing
    // people actually open this page for — below the fold:
    //   免费模型       the no-account lane (this plugin's own gateway),
    //   EAC 模型       the desktop co-paid lane behind GitHub auth,
    //   EAC router     the current enabled account channels and their logins.
    // The active page lives in localStorage so a reload — or the hot reload the
    // upgrader triggers — comes back to the page the user was reading.
    // Navigation manifest: 模型 opens WorkBuddy directly and 调优 opens the
    // Token Saver directly; both are single destinations without a sub-page dock.
    // 运维 keeps its dashboard/log/gateway sub-pages.
    const EFFECTS_KEY = 'wbd.visualEffects'
    const TAB_KEY = 'wbd.tab'
    const TABS = ['free', 'saver', 'ledger', 'logs', 'gateway']

    function Shell(props) {
      const { t, data, counts, summary, stats, eacAuth, setEacAuth, eacLogin, busy, setBusy, apply, bench, benches, ctx } = props
      const [tab, setTab] = useState(() => {
        try {
          const saved = window.localStorage?.getItem(TAB_KEY)
          return TABS.includes(saved) ? saved : 'free'
        } catch { return 'free' }
      })
      const [effects, setEffects] = useState(() => {
        try { return window.localStorage?.getItem(EFFECTS_KEY) === 'on' } catch { return false }
      })
      const toggleEffects = () => setEffects(current => {
        const next = !current
        try { window.localStorage?.setItem(EFFECTS_KEY, next ? 'on' : 'off') } catch { /* 当前页面仍可切换 */ }
        return next
      })
      /* The disclaimer is not a gate on the lanes: it reads once on the first
         settings visit and is reopenable afterwards. `undefined` means the answer
         has not arrived yet, which is neither "show it" nor "hide it". */
      const [disclaimer, setDisclaimer] = useState(undefined)
      const [disclaimerOpen, setDisclaimerOpen] = useState(false)
      useEffect(() => {
        let alive = true
        api('/disclaimer')
          .then(payload => { if (alive) setDisclaimer(payload) })
          .catch(() => { if (alive) setDisclaimer({ acknowledged: true }) })
        return () => { alive = false }
      }, [])
      useEffect(() => {
        if (disclaimer === undefined) return
        if (disclaimer.acknowledged !== true) setDisclaimerOpen(true)
      }, [disclaimer])
      const shellRef = useRef(null)
      const [active, setActive] = useState(true)
      useEffect(() => {
        let inViewport = true
        const update = () => setActive(inViewport && document.hidden !== true)
        update()
        document.addEventListener?.('visibilitychange', update)
        const observer = typeof IntersectionObserver === 'function' && shellRef.current
          ? new IntersectionObserver(entries => { inViewport = entries.some(entry => entry.isIntersecting); update() }) : null
        if (observer) observer.observe(shellRef.current)
        return () => { document.removeEventListener?.('visibilitychange', update); observer?.disconnect() }
      }, [])
      const tabRefs = useRef({})
      const groupRefs = useRef({})
      const [glider, setGlider] = useState({ left: 0, top: 0, width: 0, height: 0 })
      const [groupGlider, setGroupGlider] = useState({ left: 0, top: 0, width: 0, height: 0 })
      const [catalogBusy, setCatalogBusy] = useState(false)
      const catalogPending = useRef(false)
      useEffect(() => {
        try { window.localStorage?.setItem(TAB_KEY, tab) } catch { /* storage unavailable */ }
        const measure = () => {
          const node = tabRefs.current[tab]
          if (node) setGlider({ left: node.offsetLeft, top: node.offsetTop, width: node.offsetWidth, height: node.offsetHeight })
        }
        measure()
        const node = tabRefs.current[tab]
        const observer = typeof ResizeObserver === 'function' && node?.parentElement ? new ResizeObserver(measure) : null
        if (observer) observer.observe(node.parentElement)
        window.addEventListener('resize', measure)
        return () => { observer?.disconnect(); window.removeEventListener('resize', measure) }
      }, [tab, t.locale])


      const runCatalog = async path => {
        if (catalogPending.current) return
        catalogPending.current = true
        setCatalogBusy(true)
        try {
          await post(path, undefined, 600_000)
          summary.reload(); stats.reload()
        } catch (error) {
          showToast({ title: t('settings.failed'), body: String(error?.message ?? error), tone: 'warn' })
        } finally {
          catalogPending.current = false
          setCatalogBusy(false)
        }
      }
      const refresh = () => runCatalog('/refresh')
      const reprobe = () => runCatalog('/reprobe')

      const tabs = [
        ['free', t('nav.group.models'), null],
        ['saver', t('nav.tab.saver'), null],
        ['ledger', t('nav.tab.ledger'), null],
        ['logs', t('nav.tab.logs'), null],
        ['gateway', t('nav.tab.gateway'), null],
      ]
      /* Three top-level groups. 模型 and 调优 are direct destinations with no
         child buttons; only 运维 keeps the dashboard/log/gateway sub-page dock. */
      const tabGroups = [
        ['models', t('nav.group.models'), ['free']],
        ['tuning', t('nav.group.tuning'), ['saver']],
        ['ops', t('nav.group.ops'), ['ledger', 'logs', 'gateway']],
      ]
      const tabCount = Object.fromEntries(tabs.map(([id, , num]) => [id, num]))
      const tabLabel = Object.fromEntries(tabs.map(([id, label]) => [id, label]))
      const groups = tabGroups
        .map(([gid, title, ids]) => ({
          gid, title,
          items: ids.filter(id => TABS.includes(id) && tabLabel[id] !== undefined),
        }))
        .filter(group => group.items.length > 0)
      const flatIds = groups.flatMap(group => group.items)
      /* The top row is the three groups; the dock below lists the pages of a
         multi-page group only. 模型 resolves directly to the WorkBuddy page. */
      const groupOf = id => groups.find(entry => entry.items.includes(id)) ?? groups[0]
      const [groupId, setGroupId] = useState(() => groupOf(tab).gid)
      const [dockOpen, setDockOpen] = useState(false)
      const navRef = useRef(null)
      const closeTimer = useRef(null)
      const activeGroup = groups.find(entry => entry.gid === groupId) ?? groupOf(tab)
      const cancelDockClose = () => {
        if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null }
      }
      const scheduleDockClose = () => {
        cancelDockClose()
        closeTimer.current = setTimeout(() => {
          closeTimer.current = null
          setDockOpen(false)
          setGroupId(groupOf(tab).gid)
        }, 180)
      }
      useEffect(() => () => cancelDockClose(), [])
      useEffect(() => { setGroupId(groupOf(tab).gid) }, [tab])

      /* Escape dismisses the page dock. */
      useEffect(() => {
        const onKeyDown = event => {
          if (event.key === 'Escape' && dockOpen) { setDockOpen(false); setGroupId(groupOf(tab).gid) }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
      }, [dockOpen, tab])
      useEffect(() => {
        if (!dockOpen) return
        const onPointerDown = event => {
          if (navRef.current && !navRef.current.contains(event.target)) {
            setDockOpen(false)
            setGroupId(groupOf(tab).gid)
          }
        }
        document.addEventListener('pointerdown', onPointerDown)
        return () => document.removeEventListener('pointerdown', onPointerDown)
      }, [dockOpen, tab])

      /* Row 1's glider follows the hovered/selected group inside the island. */
      useEffect(() => {
        const measure = () => {
          const node = groupRefs.current[groupId]
          if (node) setGroupGlider({ left: node.offsetLeft, top: node.offsetTop, width: node.offsetWidth, height: node.offsetHeight })
        }
        measure()
        const node = groupRefs.current[groupId]
        const observer = typeof ResizeObserver === 'function' && node?.parentElement ? new ResizeObserver(measure) : null
        if (observer) observer.observe(node.parentElement)
        window.addEventListener('resize', measure)
        return () => { observer?.disconnect(); window.removeEventListener('resize', measure) }
      }, [groupId, t.locale])
      /* Re-measure the sub-tab glider whenever the dock switches group or opens. */
      useEffect(() => {
        const node = tabRefs.current[tab]
        if (node) setGlider({ left: node.offsetLeft, top: node.offsetTop, width: node.offsetWidth, height: node.offsetHeight })
        else setGlider({ left: 0, top: 0, width: 0, height: 0 })
      }, [groupId, dockOpen, tab, t.locale])

      const stripIds = activeGroup.items.length > 1 ? activeGroup.items : []
      const activeTabInStrip = stripIds.includes(tab)
      const jumpTo = id => {
        setTab(id)
        setGroupId(groupOf(id).gid)
        setDockOpen(false)
      }
      const step = direction => {
        const index = flatIds.indexOf(tab)
        const next = flatIds[(index + direction + flatIds.length) % flatIds.length]
        setTab(next)
        tabRefs.current[next]?.focus?.()
      }
      const nav = h('nav', {
        className: 'wbd_nav',
        ref: navRef,
        'data-dock': dockOpen ? 'open' : 'closed',
        onMouseEnter: cancelDockClose,
        onMouseLeave: scheduleDockClose,
      },
        /* Floating Dynamic Island capsule: brand+active page | primary groups */
        h('div', {
          className: 'wbd_island',
          onMouseMove: event => {
            const rect = event.currentTarget.getBoundingClientRect()
            event.currentTarget.style.setProperty('--wbd-mx', `${Math.round(event.clientX - rect.left)}px`)
            event.currentTarget.style.setProperty('--wbd-my', `${Math.round(event.clientY - rect.top)}px`)
          },
        },
          h('button', {
            type: 'button',
            className: 'wbd_navbrand',
            title: `${t('title')} · ${tabLabel[tab] ?? ''}`,
            onClick: () => {
              cancelDockClose()
              const current = groupOf(tab)
              setGroupId(current.gid)
              setDockOpen(open => current.items.length > 1 ? !open : false)
            },
          },
            h('span', { className: 'wbd_navmark', 'aria-hidden': 'true' },
              h('img', { src: BRAND_ICON, alt: '' })),
            h('span', { className: 'wbd_navhere' },
              h('span', { className: 'wbd_navdot', 'aria-hidden': 'true' }),
              tabLabel[tab] ?? t('title'))),
          h('span', { className: 'wbd_navsep', 'aria-hidden': 'true' }),
          h('div', { className: 'wbd_navgroups', role: 'tablist', 'aria-label': t('nav.menu'), onKeyDown: event => {
            if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
            event.preventDefault()
            const index = groups.findIndex(entry => entry.gid === activeGroup.gid)
            const next = event.key === 'Home' ? groups[0] : event.key === 'End' ? groups.at(-1)
              : groups[(index + (event.key === 'ArrowRight' ? 1 : -1) + groups.length) % groups.length]
            setGroupId(next.gid)
            setDockOpen(next.items.length > 1)
            if (!next.items.includes(tab)) setTab(next.items[0])
            groupRefs.current[next.gid]?.focus?.()
          } },
            h('span', { className: 'wbd_groupglider', 'aria-hidden': 'true',
              style: { transform: `translate(${groupGlider.left}px, ${groupGlider.top}px)`, width: `${groupGlider.width}px`, height: `${groupGlider.height}px` } }),
            groups.map(group => h('button', {
              key: group.gid, type: 'button', role: 'tab', className: 'wbd_navgroup',
              'aria-selected': group.gid === activeGroup.gid ? 'true' : 'false',
              'data-on': group.gid === activeGroup.gid ? 'true' : 'false',
              'data-current': group.items.includes(tab) ? 'true' : 'false',
              /* The pages this group lists, so a driver can find a page's group
                 without clicking through all five. */
              'data-pages': group.items.join(','),
              tabIndex: group.gid === activeGroup.gid ? 0 : -1,
              ref: node => { groupRefs.current[group.gid] = node },
              id: `wbd-group-${group.gid}`,
              onMouseEnter: () => { cancelDockClose(); setGroupId(group.gid); setDockOpen(group.items.length > 1) },
              onFocus: () => { cancelDockClose(); setGroupId(group.gid); setDockOpen(group.items.length > 1) },
              onClick: () => {
                cancelDockClose()
                const same = group.gid === activeGroup.gid
                setGroupId(group.gid)
                if (!group.items.includes(tab)) {
                  setTab(group.items[0])
                  setDockOpen(group.items.length > 1)
                } else {
                  setDockOpen(group.items.length > 1 ? (same ? !dockOpen : true) : false)
                }
              },
            }, group.title))),
          ),
        /* Sub-tab dock exists only for groups that really have sub-pages. */
        activeGroup.items.length > 1 ? h('div', { className: 'wbd_navdock', onMouseEnter: cancelDockClose, onMouseLeave: scheduleDockClose },
          h('div', { className: 'wbd_tabs', role: 'tablist', 'aria-label': t('title'), onKeyDown: event => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); return step(1) }
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); return step(-1) }
            if (event.key === 'Home') { event.preventDefault(); setTab(flatIds[0]); tabRefs.current[flatIds[0]]?.focus?.(); return }
            if (event.key === 'End') { event.preventDefault(); setTab(flatIds.at(-1)); tabRefs.current[flatIds.at(-1)]?.focus?.() }
          } },
            h('span', { className: 'wbd_tabglider', 'aria-hidden': 'true',
              style: {
                transform: `translate(${glider.left}px, ${glider.top}px)`,
                width: `${glider.width}px`,
                height: `${glider.height}px`,
                opacity: activeTabInStrip && glider.width > 0 ? 1 : 0,
              } }),
            stripIds.map((id, index) => h('button', {
              key: `${activeGroup.gid}-${id}`, type: 'button', role: 'tab', 'aria-selected': tab === id ? 'true' : 'false', className: 'wbd_tab', 'data-on': tab === id ? 'true' : 'false',
              style: { '--ti': index },
              tabIndex: tab === id ? 0 : -1,
              ref: node => { tabRefs.current[id] = node },
              id: `wbd-tab-${id}`, 'aria-controls': 'wbd-workspace',
              onClick: () => jumpTo(id),
            }, tabLabel[id], tabCount[id] === null || tabCount[id] === undefined ? null : h('span', { className: 'wbd_tabnum' }, String(tabCount[id])))))) : null)

      const page = tab === 'saver' ? h(SaverPage, { t })
        : tab === 'ledger' ? h(LedgerPage, { t, ctx })
        : tab === 'logs' ? h(LogsPage, { t, ctx })
        : tab === 'gateway' ? h(GatewayPage, { t, ctx })
        : h(FreePage, { t, ctx, summary })

      return h('div', { className: 'wbd_root wbd_shell', ref: shellRef, 'data-wbd-effects': effects ? 'on' : 'off', 'data-wbd-active': active ? 'true' : 'false' },
        nav,
        h('div', { className: 'wbd_workspace', id: 'wbd-workspace', role: 'tabpanel', 'aria-label': t('title') }, page),
        h('footer', { className: 'wbd_shellfoot' },
          h('button', {
            type: 'button', className: 'wbd_linkbtn',
            onClick: () => setDisclaimerOpen(true),
          }, t('disclaimer.reopen'))),
        disclaimerOpen && disclaimer !== undefined
          ? h(Disclaimer, { t, copy: disclaimer, onClose: () => setDisclaimerOpen(false) })
          : null)
    }
    /**
     * The Free models destination is now the WorkBuddy control surface only.
     * Everything that used to sit here for anonymous/Kilo lanes — the status
     * hero, model roster, dashboard, forwarder, egress, lane exits, preferences
     * and news — has been removed. The only ornament kept is the aquarium,
     * rendered beside the WorkBuddy header as a purely decorative animation.
     */
    function FreePage(props) {
      const { t, ctx, summary } = props
      return h('div', { className: 'wbd_page wbd_workbuddy_stage' },
        h(ChannelsPage, {
          t, ctx, summary, embedded: true,
          art: h(Tank, { pct: 68, level: 'ok', size: 'xl', label: t('chan.title') }),
        }))
    }
    const PAGES = ['ann.performance', 'ann.preamble', 'ann.newlane', 'ann.models', 'ann.steps', 'ann.features', 'ann.updates']

    function announcementPortalHost() {
      let host = document.querySelector('[data-wbd-announcement-root]')
      if (host === null) {
        host = document.createElement('div')
        host.setAttribute('data-wbd-announcement-root', 'true')
        document.body.appendChild(host)
      }
      return host
    }

    /**
     * The disclaimer: what this build does not offer, and whose responsibility
     * a third-party channel is.
     *
     * Shown once on the first settings visit (and whenever the copy version
     * moves), then reopenable from the footer link so a user who dismissed it
     * can read it again. It never blocks the model lanes — acknowledging is a
     * settings write, not a gate on inference.
     */
    function Disclaimer(props) {
      const { t, onClose } = props
      const [busy, setBusy] = useState(false)
      const copy = props.copy
      const dismiss = async () => {
        if (busy) return
        setBusy(true)
        try { await post('/disclaimer/ack') } catch { /* ack is best effort */ }
        onClose()
      }
      const host = announcementPortalHost()
      useEffect(() => () => {
        if (host.parentNode !== null) host.parentNode.removeChild(host)
      }, [host])
      return ReactDOM.createPortal(h('div', { className: 'wbd_scrim' },
        h('div', { className: 'wbd_ann wbd_disclaimer', role: 'dialog', 'aria-modal': 'true', 'aria-label': copy.title },
          h('div', { className: 'wbd_annhead' },
            h('h2', { className: 'wbd_anntitle' }, copy.title),
            h('p', { className: 'wbd_annsub' }, copy.subtitle)),
          h('div', { className: 'wbd_annbody' },
            h('p', null, copy.intro),
            copy.sections.map(section => h('section', { key: section.id, className: 'wbd_disclaimersec' },
              h('h3', null, section.heading),
              h('p', null, section.body)))),
          h('div', { className: 'wbd_annfoot' },
            h('span', { className: 'wbd_note' }, t('disclaimer.version').replace('{n}', copy.version)),
            h('span', { className: 'spacer' }),
            h(Button, { kind: 'primary', disabled: busy, onClick: dismiss }, busy ? t('disclaimer.saving') : copy.accept)))), host)
    }

    function Announcement(props) {
      const { t, complete, openSection, page, setPage, summary, acknowledged } = props
      useEffect(() => { if (acknowledged) complete() }, [acknowledged, complete])
      /* Not `#root.inert`, even though the shell does that for its own onboarding
         modals: those portal out of `#root`, while a slot-mounted step stays
         inside it, and inert has no opt-out for descendants. Measured with it on,
         `document.elementFromPoint` over the next-page button returned BODY — the
         dialog could not be clicked at all. The full-viewport scrim already
         swallows every pointer event aimed at the app behind it. */
      const host = acknowledged ? null : announcementPortalHost()
      useEffect(() => () => {
        if (host && host.parentNode !== null) host.parentNode.removeChild(host)
      }, [host])
      if (acknowledged) return null
      const last = page === PAGES.length - 1
      const finish = async () => {
        try { await post(`/announcement/ack?version=${encodeURIComponent(summary?.announcementVersion ?? props.version)}`) } catch { /* ack is best effort */ }
        complete()
      }
      return ReactDOM.createPortal(h('div', { className: 'wbd_scrim' },
        h('div', { className: 'wbd_ann', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('title') },
          h('div', { className: 'wbd_annhead' },
            h('h2', { className: 'wbd_anntitle' }, t('title')),
            h('p', { className: 'wbd_annsub' }, t(PAGES[page]))),
          h('div', { className: 'wbd_steps', 'aria-hidden': 'true' },
            PAGES.map((key, index) => h('span', { key, className: 'wbd_step', 'data-on': index <= page ? 'true' : 'false' }))),
          h('div', { className: 'wbd_annbody', key: page }, h(PageBody, { page, t, summary })),
          h('div', { className: 'wbd_annfoot' },
            h('span', { className: 'wbd_note' }, t('ann.page').replace('{n}', page + 1).replace('{total}', PAGES.length)),
            h('span', { className: 'spacer' }),
            page === 0 ? h(Button, { kind: 'ghost', onClick: finish }, t('ann.later')) : h(Button, { kind: 'ghost', onClick: () => setPage(p => Math.max(0, p - 1)) }, '‹'),
            last
              ? h(Button, { kind: 'primary', onClick: async () => { await finish(); openSection?.('wb-deepseek') } }, t('ann.openSettings'))
              : h(Button, { kind: 'primary', onClick: () => setPage(p => Math.min(PAGES.length - 1, p + 1)) }, '›')))), host)
    }

    const list = (t, keys) => keys.map(key => h('li', { key }, t(key)))

    function PageBody(props) {
      const { t, summary } = props
      if (props.page === 0) return h(Fragment, null,
        h('h3', null, t('ann.performance')),
        h('div', { className: 'wbd_perfshots' },
          h('img', { src: performanceImages[0], alt: t('ann.shot0') }),
          h('img', { src: performanceImages[1], alt: t('ann.shot1') })))
      const page = props.page - 1
      if (page === 0) return h(Fragment, null,
        h('h3', null, t('ann.preamble')),
        h('p', null, t('ann.pitch')),
        h('ul', null, list(t, ['ann.p1', 'ann.p2', 'ann.p3'])))
      if (page === 1) return h(Fragment, null,
        h('h3', null, t('ann.newlane')),
        h('ul', null, list(t, ['ann.n1', 'ann.n2', 'ann.n3'])))
      if (page === 2) {
        // Advertised models first: this page is the tour a new user reads before
        // they pick anything, and a refused id at the top of it is a bad first
        // impression of a lane that is actually working.
        const rows = (summary?.catalog ?? []).slice().sort((a, b) => (a.route === null ? 1 : 0) - (b.route === null ? 1 : 0))
        if (rows.length === 0) return h('p', null, t('loading'))
        return h(Fragment, null,
          h('h3', null, t('ann.models')),
          h('div', { className: 'wbd_kv' }, rows.slice(0, 8).map(m => h('div', { key: m.id, className: 'wbd_kvc' },
            h('b', null, m.name),
            h('span', null, `${t(`state.${m.availability}`)} · ${m.vision ? t('tag.vision') : t('tag.text')} · ${kilo(m.contextWindow)}`)))),
          rows.some(m => m.availability === 'region-blocked') ? h('p', { className: 'wbd_note' }, t('hint.region')) : null)
      }
      if (page === 3) return h(Fragment, null,
        h('h3', null, t('ann.steps')),
        h('ul', null, list(t, ['ann.s1', 'ann.s2', 'ann.s3', 'ann.s4'])))
      if (page === 4) return h(Fragment, null,
        h('h3', null, t('ann.features')),
        h('ul', null, list(t, ['ann.f1', 'ann.f2', 'ann.f3', 'ann.f4', 'ann.f5'])))
      return h(Fragment, null,
        h('h3', null, t('ann.updates')),
        h('ul', null, list(t, ['ann.u1', 'ann.u2', 'ann.u3', 'ann.u4'])))
    }

    // ── registration ──────────────────────────────────────────────────────────
    // The shell mirrors the active language onto <html lang>, so a render-time
    // read survives a language switch without owning a subscription.
    function localeTag(ctx) {
      try {
        const snapshot = typeof ctx.locale?.getLocale === 'function' ? ctx.locale.getLocale() : ctx.locale?.getSnapshot?.()
        const value = snapshot?.active ?? ctx.locale?.locale
        return typeof value === 'string' ? value : document.documentElement.lang || 'en'
      } catch { return 'en' }
    }

    /**
     * Decide whether this page announces the last hot reload.
     *
     * The server acknowledgement is authoritative because it survives a new
     * origin: another port, another hostname, or the desktop shell's random
     * port all have an empty localStorage. The cache only suppresses a repeat
     * toast in the same origin; an unconfirmed server acknowledgement must
     * still be retried if its previous write failed or has not landed yet.
     */
    function reloadNoticePlan(meta, cached) {
      const at = Number(meta?.reloadedAt ?? 0)
      if (!Number.isFinite(at) || at <= 0) return { at: 0, show: false }
      const seen = Number(meta?.reloadNoticeSeen ?? 0)
      if (seen === at) return { at, show: false }
      if (cached !== undefined && cached !== null && String(at) === String(cached)) return { at, show: false }
      return { at, show: true }
    }

    /** Show the toast at most once, and retry any missing server acknowledgement. */
    async function announceReloadNotice(meta, cached, { show, ack, remember }) {
      const plan = reloadNoticePlan(meta, cached)
      if (plan.at <= 0) return { ...plan, shown: false }
      remember(plan.at)
      if (plan.show) show(plan)
      if (Number(meta?.reloadNoticeSeen ?? 0) !== plan.at) {
        try { await ack(plan.at) } catch { /* retry on the next check without repeating the toast */ }
      }
      return { ...plan, shown: plan.show }
    }


    const performanceImages = [
      'data:image/webp;base64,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',
      'data:image/webp;base64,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',
    ]
    function apply(ctx) {
      const t = ctx.locale.bind(NS)
      ctx.effect(() => ctx.locale.register(NS, { zh: DICT.zh, en: DICT.en, ru: DICT.ru }), 'our-free-model: dictionaries')

      ctx.effect(() => {
        const style = document.createElement('style')
        style.setAttribute('data-plugin', 'dsh-wb-deepseek')
        style.textContent = CSS
        document.head.appendChild(style)
        return () => style.remove()
      }, 'our-free-model: styles')

      ctx.effect(() => installClientInteractions(), 'our-free-model: interactions')

      // ── push subscription ───────────────────────────────────────────────────
      // One EventSource for the whole app surface: new announcements become
      // toasts (and OS notifications when opted in), urgent ones open a modal,
      // update availability and completed upgrades broadcast onto window so
      // whichever panel is mounted can refresh itself. EventSource reconnects
      // by itself; the hot reload closes every stream server-side, so a swap
      // simply shows up as a fresh `hello` a second later.
      let updatePromptSeen = ''
      let updatePromptRetryTimer
      function clearUpdatePromptRetry() {
        if (updatePromptRetryTimer !== undefined) {
          clearTimeout(updatePromptRetryTimer)
          updatePromptRetryTimer = undefined
        }
      }
      function scheduleUpdatePromptRetry(status) {
        clearUpdatePromptRetry()
        if (status === null || typeof status !== 'object' || status.managed === true || status.available !== true) return
        const until = Number(status.prompt?.snoozedUntil ?? 0)
        if (!Number.isFinite(until) || until <= Date.now()) return
        updatePromptRetryTimer = setTimeout(() => {
          updatePromptRetryTimer = undefined
          void retryUpdatePrompt()
        }, Math.min(until - Date.now() + 250, 0x7fffffff))
        updatePromptRetryTimer.unref?.()
      }
      async function retryUpdatePrompt() {
        try {
          const status = await api('/update/status')
          if (!updatePromptDue(status)) { scheduleUpdatePromptRetry(status); return }
          updatePromptSeen = status.latest
          showUpdateToast(status, t)
          showUpdatePrompt(status, t, {
            onResolved: (_action, next) => { scheduleUpdatePromptRetry(next ?? status) },
          })
        } catch { /* backend absent; the next page load tries again */ }
      }
      ctx.effect(() => {
        if (typeof EventSource !== 'function') return
        let osEnabled = false
        let disposed = false
        let source
        let retryTimer
        // 重连轮次必须活在 open() 之外：open() 每次重连都会重入，计数器若在里面
        // 会被清零，退避就永远是第一档而不是 30s 翻倍到 5 分钟。
        let retries = 0
        api('/announcements').then(payload => { osEnabled = payload?.notifyOs === true }).catch(() => {})
        const open = () => {
          if (disposed) return
          source = new EventSource(`${API}/events`)
          // 断连保护：服务端不可达时 EventSource 默认无限自动重连（持续占连接池）。
          // 连续失败达到上限先关闭让出连接，但按退避（30s 翻倍、封顶 5 分钟）定时
          // 重新打开——永久关闭让公告/更新/升级推送在宿主重启或休眠后整体静默失效，
          // 只有刷新页面才能恢复；退避重连在恢复连接性的同时保住连接池。
          let errCount = 0
          source.onopen = () => { errCount = 0; retries = 0 }
          source.onerror = () => {
            errCount += 1
            if (errCount < 5) return
            try { source.close() } catch { /* 已关闭 */ }
            if (disposed || retryTimer !== undefined) return
            retryTimer = setTimeout(() => {
              retryTimer = undefined
              open()
            }, Math.min(30_000 * 2 ** retries, 300_000))
            retries += 1
          }
          source.addEventListener('announcements', event => {
            errCount = 0
            let data
            try { data = JSON.parse(event.data) } catch { return }
            for (const item of data.items ?? []) {
              // `muted` means the host is holding a stale copy of the feed: it
              // may still list the item, but it may not open a full-screen
              // modal on the strength of a snapshot that could be out of date.
              // That is how a retracted urgent announcement (one whose
              // expiresAt was added after this install cached it) stops
              // interrupting people. The list entry stays; only the
              // interruption is withheld.
              if (item.muted === true) continue
              osNotify(t('toast.annTitle'), item.title)
              if (item.level === 'urgent') {
                if (urgentShownIds.has(item.id)) continue
                urgentShownIds.add(item.id)
                showUrgentModal({
                  title: `${t('news.urgentTitle')} · ${item.title}`,
                  html: item.html ?? '',
                  confirmLabel: t('news.gotIt'),
                  holdMs: (item.holdSeconds ?? 0) * 1000,
                  holdHint: t('news.holdHint'),
                  onClose: () => post('/announcements/ack', { id: item.id }),
                })
              } else {
                showToast({ title: t('toast.annTitle'), body: item.title, tone: item.level === 'warn' ? 'warn' : undefined })
              }
            }
            window.dispatchEvent(new CustomEvent('wbd:announcements', { detail: data }))
          })
          source.addEventListener('update', event => {
            let data
            try { data = JSON.parse(event.data) } catch { return }
            if (updatePromptDue(data)) {
              osNotify(t('toast.updateTitle'), t('toast.updateBody').replace('{latest}', data.latest ?? '').replace('{current}', data.current ?? ''))
              showUpdateToast(data, t)
              if (updatePromptSeen !== data.latest) {
                updatePromptSeen = data.latest
                showUpdatePrompt(data, t, {
                  onResolved: (_action, next) => { scheduleUpdatePromptRetry(next ?? data) },
                })
              }
            } else {
              scheduleUpdatePromptRetry(data)
            }
            window.dispatchEvent(new CustomEvent('wbd:update', { detail: data }))
          })
          source.addEventListener('upgraded', event => {
            let data
            try { data = JSON.parse(event.data) } catch { data = {} }
            updatePromptSeen = ''
            clearUpdatePromptRetry()
            dismissUpdateToasts()
            window.dispatchEvent(new CustomEvent('wbd:upgraded', { detail: data }))
          })
          source.addEventListener('hello', event => {
            let data
            try { data = JSON.parse(event.data) } catch { data = {} }
            window.dispatchEvent(new CustomEvent('wbd:hello', { detail: data }))
          })
        }
        // 升级场景：公告在页面关闭期间到达（插件重启后的首轮轮询），到达推送
        // 没有任何观看者。打开流之前补一次已读检查——最新一条未确认的 urgent
        // 照样弹层，关闭即 ack。显示过的一律不重复（本次页面生命周期内）。
        void (async () => {
          try {
            const view = await api('/announcements')
            // `muted` 与上面那条到达推送同义：宿主手里是过期快照，可以继续列
            // 出条目，但不能凭它弹全屏层。撤销公告正是走这条路生效的。
            const candidates = (view?.items ?? []).filter(item => item.level === 'urgent' && item.muted !== true && item.acked !== true && urgentShownIds.has(item.id) === false)
            const item = candidates.sort((left, right) => Number(right.createdAt ?? 0) - Number(left.createdAt ?? 0))[0]
            if (item === undefined || disposed === true) return
            urgentShownIds.add(item.id)
            showUrgentModal({
              title: `${t('news.urgentTitle')} · ${item.title}`,
              html: item.html ?? '',
              confirmLabel: t('news.gotIt'),
              holdMs: (item.holdSeconds ?? 0) * 1000,
              holdHint: t('news.holdHint'),
              onClose: () => post('/announcements/ack', { id: item.id }),
            })
          } catch { /* the modal is best effort; the center still lists it */ }
        })()
        open()
        return () => {
          disposed = true
          if (retryTimer !== undefined) { clearTimeout(retryTimer); retryTimer = undefined }
          try { source?.close() } catch { /* already closed */ }
          clearUrgentModal?.()
          clearUpdatePromptRetry()
          dismissUpdatePrompt()
        }
      }, 'our-free-model: push subscription')

      // An old install should hear about a newer release while it is in use,
      // even before the host's first delayed automatic check fires. When the
      // server has no check snapshot yet, ask once now (unless auto checks are
      // disabled) and reuse the returned status for the prompt.
      ctx.effect(() => {
        let alive = true
        void (async () => {
          try {
            let status = await api('/update/status')
            if (!alive || status?.managed === true) return
            if ((typeof status?.latest !== 'string' || status.latest === '') && status?.autoCheck === true) {
              try {
                const checked = await post('/update/check', undefined, 60_000)
                status = checked?.status ?? await api('/update/status')
              } catch { return }
            }
            if (!alive) return
            if (!updatePromptDue(status)) { scheduleUpdatePromptRetry(status); return }
            if (updatePromptSeen === status.latest) return
            updatePromptSeen = status.latest
            let resolved = false
            showUpdatePrompt(status, t, {
              onResolved: (_action, next) => { resolved = true; scheduleUpdatePromptRetry(next ?? status) },
              onUpgraded: () => { resolved = true },
              onClose: () => { if (alive && !resolved) showUpdateToast(status, t) },
            })
          } catch { /* backend absent; the SSE stream owns later attempts */ }
        })()
        return () => { alive = false; clearUpdatePromptRetry(); dismissUpdatePrompt() }
      }, 'our-free-model: update prompt')

      // A hot reload or in-app upgrade swaps this bundle while the page stays
      // open. The server records the acknowledgement, so the successor
      // announces what happened exactly once across every origin.
      ctx.effect(() => {
        void (async () => {
          try {
            const meta = await api('/meta')
            let cached = ''
            try { cached = window.localStorage?.getItem('wbd.reloadedAt') ?? '' } catch { /* storage unavailable */ }
            await announceReloadNotice(meta, cached, {
              show: () => showToast({
                title: meta.version !== '' ? `Wb-DeepSeek ${meta.version}` : 'Wb-DeepSeek',
                body: t('reload.done').replace('{n}', String(meta.reloadCount ?? 0)),
                actions: [{ label: t('reload.refresh'), onClick: () => { try { window.location.reload() } catch { /* top-level navigation refused */ } } }],
                holdMs: 12000,
              }),
              ack: at => post('/reload-notice/ack', { at }),
              remember: at => { try { window.localStorage?.setItem('wbd.reloadedAt', String(at)) } catch { /* ignore */ } },
            })
          } catch { /* backend absent */ }
        })()
        return () => {}
      }, 'our-free-model: reload notice')

      ctx.slots.inject('settings.section', () => ctx.slots.register({
        name: 'settings.section',
        id: 'wb-deepseek',
        order: 35,
        label: () => t('nav'),
        locale: NS,
      }, props => h(SettingsPage, { ...props, locale: localeTag(ctx), ctx })))

      ctx.slots.inject('settings.onboarding', () => ctx.slots.register({
        name: 'settings.onboarding',
        id: 'wb-deepseek-announcement',
        order: -50,
        locale: NS,
      }, props => h(AnnouncementGate, { ...props, t: Object.assign(x => t(x), { locale: localeTag(ctx) }) })))
    }
    /**
     * Owns the announcement's readiness.
     *
     * The onboarding coordinator mounts one ordered step at a time and waits for
     * the registrant to either show something or call `complete`. This renders
     * null until the ack state is known — a step that paints a skeleton then
     * removes it is worse than one that waits — and completes immediately when
     * the user already acknowledged the current copy version.
     */
    function AnnouncementGate(props) {
      const { t, complete, openSection, explicit } = props
      const [ack, setAck] = useState(undefined)
      const [summary, setSummary] = useState(undefined)
      const [page, setPage] = useState(0)
      useEffect(() => {
        let alive = true
        api('/announcement')
          .then(payload => { if (alive) setAck(payload) })
          .catch(() => { if (alive) setAck({ acknowledged: true, version: '' }) })
        api('/summary').then(payload => { if (alive) setSummary(payload) }).catch(() => {})
        // 超时兜底：3 秒拿不到 ack（后端挂起/超时/异常）→ 当作已 ack 主动放行——
        // 本组件是 settings.onboarding 协调器最先执行的 step（order:-50），complete 依赖 ack；
        // ack 永远 undefined 会永久卡住 onboarding 流程（连带阻塞后续 step 与主题启动画面）。
        const timer = setTimeout(() => {
          if (alive) setAck(current => current ?? { acknowledged: true, version: '' })
        }, 3000)
        return () => { alive = false; clearTimeout(timer) }
      }, [])
      const acknowledged = ack?.acknowledged === true && explicit !== true
      useEffect(() => {
        if (ack === undefined) return
        if (acknowledged) complete?.()
      }, [ack, acknowledged, complete])
      if (ack === undefined || acknowledged) return null
      return h(Announcement, { t, complete, openSection, page, setPage, summary, version: ack.version, acknowledged: false })
    }
    exports.apply = apply
    exports.inject = inject
    exports.name = 'wb-deepseek'
    // Headless test seams use the same stub React as scripts/client-lint.mjs.
    exports.__test = { parseSafeHtml, safeUrl, sanitizeStyle, htmlToDom, buildHeatCells, Heatmap, ChannelsPage, useEacLogin, EacAuth, DICT, useChannelRpc, Shell, Disclaimer, CSS, reloadNoticePlan, announceReloadNotice, Switch, ChannelCard, ago, until, showUpdateToast, showUpdatePrompt, updatePromptDue, dismissUpdatePrompt }
    return module.exports
  },
})
