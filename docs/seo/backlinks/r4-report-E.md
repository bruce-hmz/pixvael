# R4 批次 E 提交报告 — Pixvael Minecraft Map Art Generator

- 日期: 2026-11-19
- 执行: r4-agent-E（浏览器自动化，逐站提交）
- 目标 URL: https://pixvael.com/minecraft-map-art-generator
- 台账: `submissions-r4-E.tsv`（32 行，每站一行，含页面原文凭证）
- 批次清单: `r4-batch-E.txt`（32 站，全部按顺序处理完毕）

## 漏斗

| 指标 | 数量 | 占比 |
|---|---|---|
| 清单站数 | 32 | 100% |
| SUBMITTED（提交成功，含 1 站需邮件确认 phyco.org） | **18** | **56%** |
| NEEDS_CAPTCHA（图形式/算术式验证码，规则禁止代解） | 5 | 16% |
| NEEDS_LOGIN（提交时强制 Google OAuth） | 1 | 3% |
| SITE_ERROR（表单填完、提交被服务器报错） | 1 | 3% |
| DEAD（站点不可达 / 表单已移除） | 4 | 13% |
| SKIPPED（强制勾选/选择"AI 工具"分类，无法诚实填写） | 2 | 6% |
| NOT_A_DIRECTORY（非目录站） | 1 | 3% |

不付费、不注册登录、不解验证码、不虚称 AI —— 全程遵守；邮箱统一使用 123387447@qq.com（未触发 disposable 拦截，无需启用备用邮箱）。

## 每站明细

| # | 域名 | 状态 | 凭证 / 说明 |
|---|---|---|---|
| 1 | qdh.net | NEEDS_CAPTCHA | hCaptcha 图片挑战渲染（"请再试一次"），走人 |
| 2 | aitoolsandtrends.com | SITE_ERROR | guest 流程 + 0 美元 Contributor 方案走完，表单填满点提交后返回 "An error occurred while processing the request. Please contact the administrator" |
| 3 | aigenerator.tools | SUBMITTED | 弹窗 "Submission Successful … review within 1–3 business days"（分类选 Developer Tools，未选 AI 类） |
| 4 | findaidir.com | SUBMITTED | "Submission received. We will review it."（分类自由填写 Image Tools） |
| 5 | hunt.now | SUBMITTED | "✓ 已收到 1 个网址，审核通过后会出现在搜索中" |
| 6 | ctrlaltship.com | NEEDS_CAPTCHA | 算术验证码 "What is 9 + 4?"（hidden captcha_answer 字段），走人 |
| 7 | phyco.org | SUBMITTED | "Almost there - check your email … confirmation link"（3 步表单，上传 logo + 2 张官网截图；需点邮件确认链接，规则允许）。注意：站内交互会弹 popunder 广告页，已逐个关闭 |
| 8 | aipo.st | NEEDS_LOGIN | URL 自动填充全部完成、Pricing=Free，但提交跳转 /sign-in 强制 Google OAuth |
| 9 | aidb.live | SUBMITTED | "申请已提交成功 … 约 10 个工作日"（TinyMCE 详情 + 图标/封面上传） |
| 10 | haobgl.com | NEEDS_CAPTCHA | 图形验证码（图形验证码 + 刷新按钮），走人 |
| 11 | withaitools.com | SUBMITTED | "Minecraft Map Art Generator is now live!"（贴 URL 即时上架） |
| 12 | autoventure.live | SUBMITTED | "✓ Thanks! We got it — we'll be in touch shortly."（分类留空，全部选项均为 AI 前缀且非必填） |
| 13 | aimarketly.com | SUBMITTED | /submit/success "You're in the queue … permanent dofollow listing — no fees required"（分类 Gaming；$197 Featured 升级已忽略） |
| 14 | wenjingxiezuo.com | SKIPPED | contact 表单无后端（onsubmit 仅 alert）；真实表单 ai.wenjingxiezuo.com/submit 强制"项目分类*"且全部选项 AI 前缀，无法诚实选择 |
| 15 | ranktopai.com | NOT_A_DIRECTORY | AI 搜索可见度扫描 SaaS，无收录入口 |
| 16 | discoverthetools.com | SUBMITTED | "Submission received … added to the editorial review queue"（分类 Design Tools；"companyWebsite" 蜜罐字段留空） |
| 17 | catchaiinfo.com | SUBMITTED | "Submission Received Successfully! … pending editorial review"（分类 Productivity & Automation） |
| 18 | algoboost.algeris.com | DEAD | 两次尝试（新标签 + 刷新）均 Chrome 错误页，站点不可达 |
| 19 | knois.com | SUBMITTED | "Your suggestion is in the review queue."（分类 Images and design；"Leave this field empty" 蜜罐留空） |
| 20 | aifreetool.site | NEEDS_CAPTCHA | 图片验证码 + 提交前邮箱验证码双重门槛，走人 |
| 21 | aidirectory.live | SUBMITTED | "Submission Received! … 15–20 Days"（分类 Vectorizers；Sponsor 加急 upsell 已忽略） |
| 22 | aihuntshub.com | SUBMITTED | "Thank You! We've received your submission."（仅需 URL + 邮箱） |
| 23 | catalogo-ia.com | SUBMITTED | 跳转 /?ok=1 + "¡Gracias! Tu herramienta se ha enviado para revisión."（分类 Gaming；该站成功横幅默认渲染，以 ?ok=1 参数为准） |
| 24 | whatismyalternative.com | SUBMITTED | "Message sent — Thanks, Bruce."（topic=Suggest a product；Website 字段留空） |
| 25 | most-ai-mentions.com | DEAD | Cloudflare Error 525（源站 SSL 握手失败），刷新后复现 |
| 26 | 51f.cc | SUBMITTED | "请求已发送，感谢推荐。" |
| 27 | rddh.cn | NEEDS_CAPTCHA | 算术验证码 "安全验证 38 - 7 = ?"，走人 |
| 28 | ityk.net | DEAD | shoulu.html 已改为个人主页，无任何提交表单/收录入口 |
| 29 | ai-nav-build.com | SUBMITTED | "✅ 提交成功！…编号: SUB-MWN4SK95" |
| 30 | getaiverse.online | DEAD | 托管显示 "This deployment is temporarily paused"，刷新复现 |
| 31 | aigembox.com | SKIPPED | 提交被必填 "Tool category" 拦截，17 个选项全部 AI 前缀、无中立项，无法诚实选择 |
| 32 | aifinderz.com | SUBMITTED | "Thanks! Your AI tool was submitted for review."（分类 Image Editing） |

## 备注

- 提交均以 click 工具真实事件完成；蜜罐字段（qdh 无、knois "Leave this field empty"、discoverthetools "companyWebsite"、aigembox 第二个 "Website"、whatismyalternative "Website"）一律留空。
- 所有 SUBMITTED 均有页面原文或网络回执凭证；phyco.org 需后续人工点击邮件确认链接才算入审。
- 后续可回收站：ctrlaltship.com / rddh.cn（人工一次算术验证码即可补交）、aipo.st（人工 Google 登录一次）、aigembox.com / wenjingxiezuo.com（需接受 AI 分类才可提交，默认放弃）。
