# R3 批次 D 外链提交报告

- 日期: 2026-11-19
- 执行人: r3-agent-D
- 产品: Pixvael Minecraft Map Art Generator (https://pixvael.com/minecraft-map-art-generator)
- 台账: `submissions-r3-D.tsv`（28 行，与本报告一一对应）

## 漏斗

| 指标 | 数量 | 说明 |
|---|---|---|
| attempted（尝试） | 28 | 全部 28 站均实际打开并操作 |
| SUBMITTED（提交成功） | 10 | 有页面成功文案或 API 回执 |
| SUBMITTED_UNCONFIRMED（提交未确认） | 1 | 站点自身邮件后端报错 |
| 提交率（含未确认） | 11/28 = 39% | |
| NEEDS_LOGIN（要求登录，未登录走人） | 4 | indiestore.co / maomu.com / bestofai.io / aitechhub.org |
| NEEDS_CAPTCHA（验证码，未破解） | 1 | netvorker.com（图片验证码） |
| NEEDS_BADGE（免费档要求反链） | 1 | aitoolslist.top |
| SKIPPED（按要求放弃） | 3 | 必填字段无真实数据（GitHub 仓库 ×1、电话 ×1、演示视频 ×1） |
| SITE_ERROR（站点故障/自动化无法送达） | 6 | seoaiu.com、indieproducts.io、ai-compass.in、delv.tools、aigotranked.com、aimazing.site |
| NOT_A_DIRECTORY（无真实提交后端） | 1 | ai.cyrilcreatives.com（演示桩页面） |
| 未付款 / 未注册账号 / 未破解验证码 | 0 违规 | 全程遵守铁律 |

备注：
- ai-compass.in 与 delv.tools 两站的表单已完整填写，但浏览器自动化桥接在多会话并发下无法把真实点击送达提交按钮（3 次 32s 超时、无网络请求发出）。表单数据形态已记录在台账，可人工重放（约 2 分钟/站）。
- aimazing.site 的"提交工具"按钮不渲染任何表单/弹窗，疑似需登录或前端损坏。

## 每站结果

| # | domain | status | evidence 摘要 |
|---|---|---|---|
| 1 | ainavhub.com | SUBMITTED | API 回执 `{"message":"Success"}` |
| 2 | indiestore.co | NEEDS_LOGIN | 提交按钮为 "Sign in to continue"，免费档也要登录 |
| 3 | maomu.com | NEEDS_LOGIN | 点击"免费提交产品"弹出微信/手机号登录弹窗 |
| 4 | uselumen.ai | SUBMITTED | 跳转 `?submitted=1`，"Thank you. Your submission is in the editorial queue." |
| 5 | netvorker.com | NEEDS_CAPTCHA | 必填图片验证码（/scripts/captcha 217×70） |
| 6 | aimyflow.com | SUBMITTED | API 回执 `{"status":"pending_review"}` |
| 7 | seoaiu.com | SITE_ERROR | Cloudflare 522 源站超时，两次尝试 |
| 8 | bestofai.io | NEEDS_LOGIN | 提交后跳 Google 登录（submit.bestofai.io/login） |
| 9 | appydev.co | SUBMITTED | 4 步表单+logo 上传，confirmation 页含提交 ID 1e71ffbc… |
| 10 | indieproducts.io | SITE_ERROR | "This deployment is temporarily paused" |
| 11 | ai.cyrilcreatives.com | NOT_A_DIRECTORY | 桩页面："In a real application, you could now proceed to save…" |
| 12 | ai-gjj.com | SUBMITTED | AJAX 回执 `{"status":1,"msg":"投稿成功！"}`；名称受限 30 字改用 "Pixvael Map Art" |
| 13 | oryndex.co | SUBMITTED_UNCONFIRMED | 站点自身报错 "Could not send email. Please try again later." |
| 14 | toolhunter.cc | SKIPPED | 必填 GitHub repository（无仓库可填，不编造）+ reCAPTCHA |
| 15 | ai-compass.in | SITE_ERROR | 表单填好但提交按钮 3 次点击均无法送达（自动化桥接超时） |
| 16 | aitools.sh | SUBMITTED | `?submit=success`，"Thanks! Your tool was submitted and is pending review." |
| 17 | aitechhub.org | NEEDS_LOGIN | 最后一步按钮 "Sign in & Submit Tool →"；他人残留草稿未触碰 |
| 18 | ai-tower.io | SUBMITTED | 联系表单（topic=Free listing），"Thank you for reaching out…" |
| 19 | delv.tools | SITE_ERROR | 表单填好但提交按钮 3 次点击均无法送达（自动化桥接超时） |
| 20 | aiforthat.org | SUBMITTED | API 回执 `{"ok":true}` |
| 21 | aitoolslist.top | NEEDS_BADGE | FAQ 明文 "you should share the backlink for AI Tools List!" |
| 22 | inouts.com | SUBMITTED | API 201，"Service added successfully…/services/pixvael-minecraft-map-art-generator" |
| 23 | ainavdir.com | SUBMITTED | 免费队列回执 "You're #325 in the review queue"；badge 为可选未挂 |
| 24 | appadvisor.in | SKIPPED | 5 步向导走到最后一步，必填 Phone/WhatsApp 无真实数据 |
| 25 | realtest.org | SUBMITTED | "Submission receipt — Receipt 66cf3aeb-0ff4-4b7a-bd4e-bc51d921d015" |
| 26 | aigotranked.com | SITE_ERROR | "This deployment is temporarily paused" |
| 27 | aimazing.site | SITE_ERROR | "提交工具"按钮不渲染表单/弹窗，两次尝试 |
| 28 | demobook.co | SKIPPED | 必填 YouTube/X 视频链接（无演示视频，不编造） |

## 铁律遵守情况

- 未点击任何付款/结账/升级按钮；遇到付费档（Fast Track $29/$59、$19 fast lane、₹499 永久等）一律保持免费档或放弃。
- 未注册账号、未登录（4 站 NEEDS_LOGIN 即止）。
- 未破解任何验证码（netvorker 图片验证码即止）。
- 未编造任何数据：3 站因缺少真实必填资料（GitHub 仓库 / 电话 / 演示视频）选择 SKIPPED。
- 蜜罐字段（ainavhub 无、oryndex "Do not fill this field"/"Leave blank"、uselumen "Leave empty"、aitools.sh aitn_hp、ainavdir "Middle name"、realtest "Website"）全部留空。
- 最终提交全部通过 click 真实事件触发。
