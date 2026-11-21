# R3 批次 C 提交报告

- 日期: 2026-11-19
- 产品: Pixvael Minecraft Map Art Generator (https://pixvael.com/minecraft-map-art-generator)
- 台账: `submissions-r3-C.tsv` (owner: r3-agent-C, batch: R3-C, round: 3)
- 目标清单: `r3-batch-C.txt` (28 站,全部逐个尝试)

## 漏斗

| 指标 | 数量 | 站点 |
|---|---|---|
| attempted (尝试提交) | 28 | 全部 28 站均打开并评估 |
| submitted (成功提交,等审核) | 14 | creatorstoolbox, tally-creatoreconomytools, falcoscan, conversiongems, thedailyworkflow, saasolution, indiemakerlist, epictools, wishmeteor, linkgo, toolsground, directory.websdocs, pwa.directory, ai-nav.space |
| submitted_unconfirmed | 0 | — |
| blocked (登录/验证码/徽章/付费拦截) | 8 | 详见下表 |
| site_error / dead (站点打不开) | 3 | findaitools.co, findyourtool.com, stackviso.com |
| skipped (不可诚实满足站方硬性条件) | 3 | aicompare.ninja (强制要求是 AI), aimaper.com (强制自有域名企业邮箱), theaipedia.io (仅邮箱联系无表单) |

### blocked 明细

| 类型 | 数量 | 站点 |
|---|---|---|
| NEEDS_LOGIN | 5 | aiindigo.com, worthtotry.com (magic link), linkrena.com, prouct.com, 10words.io |
| NEEDS_CAPTCHA | 1 | kuailing.com (图形验证码 + 必填封面图) |
| NEEDS_BADGE | 1 | kf369.cn (公益收录需先挂对方友链,直投已关,赞助 100 元/个) |
| PAID_ONLY | 1 | toosio.com ($2.30 一次性 listing fee, Razorpay) |

## 每站结果

| domain | status | evidence 摘要 |
|---|---|---|
| creatorstoolbox.com | SUBMITTED | "Your product is submitted. Choose any extra visibility you'd like, or continue with the free listing." (粘贴 URL 向导自动抓取,Gaming 社区) |
| aiindigo.com | NEEDS_LOGIN | "Please sign in to submit a tool... Or email the details to contact@aiindigo.com." POST /api/submit → 401 |
| worthtotry.com | NEEDS_LOGIN | 点 Start 跳 /signin magic-link: "We email you a link and you press it." |
| kf369.cn | NEEDS_BADGE | 投稿须知: 公益收录需先加友链;直接投稿功能已关闭(防注入);赞助收录 100 元/个;需登录 |
| tally-creatoreconomytools | SUBMITTED | 跳 creatoreconomytools.com/success "Submission Received!... visible within the next 3-5 days." (表单预填了第三方残留 DeskConcert AI,只覆盖自己字段;logo 已传;付费推荐全部答 No) |
| falcoscan.com | SUBMITTED | "Pixvael Minecraft Map Art Generator is in review." Standard Free 队列;会话已是 yang2big@gmail.com(自动建号);拒绝 $2.99 Excel 与 $5-100 捐赠;徽章为可选未挂 |
| linkrena.com | NEEDS_LOGIN | 表单提交后 POST /api/submit → 跳 /login?callbackUrl=/submit |
| aicompare.ninja | SKIPPED | 收录标准明文 "Real AI relevance: artificial intelligence is an essential part of the product." 本工具是确定性图像处理,不声称 AI |
| conversiongems.com | SUBMITTED | "Thanks — your tool has been submitted for review." (Design & Creative / Free,营销勾选已取消) |
| aimaper.com | SKIPPED | 邮箱政策: "Use a work email on the tool's own domain... Free email providers are not accepted." qq.com 被拒,gmail 亦被静默拦截,无 pixvael.com 邮箱 |
| indiemakerlist.com | SUBMITTED | "Thanks, your profile is in the queue ✓" (以 maker profile + 产品形式提交;收入字段留空不编造) |
| thedailyworkflow.com | SUBMITTED | "✓ Submission received! Moderation takes 1–3 days." (AI Tool 免费通道,Fast Track $9.99 未购) |
| saasolution.io | SUBMITTED | "Thanks, we have your submission (reference #2867)." |
| findaitools.co | SITE_ERROR | "This deployment is temporarily paused" (2 次加载) |
| epictools.dev | SUBMITTED | "[SUCCESS] Tool submitted for admin review." (URL+分类三字段极简表单) |
| prouct.com | NEEDS_LOGIN | 7 步向导全部填完(Publish product)时弹 "Sign in to publish... Sign in or create an account" |
| findyourtool.com | SITE_ERROR | "This deployment is temporarily paused" (2 次加载) |
| theaipedia.io | SKIPPED | 联系页无表单,仅 info@theaipedia.io 邮箱,浏览器无法表单提交 |
| kuailing.com | NEEDS_CAPTCHA | 必填"图形验证码"(图片码) + 必填 445×280 封面/100×100 LOGO;按铁律不解验证码 |
| wishmeteor.net | SUBMITTED | 跳 /submit?status=queued "Your wish found its way to us..." (首张截图实为 JPEG 伪装 PNG 被拒,转真 PNG 后成功) |
| linkgo.dev | SUBMITTED | 跳 /submit-tool/success?id=cmwn... "Tool Submitted Successfully!" |
| toosio.com | PAID_ONLY | 第 2 步即 "$2.30 one-time listing fee... Pay Now Secured by Razorpay";未填写未付费 |
| toolsground.io | SUBMITTED | "Submission received!... Expect a decision within 48 hours." |
| directory.websdocs.com | SUBMITTED | "SUBMISSION RECEIVED / Your submission has been received." (Digital Goods › Design assets, Online) |
| pwa.directory | SUBMITTED | "Submission received — thank you!" Standard 免费档(~21 天),Fast-Track $19.99 未购 |
| stackviso.com | SITE_ERROR | 浏览器错误页 ×2;curl TLS 握手失败(exit 35) |
| ai-nav.space | SUBMITTED | "Submitted successfully, pending review" (Notes 注明 deterministic image processing, not AI) |
| 10words.io | NEEDS_LOGIN | /submit 跳 portal.10words.io/auth/register "Create an account to submit your project" |

## 备注

1. 邮箱: 除特别注明外均用 123387447@qq.com;falcoscan.com 会话中自动以 yang2big@gmail.com 提交(站点自动建免费账号,已在 evidence 注明)。
2. 付费/升级/捐赠/结账一律未点击;toosio.com 因付费墙直接 PAID_ONLY。
3. 全程未注册任何账号、未解任何验证码、未挂任何徽章。
4. 会话期间多次出现陌生标签页弹出(early.tools / visionaryhub.ai / delv.tools / theseaitools.com / aipulse.is,均不在本批次清单),已逐一关闭且未在其上提交;有一个 toosio 标签页被外部关闭后重开处理。
5. pwa.directory 与 falcoscan.com 的免费档审核周期较长(约 21 天 / 约 1 周),列为后续复查对象。
