# R4 批次 F 提交报告

- 日期: 2026-11-19
- 产品: Pixvael Minecraft Map Art Generator (https://pixvael.com/minecraft-map-art-generator)
- 台账: `submissions-r4-F.tsv` (owner r4-agent-F, batch R4-F, round 4)
- 目标清单: `r4-batch-F.txt` (31 站)

## 漏斗

| 状态 | 数量 |
|---|---|
| SUBMITTED | 16 |
| SUBMITTED_UNCONFIRMED | 1 |
| NEEDS_LOGIN | 2 |
| NEEDS_CAPTCHA | 0 |
| NEEDS_BADGE | 0 |
| PAID_ONLY | 2 |
| DEAD | 1 |
| SITE_ERROR | 5 |
| SKIPPED | 4 |
| NOT_A_DIRECTORY | 0 |
| **合计** | **31** |

- 提交成功率: 17/31 (54.8%)，其中 16 站拿到明确成功凭证，1 站（navsmap.com）无明确文案判 UNCONFIRMED。

## 每站一行

| # | Domain | Status | 凭证 / 原因 |
|---|---|---|---|
| 1 | launchsignal.ai | SUBMITTED | "You're in the queue." |
| 2 | mytools.directory | SUBMITTED | dashboard 显示 "waiting approval" |
| 3 | try.tools | SUBMITTED | "Request submitted — thank you! Your tool is now in moderator review." |
| 4 | baipiaoji.com | SUBMITTED | "已进队列。我们按收录标准核实后处理" (POST /api/submit 200) |
| 5 | smartoolbox.com | SUBMITTED | Google Form formResponse 回执页 |
| 6 | aiverse.mindutil.com | SKIPPED | POST 303 "This submission could not be accepted." ×2（换 gmail 邮箱同样被拒，无原因说明） |
| 7 | webdesigntrends.io | SKIPPED | 唯一投稿渠道是 mailto:send@webdesigntrends.io；页面表单只是 newsletter 订阅，无 URL 字段 |
| 8 | aiketra.com | SUBMITTED | "✅ Thanks! Once approved, your tool enters this week's launch race" (?ok=1) |
| 9 | toolifai.com | SUBMITTED | "提交成功！已进入审核队列" |
| 10 | maracujo.com | SITE_ERROR | 填完点提交后页面失联，两个标签页接连被外部关闭（浏览器多会话竞争），状态无法验证 |
| 11 | everyaifinder.com | SKIPPED | Free $0 档点 "Submit Tool Now" 仍强制进 "Opening secure checkout..."，按不进结账铁律中止 |
| 12 | phototoolfinder.com | PAID_ONLY | 唯一提交路径 "Continue to payment"，金额 Minimum $1.50 且不退 |
| 13 | thefreetoolsdirectory.com | SUBMITTED | "Submission received!" |
| 14 | navsmap.com | SUBMITTED_UNCONFIRMED | "提交审核"进入"请稍候"后页面重置为空表单，无明确成功文案；分类选"素材资源"，名称用 "Pixvael Map Art"（30 字限制） |
| 15 | slurp.cc | NEEDS_LOGIN | 提交入口在 aipo.st/submit，点 Submit for review 跳转 Google 登录 |
| 16 | handlytech.com | SUBMITTED | Tally "Form submitted — Thanks for completing this form!" |
| 17 | aiproductivitytools.io | DEAD | "This deployment is temporarily paused" |
| 18 | volvenix.com | SUBMITTED | "Submission received" (?status=ok)，分类 Computer Vision & Image Recognition |
| 19 | kun.net | SUBMITTED | "已进入审核队列 参考编号 01M7S47GEVRV6A1Z7AH1NWX6J8" (POST 201) |
| 20 | one9founders.com | NEEDS_LOGIN | Submit Tool 后要求 "Enter the 6-digit code we emailed you" 并创建账号 |
| 21 | goze.tools | SITE_ERROR | POST /submit ×2 均 "We couldn't process the submission" |
| 22 | aidirectorytools.com | SUBMITTED | "Thanks! Your tool has been sent for review."，分类 Image |
| 23 | oranyx.ai | SKIPPED | 提交即声明 "you confirm this is an AI-powered tool"（指南强制 Must be AI）；本工具非 AI，不做虚假声明 |
| 24 | myaitt.com | SUBMITTED | WPForms "Thanks for contacting us!"（法语留言推荐工具） |
| 25 | ai-branch.com | PAID_ONLY | 基础收录 ¥18 起（¥18/¥38/¥88）"完成付款后自动审核并完成收录"，无免费路径 |
| 26 | xmdass.com | SITE_ERROR | curl 200 但浏览器渲染错误页（http/https 均无法注入），表单不可达 |
| 27 | neighborhoodtreasure.com | SITE_ERROR | POST /api/public/submit ×2 均 500 "Submission failed" |
| 28 | techrankr.online | SUBMITTED | "Submission Received Successfully!"，分类 Image & design |
| 29 | aigc2.cn | SITE_ERROR | /submit/ 页面无任何表单渲染（刷新后亦然），疑似登录墙 |
| 30 | toolpromote.com | SUBMITTED | "in the review queue. Reference TP-MWN49R92-5VY9"（Standard Free 档，未选 $49 Featured） |
| 31 | itstillworks.app | SUBMITTED | "Submitted. Check your mail. It joins the queue after you click the confirm link."（提交后邮件确认，规则允许） |

## 备注

- 邮箱: 全部使用 123387447@qq.com；仅 aiverse.mindutil.com 被拒后换 yang2big@gmail.com 重试仍被拒。
- 分类策略: 一律避开 AI 声明，选 Image/Design/素材资源 等非 AI 分类；oranyx.ai 因强制 AI 声明放弃。
- 全程未付款、未注册、未解验证码；honey pot 字段（launchsignal 无、mytools "Website"、try.tools "Leave this empty"、kun.net "网站确认"）均留空。
- toolpromote 提交过程中浏览器被其他会话新开 catchaiinfo.com 标签页，未对该站做任何输入，未影响本批目标。
