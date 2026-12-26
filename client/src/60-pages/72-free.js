    /**
     * The Free models destination is now the WorkBuddy control surface only.
     * Everything that used to sit here for anonymous/Kilo lanes — the status
     * hero, model roster, dashboard, forwarder, egress, lane exits, preferences
     * and news — has been removed. The only ornament kept is the aquarium,
     * rendered beside the WorkBuddy header as a purely decorative animation.
     */
    function FreePage(props) {
      const { t, ctx, summary } = props
      return h('div', { className: 'ofm_page ofm_workbuddy_stage' },
        h(ChannelsPage, {
          t, ctx, summary, embedded: true,
          art: h(Tank, { pct: 68, level: 'ok', size: 'xl', label: t('chan.title') }),
        }))
    }
