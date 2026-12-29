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
