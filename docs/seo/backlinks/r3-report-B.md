# R3 Batch B — 外链提交报告

- 批次: R3-B（28 站，按 r3-batch-B.txt 顺序逐站处理）
- 日期: 2026-11-19
- 执行: r3-agent-B（浏览器自动化，Chrome 真实事件点击）
- 目标 URL: https://pixvael.com/minecraft-map-art-generator
- 提交身份: Pixvael Minecraft Map Art Generator / Bruce / 123387447@qq.com
- 台账: submissions-r3-B.tsv（28 行，每站一行，边干边写）

## 漏斗

| 阶段 | 数量 | 说明 |
|---|---|---|
| attempted | 28 | 全部 28 站都实际打开并处理（无未尝试项） |
| **submitted** | **9** | 表单受理成功，有页面原文/网络回执凭证 |
| unconfirmed / blocked 分类小计 | 19 | 见下 |
| ├ NEEDS_LOGIN | 5 | 提交要求账号（Google OAuth / Clerk / 邮箱登录） |
| ├ NEEDS_CAPTCHA | 2 | 图片验证码 1 + 验证组件不渲染 1 |
| ├ NEEDS_BADGE | 2 | 免费档强制挂对方徽章/反链 |
| ├ PAID_ONLY | 1 | $5 Binance Pay 付费listing，无免费档 |
| ├ SITE_ERROR | 6 | 表单坏死 / TLS 证书过期 / 广告拦截页 |
| ├ SKIPPED | 2 | 强制"必须是 AI 工具"声明 1 + 仅 mailto 提交 1 |
| └ DEAD | 1 | 站点改为 under development 挂起页 |

成功率: 9/28 = 32%。所有阻断均为规则内主动停手，无违规操作（未付款、未注册、未解验证码、未声称 AI）。

## 每站结果

| # | domain | status | evidence 摘要 |
|---|---|---|---|
| 1 | navxd.com | SUBMITTED | 「提交成功！感谢您提交「Pixvael Minecraft Map Art Generator」…3-5 个工作日审核」；分类=设计创意，价格=免费 |
| 2 | anyfp.com | NEEDS_BADGE | 跳转 tooltrove.net/submit；"keep the ToolTrove badge on your site…followed link" |
| 3 | indietools.work | NEEDS_BADGE | Free 档明示 "Backlink to Indie Tools required"（nofollow 链接） |
| 4 | aipulse.fyi | SUBMITTED | "Thanks for submitting your app! Please check your email to verify…"；Turnstile 自过；分类 Photography & Imaging |
| 5 | early.tools | NEEDS_LOGIN | 表单已填全，但必需 Logo 上传 POST /api/upload/logo 返回 401（无登录会话）；存在 "SUBMIT FOR FREE REVIEW" 免费通道 |
| 6 | ai262.com | SUBMITTED | 「提交成功，我们会尽快审核。」POST …/v1/submit 201；分类=other（非 AI） |
| 7 | innovaai.io | SKIPPED | "By submitting, you confirm this is a legitimate AI tool or service." — 强制 AI 声明，本工具非 AI，按规则放弃 |
| 8 | pulsegate.ai | SUBMITTED | POST /api/apps/submit 200 {"status":"submitted"}；"free, no signup" |
| 9 | aistarmap.com | SUBMITTED | 「已收到提交信息，感谢你帮助 AI星图 保持更新。」（实际表单在 /submit，非台账里的 /contact） |
| 10 | visionaryhub.ai | SITE_ERROR | 步骤 1-2 全过（含 logo+截图上传），步骤 3 "Video URL must start with https://" 空字段必填校验 bug，3 次尝试无法继续 |
| 11 | hereismysaas.com | NEEDS_LOGIN | "Add my website" 跳 /auth/signin?callbackUrl=/submit |
| 12 | iforai.com | SITE_ERROR | TLS 证书 2026-11-07 过期，Chrome 报错页打不开（curl -k 仍 200） |
| 13 | comparebestai.com | SITE_ERROR | 表单填全后 "Submit tool" 两次真实点击均无请求、无反应（水合失败） |
| 14 | thereisanaiforyou.com | SUBMITTED | "Thanks - submission received! Our team will review Pixvael…We've sent a confirmation to 123387447@qq.com." 分类 Image |
| 15 | sigpik.com | NEEDS_LOGIN | /submit 302 到 Google 登录页 |
| 16 | webapps.directory | SITE_ERROR | Standard Free 单选已选、表单填全，Submit 两次点击超时且无 POST、无确认文案 |
| 17 | getprojectradar.com | NEEDS_CAPTCHA | 全部填完+勾选同意，但 "Tick the Verify you are human box" — Turnstile 组件始终不渲染，提交按钮禁用 |
| 18 | cnarena.com | SUBMITTED | 302 到 /submit/success/ "Submission Received!…notify you once it's approved." Pricing=Free |
| 19 | simj.cn | NEEDS_CAPTCHA | 表单必填 图形验证码（图片码），按规则不解 |
| 20 | tools-hub.sweetai.work | SITE_ERROR | Free 档表单填全，Submit 两次点击页面卡死 32s+、无 POST 无反馈 |
| 21 | theseaitools.com | SKIPPED | 唯一提交控件是动态生成的 mailto: 链接（body 含全部字段），无 web 端点，需人工邮件客户端 |
| 22 | nosignuptools.com | SUBMITTED | "Thanks for your submission! We've received your tool…"；补齐 1 截图+1 标签后过校验；分类 Images |
| 23 | libraryofapps.com | NEEDS_LOGIN | Basics+Media 全填，Submit 302 /auth/signin "Please sign in to submit an app" |
| 24 | indexium.ai | SUBMITTED | CF7 "Thank you for your message. It has been sent."（POST feedback 200）；Subject=Add / Edit My Listing |
| 25 | surfingbear.ai | DEAD | 挂起页 "Under development · Launching December 2026"，仅剩上线通知邮箱表单 |
| 26 | seowebtoolkits.com | PAID_ONLY | "Pay the $5 listing fee…Binance Pay ID 35491141…upload a screenshot of the payment"，无免费档 |
| 27 | kkzui.com | SITE_ERROR | Google vignette 全屏广告每次交互都弹出并盖住 分类/提交 按钮（click "covered by other element"），一次重载还清空表单；表单两次填全但提交点击无法落点 |
| 28 | launchradar.xyz | NEEDS_LOGIN | Submit 打开 Clerk 登录弹窗（Google/邮箱密码） |

## 备注

- Email 全程使用 123387447@qq.com，未触发 disposable 拒信，未启用备用 yang2big@gmail.com。
- 未声称 AI：ai262 用 other 分类、indexium 走联系表单、cnarena 只选 Free 定价；innovaai.io 因强制 AI 声明放弃。
- aistarmap.com 台账 submit_url (/contact) 无表单，实际表单在 /submit（已按实际提交页记录）。
- indietools.work 台账 evidence 里价格数字被 shell 吞了 "$1"（显示 ".83 paid"），关键证据（Free 档要求反链）完整无误。
- 可人工跟进清单：NEEDS_LOGIN 5 站（注册账号后可 5 分钟内补交，表单字段已探明）；theseaitools.com 只需向 hello@theseaitools.com 发一封现成邮件（mailto body 已生成）；seowebtoolkits.com 需要站长决定是否付 $5。
