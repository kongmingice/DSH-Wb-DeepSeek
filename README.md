# Wb-DeepSeek

Wb-DeepSeek 是基于 Our Free Model 移植修改的 DeepSeek Harness（DSH）插件：在 DSH 内安装后，登录 WorkBuddy 账号即可使用，无需其他操作。

## 功能

### 只保留 CodeBuddy 与 WorkBuddy

- 对话页的模型选择器只显示 **CodeBuddy（腾讯）** 与 **WorkBuddy（国际版）** 两个渠道的模型。
- 免费模型分组、地区免费模型和 DeepSeek 账号等其他入口不再显示；底层路由、已有会话与网关转发保持兼容，原有账号和配置不受影响。
- 设置页围绕这两个渠道做了精简：顶部为「模型 / 调优 / 运维」，WorkBuddy 卡片位于「模型」页，自动签到、延迟、轮转三个开关在标题下方，连接状态与账号备份也在该页。
- 已移除无关的推荐、反馈、搜索、模型工作室、聚合渠道，以及原免费模型页的模型清单、额度看板、本地转发和出口代理等入口。

### 顶部选择栏不再跳动

- 修复鼠标悬停在顶部「模型 / 调优 / 运维」选择栏时整条栏横向跳动的问题。原因是关闭动效时，旧的悬停复位规则会命中被悬停按钮的祖先导航容器，把用于布局的位移一并清掉；现在导航容器已排除在该规则之外。
- 选择栏回到原始位置，保留调大后的字号与尺寸，悬停反馈和子页面切换均正常。

### 自动签到

- 支持 CodeBuddy 国内版与 WorkBuddy 国际版的每日自动签到和手动领取。
- 修复单个异常账号拖累整条渠道的问题：只要同一渠道有账号确认今天已领取或领取成功，就记录该渠道当天已完成；失败或未确认的账号仍会如实报告，但不再抹掉其他账号的成功状态。
- WorkBuddy 国际版已启用签到状态查询、每日领取和自动签到，使用国际版计费接口：
  - `POST https://www.workbuddy.ai/v2/billing/meter/checkin-activity-status`
  - `POST https://www.workbuddy.ai/v2/billing/meter/daily-checkin`

### 品牌

- 插件显示名称统一为 **Wb-DeepSeek**，包括设置页、图标、提示文案以及 DSH 插件清单读取的语言元数据。
- 保留原有技术包名、插件 ID、数据目录与网关端口，升级不会破坏已有安装、账号与配置。

## 安装与使用

1. 在 DSH 中安装 Wb-DeepSeek 插件包，按提示重载或重启 DSH。
2. 打开插件设置页，在「模型」页登录 WorkBuddy 账号即可使用；CodeBuddy 国内版账号也在同一页管理。
3. 回到对话页，在模型选择器中即可看到这两个渠道的模型。

## 更新记录

各次修订的改动见 [CHANGELOG-WB-DEEPSEEK.md](CHANGELOG-WB-DEEPSEEK.md)。

## 许可证

本项目以 MIT License 开源，见 [LICENSE](LICENSE)。第三方组件遵循各自许可，相关文本与声明保留在 `LICENSES/`、`vendor/` 等目录中。
