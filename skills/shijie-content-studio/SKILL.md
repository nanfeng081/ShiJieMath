---
name: shijie-content-studio
description: >-
  Use this skill when creating or adapting a tiered, offline, mobile-first
  interactive textbook for any stage or subject (middle school / Zhongkao,
  primary school, high school physics/chemistry/history/politics/geography) in
  the style of ShiJieMath (拾阶数学), using either the multi-AI cross-subject
  React adaptation workflow or the data-driven JSON course-pack specification.
---

# 拾阶内容工坊（ShiJie Content Studio · v1.0）

将《拾阶数学（ShiJieMath）》的真实制作方法论与跨学科实测踩坑经验，沉淀为一套**可直接喂给任意 AI（DeepSeek / GPT / Gemini / Claude / Codex）的开源 Skills 与工作流模板**。

支持两条清晰路线：
- **路线 A｜基于本仓库源码直接做跨学科二次开发（立即可跑）**：把现有 React 单文件工程改造成物理、化学、历史、政治、地理等离线网页与 APK，详见 [cross-subject-guide.md](./references/cross-subject-guide.md)。
- **路线 B｜数据（JSON）与界面分离的通用课程包规范（v1.0 草案）**：不写死在前端代码里，按 [course-pack.schema.json](./references/schema/course-pack.schema.json) 产出统一风格的课程 JSON，供通用渲染引擎导入。

---

## 核心原则（不可跳过）

1. **先问清楚再小步快跑**：开工前先确认目标学段/学科/考区、难度或分数阶梯划分，**每次只先跑通 1～3 节小课看真机效果**，切忌一口气让 AI 重写整本书。
2. **先搜轮子再造轮子**：遇到 3D 立体几何、受力/电路仿真、复杂动态模型时，先搜 GitHub / GitCode 上的 MIT / Apache 2.0 开源项目并保留完整署名（参考仓库根目录 `THIRD_PARTY_NOTICES.md` 中的 `gaoshu` 与 `math-viz-demos`）。
3. **文理兼容的 4 项工程硬红线（实测血泪避坑）**：
   - **`offline.mjs` 替换顺序红线**：如使用原仓库 `offline.mjs` 构建单文件 HTML，**务必把 `.replace('</body>', ...)` 放在 `.replace(/<script.*<\/script>/, ...)` 之前**！否则内嵌开源模型 HTML 字符串里的 `</body>` 会被误替换，导致注入带反引号的协议文本并触发 JS 语法错误白屏。
   - **选项数动态支持 2～4 项**：严禁硬编码 3 选 1（`[0,1,2]`）；判断题用 2 项、数学常用 3 项、文科高考标配 4 项（A/B/C/D）。
   - **单 `$` 符号容忍**：历史/政治/地理材料常出现单个 `$`（如 `$500亿`），渲染与校验必须容忍奇数个 `$` 并自动回退纯文本，不可强行交给 KaTeX 导致乱码或吞字。
   - **文科数值复习与 SymPy 验算可选跳过**：理数题推荐 5 变式 + SymPy 自动验算防算错；文科若无合适数值/年份填空，应安全跳过 `<Recall>` 和 SymPy，不可解构 `undefined` 崩溃。
4. **拒绝纯文字灌输（文理各有专属交互组件）**：
   - 理科：`functionPlot`（函数/轨迹动态画板）、`numberLine`（数轴区间）、`ratioBar`（比例/平衡/概率柱图）或 `iframeRef`（经协议审核的开源 3D/物理模型）。
   - 文科：`timeline`（历史时间轴 / 阶段演进切换）、`stageCards`（背景—措施—影响因果链 / 党政市场公民主体视角对比卡）。
5. **先跑通内容，最后再加助教形象**：先把大纲、交互图、脱纸真题精讲（宿舍手机端无需翻纸质卷）和自测跑稳，最后统一接入伴学助教形象与 4 套情绪表情（`idle` / `happy` / `sad` / `think`）。

---

## 参考手册导航（按需加载）

