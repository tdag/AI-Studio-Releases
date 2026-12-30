<div align="center">

<img src="assets/ai-studio.png" width="88" height="88" alt="AI Studio 泉水 Q 图标">

# AI Studio · 把 AI 拉进同一个工作群

**在电脑上组一个 AI 团队，手机扫码就能发任务、看进度、验收网页。**

[下载最新版本](https://github.com/tdag/AI-Studio-Releases/releases/latest)　·　[打开手机网页版](https://tdag.github.io/AI-Studio-Releases/)

无需账号即可离线演练　·　同一网络下手机直连电脑　·　Windows 支持应用内更新

</div>

<!-- studio-downloads -->
## 下载 · v2.0.2

| 平台 | 下载与使用 |
| --- | --- |
| Windows x64 正式版 | [下载安装包](https://github.com/tdag/AI-Studio-Releases/releases/download/v2.0.2/AI-Studio-2.0.2-Setup.exe) |
| Mac Apple Silicon（M 系列） | [未签名测试版](https://github.com/tdag/AI-Studio-Releases/releases/download/v2.0.2/AI-Studio-2.0.2-macOS-Apple-Silicon-Unsigned-Beta.zip) |
| Mac Intel | [未签名测试版](https://github.com/tdag/AI-Studio-Releases/releases/download/v2.0.2/AI-Studio-2.0.2-macOS-Intel-Unsigned-Beta.zip) |
| iPhone 和 Android | [打开手机网页版](https://tdag.github.io/AI-Studio-Releases/) |

[更新说明与文件校验值](https://github.com/tdag/AI-Studio-Releases/releases/tag/v2.0.2) · [所有版本](https://github.com/tdag/AI-Studio-Releases/releases)

**Mac 测试说明**　两个包均未做 Apple 开发者签名、公证或 Mac 真机验收，系统可能阻止打开。解压后运行 AI Studio.app，工作台在默认浏览器中打开。
<!-- /studio-downloads -->

## 在电脑上粘贴文件和编辑消息

在普通工作群点输入框，按 **Ctrl+V** 粘贴截图或文件，也可以拖入文件或点回形针。每轮支持一份附件。点文件名可预览，点 × 移除。确认发送后，附件才会保存在本机。

图片、音视频和 PDF 仅在电脑上保存，AI 无法读取。已取消原有的 9 MB 媒体和 24 KB 文本附件限制，大文件会占用本机和备份空间。需要把文本发给 AI 时，可在「上下文与定时」勾选共享不超过 24,000 字的文本附件。账号聊天群仍只支持文字。

**Markdown 输入与预览**　输入标题、加粗、列表或代码块时会自动显示预览，点「Markdown 预览」即可收起。粘贴带标题、加粗或列表的常见富文本时，输入框会将其转换为可编辑的 Markdown。

**阅读与复制**　打开已有对话，AI 回复、总结和「对比与采纳」中的标题、重点、列表、表格和代码块会自动排版。点「复制」可保留 Markdown 原文。点击文中的链接可复制网址，外部图片只显示说明文字。

## 用手机给电脑派个任务

1. 手机和电脑连同一个可信 Wi-Fi，或使用允许设备互访的热点。在电脑点 **创作群 · 手机 → 设备 → 手机扫码直连 → 生成配对二维码**。
2. 用手机相机扫码，在浏览器点 **连接这台电脑 → 发送回执到电脑**。收到提示后回到原页面，核对两端的六位数字。二维码 3 分钟内有效，请勿转发。
3. 数字一致后，在电脑选「产品讨论组」，勾选「清单」和「核对」，设置调用次数，打开「允许派单、预览文件和验收」，确认连接。
4. 手机切到「派单」，选「清单」，输入「画海报，写文案，确认时间」。打开交付的 **checklist.html** 看效果，再点「确认验收」或「退回修改」。

<p align="center">
  <img src="assets/mobile-chat.png" width="38%" alt="手机在工作群里查看本地成员的回复">
  <img src="assets/mobile-preview.png" width="38%" alt="手机预览工作群交付的清单网页">
</p>

演练使用本地工具。想让 AI 自动回复，先在电脑配置可用的 CLI 或 API 成员，再在配对时授权。即梦、可灵等手动渠道仍需在对应应用生成作品后带回。

**连接范围**　电脑保持开机并留在直连页，可最小化。每次授权最长 1 小时，电脑可随时撤销。手机只看到本次直连任务，无法浏览电脑上的历史群聊。GitHub Pages 只提供手机网页，聊天和交付通过局域网直连，不支持跨公网中转。想取消已发出的任务，请先点「停止任务」再断开。

## 电脑工作台

![AI Studio 工作台，左侧切换项目和工作群，中间输入需求，右侧查看 Codex、Claude、千问和豆包的配置状态](assets/workgroup.png)

## 从一个问题到一个能试用的网页

假设你要办一场周末市集。你想听听不同意见，但不想在几个聊天窗口之间反复复制需求。

**1 · 在群里问一次**　选择「讨论」，把同一个问题发给已配置的成员。发送前可以调整接收人、查看共享内容和预计调用次数。

> 周末市集要做一个摊位报名页。请各提一个最值得保留的功能，并说说为什么。

**2 · 只带走有用的建议**　打开「对比与采纳」，并排看回复。对某个方案有疑问就点「只追问这位」。勾选想保留的内容，点「采纳并创建任务」。

**3 · 指定一位成员交付**　选择「独立交付」和能生成文件的成员，补上验收要求，再确认执行。可以这样写。

> @Codex 请做一个可离线打开的报名页原型，交付单个 index.html。填写摊位名和品类后可以预览报名卡，漏填时要有提示。不要提交到服务器。

拿到 HTML 后，点「打开页面」试填一次。满意就「确认验收」，需要调整就「退回修改」。如果要改已有项目，选择「项目开发」，限定可修改的文件，再审查差异、决定是否写回。

## 还没接入 AI？先做一份可勾选的出行清单

1. 运行安装包，选择可写入的本机文件夹。安装完成时可勾选「创建桌面快捷方式」。
2. 首次打开，点 **开始引导 → 预览离线演练 → 开始运行**。
3. 点 **打开页面**，试着勾选「检查车票」。点「下载原文件」即可保存 `checklist.html`。

| 第一次使用 | 实际生成的网页 |
| :---: | :---: |
| ![首次引导，提供离线交付、AI 接入和群成员设置三个步骤](assets/guide.png) | ![运行预览中的出行清单，检查车票一项已勾选](assets/checklist.png) |

演练由内置的「清单」和「核对」工具按本地规则完成，不调用模型，也不消耗 API 额度。

## 把常用的 AI 加进群

在 **设置与模型 → AI 安装与检测** 查看安装、登录和检测步骤。到「成员与模型」选择服务及模型，最后在群设置中勾选成员。

| 你已经有的工具 | 接入方式 |
| --- | --- |
| Codex、Claude Code、千问 Qwen Code、DeepSeek DSH、豆包 Doubao CLI、火山方舟 Ark CLI | 选择对应的命令行工具，按指引配置账号或密钥 |
| 模型服务的 API Key | 选择服务，填写密钥和模型 |
| 本机运行的模型 | 配置本地兼容接口 |
| 只使用桌面聊天应用 | 选择手动回传，复制需求并粘贴回复 |

截图展示的是示例群配置。安装包不附带第三方账号、模型或调用额度。可用模型和费用取决于你的服务商及账号权限。

## 使用前常见问题

<details>
<summary><b>下载哪个文件？如何核对安装包？</b></summary>

Windows 选 `Setup.exe`。Mac 测试用户请在「关于本机」查看芯片，按 M 系列或 Intel 下载相应 ZIP。`stable.json` 供客户端检查更新。这个仓库只用于发布安装包和使用说明，GitHub 自动生成的 Source code 压缩包不包含应用源码。

Windows x64 窗口需要 Microsoft Edge WebView2 运行时。当前安装器没有 Windows 代码签名。请核对下载仓库和对应版本说明中的 SHA-256。在 PowerShell 运行以下命令，按提示输入下载文件的完整路径。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath (Read-Host '下载文件的完整路径')
```

</details>

<details>
<summary><b>聊天和项目文件会发给谁？</b></summary>

聊天记录和交付文件保存在本机。使用外部模型时，接收方会收到本轮需求和你选择共享的上下文。项目开发会发送所选文件全文，请先核对范围，避免提交密钥或敏感资料。检查更新只向 GitHub 请求更新文件。

</details>

<details>
<summary><b>Windows 如何升级、备份或卸载？</b></summary>

- **更新**　从 1.1.0 起，在「设置与模型 → 版本与备份」检查稳定版、切换预览版或关闭检查。确认更新后，程序核验签名和安装包摘要，备份数据库并重启。安装失败时会尝试恢复旧程序。
- **旧版升级**　先备份，从系统托盘退出本地服务，再运行新版安装器，选择原来 `AI Studio.exe` 所在的目录。保留聊天、成员及交付文件，重启后需重新填写临时密钥。
- **备份**　数据库备份位于安装目录的 `runs/studio/backups`，请定期另存。外部项目需单独备份。
- **卸载**　先退出托盘服务，再从 Windows「已安装的应用」或安装目录内的 `Uninstall.exe` 卸载。默认保留本地数据。

</details>

---

[**下载最新稳定版，试试第一次交付 →**](https://github.com/tdag/AI-Studio-Releases/releases/latest)
