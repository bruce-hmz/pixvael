# Pixvael.com 超越 PixelArtVillage.com 全栈 SEO 与产品作战计划

> **编写日期**：2026-12-06  
> **目标站点**：`https://pixvael.com`（DR 1.1，注册于 2026-07-09，域龄 ~5 个月）  
> **首要标靶**：`https://pixelartvillage.com`（US #1，DR 11，域龄 1.9 年，~76,000 自然点击/28天，~256k 月访问）  
> **次要参照**：`https://makebead.com`（US #2，DR 49，域龄 0.7 年，~176,000 自然点击/28天，~560k 月访问，11 语言 Hub & Spoke）  
> **数据基准**：Google Keyword Planner（2026-10 US/Global）、US SERP（2026-12-05）、Similarweb 竞品拆解（近 28 天）、2026-08-26 Pixvael GSC 实测快照、2026-12-06 线上直抓审计（零外泄 `pixvael.com` 至任何第三方 SEO 工具，零消耗 GeFei 积分）。

---

## 执行摘要（TL;DR）

1. **为什么 `pixelartvillage.com` 仅凭 DR 11 拿下全品类 US #1？**  
   它把整站 **100% 权重集中在首页 `/`**（`sitemap.xml` 仅 1 条 URL），Title 精准命中 `Image To Pixel Art`，H1 为 `Image to Pixel Art`，首屏零滚动直接给上传框 + **3 个一键示例图**（Sunrise / Cobblestone / Mt. Fuji），靠单页通吃 `image to pixel art`、`pixel art generator`、`pixel art converter`、`pixelator`（KD 14）、`pixel generator`（KD 18）等全部同义词簇。但它**没有 JSON-LD、没有抖动算法、没有 Minecraft 方块映射/导出、没有多语言、体验分排全网倒数（第 27 百分位，停留仅 50s、跳出 55%）**。
2. **Pixvael 当前掉出前 8 的三大根因**：
   - **首页自废武功（严重战略回退）**：commit `e30ff62` 将首页 Title/H1 改成了泛词 `Pixvael — Free Online Pixel Art Tools` / `Free Online Pixel Art Tools`，把最核心的 `image to pixel art` 剥离给无外链内页 `/image-to-pixel-art`，导致全站外链最集中的 `/` 失去精准词相关性，且与 `/image-to-pixel-art`、`/pixel-art-converter` 相互蚕食。
   - **权重严重不足（DR 1.1 vs DR 11）**：Pixvael 产品力（52 种 Minecraft 方块、原生 `.litematic`/`.mcstructure`/`.schematic`、128×128 Map Art、Floyd-Steinberg 抖动、纯本地零上传）已全面碾压 `pixelartvillage.com`，但引用域缺口 ~40–60 个，导致 2026-08 GSC 仅 3 页有曝光、6 个老内页 0 曝光。
   - **站内内链断层与局部体验缺口**：Footer（Classic/Studio 两套）遗漏全部格式/图片变体页与部分 Minecraft 工具页；Header 导航把最高权重入口给了 `/minecraft-pixel-art` 而非搜索量最大的 `/minecraft-pixel-art-generator`（6,600 US/月）；首页与 Minecraft 工具空状态缺少**一键示例图**（Studio 页面已有，但 `/` 和 Minecraft 页没有）。
3. **非对称超车路径（3 条战线并行）**：
   - **战线 A（首页同义词收拢 + 低 KD 词群奇袭）**：P0 立即让首页 `/` 夺回 `Image to Pixel Art` + `Pixel Art Converter` + `Pixel Art Generator` + `Pixelator`（KD 14）/`Pixel Generator`（KD 18）/`Image Pixelator`（KD 20）词簇；同时让 `/pixel-art-converter` 专攻 `pixel art converter` + `pixelator` / `image pixelator`；补齐全站 1-click 可达内链枢纽与结构化数据。
   - **战线 B（Minecraft 非对称主楔子）**：`minecraft pixel art generator` 在美国月搜 **6,600（超过 `image to pixel art` 的 5,400！）**、全球 17.2k、CPC $2.13–$5.14。`pixelartvillage.com` 完全没有此功能，`makebead.com` 仅靠泛模板站住脚。Pixvael 已有原生 `.litematic` + `.mcstructure` + `.schematic` + 128×128 Map Art，是绝对护城河，必须提升为全站一级导航入口并补充一键试玩与堆叠材料计算（Stacks / Shulker Boxes）。
   - **战线 C（外链 12 周追赶 DR 11→15 + 远期日语/拼豆增量）**：通过 `bruce-mac` 上的 `bot:外链助手`（50 个免费匿名目录分 4 周投放）+ `bot:外链助手agy`（反查 `pixelartvillage.com`/`.org`/`makebead.com` 外链并投放高 DR 导航站、AlternativeTo、GitHub Awesome、Minecraft 社区 + Chrome 商店过审链接），8–12 周把 DR 从 1.1 推至 11–15；P1 启动 `/ja` 日语核心 4 页（吃 `ドット絵 変換`/`ドット絵メーカー` ~5,500+ 点击/28天红利）并强化已上线的拼豆页 `/perler-bead-pattern-maker`。

> **分支与版本对齐状态**：  
> 本分支 `bruce-hmz/beat-pixelartvillage-p0` 已基于远端最新 `origin/main`（`dd1da281`）完成线性 Rebase（`origin/main` 是 `HEAD` 的直接祖先，100% 无冲突、可直接 Fast-Forward）。已完整保留 `dd1da281` 上的 Cloudflare Pages 静态导出配置（`output: "export"`）、PVUV 统计脚本、Service Worker v2、`docs/seo/backlinks/` 外链台账、2 个手作工具页（`/perler-bead-pattern-maker`、`/crochet-tapestry-pattern-maker`）以及 8 个目录站验证徽章（并去除原走马灯双份 DOM 重复，保留全部 `href`/`rel="noopener"` 且图片补齐 `loading="lazy" decoding="async"`）。全站 20 条规范路由已统一完成 P0 SEO 优化与 1-click 全站互链。

---

## 一、核心胜负手与页面-关键词映射矩阵（Page & Keyword Mapping）

### 1.1 为什么 `pixelartvillage.com` 仅 DR 11 就能排 #1？

基于 2026-12-06 对 `pixelartvillage.com` 线上 HTML、JS Bundle、Sitemap 及 SERP 的完整解剖：

| 维度 | `pixelartvillage.com`（#1，DR 11） | `makebead.com`（#2，DR 49） | `pixvael.com`（现状，DR 1.1） |
|---|---|---|---|
| **站点架构** | 单页极致集中（`sitemap.xml` 仅 `/` 1 条 URL） | 大型 Hub & Spoke（875 URL，~79 英文页 × 11 语种） | 混合结构（本地 18 页 / 线上 20 页），但首页放弃主词 |
| **首页 `<title>`** | `Image To Pixel Art`（100% 精准匹配） | 首页偏拼豆，内页 `/pixel-art-converter/` 精准匹配 | `Pixvael — Free Online Pixel Art Tools`（❌ 丢掉所有头词） |
| **首页 `<h1>`** | `Image to Pixel Art` | 内页 `Free Pixel Art Converter — Turn Any Image into Pixel Art` | `Free Online Pixel Art Tools`（❌ 泛品牌词） |
| **首屏交互摩擦** | 极低：首屏直接上传 + **3 个一键示例**（Sunrise/Cobblestone/Mt. Fuji） | 低：首屏直接进编辑器 + 模板库 | 中高：`/` 仅 Before/After 演示，转换器在折叠线下且无一键示例 |
| **核心功能短板** | 无抖动（JS 检索 `dither`=0）、无 Minecraft、无拼豆、无多语言、无 JSON-LD | 免费导出带水印、偏拼豆定位、广告较重 | **功能最强**（52 方块/原生三格式/抖动/零水印），但权重与 SEO 表达落后 |
| **词簇承接效率** | 单页通吃 76k 点击/28天（含 `pixelator` KD14、`pixel generator` KD18） | 多页+多语言通吃 176k 点击/28天（含日语 5.5k+、MC 2.8k+） | `/` 与 `/image-to-pixel-art`、`/pixel-art-converter` 内耗，低 KD 词 0 覆盖 |

