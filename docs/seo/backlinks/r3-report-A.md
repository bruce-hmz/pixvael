# Pixvael 外链战役 R3 — 批次 A 提交报告

- 日期：2026-11-19
- 提交对象：https://pixvael.com/minecraft-map-art-generator
- 执行：r3-agent-A（浏览器自动化，逐站人工路径填写）
- 台账：`submissions-r3-A.tsv`（28 行，每站一行）
- 目标清单：`r3-batch-A.txt`（28 站全部处理，无一遗漏）

## 漏斗总览

| 指标 | 数量 | 说明 |
|---|---|---|
| Attempted（尝试处理） | **28** | 清单内全部站点均打开并尝试 |
| Submitted（确认提交成功） | **10** | 页面成功文案 / API 回执 / listing 已生成 |
| Submitted unconfirmed（已发出但无确认） | **1** | 数据已随 GET 发往服务器，无成功文案 |
| Blocked（被硬性条件挡住） | **9** | 登录 5 · 验证码 2 · 反链 1 · 付费 1 |
| Site error（站点故障） | **4** | 打不开 / 提交处理挂死 / 服务器错误 |
| Skipped（无诚实可行的自动化路径） | **4** | 无表单仅微信/邮件、强制 AI 声明、强制同域邮箱 |

有效提交数（含 unconfirmed）：**11 / 28**。

## 关键执行说明

- 全程遵守铁律：未付款、未注册/登录任何账号、未解任何验证码（reCAPTCHA 图片挑战一出现即停）、未编造任何数据（流量/收入/评价数一律留空）。
- 所有蜜罐字段（"Leave this field empty"、"请勿填写此项"、"Fax"、"_website"、"_honey"、无必填标记的裸 "Website" 框）一律留空。
- 最终提交一律使用 click 真实事件；提交成功凭证以页面成功文案原文或网络回执（API JSON / Formspree 200 / listing URL）为准。
- 邮箱：全部使用 123387447@qq.com，未触发 disposable 拦截，无需切换 gmail（ooxl.com 是因要求产品同域名邮箱而跳过，非邮箱被拒）。
- 遇到表单预填他人产品数据（aiatlasdictionary.com 残留 DeskConcert AI）只覆盖了我方字段。
- 两个站点（artelligence.ma、toolmango.com）弹出了第三方广告页/收费站（toosio.com ₹199、libraryofapps.com），均已关闭未交互，已记录在台账 evidence。
- aipulse.is 因表单 Category\* 强制在纯 AI 类目中选择（任选即声称本工具是 AI），按"绝不声称本工具是 AI"铁律记 SKIPPED。

## 每站结果

| domain | status | evidence 摘要 |
|---|---|---|
| visalytica.com | SITE_ERROR | TLS 握手被断（SSL_ERROR_SYSCALL），HTTP 000，浏览器错误页两次 |
| aiatlasdictionary.com | NEEDS_LOGIN | 点 "Submit for owner review" 跳 /login 要求 magic-link 登录 |
| indiemakershub.com | NEEDS_LOGIN | /submit/form/ 直接重定向 Google 登录页 |
| rankdude.ai | PAID_ONLY | 仅 $100 Listing / $200 Listing+review 两档，必勾付费条款，无免费路径 |
| draqee.com | NEEDS_CAPTCHA | 表单填好但 reCAPTCHA v2 弹图片挑战，未解 |
| startup88.com | SUBMITTED | Typeform 15 题答完（拒 $9.95 付费插队），"You made it :) Thanks very much for submitting your Startup." |
| joinly.xyz | SITE_ERROR | 两次提交均跳 /submissions 返回 `{"error":true,"reason":"Something went wrong."}` |
| bimiseek.com | SKIPPED | 入驻页无表单，仅"添加微信"联系站长 |
| aitoolboard.com | SITE_ERROR | 表单完整填好两次，点 Submit 页面 JS 挂死、零请求发出，复现 |
| toolfountain.com | SKIPPED | "Online submissions are being prepared"，仅 mailto:hello@toolfountain.com |
| ordinalin.com | NEEDS_LOGIN | "Check website →" 弹窗要求 Google 登录 |
| omnitools.ai | SUBMITTED | 中文表单，"提交成功！感谢您的提交。我们的编辑团队将尽快审核…" |
| artelligence.ma | NEEDS_CAPTCHA | reCAPTCHA v2 弹图片挑战；页面另弹 toosio.com 收费站广告页（已关） |
| ai-toolbase.com | NEEDS_LOGIN | "Google sign-in required ... Sign in with Google to submit" |
| youaremyai.com | SUBMITTED | "Thanks. We check the site first; if it is live we list it and email you. Listing is free." |
| worktoolmap.com | SUBMITTED | "Request received"，参考号 532eeb55-f109-4b1b-a157-c629bf38dbc4 |
| aipulse.is | SKIPPED | Category\* 只剩纯 AI 类目可选，选任一即声称是 AI → 弃填 |
| vettedtool.com | SITE_ERROR | "Server Error" 页，重载不恢复 |
| toolmango.com | SUBMITTED | "Does it use AI?"=No；POST /api/submit-tool → `{"ok":true,"slug":"pixvael-minecraft-map-art-generator"}`；弹 libraryofapps.com 广告页（已关） |
| toolbrain.net | SUBMITTED_UNCONFIRMED | GET 提交（全参数在 URL），无成功文案；首次点击触发 Google vignette 广告已关闭后重提 |
| aigrowthrank.com | SUBMITTED | POST /api/submissions → 200 `{"ok":true}`（Free standard queue） |
| digitaldany.com | SUBMITTED | "Thanks — your product has been added to the directory." |
| ooxl.com | SKIPPED | 强制要求与产品同域名邮箱（明确拒 Gmail/Outlook），无 @pixvael.com 邮箱且不编造 → 留待用真实域名邮箱重提 |
| automateandtweak.com | SUBMITTED | Listing Request 联系表单，"Message sent successfully" |
| mycocoon.life | SUBMITTED | 页内嵌表单，Formspree POST 200，"Submission received. ... within 5 business days." |
| sealbook.bobwork.ai | SUBMITTED | listing 已自动生成：sealbook.bobwork.ai/p/pixvael-minecraft-map-art-generator/（Pending review） |
| laicaila.com | NEEDS_LOGIN | "提交工具需要登录账号，注册后即可保存投稿并跟踪审核进度" |
| cloudsai.cn | NEEDS_BADGE | 腾讯文档表单要求先在我站挂其链接"否则不收录"，必答"是否已经添加本站链接" |

## 建议后续动作

1. **可立即重试（低成本）**：joinly.xyz、aitoolboard.com、vettedtool.com、visalytica.com —— 均为站点侧故障，隔天重试可能直接成功。
2. **需要人工/资源投入**：
   - ooxl.com：准备一个真实 @pixvael.com 邮箱后重提（表单已验证其余字段可填）。
   - cloudsai.cn：若愿意在 pixvael.com 友链位挂 cloudsai 链接即可提交。
   - NEEDS_LOGIN 5 站：需要注册账号才能继续，超出本次授权范围。
   - toolfountain.com：发邮件到 hello@toolfountain.com（标题 "Free ToolFountain software listing"）。
   - bimiseek.com：微信人工联系站长。
3. **待审核跟踪**：10+1 个已提交站点均为人工审核制（1-5 个工作日到数周），注意收件箱（123387447@qq.com）。
