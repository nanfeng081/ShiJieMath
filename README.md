# 拾阶数学（ShiJieMath）｜2027 安徽高考离线互动高中数学教材（v2027.4.0）

> 一本**会讲解、能动手拖动探索、纯离线零广告、手机竖屏友好**的高中数学分层互动教材，面向 2027 年安徽高考（新课标Ⅰ卷），覆盖 **0 → 120 分** 五段阶梯学习路线；同时开源完整的跨学科离线教材创作套件，支持复刻物理、化学、历史、政治、地理等任意学科。

---

## 📥 快速下载与使用入口（v2027.4）

🌐 **不想下载，立刻在浏览器试学数学？** 直接打开 **[在线互动网页版（GitHub Pages）](https://nanfeng081.github.io/ShiJieMath/)**。

| 资源分类 | 直接下载 / 访问入口（v2027.4） | 适合做什么 |
| :--- | :--- | :--- |
| **📱 APK（安卓安装包）** | [直接下载 `ShiJieMath-v2027.4.apk`（原签名新版）](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJieMath-v2027.4.apk) | **安卓手机直接使用数学教材**：零联网零权限、无地址栏全屏、本地保存学习进度，内置 `v2027.4` 全部自测分层教学图形，使用原签名支持老用户无痛覆盖升级 |
| **🌐 离线 HTML** | [直接下载 `ShiJieMath-2027-Anhui-Full.html`](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJieMath-2027-Anhui-Full.html) | **浏览器直接使用数学教材**：电脑/手机断网双击即学，内置 `v2027.4` 全部新能力、自测分层教学图形与目录底部本地 JSON 进度备份与恢复 |
| **📦 Creator Kit** | [直接下载 `ShiJie-Creator-Kit.zip`](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJie-Creator-Kit.zip) | **完整工程源码及创作工具，适合直接交给 AI 制作新教材**：解压后放进教材与真题，交给 Codex / Antigravity / Claude Code / Cursor 等任意 AI 即可自动构建新学科 |
| **🧰 Dev Resources** | [直接下载 `ShiJie-Dev-Resources.zip`](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJie-Dev-Resources.zip)（或浏览 [`skills/shijie-content-studio/`](skills/shijie-content-studio/)） | **独立 Skills、工作流及开发参考资料，适合按需借鉴和自由创作**：含完整方法论、提示词模板、资料模板、校验脚本与物理/历史复刻示例 |
| **📖 中文教程** | [直接下载 `ShiJie-Creator-Tutorial.md`](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJie-Creator-Tutorial.md) · [在线阅读](creator/拾阶跨学科创作套件使用教程.md) | **帮助用户了解各资源的使用方式**：零基础 4 步上手指南、环境说明与常见问题速查 |

> 💡 **省心提醒（避免重复下载）**：
> **`ShiJie-Creator-Kit.zip` 已经完整包含**全部工程源码、Skills（`skills/shijie-content-studio/`）、多 AI 工作流与跨学科制作指南、物理《牛顿第二定律》与历史《商鞅变法》完整复刻示例（含可直接双击打开的离线 HTML 成品）、文理科资料模板、环境自检/数据校验/离线构建/浏览器冒烟脚本、以及完整的中文使用教程。**下载了 Creator Kit 无需重复下载 Dev Resources 或中文教程。**

---

## 🎯 核心特色（v2027.4.0）

1. **五段阶梯拆解，平滑提分曲线（112 个课程入口 · 31 条目标短路线）**
   - 将同一知识点按分数段拆成不同深度（`0～40` → `40～60` → `60～80` → `80～100` → `100～120`），支持随时跳读、按目标选小组，也能一键回退补前置基础。
2. **拒绝纯文字说教：全量可动手互动实验 + 3D 立体几何 + 手机全屏缩放**
   - 内置数十个专属 SVG 动态实验与 Three.js 三维旋转立体几何模型；互动图、原题图与自测图均支持一键**页内全屏放大/收起**（退出后完整保留滑块位置与答题状态，触屏不与页面上下滑动冲突，安卓返回键优先收起全屏）。
3. **宿舍友好：内置「可视化原题讲解与解析」与 80 分分层自测教学图**
   - 每节真题步骤均内置完整原题卡、分步高亮解析与互动图示，不用翻纸质试卷；支持按需挂接独立的自测题干图/辅助图/错答引导图/作答后解析图（`figures.stem / helper / onWrong / solution`）；
   - `v2027.4.0` 精选 **24 节基础课 + 2 节进阶课 + 120 道换数复习变式题**完成 80 分分层配图：**80 分以下默认显示无剧透题意示意图**，**80 分及以上默认独立审题、点错后即时弹出「错因引导解析图」**助推学生看清关键关系后重选找到正解，换数复习时图上数字与题干实时同步。
4. **首页关键词检索 + 隔天换数复习 + 可选来源标注**
   - 支持直接搜「函数」「二次函数」「一次函数」「指数对数」「数列」「椭圆」「立体几何」「2025第15题」等快速定位；自测首答后自动安排隔天换数填空复习；课程与题目支持可选的教材/真题/解析来源标注。
5. **配置化伴学助教 + 16 套正面表情反馈**
   - 四位助教分阶段与课时伴学，答题正确/错误、查看提示与原理时实时切换 `idle / think / happy / sad` 表情；跨学科创作只需在 [`src/mascotConfig.ts`](src/mascotConfig.ts) 集中配置角色与引导语。
6. **纯本地离线 · 学科进度隔离 · JSON 备份与恢复**
   - 所有公式（KaTeX）、脚本、图形与样式全部内联打包，零广告、零登录、零联网；目录底部支持纯本地 JSON 学习进度导出与恢复（跨学科只需改 [`src/storage.ts`](src/storage.ts) 的 `scope.subject / scope.course`，各学科数据自动隔离互不覆盖）。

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

## 🛠️ 本地构建、验收与打包

### 1. 环境要求与离线单文件 HTML 构建
需要 **Node.js 26.13.0+**（全量公开回归与统一打包另需 Python 3 + SymPy）：

```bash
# 环境一键自检
node skills/shijie-content-studio/scripts/check-env.mjs

# 安装依赖并构建主交付离线单文件 HTML（同步更新 web/index.html）
npm ci
node offline.mjs --first
```

构建完成后会在 `delivery/拾阶数学·2027安徽完整版.html` 生成完全独立的单文件离线网页。

### 2. 公开回归验证与统一发布打包

```bash
# 运行完整公开回归（Python/SymPy 验算 + Skills 校验 + 4 种离线构建 + Playwright 浏览器实测）
npm run test:public

# 统一构建并打包 4 个规范发布 ZIP（100% POSIX 正斜杠与零敏感审计）
npm run bundle
```

### 3. 打包安卓 APK 外壳
详见 [android-app/APK更新与打包说明.md](android-app/APK更新与打包说明.md)。使用原生 Android WebView 零权限方案，支持 `-CheckBuildOnly` 无签名编译验证；正式签名需自行准备本地 keystore 并设置 `SHIJIE_KEYSTORE_PASS` 环境变量后运行 `android-app/build-apk.ps1`。

---

## 🧰 拾阶内容工坊（Skills、多 AI 工作流与跨学科复刻示例 v2027.4.0）

如果你想把这套方法复刻到 **中考、小学，或者物理、化学、历史、政治、地理等其他学科**，仓库内置了开箱即用的开源 Skills、工作流模板与两个完整复刻成品，位于 [`skills/shijie-content-studio/`](skills/shijie-content-studio/)：

- **🤖 Agent Skill 主入口**：[SKILL.md](skills/shijie-content-studio/SKILL.md)（可直接复制到 `.agents/skills/`、`.claude/skills/`、`.codex/skills/` 或 `.cursor/skills/`）
- **🧭 6 阶段多 AI 接力实战手册**：[multi-ai-workflow.md](skills/shijie-content-studio/references/multi-ai-workflow.md)（含环境工具链、自测图与学科隔离实装规范）
- **📋 复制即用提示词模板**：[prompt-templates.md](skills/shijie-content-studio/references/prompt-templates.md)
- **🔀 跨学科二次开发指南（含 6 大创作方法论）**：[cross-subject-guide.md](skills/shijie-content-studio/references/cross-subject-guide.md)（含架构解析、何时配自测图、防泄密与防参数错配、如何防 AI 硬套数学模板、移动端适配与物化史政地 5 科方案）
- **🧩 已内置的工程修复与 5 项通用教学能力**：[compatibility-patches.md](skills/shijie-content-studio/references/compatibility-patches.md)
- **🧪 完整跨学科复刻示例（含原始资料、源码修改示范与可直接打开的离线 HTML 成品）**：
  - 理科标杆：[物理 · 牛顿第二定律](skills/shijie-content-studio/examples/physics-newton2/README.md)（直接体验：[demo-physics-newton2.html](skills/shijie-content-studio/examples/physics-newton2/demo-physics-newton2.html)）
  - 文科标杆：[历史 · 商鞅变法](skills/shijie-content-studio/examples/history-shangyang/README.md)（直接体验：[demo-history-shangyang.html](skills/shijie-content-studio/examples/history-shangyang/demo-history-shangyang.html)）
- **📐 数据规范与自动化脚本**：
  - 课程包 Schema 草案与交互组件：[course-pack.schema.json](skills/shijie-content-studio/references/schema/course-pack.schema.json) · [visual-widgets.md](skills/shijie-content-studio/references/visual-widgets.md)
  - 自动化脚本：[check-env.mjs](skills/shijie-content-studio/scripts/check-env.mjs) · [validate-lessons.mjs](skills/shijie-content-studio/scripts/validate-lessons.mjs) · [smoke-test.mjs](skills/shijie-content-studio/scripts/smoke-test.mjs) · [validate-pack.mjs](skills/shijie-content-studio/scripts/validate-pack.mjs) · [verify-math.py](skills/shijie-content-studio/scripts/verify-math.py)

---

## 📄 开源许可与免责声明

- 本项目原创代码采用 **[MIT License](LICENSE)** 开源，免费供个人学习与公益教学使用。
- 引用的第三方开源模型与前端库均严格保留原始许可与署名，详见 **[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)**。
- 本项目不含任何教材原件扫描件或商业教辅资源，仅供学习交流使用。