**Pixvael 超越它的核心战略——「首页同义词收拢 + 高意图垂直 Spoke 矩阵」**：
- **不学 `pixelartvillage.com` 只做 1 页**（那样会丢掉 `minecraft pixel art generator` 6,600 US/月、格式词、拼豆词与日语增量）；
- **也不学旧版 `e30ff62` 把首页降级成纯品牌门户**（DR 1.1 新站外链 60%+ 天然指向 `/`，首页必须亲自打 `image to pixel art` 主战场）；
- **正确分工**：
  1. **首页 `/`** 承接 **通用头词 + 低 KD 同义词主簇**（`image to pixel art`、`pixel art generator`、`convert to pixel art`、`turn image into pixel art`、`pixel generator`），同时作为全站 1-click 枢纽把权重分发给垂直 Spoke；
  2. **`/pixel-art-converter`** 专攻 **Converter + Pixelator 低 KD 金矿簇**（`pixel art converter`、`pixelator` KD 14、`image pixelator` KD 20、`pixelizer`、`pixel art grid`）；
  3. **`/minecraft-pixel-art-generator`** 作为 **全站第一非对称增长楔子**（6,600 US/月，高于主词！），统领 Minecraft 6 页 + 教程簇；
  4. **6 个既有老内页**（`jpg`/`png`/`webp`/`photo`/`picture`/`image-to-minecraft`）全部完成内容深化与全站内链打通；
  5. **关于 `/image-to-pixel-art` 的防蚕食边界与 T+30 天 301 决策门**：因 `/image-to-pixel-art` 已上线、在 sitemap 中且已迁移 Studio 新界面，P0 阶段先不贸然删页，而是将其明确差异化为 **Studio 实时对比工作台**（Title/H1 突出 `Studio` / `Side-by-Side` 与具体参数教程，正文首段明确回链 `/` 主工具）；**部署后第 30 天检查 GSC**：若 `/` 与 `/image-to-pixel-art` 在 `image to pixel art` 上出现排名交替震荡（Keyword Cannibalization），立刻将 `/image-to-pixel-art` `301` 永久重定向至 `/` 并将 `PixelStudio` 升级到首页。

---

### 1.2 完整 URL 级页面-关键词映射矩阵（全站 20 现有路由 + P1 规划路由）

> 注：所有 US/Global 月搜、KD、CPC 来自任务提供的 2026-10 Google Keyword Planner、Similarweb 近 28 天及 `docs/pixel-art-seo-plan.md` 实测；明确保留 2026-08 GSC 已有曝光的三页（`/` 468 展、`/minecraft-pixel-art` 366 展、`/minecraft-pixel-art-maker` 45 展 Pos 43.1）。

