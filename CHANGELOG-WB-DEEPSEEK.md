# Wb-DeepSeek 更新记录

本文记录 Wb-DeepSeek 插件的功能改动。

当前修订：`wb-deepseek` 修订 19（包版本 `3.2.8`）

## 修订 19

- 仓库、npm 技术包名与安装后的包目录统一改为 **DSH-Wb-DeepSeek**。
- DSH 插件清单显示名为 **DSH-Wb-DeepSeek**；插件设置页、图标与界面品牌仍显示 **Wb-DeepSeek**。
- 安装包更名为 `DSH-Wb-DeepSeek-3.2.8.tgz`，内部 API、数据目录与 `wb-buddy` / `wb-workbuddy` 提供方保持不变。

## 修订 18

### 重试请求体修复

- 修复 `BuddyAdapter` 在重试分支引用已不存在的 `body` 变量、抛出 `ReferenceError: body is not defined` 的问题。
- 初始请求与重试请求现在统一使用已经过校验策略处理的 `preferredBody`：
  - HTTP 401/403 后刷新凭据重试；
  - HTTP 401/403 后切换账号重试；
  - 上游 `14003 model busy` 饱和等待后的重试；
  - HTTP 429 限流后切换账号重试。

### 独立底层身份，可与 Our Free Model 共存

- 技术包名改为 `dsh-wb-deepseek`，插件入口 ID 改为 `wb-deepseek`，不再占用 `dsh-our-free-model`。
- 插件只向 DSH 提供 `wb-buddy` 与 `wb-workbuddy` 两个账号渠道；对外请求仍使用 CodeBuddy / WorkBuddy 各自的接口与产品代码。
- 插件设置、频道账号、自动签到与网关密钥统一保存在 `~/.dsh/wb-deepseek`，不再写入原版的 `~/.dsh/our-free-model` 与 `~/.dsh/channel-pack`。
- 本机通道网关默认端口改为 `8327`，使用独立环境变量：`WB_DEEPSEEK_GATEWAY_PORT`、`WB_DEEPSEEK_GATEWAY_ENABLED`、`WB_DEEPSEEK_GATEWAY_API_KEY`、`WB_DEEPSEEK_CHANNEL_PACK_HOME`。
- 设置 API 改为 `/api/wb-deepseek`，渠道 RPC 改为独立的 `/api/wb-deepseek-channel-pack`，账户池服务与全局状态键均改为 Wb-DeepSeek 自己的命名空间。
- 浏览器端样式类、DOM 属性、事件名与本地存储键统一改用 `wbd` 前缀，不再与原版界面互相覆盖。
- 不再注册插件自带的独立免费模型路由，也不安装模型选择器过滤；系统自带的 `deepseek-account` / `deepseek-official` 及其他插件的模型保持可见。
- 频道页固定按「国内版、国际版」排序；国内版账号或模型全部关闭时仍保持在第一位，不再按连接状态沉到底部。

## 品牌与界面

- 插件可见名称统一为 **Wb-DeepSeek / WB-DEEPSEEK**，包括设置页、图标、提示文案以及 DSH 插件清单读取的 `locale/zh.json`、`locale/en.json` 元数据。
- 按个人 DSH 使用场景精简设置页：
  - 移除「关于」、推荐项目、反馈入口、顶部搜索与命令面板等非必要入口。
  - 只公开 CodeBuddy（腾讯）与 WorkBuddy（国际版）两个渠道。
  - 移除其余渠道的界面卡片与专属前端代码。
  - 移除聚合渠道、渠道扩展、模型工作室等页面。
  - 移除原免费模型页的模型清单、额度看板、本地转发、出口代理等界面，仅保留鱼缸动画作为 WorkBuddy 标题旁的装饰。
  - WorkBuddy 卡片位于「模型」页面；自动签到、延迟、轮转三个开关排列在标题下方左侧，鱼缸动画位于右侧，连接状态位于动画下方，账号备份位于国际版卡片下方。
  - 「调优」直达省 Token；「运维」保留数据看板、运行日志、网关设置；移除路由页、插件升级页和模型同步工具。
- 调整顶部「模型 / 调优 / 运维」选择栏的字号、内边距与布局，并最终恢复其原始水平位置。

## 对话模型选择器

- 插件自身只注册两个账号渠道 provider：
  - `wb-buddy` → CodeBuddy（腾讯）
  - `wb-workbuddy` → WorkBuddy（国际版）
- 不再接管或过滤宿主的 provider 目录，系统自带模型保持原样显示。
- 原插件自带的独立免费模型不再注册、不再发现、不再出现在网关模型清单中。

## 交互修复

- 禁用按钮、卡片在悬停/按压时的位移与回弹，只保留颜色、边框、阴影等反馈。
- 修复设置页顶部选择栏的横向跳动：
  - 根因是关闭动效时通用的 `:hover/:active { transform:none!important }` 规则也会命中被悬停按钮的祖先导航容器，把用于布局的 `translateX(-104px)` 清掉，导致整条选择栏瞬间右移约 104px。
  - 修复方式：从该复位规则中排除导航容器本身，保留布局变换，同时继续消除按钮自身的运动位移。
- 修复悬停跳动后，移除强制左移的 `translateX(-104px)`，使选择栏回到原始位置（相对内容列居中）。

## 自动签到

- 修复部分成功被整体判为未完成的问题：
  - 旧逻辑要求同一 provider 下 `failed === 0 && unconfirmed === 0` 才写入 `providerDates`；一个坏账号会让整条渠道当天不记账，界面一直显示「今日尚未签到」并反复重试整组账号。
  - 新逻辑：只要该 provider 至少有一个账号确认今天已领取或领取成功，即记录该渠道当天已覆盖；失败或未确认仍如实出现在结果摘要中，但不再抹掉其他正常账号的成功状态。
- 保留停用账号参与签到的原有行为；已知损坏的账号不删除、不修改，只在结果里报告失败。

## WorkBuddy 国际版签到

- 移除对国际版签到的两处硬编码拒绝：
  - `credits.status` 不再直接返回 `status: null`，而是按 `WORKBUDDY` 产品配置请求国际版签到状态。
  - `credits.claimAll` 不再直接返回「不支持每日签到」，而是走通用 Buddy 签到领取流程。
- 国际版继续使用 `WORKBUDDY.endpoint = https://www.workbuddy.ai`、`productCode = workbuddy` 及对应产品请求头，不复用国内站主机参数。
- 前端国际版渠道启用签到状态与领取能力。
- 自动签到现在会同时处理 CodeBuddy 国内版与 WorkBuddy 国际版；实测国际版账号领取成功并获得 25 积分。

## DSH 适配与兼容性

- 渠道包只为 `wb-buddy` 与 `wb-workbuddy` 注册适配器，不再占用其他插件的 provider ID。
- 修复因语言元数据未同步导致 DSH 插件清单仍显示旧名称的问题；`locale/zh.json` 与 `locale/en.json` 的 `meta.title` 均为 `Wb-DeepSeek`，描述同步更新。
- 保留 `LICENSE` 与第三方许可文件。

## 发布与数据

- 源码仓库与发行包不包含任何本机凭据、账号状态、Cookie、Token、自动签到记录或运行日志。
- 发行包内技术包名为 `dsh-wb-deepseek`，项目名称为 **Wb-DeepSeek**。
