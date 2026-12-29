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