| URL | 页面类型 | 主目标词（US / Global 月搜 · KD · CPC） | 次级 / 低 KD 同义词簇 | 搜索意图 | 目标 `<title>` / `<h1>` | 状态 | 防蚕食边界 |
|---|---|---|---|---|---|---|---|
| `/` | 核心主枢纽（旗舰工具） | `image to pixel art`（5,400 US / 18.1k–19.4k Global · KD 38.9–43 · $0.93–$4.04） | `pixel art generator` (24.8k), `pixel generator` (**3.1k · KD 18**), `convert to pixel art` (**2.9k · KD 32**), `turn image into pixel art` (4.5k), `image to pixel` (7.2k), `pixelator` (**7.3k · KD 14**) | 立即转换 + 找免费无 AI 工具 | **Title**: `Image to Pixel Art — Free Pixel Art Converter \| Pixvael`<br>**H1**: `Image to Pixel Art Converter` | **P0 重点升级** | 承接泛"图片转像素画/像素生成器"主词与全站枢纽；不抢 `minecraft` 专项与 `PNG alpha` 细节词 |
| `/minecraft-pixel-art-generator` | 第一增长楔子（MC 主工具） | `minecraft pixel art generator`（**6,600 US** / 17.2k Global · KD 10 · **$2.13–$5.14**） | `minecraft block art generator`, `minecraft pixel art litematica`, `minecraft pixel art bedrock mcstructure`, `minecraft schematic generator`, `minecraft pixel art block counter` | 生成 MC 方块画并导出 `.litematic`/`.mcstructure`/`.schematic` | **Title**: `Minecraft Pixel Art Generator — Free Block Art & Litematic Tool`<br>**H1**: `Minecraft Pixel Art Generator` | **P0 重点升级** | MC 簇绝对主枢纽：一站式"生成+编辑+三格式导出+材料表"；不与 Map Art 固定 128×128 冲突 |
| `/pixel-art-converter` | 通用转换 & Pixelator 支柱页 | `pixel art converter`（2,400 US / 5.4k–8.2k Global · KD 9–45 · $1.31–$5.09） | `pixelator` (**7.3k · KD 14**), `image pixelator` (**9.8k · KD 20**), `pixelizer` (1.6k · KD 31), `pixel art grid` (6.6k · KD 27), `pixel image converter` | 用"转换器 / 像素化器(pixelator)"工具名词搜索 | **Title**: `Pixel Art Converter & Image Pixelator — Free Online Tool \| Pixvael`<br>**H1**: `Pixel art converter & image pixelator` | **P0 重点升级** | 聚焦 `converter` / `pixelator` / `grid` 工具型词群，与首页 `image to pixel art` 形成互补而非互抢 |
| `/image-to-pixel-art` | Studio 对比工作台（观察窗） | `image to pixel art online` / `side-by-side pixel art studio` | `convert image to pixel art free`, `pixel art preview compare`, `nearest neighbor pixel art` | 精细调参、左右分屏对比、1px/2× 导出 | **Title**: `Image to Pixel Art Studio — Side-by-Side Online Pixelator \| Pixvael`<br>**H1**: `Image to pixel art studio` | **P0 差异化 / T+30d 301 决策门** | 弱化对裸词 `image to pixel art` 的直接争夺，突出 Studio 交互对比与参数指南；若 GSC 出现与 `/` 蚕食则 301 合并回 `/` |
| `/photo-to-pixel-art` | 场景 Spoke（原 0 曝光老页 #1） | `photo to pixel art`（2,900 US · KD 19–39 · $1.17） | `turn photo into pixel art` (320), `pixelate a photo`, `portrait pixel art converter`, `pet photo to pixel art` | 真实照片（人像/宠物/风景）转像素画 | **Title**: `Photo to Pixel Art — Turn Any Photo Into Pixel Art \| Pixvael`<br>**H1**: `Photo to pixel art` | **P0 升级+补内链** | 严格限定真实相机照片、人像/宠物/风景的参数配方与抖动技巧 |
| `/picture-to-pixel-art` | 场景 Spoke（原 0 曝光老页 #2） | `picture to pixel art`（3,600 US / 10k Global · KD 25–47 · $1.17） | `turn picture into pixel art` (720), `convert picture to pixel art` (590), `pic to pixel art` (590), `drawing to pixel art` (390) | 截图、插画、手绘、泛图片转换 | **Title**: `Picture to Pixel Art — Turn Pictures Into Pixel Art \| Pixvael`<br>**H1**: `Picture to pixel art` | **P0 升级+补内链** | 聚焦插画/截图/混合图片与商业免版权授权，与 `photo` 区分 |
| `/jpg-to-pixel-art` | 格式 Spoke（原 0 曝光老页 #3） | `jpg to pixel art`（长尾格式词 · 低竞争） | `jpeg to pixel art`, `convert jpg to pixel art`, `jpg pixelator` | JPG 压缩噪点去除 + 转无损像素 PNG | **Title**: `JPG to Pixel Art — Free Online JPG Pixelator \| Pixvael`<br>**H1**: `JPG to pixel art` | **P0 升级+补内链** | 严格聚焦 JPG/JPEG 压缩伪影处理与 8-bit 调色板预设（默认 `pixelSize=8`, `retro`） |
| `/png-to-pixel-art` | 格式 Spoke（原 0 曝光老页 #4） | `png to pixel art`（长尾主力格式词 · 低竞争） | `transparent png to pixel art`, `logo to pixel art`, `sprite png pixelator` | 保留 Alpha 透明通道的 Logo/精灵图像素化 | **Title**: `PNG to Pixel Art — Free Converter With Transparency \| Pixvael`<br>**H1**: `PNG to pixel art` | **P0 升级+补内链** | 聚焦 Alpha 透明保留与无灰边采样（默认 `pixelSize=4`），差异化极强 |
| `/webp-to-pixel-art` | 格式 Spoke（原 0 曝光老页 #5） | `webp to pixel art`（长尾格式词 · 低竞争） | `convert webp to pixel art`, `webp to pixel png` | 网页保存的 WebP 直接转像素画并输出通用 PNG | **Title**: `WebP to Pixel Art — Free Online WebP to PNG Pixelator \| Pixvael`<br>**H1**: `WebP to pixel art` | **P0 升级+补内链** | 聚焦浏览器 WebP 截图/网图一键转通用 PNG |
| `/image-to-minecraft-pixel-art` | MC 转换落地页（原 0 曝光老页 #6） | `image to minecraft pixel art`（1,000 US · KD 22 · **$18.20 CPC**） | `minecraft image to pixel art` (2.8k), `convert image to pixel art minecraft` (720), `high resolution minecraft pixel art` (570) | 把已有照片快速转成 MC 方块并评估高分辨率成本 | **Title**: `Image to Minecraft Pixel Art — Fast Block Converter \| Pixvael`<br>**H1**: `Image to Minecraft pixel art` | **P0 升级+补内链** | 侧重"图片转方块"信息/换语序长尾与高分辨率（96–128）取舍，导流至 generator 导出 |
| `/minecraft-pixel-art` | MC 建造规划器（GSC 已有 366 展） | `minecraft pixel art`（8,100 US / 23.7k Global · KD 19） | `minecraft pixel art planner`, `minecraft pixel art blueprint`, `minecraft pixel art grid` | 分区施工规划、生存进度追踪、蓝图建造 | **Title**: `Minecraft Pixel Art — Block Plan Builder & Blueprints \| Pixvael`<br>**H1**: `Minecraft pixel art` | **保留升级** | 尊重 366 展历史资产，定位分区施工规划器（Planner），互链 generator |
| `/minecraft-pixel-art-maker` | MC 方块画笔（GSC 已有 45 展 Pos 43.1） | `minecraft pixel art maker`（中长尾 · 已有排名基础） | `edit minecraft pixel art blocks`, `minecraft block painter` | 逐格手绘修改、吸色、撤销重做 | **Title**: `Minecraft Pixel Art Maker — Edit Blocks Online Free \| Pixvael`<br>**H1**: `Minecraft pixel art maker` | **P0 修复文案** | 修正过时的 `20 materials`→`52 blocks`；定位逐格精修编辑器（Maker） |
| `/minecraft-pixel-art-converter` | MC 尺寸对比器（原 A 组 #7） | `minecraft pixel art converter`（中长尾） | `compare minecraft pixel art sizes`, `minecraft pixel art size guide` | 并排对比 24/32/48/64 四种宽度与方块总数 | **Title**: `Minecraft Pixel Art Converter — Compare 4 Build Sizes \| Pixvael`<br>**H1**: `Minecraft pixel art converter` | **P0 补全内链** | 定位四尺寸并排对比器，解决"不知道选多宽"的痛点 |
| `/minecraft-map-art-generator` | MC 地图画专项页 | `minecraft map art generator`（高意向细分词） | `128x128 minecraft map art`, `java map art litematic`, `flat map art converter` | 固定 128×128 Java 平铺地图画裁切与导出 | **Title**: `Minecraft Map Art Generator — Free 128×128 Java Tool`<br>**H1**: `Minecraft map art generator` | **P0 补全内链** | 严格限定 1×1（128×128）Java Map Art 平铺色板，不与自由尺寸壁画 generator 冲突 |
| `/tutorials` & 2 篇 MC 教程 | 内容与长尾问句层 | `how to make pixel art in minecraft` / `minecraft image to pixel art guide` | `minecraft pixel art tutorial`, `how to import litematic`, `minecraft pixel art survival guide` | 教程/问句搜索 + 精选摘要 + 内链推权 | 保持并更新 Bedrock `.mcstructure` / `.litematic` 已上线事实 | **P0 修复过时文案** | 吃信息意图与 Featured Snippets，向 `/minecraft-pixel-art-generator` 输送精确锚文本内链 |
| `/perler-bead-pattern-maker` | 手作 Spoke（20 路由已统一） | `perler bead pattern maker` / `perler bead pattern generator` | `fuse bead pattern maker`, `29x29 pegboard pattern`, `pixel art bead pattern` | 拼豆玩家转 29×29 图纸 + 100% 无水印导出 + 豆数清单 | **Title**: `Perler Bead Pattern Maker — Free No-Watermark 29×29 Grid`<br>**H1**: `Perler bead pattern maker` | **P0 已升级+枢纽互链 / P1 深化 PDF** | 直攻 MakeBead 水印痛点（P0 已强化无水印卖点、FAQ 与全站 1-click 互链；P1 补 1:1 可打印分页 PDF 与 Hama/Artkal 色号表） |
| `/crochet-tapestry-pattern-maker` | 手作 Spoke（20 路由已统一） | `crochet tapestry pattern maker` | `pixel crochet chart generator`, `tapestry crochet grid` | 钩针提花网格与行计数器 | **Title**: `Crochet Tapestry Pattern Maker — Free Grid & Row Counter`<br>**H1**: `Crochet tapestry pattern maker` | **P0 已接枢纽互链** | 保持独立钩针提花意图，已接入首页、Header、Footer 与 `StudioRelatedTools` |
| `/privacy` | 信任与插件合规页 | 品牌隐私词 | Chrome Web Store 审核必需 | 合规与隐私信任 | `Privacy Policy \| Pixvael` | **P0 补 BreadcrumbList** | 非排名页，Sitemap priority 0.3 |
| `/8-bit-image-converter` | **P1 新增风格 Spoke** | `8 bit image converter` / `8 bit pixel art generator` | `16 bit pixel art`, `retro pixel art converter`, `nes pixel art` | 复古 8-bit 滤镜转换（GSC 已有 4 展信号） | `8-Bit Image Converter — Free Retro Pixel Art Generator \| Pixvael` | **P1（Week 5–6）** | 独立复古游戏位深风格页，配 NES/Game Boy/PICO-8/SNES 预设 |
| `/ja`、`/ja/pixel-art-converter`、`/ja/minecraft-pixel-art-generator`、`/ja/perler-bead-pattern-maker` | **P1 日语核心 4 页** | `ドット絵 変換` (5k), `ドット絵メーカー` (15.2k), `マイクラ ドット絵 変換` | `ドット絵 変換 無料`, `画像 ドット絵`, `アイロンビーズ 図案 作成` | 日本市场高转化工具搜索（MakeBead 单靠 3 词拿 5,500+ 点击/28天） | 全原生自然日语 TDH + 双向 `hreflang` | **P1（Week 6–8）** | 通过 `hreflang="ja"` + `x-default` 严格隔离语种，零跨语种蚕食 |

