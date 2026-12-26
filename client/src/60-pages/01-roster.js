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
          (model.route === 'our-free-model' ||
            (model.route === 'our-free-model-region' && data.settings?.exposeRegionModels !== false))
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
