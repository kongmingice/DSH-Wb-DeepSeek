# Wb-DeepSeek

Wb-DeepSeek is a DeepSeek Harness (DSH) plugin ported and modified from Our Free Model. Install it in DSH and sign in with your WorkBuddy account to start using it — no additional setup is required.

## Highlights

### Only CodeBuddy and WorkBuddy

- The model picker in chat lists models from only two channels: **CodeBuddy (Tencent)** and **WorkBuddy (International)**.
- Free-model groups, regional free models, the DeepSeek account entry and other options are no longer shown. Underlying routing, existing sessions and gateway forwarding remain compatible, so current accounts and settings keep working.
- The settings page is streamlined around these two channels. The top selector holds `模型 / 调优 / 运维`; the WorkBuddy card lives on the `模型` page, with the auto check-in, delay and rotation switches below its title, and connection status and account backup on the same page.
- Unrelated entries were removed: recommendations, feedback, search, model studio, aggregate channels, plus the old free-model page's model list, quota dashboard, local forwarding and egress proxy.

### Stable top selector on hover

- Fixed the whole top `模型 / 调优 / 运维` selector jumping sideways when the pointer hovers over it. With animations turned off, an old hover reset rule also matched the navigation container above the hovered button and cleared the transform used for its layout. The navigation container is now excluded from that rule.
- The selector is back at its original position, keeps its larger size and typography, and hover feedback and tab switching still work as before.

### Auto check-in

- Daily auto check-in and manual claiming are supported for both CodeBuddy (China) and WorkBuddy (International).
- Fixed one bad account marking a whole channel as unfinished. As soon as any account in a channel confirms that today's reward was already claimed or has just been claimed, that channel counts as done for the day. Failed or unconfirmed accounts are still reported, but they no longer erase the success of other accounts.
- WorkBuddy (International) now supports check-in status, daily claiming and auto check-in through its billing endpoints:
  - `POST https://www.workbuddy.ai/v2/billing/meter/checkin-activity-status`
  - `POST https://www.workbuddy.ai/v2/billing/meter/daily-checkin`

### Branding

- The plugin is shown as **Wb-DeepSeek** everywhere: settings page, icon, copy and the locale metadata read by the DSH plugin list.
- The original technical package name, plugin ID, data directory and gateway port are kept, so upgrades do not break existing installations, accounts or settings.

## Install and use

1. Install the Wb-DeepSeek plugin package in DSH, then reload or restart DSH when prompted.
2. Open the plugin settings and sign in with your WorkBuddy account on the `模型` page. CodeBuddy (China) accounts are managed on the same page.
3. Go back to chat. The model picker now shows models from these two channels.

## Changelog

See [CHANGELOG-WB-DEEPSEEK.md](CHANGELOG-WB-DEEPSEEK.md) for the changes in each revision.

## License

This project is released under the MIT License. See [LICENSE](LICENSE). Third-party components remain under their own licenses; the relevant texts and notices are kept in `LICENSES/`, `vendor/` and other original locations.