| 文档 / 脚本 | 用途 | 适用阶段 |
| :--- | :--- | :--- |
| [references/multi-ai-workflow.md](./references/multi-ai-workflow.md) | 完整 6 阶段多 AI 接力实战路线（DeepSeek → GPT → 编码 Agent → 真题融合 → 助教收尾 → 离线打包） | 立项与全流程规划 |
| [references/prompt-templates.md](./references/prompt-templates.md) | 可直接复制给 DeepSeek / GPT / Gemini / Claude / Codex 的各阶段提示词模板 | 实际动手产出 |
| [references/cross-subject-guide.md](./references/cross-subject-guide.md) | **跨学科二次开发指南（含 8 大坑点、5 处最小解耦补丁、物化史政地 5 科方案、模板 A/B 与历史《商鞅变法》实测报告）** | 改造成物理/化学/历史/政治/地理 |
| [references/compatibility-patches.md](./references/compatibility-patches.md) | 主仓库已合入的 5+1 处跨学科兼容性修复清单 | 核对工程兼容性 |
| [references/schema/course-pack.schema.json](./references/schema/course-pack.schema.json) | 数据与界面分离的课程包 JSON Schema（v1.0，兼容文理双科） | 使用/开发 JSON 通用导入引擎 |
| [references/visual-widgets.md](./references/visual-widgets.md) | 6 种声明式交互组件配置手册（含文科 `timeline` / `stageCards` 与理科动态画板） | 编写 `pack.json` 交互图 |
| [scripts/check-env.mjs](./scripts/check-env.mjs) | 一键环境自检脚本（Node / 依赖 / 浏览器 / Python+SymPy / Android APK 环境） | 动手前环境核验 |
| [scripts/validate-lessons.mjs](./scripts/validate-lessons.mjs) | 路线 A 源码级数据与跨学科兼容性静态校验器（检查目录注册、2~4 选项、单 `$` 提醒等） | 质检 React 源码工程 |
| [scripts/smoke-test.mjs](./scripts/smoke-test.mjs) | 离线 HTML 无头浏览器冒烟验收脚本（390px/1280px 渲染、互动点击、0 报错、0 外网请求） | 构建后真机级验货 |
| [scripts/validate-pack.mjs](./scripts/validate-pack.mjs) | 零依赖 Node.js 课程包校验器（校验结构、引用、2～4 选项、文科组件与单 `$` 提醒） | 质检 `pack.json` |
| [scripts/verify-math.py](./scripts/verify-math.py) | Python SymPy 数学自动验算器（理科必跑，文科自动跳过） | 质检数理公式与答案 |
| [examples/physics-newton2/](./examples/physics-newton2/) · [examples/history-shangyang/](./examples/history-shangyang/) | 理科（牛顿第二定律）与文科（商鞅变法）最小示例资料与接入说明 | 快速照抄起步 |

---

## 标准执行清单

### 若走【路线 A：直接基于本仓库 React 源码改造跨学科】

1. 先阅读 [references/cross-subject-guide.md](./references/cross-subject-guide.md) 第四章，检查并打齐 **5 处最小解耦补丁**（尤其是 `offline.mjs` 的 `</body>` 替换顺序、`src/ui.tsx` 单 `$` 保护、`src/Foundation.tsx` 动态选项与可选 `Recall`、`src/BasicVisual.tsx` 移除默认椭圆兜底）。
2. 使用指南第六章的 **模板 A**，仅喂入 **1 个小知识点（500～1500 字）**，跑通 `foundations.ts` + `Trial.tsx`（`groups` / `aliases` / `hotKeys` / `pick`）+ `BasicVisual.tsx` + `ExamWalkthrough.tsx`。
3. 执行 `npx tsc --noEmit` 与 `node offline.mjs --first`，用手机竖屏宽度（390px）断网实测 0 报错、目录可见、四步正常、自测不崩。
4. 单节跑通后，再按 **模板 B** 每批 3～5 节逐步扩充整科，并按 `android-app/APK更新与打包说明.md` 更换专属包名与本地签名封装 APK。

### 若走【路线 B：产出数据驱动的 `pack.json` 课程包】

1. 按 [multi-ai-workflow.md](./references/multi-ai-workflow.md) 先定分数/难度阶梯与短路线，每批仅编写 2～4 节课程写入 `pack.json`（符合 [course-pack.schema.json](./references/schema/course-pack.schema.json)）。
2. 为理科交互选用 `functionPlot` / `numberLine` / `ratioBar`，为文科交互选用 `timeline` / `stageCards`，参考 [visual-widgets.md](./references/visual-widgets.md)。
3. 运行自动化质检脚本：
   ```bash
   # 1. 零依赖结构与跨学科兼容校验（支持 2~4 选项、容忍单 $ 符号、支持文科组件）
   node skills/shijie-content-studio/scripts/validate-pack.mjs <path/to/pack.json>

   # 2. 数理题 SymPy 符号验算（文科课程包自动跳过并安全返回 0）
   python skills/shijie-content-studio/scripts/verify-math.py <path/to/pack.json>
   ```
4. 将校验通过的 `pack.json` 导入你的目标渲染引擎或前端工程进行单文件离线打包与 320px/390px/1280px 浏览器验收。

---

## 合规与开源底线

- 严禁将商业教材原件扫描件、盗版教辅 PDF、个人学生隐私或 `.keystore` 签名私钥放入公开仓库。
- 复用任何第三方 GitHub / GitCode 开源交互模型时，必须在 `meta.attributions` 与根目录 `THIRD_PARTY_NOTICES.md` 中完整保留仓库地址与开源许可协议。
