# Campaign record — 2026-11-19 Rounds 3+4 (volume directory push)

Owner: bruce · Operator: ZCode + 6 parallel subagents · Skill: directory-backlink-submission
Target URL: https://pixvael.com/minecraft-map-art-generator · Contact: 123387447@qq.com (fallback yang2big@gmail.com)

## Cumulative funnel (all rounds, master ledger 266 rows)

| Round | Attempted | Submitted (incl. 4 unconfirmed) | Notes |
|---|---|---|---|
| R1 (11-18) | 59 | 6 | ai123/metaai/toools/ravereviews/viesearch/apprater |
| R2 (11-19) | 32 | 5 | listoffreeware/uwarp/thelist/iui.su + aivalley(unconf.) |
| R3 (11-19) | 112 | 46 | 4 parallel agents, batches A-D |
| R4 (11-19) | 63 | 35 | 2 parallel agents, batches E-F |
| **Total** | **266** | **92** | + ~8 recoverable via owner actions → 100 reachable |

Per-batch evidence: submissions-r3-{A..D}.tsv, submissions-r4-{E,F}.tsv, r{3,4}-report-*.md.
Master: submissions.tsv (267 lines incl. header) / submissions-board.md.

## Discipline line (all 6 batches)

0 paid · 0 accounts registered/logged in · 0 captchas solved (hCaptcha/image/arithmetic all → NEEDS_CAPTCHA handoff) ·
0 badge placements · 0 AI claims made for a non-AI tool (several directories skipped on principle:
innovaai, aicompare.ninja, aipulse.is, oranyx.ai, wenjingxiezuo, aigembox) · 0 fabricated fields
(no phone, no GitHub repo, no demo video, no revenue) · honeypots left empty · fallback email used only
where qq.com was rejected (falcoscan auto-session, tinystartups R2).

## Recoverable by owner (would take cumulative past 100)

1. viesearch.com — click confirmation email at 123387447@qq.com (R1, still pending!)
2. justhunt.co — sign in (account likely exists), URL step saved
3. hunt0.com — sign in, finish 6-step form (values known)
4. futuretools.io — whitelist challenges.cloudflare.com, submit prefilled form (DR70)
5. saashub.com — manual submit (DR81, refuses automation)
6. phyco.org — click their email confirmation link
7. ai-compass.in / delv.tools / aitoolboard.com / webapps.directory / comparebestai.com — forms were
   fully filled but the automation bridge timed out on the final click; ~2 min manual replay each
8. ctrlaltship.com / rddh.cn — solve one arithmetic captcha each (owner 10s)
9. aipo.st / slurp.cc — one Google sign-in
10. ooxl.com / aimaper.com — need a real @pixvael.com mailbox (create one → unlocks both)

## Queue exhausted — recommendation to stop volume push

Columbus's free/anonymous-form directory pool (592, filtered) is now worked through page 9 of 13.
The remaining ~340 rows are DR≈0 auto-scraping directories, single-template mirror farms (noisedh family,
aigcsoft template family), llms.txt registries (we have none), MCP/agent registries, coupon sites and
comment-only channels — submitting there would cross into link-farm territory and add ~zero SEO value.
Recommendation: stop directory volume here; remaining campaign effort goes to Minecraft community
posts and the Chrome Web Store listing (both higher-value per the 8-week plan). Re-verify live links
+ rel attributes ~2026-11-26 with scripts/verify_links.py.

## Lessons (R3/R4 additions)

- Parallel agents on one browser work but cause tab hijacks/bridge timeouts (~5 SITE_ERRORs in R3-D
  were bridge artifacts; forms still filled → cheap manual replay). Sequential-per-agent + explicit
  tabId held up otherwise.
- Hit rate by DR band: DR≥30 ≈ 40% submitted, DR 10-30 ≈ 45%, DR<10 ≈ 55% (fewer gates, but near-zero SEO value).
- "Free with badge" and "free = nofollow" are the two most common bait-and-switch in this tier.
- qq.com accepted by ~95% of sites; only tinystartups (R2) called it disposable.