---

## 二、内容与功能差距分析（Content & Feature Gaps）

### 2.1 三方核心产品力与 SEO 维度横向对比

| 能力维度 | Pixvael（现状 + P0 后） | `pixelartvillage.com`（#1） | `makebead.com`（#2） | 胜负结论 |
|---|---|---|---|---|
| **免费无水印导出** | ✅ 100% 免费无水印（1px / 原图 / 2× PNG） | ✅ 免费无水印（Small / Large PNG） | ⚠️ 免费导出带水印，依赖广告变现 | Pixvael 与 PAV 持平，**碾压 MakeBead** |
| **纯前端隐私 / 无 AI 失真** | ✅ 100% Canvas 本地计算，零上传 | ✅ 本地计算，“without AI” 卖点 | ✅ 本地处理为主 | 均具备，Pixvael 已清晰表达 |
| **首屏一键试玩示例图** | ⚠️ Studio 页有，`/` 与 MC 页缺失 → **P0 补齐** | ✅ 首屏 3 示例（Sunrise/Cobblestone/Mt. Fuji） | ✅ 丰富模板库一键加载 | **P0 抹平差距，反超体验** |
| **抖动算法（Dithering）** | ✅ Floyd-Steinberg 抖动 | ❌ **无抖动**（JS 实测 0 命中） | ✅ 5 种抖动算法（含 Bayer/Atkinson） | **已碾压 PAV**；P1 补 Bayer/Atkinson 追平 MakeBead |
| **调色板丰富度** | 3 套通用（Full / PICO-8 / Game Boy）+ 52 MC 方块 | 多套预设 + **Lospec URL 自定义导入** | 106 Perler + DMC + Hama + Artkal + 8-bit | **P1 重点补齐**：NES / SNES / Endesga 32 + Lospec 导入 |
| **像素网格线 & 对比滑块** | ✅ Studio 页内置 Compare 滑块 + Grid 开关 | ⚠️ 仅网格切换，无实时分屏对比 | ✅ 网格 + 坐标导出 | **Pixvael Studio 体验领先** |
| **Minecraft 深度闭环** | ✅ **52 方块 + 版本过滤(1.9–1.21+) + 逐格编辑器 + 原生 `.litematic`/`.mcstructure`/`.schematic` + 128×128 Map Art + 材料 CSV + JSON 工程保存** | ❌ **完全没有** | ⚠️ 有生成器、Litematica/WorldEdit 与 PDF，但无 Bedrock `.mcstructure` 与分区进度追踪 | **Pixvael 最大非对称护城河** |
| **拼豆 / 钩针手作** | ✅ 线上已上线 Perler(29×29) + Crochet（无水印） | ❌ 完全没有 | ✅ 106 色 Perler/Hama/Artkal + 可打印 PDF | 线上已切入，P1 补 1:1 可打印 PDF 与色号 |
| **结构化数据（JSON-LD）** | ✅ `WebApplication` + `FAQPage` + `HowTo` + `BreadcrumbList` + `Organization` + `WebSite`（零虚假评分） | ❌ **0 条 JSON-LD** | ✅ `SoftwareApplication` + `FAQPage` + `HowTo` | **全面碾压 PAV** |
| **多语言国际化（hreflang）** | ❌ 目前仅英文 | ❌ 仅英文 | ✅ 11 语种完整 `hreflang`（日语 5.5k+ 点击/28天） | **P1 最高 ROI 增量市场（先上 `/ja`）** |

### 2.2 分战场功能路线图（P0 立即落地 / P1 4–8 周 / P2 9–12 周）

#### 1) Minecraft Pixel Art Generator 护城河深化（目标词 `minecraft pixel art generator`，6,600 US/月）
- **已有优势**：52 种可建造方块（16 羊毛 / 16 陶瓦 / 16 混凝土 + 石头 / 深板岩 / 砂岩 / 橡木板）、1.9+/1.12+/1.17+/1.21+ 版本筛选、逐格画笔/吸色/还原/撤销、垂直壁画（Wall）与水平地面（Floor）双朝向、原生 `.litematic`（Java Litematica）、`.mcstructure`（Bedrock）、`.schematic`（WorldEdit）、128×128 Java Map Art 专页、材料清单 CSV 与坐标蓝图 PNG。
- **P0 立即落地（本轮代码实现）**：
  - 在 `PixelConverter`（涵盖 `/` 与所有 Minecraft 页）加入**一键示例图按钮**（Portrait / Cat / Game Hero / Minecraft Scene），让用户零上传 1 秒看到真实方块映射、材料清单与导出按钮，直接拉升停留时间与交互深度（打击 PAV 的 50s 停留软肋）；
  - 在材料清单（BOM）展示中增加**生存模式堆叠换算**（如 `256 blocks = 4 stacks` / 潜影盒估算），让生存党一眼看懂要挖几组材料；
  - 强化 `/minecraft-pixel-art-generator` 的 SSR 内容深度（补充 Survival vs Creative 方块选择表、Wall Mural vs Floor vs 128×128 Map Art 对比决策表、Litematica/WorldEdit/Bedrock 导入步骤 FAQ），修正 `/minecraft-pixel-art-maker`（`20 materials`→`52 blocks`）与 `/tutorials` 的过时文案。
- **P1 规划（Week 5–8）**：
  - **Survival vs Creative 方块组预设开关**（一键排除难刷方块如深板岩/混凝土，仅留羊毛/圆石/木板）；
  - **16×16 Chunk 区块网格叠加层**（蓝图预览与导出支持每 16 格加粗显示区块边界，方便大壁画和地图画对齐）；
  - **`.mcfunction` 命令函数导出**（纯原版 Java/Bedrock 无需任何 Mod 直接 `/function` 放置方块，切中零 Mod 玩家高频痛点）；
  - **2×1 / 2×2 多联地图画**（解锁当前 Map Art 页面灰置的多图布局按钮）。

#### 2) 核心通用转换器 / Pixelator 体验（`image to pixel art`、`pixelator` KD 14、`pixel generator` KD 18）
- **P0 立即落地**：
  - 首页 `/` 与 `/pixel-art-converter` 补齐 `pixelator` / `image pixelator` / `pixel generator` / `convert to pixel art` / `turn image into pixel art` 自然语义覆盖与 FAQ；
  - 首页 `/` 的 `PixelConverter` 接入一键示例图，缩短 First Meaningful Interaction 时间；
  - 修复首页 `HowTo` 步骤标题从 `<p>` 升级为 `<h3>`（统一全站 H2→H3 语义骨架）。
