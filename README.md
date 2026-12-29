# Wb-DeepSeek

Wb-DeepSeek 是基于 Our Free Model 移植修改的 DeepSeek Harness（DSH）插件：在 DSH 内安装后，登录 WorkBuddy 账号即可使用，无需其他操作。

仓库与安装包名称为 **DSH-Wb-DeepSeek**，插件设置页显示的品牌名保持 **Wb-DeepSeek**。

## 功能

### 只保留 CodeBuddy 与 WorkBuddy

- Wb-DeepSeek 只向 DSH 提供 **CodeBuddy（腾讯）** 与 **WorkBuddy（国际版）** 两个账号渠道；系统自带的 DeepSeek 模型保持可见、可正常使用。
- 插件自带的独立免费模型已从运行路径和网关清单中移除，不再注册或发现；已有账号和配置不受影响。
- 频道页按固定顺序展示：WorkBuddy 国内版在第一位，国际版在第二位；国内版账号或模型全部关闭时也保持原位，不会沉到底部。
- 设置页围绕这两个渠道做了精简：顶部为「模型 / 调优 / 运维」，WorkBuddy 卡片位于「模型」页，自动签到、延迟、轮转三个开关在标题下方，连接状态与账号备份也在该页。
- 已移除无关的推荐、反馈、搜索、模型工作室、聚合渠道，以及原免费模型页的模型清单、额度看板、本地转发和出口代理等入口。

### 自动签到

- 支持 CodeBuddy 国内版与 WorkBuddy 国际版的每日自动签到和手动领取。
- 修复单个异常账号拖累整条渠道的问题：只要同一渠道有账号确认今天已领取或领取成功，就记录该渠道当天已完成；失败或未确认的账号仍会如实报告，但不再抹掉其他账号的成功状态。
- WorkBuddy 国际版已启用签到状态查询、每日领取和自动签到，使用国际版计费接口：
  - `POST https://www.workbuddy.ai/v2/billing/meter/checkin-activity-status`
  - `POST https://www.workbuddy.ai/v2/billing/meter/daily-checkin`

### 请求重试修复

- 修复上游返回 401/403、`14003 model busy` 或 429 限流后，重试分支引用已不存在的 `body` 变量导致整轮报 `body is not defined` 的问题。
- 初始请求与四处重试现在统一复用已经过请求头策略处理的 `preferredBody`。

### 品牌

- 插件显示名称统一为 **Wb-DeepSeek**，包括设置页、图标、提示文案以及 DSH 插件清单读取的语言元数据。
- 底层使用独立的技术包名 `dsh-wb-deepseek`、插件 ID `wb-deepseek`、数据目录 `~/.dsh/wb-deepseek`、网关端口 `8327` 与提供方标识 `wb-buddy` / `wb-workbuddy`，可以和原版 Our Free Model 同时安装运行。
- 设置 API、渠道 RPC、浏览器样式和本地存储均使用独立命名空间，不会覆盖原版插件的配置或账号数据。

## 下载

安装包与校验文件见 [Releases](https://github.com/kongmingice/DSH-Wb-DeepSeek/releases)。

## 安装与使用

1. 在 DSH 中安装 Wb-DeepSeek 插件包，按提示重载或重启 DSH。
2. 打开插件设置页，在「模型」页登录 WorkBuddy 账号即可使用；CodeBuddy 国内版账号也在同一页管理。
3. 回到对话页，在模型选择器中即可看到这两个渠道的模型。

## 更新记录

各次修订的改动见 [CHANGELOG-WB-DEEPSEEK.md](CHANGELOG-WB-DEEPSEEK.md)。

## 许可证

本项目以 MIT License 开源，见 [LICENSE](LICENSE)。第三方组件遵循各自许可，相关文本与声明保留在 `LICENSES/`、`vendor/` 等目录中。
