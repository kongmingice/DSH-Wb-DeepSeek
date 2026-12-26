    // Navigation manifest: 模型 opens WorkBuddy directly and 调优 opens the
    // Token Saver directly; both are single destinations without a sub-page dock.
    // 运维 keeps its dashboard/log/gateway sub-pages.
    const EFFECTS_KEY = 'ofm.visualEffects'
    const TAB_KEY = 'ofm.tab'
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
        className: 'ofm_nav',
        ref: navRef,
        'data-dock': dockOpen ? 'open' : 'closed',
        onMouseEnter: cancelDockClose,
        onMouseLeave: scheduleDockClose,
      },
        /* Floating Dynamic Island capsule: brand+active page | primary groups */
        h('div', {
          className: 'ofm_island',
          onMouseMove: event => {
            const rect = event.currentTarget.getBoundingClientRect()
            event.currentTarget.style.setProperty('--ofm-mx', `${Math.round(event.clientX - rect.left)}px`)
            event.currentTarget.style.setProperty('--ofm-my', `${Math.round(event.clientY - rect.top)}px`)
          },
        },
          h('button', {
            type: 'button',
            className: 'ofm_navbrand',
            title: `${t('title')} · ${tabLabel[tab] ?? ''}`,
            onClick: () => {
              cancelDockClose()
              const current = groupOf(tab)
              setGroupId(current.gid)
              setDockOpen(open => current.items.length > 1 ? !open : false)
            },
          },
            h('span', { className: 'ofm_navmark', 'aria-hidden': 'true' },
              h('img', { src: BRAND_ICON, alt: '' })),
            h('span', { className: 'ofm_navhere' },
              h('span', { className: 'ofm_navdot', 'aria-hidden': 'true' }),
              tabLabel[tab] ?? t('title'))),
          h('span', { className: 'ofm_navsep', 'aria-hidden': 'true' }),
          h('div', { className: 'ofm_navgroups', role: 'tablist', 'aria-label': t('nav.menu'), onKeyDown: event => {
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
            h('span', { className: 'ofm_groupglider', 'aria-hidden': 'true',
              style: { transform: `translate(${groupGlider.left}px, ${groupGlider.top}px)`, width: `${groupGlider.width}px`, height: `${groupGlider.height}px` } }),
            groups.map(group => h('button', {
              key: group.gid, type: 'button', role: 'tab', className: 'ofm_navgroup',
              'aria-selected': group.gid === activeGroup.gid ? 'true' : 'false',
              'data-on': group.gid === activeGroup.gid ? 'true' : 'false',
              'data-current': group.items.includes(tab) ? 'true' : 'false',
              /* The pages this group lists, so a driver can find a page's group
                 without clicking through all five. */
              'data-pages': group.items.join(','),
              tabIndex: group.gid === activeGroup.gid ? 0 : -1,
              ref: node => { groupRefs.current[group.gid] = node },
              id: `ofm-group-${group.gid}`,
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
        activeGroup.items.length > 1 ? h('div', { className: 'ofm_navdock', onMouseEnter: cancelDockClose, onMouseLeave: scheduleDockClose },
          h('div', { className: 'ofm_tabs', role: 'tablist', 'aria-label': t('title'), onKeyDown: event => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); return step(1) }
            if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); return step(-1) }
            if (event.key === 'Home') { event.preventDefault(); setTab(flatIds[0]); tabRefs.current[flatIds[0]]?.focus?.(); return }
            if (event.key === 'End') { event.preventDefault(); setTab(flatIds.at(-1)); tabRefs.current[flatIds.at(-1)]?.focus?.() }
          } },
            h('span', { className: 'ofm_tabglider', 'aria-hidden': 'true',
              style: {
                transform: `translate(${glider.left}px, ${glider.top}px)`,
                width: `${glider.width}px`,
                height: `${glider.height}px`,
                opacity: activeTabInStrip && glider.width > 0 ? 1 : 0,
              } }),
            stripIds.map((id, index) => h('button', {
              key: `${activeGroup.gid}-${id}`, type: 'button', role: 'tab', 'aria-selected': tab === id ? 'true' : 'false', className: 'ofm_tab', 'data-on': tab === id ? 'true' : 'false',
              style: { '--ti': index },
              tabIndex: tab === id ? 0 : -1,
              ref: node => { tabRefs.current[id] = node },
              id: `ofm-tab-${id}`, 'aria-controls': 'ofm-workspace',
              onClick: () => jumpTo(id),
            }, tabLabel[id], tabCount[id] === null || tabCount[id] === undefined ? null : h('span', { className: 'ofm_tabnum' }, String(tabCount[id])))))) : null)

      const page = tab === 'saver' ? h(SaverPage, { t })
        : tab === 'ledger' ? h(LedgerPage, { t, ctx })
        : tab === 'logs' ? h(LogsPage, { t, ctx })
        : tab === 'gateway' ? h(GatewayPage, { t, ctx })
        : h(FreePage, { t, ctx, summary })

      return h('div', { className: 'ofm_root ofm_shell', ref: shellRef, 'data-ofm-effects': effects ? 'on' : 'off', 'data-ofm-active': active ? 'true' : 'false' },
        nav,
        h('div', { className: 'ofm_workspace', id: 'ofm-workspace', role: 'tabpanel', 'aria-label': t('title') }, page),
        h('footer', { className: 'ofm_shellfoot' },
          h('button', {
            type: 'button', className: 'ofm_linkbtn',
            onClick: () => setDisclaimerOpen(true),
          }, t('disclaimer.reopen'))),
        disclaimerOpen && disclaimer !== undefined
          ? h(Disclaimer, { t, copy: disclaimer, onClose: () => setDisclaimerOpen(false) })
          : null)
    }
