# 拾阶数学（ShiJieMath）｜2027 安徽高考离线互动高中数学教材

> 一本**会讲解、能动手拖动探索、纯离线零广告、手机竖屏友好**的高中数学分层互动教材，面向 2027 年安徽高考（新课标Ⅰ卷），覆盖 **0 → 120 分** 五段阶梯学习路线。

---

## ✨ 按你的身份选择入口（三类用户直达）

| 你是谁 | 推荐入口 | 拿到就能做什么 |
| :--- | :--- | :--- |
| **🎓 普通学生 / 家长**（直接学数学） | 🌐 [在线互动网页版](https://nanfeng081.github.io/ShiJieMath/) · 📱 [Releases 下载 APK / 离线 HTML](../../releases/latest) | 点开即学；下载 `ShiJieMath-v2027.1.apk` 或离线单文件 HTML，手机无网也能随时刷题看 3D 图解 |
| **✨ 零基础跨学科创作者**（想做物理/化学/历史/政治/地理） | 📦 **[Releases 下载 `ShiJie-Creator-Kit.zip`](../../releases/latest)** | 解压后把教材与真题放进 `my-materials/`，交给 Codex / Antigravity / Claude Code 等任意 AI，按根目录 `AGENTS.md` 与 `新手使用说明书.md` 自动完成环境检查、内容生成、页面验证与离线 HTML/APK 构建 |
| **🛠️ 开发者 / AI Agent 玩家**（自行组合复用） | 🧰 **[`skills/shijie-content-studio/`](skills/shijie-content-studio/)**（或 Releases 中的 `ShiJie-Dev-Resources.zip`） | 独立复用 Skills、6 阶段多 AI 工作流、跨学科改造指南、JSON Schema、环境/数据/浏览器自动化校验脚本与文理科最小示例 |

---

## 🎯 核心特色

1. **五段阶梯拆解，平滑提分曲线（112 个课程入口 · 31 条目标短路线）**
   - 将同一知识点按分数段拆成不同深度（`0～40` → `40～60` → `60～80` → `80～100` → `100～120`），支持随时跳读、按目标选小组，也能一键回退补前置基础。
2. **拒绝纯文字说教：全量可动手互动实验 + 3D 立体几何**
   - 内置数十个专属 SVG 动态实验与 Three.js 三维旋转立体几何模型（中位线、四棱锥、正态分布钟形曲线、导数切线动态变色、直线与椭圆判别式、错位相减对齐、外接球球心定位等），先猜想再动手验证。
3. **宿舍友好：内置「可视化原题讲解与解析」**
   - 针对晚上在宿舍用手机学习、不方便翻纸质试卷的场景，每节真题步骤均内置完整原题卡、分步高亮解析与互动图示，不用翻原卷也能一步步看懂。
4. **首页关键词检索 + 隔天换数复习**
   - 支持直接搜「函数」「二次函数」「一次函数」「指数对数」「数列」「椭圆」「立体几何」「2025第15题」等快速定位；自测首答后自动按艾宾浩斯节奏安排隔天换数填空复习。
5. **四位助教角色分性格伴学 + 16 套表情反馈**
   - 根据不同阶段与难度安排性格契合的伴学角色，答题正确/错误、查看提示与原理时实时切换表情与对应解析。
6. **纯本地离线 · 零广告 · 零登录 · 零追踪**
   - 所有数学公式（KaTeX）、脚本、图形与样式全部内联打包，不依赖任何后端服务器或付费 API。

---

## 📚 知识模块全景（紧扣人教 A 版教材与 2024–2026 安徽高考新课标Ⅰ卷）

| 核心模块 | 基础层（0～60） | 中档层（60～100） | 高阶层（100～120） |
|---|---|---|---|
| **函数与指对** | 定义域、基本图像、指数与自然对数、指对互化 | 单调性、奇偶性与周期、对数运算律、指数换元、复合函数同增异减 | 分段含参递增、指对压轴临界点比较、零点个数与含参讨论 |
| **导数** | 割线与切线、求导起步、切线反推、导数正负判单调性 | 极值判别、闭区间最值、两条曲线公切线 | 参变分离与不等式恒成立 |
| **立体几何** | 中位线、圆柱圆锥展开、空间直角坐标系建系 | 三年平行/垂直证明、空间法向量 | 线面角与空间距离、二面角、外接球与球心定位 |
| **数列** | 项号与通项、$S_n$ 与 $a_n$ 区别、等差/等比标准求和 | 等比分组和、去分母递推构造 | 裂项相消、错位相减 |
| **圆锥曲线** | 椭圆/双曲线/抛物线定义、焦点、离心率、直线联立 $\Delta$ | 三年椭圆首问方程、韦达定理与弦长/面积 | 定点、定值与最值思路 |
| **概率统计** | 中位数/平均数、古典概型计数 | 列联表条件概率、投篮分布列、排列组合与二项式、数学期望 $E(X)$、正态分布、独立性检验 $\chi^2$ | 尾概率、条件尾概率综合 |
| **其他高频基础** | 集合交并补、常用逻辑（充要与量词否定）、复数、向量坐标、弧度与特殊角、二次不等式 | 基本不等式、同角与二倍角公式、正余弦定理与三角形面积、直线与圆 | 延长线坐标法、三角参数周期综合 |

---

## 🛠️ 本地构建与二次开发

### 1. 构建离线单文件 HTML
需要 Node.js 18+：

```bash
npm install
node offline.mjs --first
```

构建完成后会在 `delivery/拾阶数学·2027安徽完整版.html` 生成完全独立的单文件离线网页。

### 2. 打包安卓 APK 外壳
详见 [android-app/APK更新与打包说明.md](android-app/APK更新与打包说明.md)。使用原生 Android WebView 方案，自行生成签名 keystore 后运行 `android-app/build-apk.ps1` 即可生成可安装的 APK。

---

## 🧰 拾阶内容工坊（Skills、多 AI 工作流与跨学科改造指南 v1.0）

如果你想把这套方法复刻到 **中考、小学，或者物理、化学、历史、政治、地理等其他学科**，仓库已内置一套可直接喂给任意 AI（DeepSeek / GPT / Gemini / Claude / Codex）的开源 Skills 与实战模板，位于 [`skills/shijie-content-studio/`](skills/shijie-content-studio/)：

- **🤖 Agent Skill 主入口**：[SKILL.md](skills/shijie-content-studio/SKILL.md)（可直接复制到 `.agents/skills/`、`.claude/skills/`、`.codex/skills/` 或 `.cursor/skills/`）
- **🧭 6 阶段多 AI 接力实战手册**：[multi-ai-workflow.md](skills/shijie-content-studio/references/multi-ai-workflow.md)（完整还原「DeepSeek 搜国内资料 → GPT 拆考点兼找 GitHub 现成轮子 → 编码 Agent 小步快跑 → 融近 3 年真题小问 → 助教形象收尾 → 离线打包」）
- **📋 复制即用提示词模板**：[prompt-templates.md](skills/shijie-content-studio/references/prompt-templates.md)
- **🔀 跨学科二次开发指南（零基础 AI 辅助版）**：[cross-subject-guide.md](skills/shijie-content-studio/references/cross-subject-guide.md)（含“为什么改理科能跑、改文科容易白屏”的 8 处坑点排查、5 处最小解耦补丁、物化史政地 5 科改造表与高中历史《商鞅变法》真机实测记录）
- **🧩 已合入主仓的跨学科兼容性修复**：[compatibility-patches.md](skills/shijie-content-studio/references/compatibility-patches.md)（已修复 `offline.mjs` 开源仓白屏 Bug，内置 2～4 动态选项、单 `$` 容错、可选数值复习与非数学默认图保护）
- **📐 数据规范、自动化脚本与文理科示例**：
  - 课程包 Schema 与交互组件：[course-pack.schema.json](skills/shijie-content-studio/references/schema/course-pack.schema.json) · [visual-widgets.md](skills/shijie-content-studio/references/visual-widgets.md)
  - 自动化脚本：[check-env.mjs](skills/shijie-content-studio/scripts/check-env.mjs)（环境与 APK 工具链检测）· [validate-lessons.mjs](skills/shijie-content-studio/scripts/validate-lessons.mjs)（源码结构校验）· [smoke-test.mjs](skills/shijie-content-studio/scripts/smoke-test.mjs)（离线浏览器验收）· [validate-pack.mjs](skills/shijie-content-studio/scripts/validate-pack.mjs) · [verify-math.py](skills/shijie-content-studio/scripts/verify-math.py)
  - 文理科最小示例：[物理 · 牛顿第二定律](skills/shijie-content-studio/examples/physics-newton2/) · [历史 · 商鞅变法](skills/shijie-content-studio/examples/history-shangyang/)

---

## 📄 开源许可与免责声明

- 本项目原创代码采用 **[MIT License](LICENSE)** 开源，免费供个人学习与公益教学使用。
- 引用的第三方开源模型与前端库均严格保留原始许可与署名，详见 **[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)**。
- 本项目不含任何教材原件扫描件或商业教辅资源，仅供学习交流使用。