- **P1 规划（Week 5–7）**：
  - **扩展复古主机调色板**：新增 **NES（54 色）**、**Endesga 32**、**Sweetie 16**、**CGA / Game Boy Pocket**，并实现 **Lospec 调色板 URL / `.hex` 导入**（直接抹平 `pixelartvillage.com` 唯一的功能亮点）；
  - **多算法抖动切换**：在 Floyd-Steinberg 基础上新增 **Ordered Bayer 4×4**（复古主机风）与 **Atkinson**（高对比干净像素风）；
  - **SVG 矢量像素导出**：为设计师/印刷用户增加无损矢量 SVG 网格导出；
  - **视 T+30d GSC 数据评估将 `PixelStudio` 升至首页 `/`**（合并 `/` 与 `/image-to-pixel-art` 的视觉体系，消除全站深色复古 vs 浅色 Studio 两套视觉割裂感）。

#### 3) 拼豆（Perler / Fuse Bead）无水印反击楔子（`perler bead pattern generator`）
- **现状与 P0 已完成**：`/perler-bead-pattern-maker`（29×29 拼板、32 色豆板、逐格擦除、PNG + CSV 免费无水印导出）与 `/crochet-tapestry-pattern-maker` 已随 `origin/main`（`dd1da281`）统一合入本分支，并在 P0 完成 TDH/H1 强化（突出 `Free No-Watermark 29×29 Grid` 与 `pixel art bead pattern`）、新增「零水印」对比段落与 FAQ，并接入首页、Header、Footer 及 `StudioRelatedTools`（全站 20 页 1 跳可达）。
- **P1 差异化打法（切 MakeBead 商业软肋）**：MakeBead 免费导出加水印且界面广告密集。Pixvael 在 P1 为拼豆页补齐 **100% 无水印 1:1 真实尺寸可打印 PDF 图纸**（按 29×29 拼板自动分页 + 标号网格 + Perler / Hama / Artkal 色号与豆数清单），并在 Reddit `r/beadsprites`、Pinterest 形成自然分享回链。

#### 4) 多语言扩张：日语 `/ja` 首站（Week 6–8）
- **为什么首选日语而非大水漫灌 11 国？**  
  Similarweb 实测显示，`makebead.com` 仅靠 `ドット絵 変換`（5k，2,440 点击/28天）、`ドット絵メーカー`（15.2k，1,550 点击/28天）、`ドット絵`（30.2k，1,490 点击/28天）**3 个日语词就拿到 5,480+ 点击/28天**，而 `pixelartvillage.com` 完全没有日语版！日本是全球像素画、Minecraft 与アイロンビーズ（拼豆）密度最高的市场之一。
- **P1 `/ja` 架构规范**：
  - 使用 Next.js App Router 路径前缀（`/ja`、`/ja/pixel-art-converter`、`/ja/minecraft-pixel-art-generator`、`/ja/perler-bead-pattern-maker`），首期只做 4 个最高 ROI 页面，保证母语级地道日语（拒绝机翻薄页）；
  - 对应英/日页面互配完整 `<link rel="alternate" hreflang="en" ...>`、`<link rel="alternate" hreflang="ja" ...>` 与 `hreflang="x-default"`，并纳入 `sitemap.xml`（带 `alternates.languages`）。

---

## 三、技术 SEO 与收录专项检查（含 2026-08 GSC 6 个零曝光老内页根因诊断）

### 3.1 2026-08 GSC 6 个零曝光老内页（+1 MC 对比页）逐页体检与 P0 修复表

2026-08-26 GSC 快照显示全站仅 3 页有曝光（`/` 468 展、`/minecraft-pixel-art` 366 展、`/minecraft-pixel-art-maker` 45 展），以下 6 个核心老内页（及 A 组第 7 页 `/minecraft-pixel-art-converter`）全部 **0 曝光**：

| # | URL | 线上状态 (2026-12-06) | Canonical | Sitemap | SSR 词数 | 现状入链覆盖缺陷 | 0 曝光核心根因诊断 | P0 实际落地方案 |
|---|---|---|---|---|---:|---|---|---|
| 1 | `/jpg-to-pixel-art` | `200 OK` | 精确自指 | ✅ 有 | 750 | Classic/Studio Footer **全缺**；Studio 内页仅靠段内文字链，无底部工具枢纽 | ① 早期为纯孤岛（`/` 无入链，GSC 报「已发现-未编入索引」）；② 全站 Footer/Header 至今仍无入口，PageRank 传递微弱；③ 650–750 词偏薄且缺 `pixelator`/低 KD 语义 | **保留升级**：纳入全站可抓取 Footer 与 Studio 底部「Related Pixel Art Tools」枢纽（距 `/` 1 跳）；扩充 JPG 压缩伪影对比表与 `JPG pixelator` 语义 |
| 2 | `/png-to-pixel-art` | `200 OK` | 精确自指 | ✅ 有 | 680 | 同上（Footer 全缺） | 同上；且 Alpha 透明保留的强差异化卖点未形成 FAQ 深度与跨页推荐卡片 | **保留升级**：接入全站 Footer + 底部关联工具矩阵；强化 Sprite/Logo 透明通道保留说明与 FAQ |
| 3 | `/webp-to-pixel-art` | `200 OK` | 精确自指 | ✅ 有 | 653 | 同上（Footer 全缺） | 同上；正文偏短（653 词含导航），与 JPG 页相似度偏高，容易被 Google 判低价值推迟索引 | **保留升级**：接入全站 Footer + 底部工具矩阵；深化 WebP→PNG 兼容性场景（Discord/游戏引擎/旧软件）提升内容独特性 |
| 4 | `/photo-to-pixel-art` | `200 OK` | 精确自指 | ✅ 有 | 761 | 同上（Footer 全缺） | ① 早期孤岛未收录；② 缺少首页/页脚高频入链；③ 与 `/image-to-pixel-art`、`/` 在泛词上存在轻度意图重叠 | **保留升级**：接入全站 Footer + 底部工具矩阵；强化人像/宠物/风景参数速查表与 `turn photo into pixel art` 长尾 FAQ |
| 5 | `/picture-to-pixel-art` | `200 OK` | 精确自指 | ✅ 有 | 676 | 同上（Footer 全缺） | ① 早期孤岛未收录；② 词数仅 676 词；③ 缺少 `turn picture into pixel art` / `pic to pixel art` 等高频同义变体 | **保留升级**：接入全站 Footer + 底部工具矩阵；补充插画/截图/手绘转换差异与商业免版权 FAQ |
| 6 | `/image-to-minecraft-pixel-art` | `200 OK` | 精确自指 | ✅ 有 | 1,170 | Studio Footer **缺**；Classic Footer 用缩写 `Image→MC`（弱锚文本） | ① 早期未入首页主推荐位且外链为 0；② 页脚锚文本 `Image→MC` 语义太弱，不利于传递 `image to minecraft pixel art`（CPC $18.20）相关性 | **保留升级**：全站 Footer 统一清晰锚文本 `Image to Minecraft`；强化与 `/minecraft-pixel-art-generator` 及教程②的双向语义内链 |
| 7 | `/minecraft-pixel-art-converter`（A 组第 7 页） | `200 OK` | 精确自指 | ✅ 有 | 793 | Studio Footer **缺**；Classic Footer 仅写 `Converter`（歧义锚文本） | 锚文本过泛（`Converter` 无法区分通用与 MC），正文略薄（793 词） | **保留升级**：优化页脚锚文本与相关工具卡片，明确 24/32/48/64 尺寸对比定位 |

**根本总结**：这 6+1 页 **不存在** 404、重定向循环、noindex、Canonical 错误或 CSR 白屏问题；它们的 0 曝光 = **① 早期孤岛遗留 + ② 全站导航/Footer 权重断层 + ③ 全站 DR 1.1 导致 Google 抓取预算极低 + ④ 部分格式页内容偏薄与首页权重被 `e30ff62` 分散**。P0 修复代码层面全部内链、内容、TDH 与 Schema 后，配合外链启动与 GSC 批量提交，预计 2–4 周内全量转入「已编入索引」。

