    exports.apply = apply
    exports.inject = inject
    exports.name = 'our-free-model'
    // Headless test seams use the same stub React as scripts/client-lint.mjs.
    exports.__test = { parseSafeHtml, safeUrl, sanitizeStyle, htmlToDom, buildHeatCells, Heatmap, ChannelsPage, useEacLogin, EacAuth, DICT, useChannelRpc, Shell, Disclaimer, CSS, reloadNoticePlan, announceReloadNotice, Switch, ChannelCard, ago, until, showUpdateToast, showUpdatePrompt, updatePromptDue, dismissUpdatePrompt }
    return module.exports
  },
})
