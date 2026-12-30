<div align="center">

<img src="assets/ai-studio.png" width="88" height="88" alt="AI Studio 泉水 Q 图标">

# AI Studio · 把 AI 拉进同一个工作群

**一条需求，听几种方案。选中好点子，@ 一位成员把它做成能打开的文件。**

[**下载 Windows x64 安装包 · v1.1.0**](https://github.com/tdag/AI-Studio-Releases/releases/download/v1.1.0/AI-Studio-1.1.0-Setup.exe)　·　[最新稳定版](https://github.com/tdag/AI-Studio-Releases/releases/latest)　·　[版本记录](https://github.com/tdag/AI-Studio-Releases/releases)

无需账号即可体验离线演练　·　内置 Node.js　·　支持应用内更新

</div>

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

在[最新稳定版](https://github.com/tdag/AI-Studio-Releases/releases/latest)的 Assets 中选择以 `Setup.exe` 结尾的文件。`stable.json` 供客户端检查更新。这个仓库只用于发布安装包和使用说明，GitHub 自动生成的 Source code 压缩包不包含应用源码。

适用于 Windows x64，窗口需要 Microsoft Edge WebView2 运行时。当前安装器没有 Windows 代码签名。请核对下载仓库和对应版本说明中的 SHA-256。在下载目录打开 PowerShell，运行以下命令可查看 1.1.0 的文件摘要。

```powershell
Get-FileHash -Algorithm SHA256 -LiteralPath .\AI-Studio-1.1.0-Setup.exe
```

</details>

<details>
<summary><b>聊天和项目文件会发给谁？</b></summary>

聊天记录和交付文件保存在本机。使用外部模型时，接收方会收到本轮需求和你选择共享的上下文。项目开发会发送所选文件全文，请先核对范围，避免提交密钥或敏感资料。检查更新只向 GitHub 请求更新文件。

</details>

<details>
<summary><b>如何升级、备份或卸载？</b></summary>

- **更新**　从 1.1.0 起，在「设置与模型 → 版本与备份」检查稳定版、切换预览版或关闭检查。确认更新后，程序核验签名和安装包摘要，备份数据库并重启。安装失败时会尝试恢复旧程序。
- **旧版升级**　先备份，从系统托盘退出本地服务，再运行新版安装器，选择原来 `AI Studio.exe` 所在的目录。保留聊天、成员及交付文件，重启后需重新填写临时密钥。
- **备份**　数据库备份位于安装目录的 `runs/studio/backups`，请定期另存。外部项目需单独备份。
- **卸载**　先退出托盘服务，再从 Windows「已安装的应用」或安装目录内的 `Uninstall.exe` 卸载。默认保留本地数据。

</details>

---

[**下载最新稳定版，试试第一次交付 →**](https://github.com/tdag/AI-Studio-Releases/releases/latest)