### 3.2 全站技术 SEO 体检清单与 P0 修复项

| 检查项 | 当前状态（审计实测） | 问题 / 风险 | P0 行动 |
|---|---|---|---|
| `robots.txt` | ✅ 200 OK，放行 `*` 及 13 个主流 AI 训练/搜索爬虫，指向 `sitemap.xml` | 健康，无阻断 | 保持并验证构建输出 |
| `sitemap.xml` | ✅ 已统一 20 条规范路由、`export const dynamic = 'force-static'`、`lastmod=2026-12-06` | 无冲突，完整覆盖 20 页 | P0 已落地并全量核验 |
| 目录站验证徽章（Footer） | ✅ 保留 `dd1da281` 全部 8 个互惠目录验证徽章（`doforai.tools`、`adsly.io`、`indietools.work`、`indietool.io`、`aitoolslist.top`、`tooltrove.net`、`cloudsai.cn`、`kf369.cn`） | 原走马灯用双 `<ul>` 制造无限滚动，导致 DOM 存在双份重复外链 | **P0 已去重优化**：每个目录仅渲染 1 次，保留全部 `href`/`target`/`rel="noopener"`（dofollow）并补 `loading="lazy" decoding="async"` |
| Canonical & Trailing Slash | ✅ 全部 18 页无尾斜杠，自指 `https://pixvael.com/...` 与 sitemap 100% 一致 | 无冲突 | 构建后跑脚本全量核验 |
| Header 导航权重分配 | ⚠️ 主导航指向 `/minecraft-pixel-art` 而非搜索量最大的 `/minecraft-pixel-art-generator`；Classic 头部移动端隐藏导航链接且缺 `/pixel-art-converter`、`/tutorials` | 最高商业价值的 generator 页失去全站顶级导航直达 | **P0 升级 Header**：一级导航清晰露出 `Pixel Art Converter`、**`Minecraft Generator`**（直指 `/minecraft-pixel-art-generator`）、`Tutorials` |
| Footer 内链覆盖 | ❌ StudioFooter 仅 6 链，Classic Footer 仅 30px 固定条且缺全部 6 个像素格式/图片页与 Map Art；线上还有重复徽章 Bug | 6 个老内页无法从全站页脚获得 PageRank 传递 | **P0 重构可抓取 Footer + Studio 底部关联工具模块**：确保全部核心工具页（含原 6 个 0 曝光页与 Map Art）在全站任意页面 **1 跳可达** |
| SSR HTML 可抓取性 | ✅ Next.js 16 SSG 静态预渲染，正文、标题、FAQ、JSON-LD 全部在初始 HTML 源码中 | 首页 `HowTo` 步骤标题误用 `<p>` 而非 `<h3>`；部分文案与实际功能脱节（maker 写 `20 materials`、教程写未支持 Bedrock/Litematica） | **P0 全部修齐**：首页步骤改 `<h3>`，同步更新 maker、教程与 `public/llms.txt` |
| 结构化数据（JSON-LD） | ✅ 多数页面已有 `WebApplication` + `FAQPage` + `HowTo` + `BreadcrumbList`，零虚假 `AggregateRating` | 首页缺 `WebSite` schema；`/privacy` 缺 `BreadcrumbList`；首页 `WebApplication` 描述需同步升级 | **P0 补齐** `WebSite`（首页）与 `BreadcrumbList`（`/privacy`），全站 JSON-LD 构建产物自动化校验 |
| Core Web Vitals | ✅ 已做字体 preload、首屏 AVIF srcset + `fetchPriority="high"`、动态拆包 `PixelConverter`/`PaletteShowcase` | 首页 `PixelConverter` 骨架高度 `min-h-[480px]` 避免 CLS，保留此优化 | 构建核验无大包回归与 CLS 风险 |
| OG / Twitter Cards | ✅ 全站配置 `summary_large_image` 与 16:9 图 | 首页 OG Title/Desc 需同步更新为新主词 TDH | **P0 同步更新** |
| IndexNow & GSC 索引队列 | ⏳ 尚未批量重新提交 | 部署新版本后需主动触发 Google 重新抓取改版首页与 6 个零曝光页 | 见第四/五节部署后 GSC 提交清单（由 Bruce 确认执行） |

---

## 四、外链追赶计划（DR 1.1 → DR 11–15 → DR 20+）与 `bruce-mac` 机器人协同手册

### 4.1 DR 增长数学模型与安全节奏（域龄 ~5 个月，2026-07-09 注册）

> `pixelartvillage.com` 的 DR 仅 **11**（约 55–85 个有效引用域 RD，其中多为免费工具导航站、Reddit/论坛自然提及与少量科技博客收录）。对于域龄已满 5 个月的 `.com` 工具站，**在 8–12 周内安全追平并超越 DR 11 是完全可量化的确定性工程**。

| 阶段 | 时间窗口 | 目标 DR | 月净增有效 RD（已收录） | RD 质量结构拆分（Dofollow / Nofollow） | 月累计有效 RD |
|---|---|---:|---:|---|---:|
| **Month 1（筑基期）** | Week 1–4 | DR 1.1 → **DR 6–8** | **+25–30 RDs** | 免费匿名目录 18–22 条（DR 15–45 混合）+ Chrome 商店（DR 90+）+ GitHub/Product Hunt/AlternativeTo/SaaSHub 5–8 条（Dofollow ~55% / Nofollow ~45%） | ~30 RDs |
| **Month 2（爬坡期）** | Week 5–8 | DR 6–8 → **DR 11–13** | **+20–25 RDs** | 竞品反查目录 & 独立开发 Launchpad（Fazier、StartupFa.me、IndieDeals、Toolify、There's An AI/Tool）12–15 条 + 游戏开发/Minecraft 社区列表 & 资源站 8–10 条（Dofollow ~60%） | ~55 RDs |
| **Month 3（反超期）** | Week 9–12 | DR 11–13 → **DR 15–17** | **+20–25 RDs** | 高 DR（30–60）客座文章/资源页替换（Broken Link / Resource Page Outreach）6–8 条 + GitHub Awesome Lists / 开源教程引用 6–8 条 + 可嵌入徽章/社交自然扩散 8–10 条（Dofollow ~65%） | ~80 RDs |
| **Month 4–6（拉开代差）** | Week 13–24 | **DR 20+** | +15–20 RDs/月 | 日语导航站/日本像素画与 MC 攻略站外链 + 拼豆手工艺博客评测 + YouTube 教程简介回链 | 120–140+ RDs |

**安全风控红线（针对 5 个月新域）**：
- **节奏均匀**：每周新增提交控制在 **12–18 个站点**（避免单日暴冲 50 条目录触发沙盒异常）；
- **目标 URL 配比**：
  - **60%** 指向首页 `https://pixvael.com/`（集中突破 `image to pixel art` 主战场）；
  - **25%** 指向 `https://pixvael.com/minecraft-pixel-art-generator`（猛推 6,600 US/月第一非对称楔子）；
  - **10%** 指向 `https://pixvael.com/pixel-art-converter`（辅助低 KD `pixelator` / `pixel art converter` 出词）；
  - **5%** 分散给 `/tutorials/minecraft-image-to-pixel-art-guide`、`/perler-bead-pattern-maker`、`/minecraft-map-art-generator`（制造自然深链剖面）。
- **锚文本配比**：
  - 品牌词 + 裸链（`Pixvael`、`pixvael.com`、`https://pixvael.com`）：**55%**
  - 品牌+品类组合（`Pixvael pixel art converter`、`Pixvael Minecraft generator`）：**20%**
  - 精准与部分匹配关键词（`image to pixel art`、`pixel art converter`、`minecraft pixel art generator`、`free online pixelator`）：**15%**
  - 通用自然锚（`try the tool`、`convert online`、`website`）：**10%**

---

### 4.2 `bot:外链助手`（PORTFOLIO-600 批量免费目录投放）执行方案

**定位**：按 `site-ops` 批量手册，将 `pixvael.com` 投放至 **50 个免费匿名/免审核或快审目录站**，每条回写台账，预计沉淀 18–25 个稳定收录的基础 RD，快速把 DR 从 1.1 拉离"零权重死区"。

- **分批节奏（4 周完成 50 站）**：
  - **Week 1**：12 站（100% 指向 `https://pixvael.com/`，品牌锚为主）
  - **Week 2**：13 站（9 站 `/` + 4 站 `/minecraft-pixel-art-generator`）
  - **Week 3**：13 站（8 站 `/` + 3 站 `/minecraft-pixel-art-generator` + 2 站 `/pixel-art-converter`）
  - **Week 4**：12 站（6 站 `/` + 3 站 `/minecraft-pixel-art-generator` + 2 站 `/pixel-art-converter` + 1 站 `/perler-bead-pattern-maker`）
- **标准提交文案包（Submission Copy Kit，供目录站直接使用）**：
  - **站点名称（Name）**：`Pixvael`
  - **一句话标题（Tagline ≤ 60 chars）**：`Free Online Image to Pixel Art & Minecraft Block Generator`
  - **短简介（Short ≤ 160 chars）**：`Convert any image, photo, JPG, or PNG into crisp pixel art or Minecraft block blueprints in your browser. Free, no signup, no watermark, 100% local privacy.`
  - **中简介（Medium ~60 words）**：`Pixvael is a fast, browser-based image to pixel art converter and Minecraft pixel art generator. Adjust pixel grid size, apply retro palettes (Full Color, 8-bit PICO-8, Game Boy), toggle Floyd-Steinberg dithering, and export sharp watermark-free PNGs. For Minecraft builders, map photos to 52 real blocks and export native .litematic, .mcstructure, .schematic, blueprints, and material CSVs — with zero file uploads.`
  - **长简介（Long ~120 words）**：`Pixvael turns any JPG, PNG, or WebP into clean, hard-edged pixel art without AI distortion or server uploads. Every calculation runs locally on HTML5 Canvas inside your browser, keeping your photos private and previews instant. Use the general pixelator for avatars, game sprites, and retro artwork with full-color, PICO-8, and Game Boy palettes plus Floyd-Steinberg dithering and alpha transparency preservation. Switch to Minecraft mode to generate editable 52-block murals and 128×128 Java map art, complete with version filters (1.9–1.21+), block-by-block editing, exact material shopping lists, and native .litematic, .mcstructure, and .schematic exports. Completely free, no account required, and zero watermarks.`
  - **分类标签（Tags / Categories）**：`Design Tools`, `Image Converter`, `Pixel Art`, `Game Development`, `Minecraft Tools`, `Free Online Tools`, `Privacy-First`, `Graphics & Design`
  - **核心提交 URL 池**：
    - Primary: `https://pixvael.com/`
    - Wedge 1: `https://pixvael.com/minecraft-pixel-art-generator`
    - Wedge 2: `https://pixvael.com/pixel-art-converter`
    - Wedge 3: `https://pixvael.com/perler-bead-pattern-maker`

---

### 4.3 `bot:外链助手agy`（竞品反查 + 高 DR 精选目录与社区外链）执行方案

**定位**：不做纯低权目录海投，而是**精准反查 4 个标杆竞品的真实外链来源** + 攻克高 DR 垂直站点与社区，提供把 DR 从 8 推到 15+ 乃至 20+ 的高质量权威域。

1. **竞品外链逆向挖掘清单（仅查竞品域，严禁向第三方工具提交 `pixvael.com`！）**：
   - 挖掘目标：`pixelartvillage.com`（DR 11）、`pixelartvillage.org`（DR 29 — 已从其页脚实测发现它投放了 `fazier.com`、`indie.deals`、`startupfa.me`！）、`sprite-ai.art`（DR 29）、`makebead.com`（DR 49）。
   - 筛选标准：DR ≥ 25、可免费提交或低门槛收录、非垃圾农场站、优先工具聚合/设计/独立开发/游戏开发/Minecraft 垂直站。
2. **首批必打高 DR 垂直外链池（Week 1–8）**：
   - **产品生态自带高权重外链**：
     - **Chrome Web Store**（`extension/` 插件壳已就绪，过审即获 DR 90+ 权威域，同时抢 `pixel art converter chrome extension` 词，makebead 已借此排第 3）；
     - **GitHub**：发布轻量开源像素化调色板/示例仓库或提交 PR 至 `awesome-pixel-art`、`awesome-gamedev`、`awesome-minecraft` 等高星 Awesome 列表（内容合规、真实贡献）。
   - **独立开发 & 工具评测 Launchpad（参考 `pixelartvillage.org` 实测路径）**：
     - `AlternativeTo.net`（列为 Pixel Art Village / Piskel / Lospec / MakeBead 替代品，极高精准点击 + DR 80+）；
     - `SaaSHub`、`Fazier.com`、`StartupFa.me`、`Indie.deals`、`MicroLaunch`、`Uneed.best`、`SimpleLister`、`Toolify`、`There's An AI/Tool`、`Product Hunt`（已备素材 `producthunt-launch.md`）。
   - **Minecraft & 像素画垂直社区（高质量导流 + 自然引用）**：
     - **Planet Minecraft**（工具/教程专栏展示原生 `.litematic` + `.mcstructure` 转换器）、**Minecraft Forum**、**Itch.io**（发布免费 Web Tool 条目，Itch.io DR 89 且独立游戏开发者极度活跃！）、**Lospec** 社区讨论、**Reddit**（`r/Minecraft`、`r/PixelArt`、`r/gamedev`、`r/beadsprites` 以免费实用工具/教程形式分享，严禁硬广刷屏）。
   - **产品内自然回链飞轮（P1）**：在导出完成弹窗提供「Made with Pixvael」可选分享链接与面向教程作者/博主的免费工具嵌入卡片（非强制、无水印）。

---

### 4.4 待 Bruce 审批后即可执行的 `bruce-mac` 派单模板（本轮严禁自动发送）

> ⚠️ 以下指令仅供 Bruce 审核通过后手动或在主控会话触发，本轮绝对不执行任何站外发送或提交动作。

**模板 A：派单给 `bot:外链助手`（PORTFOLIO-600 首月 50 站分批投放）**
```sh
orca orchestration send \
  --on bruce-mac \
  --to "bot:外链助手" \
  --subject "Pixvael.com PORTFOLIO-600 目录外链投放（50站/4周节奏）" \
  --body "请按 PORTFOLIO-600 目录外链批量投放 SOP 为 https://pixvael.com 执行 50 个免费匿名目录站投放并记录台账。要求：1) 严控节奏，每周提交 12-13 站（共 4 周），避免单日暴冲；2) URL 分配：60% 投 https://pixvael.com/ ，25% 投 https://pixvael.com/minecraft-pixel-art-generator ，10% 投 https://pixvael.com/pixel-art-converter ，5% 投 https://pixvael.com/perler-bead-pattern-maker ；3) 锚文本以品牌词 Pixvael 和裸链为主（55%+），其余自然穿插 image to pixel art / pixel art converter / minecraft pixel art generator；4) 使用文档 docs/beat-pixelartvillage-plan.md 第 4.2 节提供的标准英文文案包；5) 每完成一批回传台账清单与已上线链接数。"
```

**模板 B：派单给 `bot:外链助手agy`（竞品外链反查 + 高 DR 垂直站筛选与跟进）**
```sh
orca orchestration send \
  --on bruce-mac \
  --to "bot:外链助手agy" \
  --subject "Pixvael 竞品外链挖掘与高 DR 垂直外链推进" \
  --body "请为 https://pixvael.com 执行高 DR 外链挖掘与精选提交跟进。硬约束：绝对不要向任何第三方 SEO 工具提交或查询 pixvael.com！仅反查竞品域名：pixelartvillage.com、pixelartvillage.org、sprite-ai.art、makebead.com。任务：1) 提取上述 4 个竞品 DR>=25 且可免费/低门槛提交的 Referring Domains（重点关注 Fazier、StartupFa.me、Indie.deals、AlternativeTo、SaaSHub、Itch.io、游戏开发/像素画/Minecraft 目录与社区资源页），输出 Top 30 优先级清单；2) 首批优先推进 AlternativeTo、SaaSHub、Itch.io（Web Tool）、Fazier、StartupFa.me、Uneed 等高 DR 站点提交并跟进审核；3) 文案与目标 URL 配比参见 docs/beat-pixelartvillage-plan.md 第 4.2-4.3 节；4) 每周汇总已提交/已过审/Dofollow 实测状态。"
```

---

## 五、12 周执行排期与验收指标（Timeline & Acceptance KPIs）

### 5.1 周度作战排期表

| 阶段 | 周次 | 核心交付内容 | 负责角色 | 验收门禁（Gate） |
|---|---|---|---|---|
| **P0：技术清障 + 首页夺词 + MC 强化** | **Week 1** | ① Fast-Forward 合并本分支 P0 代码（已对齐 `origin/main` `dd1da281` 全部 20 路由：首页夺回主词、`/pixel-art-converter` 覆盖 `pixelator` 低 KD 词群、`/perler-bead-pattern-maker` 强化无水印卖点、全站 Footer/Header 1-click 内链枢纽 + 8 目录徽章去重保留、一键示例图进 `/` & MC、生存堆叠 BOM、修正 maker/教程过时文案、补全 Schema）并触发 Cloudflare Pages 静态部署；② GSC 手动提交新 sitemap + 10 条核心/原 0 曝光 URL 请求编入索引；③ 处理 `docs/seo/backlinks/OWNER-ACTION-QUEUE.md` 中 3 封待确认邮件 | `bot:agy`（代码已就绪） + **Bruce**（审合/部署/GSC 提交/确认邮件） | 线上 20 页全部 200 OK；零死链；全站 JSON-LD 验证 0 Error；GSC 提交完成 |
| **外链启动 + 插件上线** | **Week 2** | ① 批准启动 `bot:外链助手` 第 1–2 批目录（25 站）；② 批准启动 `bot:外链助手agy` 竞品反查 + AlternativeTo / Itch.io / Fazier / StartupFa.me；③ 提交 `extension/` 至 Chrome Web Store 审核 | Bruce + `bot:外链助手` + `bot:外链助手agy` | 累计提交 ≥25 目录 + ≥5 高 DR 垂直站；Chrome 插件过审拿到 DR 90+ 外链 |
| **收录复查 + 目录续投** | **Week 3–4** | ① GSC 复查 6 个原 0 曝光老内页是否转为「已编入索引」；② `bot:外链助手` 完成 50 站闭环；③ `bot:外链助手agy` 推进 GitHub Awesome Lists、Planet Minecraft、Reddit 价值型教程分享 | Bruce + `bot:外链助手` + `bot:外链助手agy` | **6 个老内页 100% 收录**；有效 RD ≥ 25–30；DR 达 **6–8**；`minecraft pixel art generator` 进入前 30 |
| **P1：功能护城河 + 决策门** | **Week 5–6** | ① **T+30d GSC 防蚕食复盘**：检查 `/` vs `/image-to-pixel-art` 是否蚕食，若交替掉排名则执行 301 合并并将 `PixelStudio` 升级至首页；② 上线 P1 功能：Lospec 调色板导入 + NES/Endesga32 调色板 + Bayer/Atkinson 抖动 + `/8-bit-image-converter`；③ Minecraft 补 `.mcfunction` 导出与 16×16 Chunk 网格 | `bot:agy` + Bruce | 通用转换器功能全面覆盖 PAV + MakeBead 亮点；低 KD 词（`pixelator`/`pixel generator`）出现首页或次页曝光 |
| **P1：日语扩张 + 拼豆 PDF** | **Week 7–8** | ① 上线日语 `/ja` 核心 4 页 + 全套双向 `hreflang`（`ドット絵 変換`/`ドット絵メーカー`/`マイクラ ドット絵`/`アイロンビーズ 図案`）；② `/perler-bead-pattern-maker` 上线 1:1 无水印可打印 PDF 图纸；③ 外链推进第二波高 DR 资源页与客座内容 | `bot:agy` + `bot:外链助手agy` + Bruce | 日语 4 页被 Google.co.jp 收录；有效 RD ≥ 50–55；**DR 达 11–13（追平 `pixelartvillage.com`！）** |
| **P2：冲击前 3 与反超 #1** | **Week 9–12** | ① 根据 GSC 90 天词表优化高曝光低 CTR 页面的 Title/Meta；② 发布 2–3 篇高意图教程（`Litematica & Bedrock Import Guide`、`Best Pixel Art Palettes for Portraits`）；③ 解锁 2×2 多联 Map Art；④ 持续高 DR 外链（目标 DR 15+） | 全员协同 | `minecraft pixel art generator` 冲 **US Top 3–5**；`image to pixel art` / `pixel art converter` / `pixelator` 冲 **US Top 5–8**；DR 达到 **15+** |

### 5.2 可量化验收 KPI 仪表盘

| 指标类别 | 基线（2026-08 / 2026-12） | Week 4 目标 | Week 8 目标 | Week 12 目标 |
|---|---:|---:|---:|---:|
| **GSC 已编入索引核心页** | 3 页有曝光 / 6 页 0 曝光 | **20 / 20（100%）** | 25 / 25（含 `/ja` + 8-bit） | 28+ 页 100% 健康收录 |
| **月自然展示（GSC Impressions）** | ~290 / 月 | 3,000+ / 月 | 15,000+ / 月 | **50,000+ / 月** |
| **月自然点击（GSC Clicks）** | ~1.3 / 月（4 次/3 月） | 150+ / 月 | 1,200+ / 月 | **5,000+ / 月**（冲刺 10k） |
| **Ahrefs DR / 有效 RD** | DR 1.1 / <5 RD | DR 6–8 / 25–30 RD | **DR 11–13** / 50–55 RD | **DR 15–17** / 75–85 RD |
| **`minecraft pixel art generator` (US)** | 未入 Top 50 | Top 20–30 | Top 8–12 | **Top 3–5** |
| **`pixelator` / `pixel generator` (低 KD)** | 未入 Top 50 | Top 20–30 | Top 8–15 | **Top 3–8** |
| **`image to pixel art` / `pixel art converter` (US)** | 未入 Top 50 | Top 30–40 | Top 12–20 | **Top 5–10**（6 个月冲 #1） |
| **站内交互健康度（GA4）** | 无基线 | 示例点击率 ≥25%，导出转化率 ≥18%，平均停留 ≥90s（全面超越 PAV 的 50s） | 停留 ≥110s，导出转化率 ≥22% | 停留 ≥120s，Chrome 插件月活回流 ≥500 |
