<div align="center">

<img src="media/logo.png" width="88" alt="拾阶数学">

# 拾阶数学

**会讲解、能动手、纯离线的高中数学互动教材**

面向 2027 安徽高考（新课标Ⅰ卷）· 0 → 120 分五段阶梯 · 免费 · 无广告 · 无需联网

[![源码版本 2027.5.0](https://img.shields.io/badge/源码版本-2027.5.0-14785f)](https://github.com/nanfeng081/ShiJieMath/releases/latest)
[![许可 MIT](https://img.shields.io/badge/许可-MIT-435db7)](LICENSE)
![纯离线可用](https://img.shields.io/badge/运行-纯离线可用-2e7d63)

**[在线试用](https://nanfeng081.github.io/ShiJieMath/)** · **[下载安卓版](https://github.com/nanfeng081/ShiJieMath/releases/latest)** · [用 AI 复刻到其他学科](#用-ai-复刻一本新教材)

<br>

<img src="media/hero.png" width="860" alt="拾阶数学在手机和电脑上的界面">

</div>

---

## 下载

### 我要学习（学生、家长）

| | 方式 | 说明 |
|---|---|---|
| 🌐 | [在线网页版](https://nanfeng081.github.io/ShiJieMath/) | 不用下载，打开就学 |
| 📱 | [安卓安装包 APK](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJieMath-v2027.4.apk) | 手机安装，断网可用，不需要任何权限 |
| 💻 | [离线网页文件 HTML](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJieMath-2027-Anhui-Full.html) | 电脑或手机下载后双击打开，断网可用 |

<sub>下载表指向现有公开发布版 v2027.4。安卓首次安装需在系统里允许“安装未知来源应用”。同签名新版可直接覆盖升级，学习记录会保留。</sub>

[学生试用指南](guides/student-trial.md) · [家教与教师试用建议](guides/tutor-notes.md) · [问题反馈模板](guides/feedback.md) · [Safari 主屏安装、离线和备份恢复](guides/offline-pages.md)

### 我要做教材（老师、开发者）

| | 资源 | 说明 |
|---|---|---|
| 📦 | [Creator Kit](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJie-Creator-Kit.zip) | **推荐**：完整源码、Skills、示例和教程，一个包就够 |
| 🧰 | [Dev Resources](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJie-Dev-Resources.zip) | 只要 Skills、工作流和校验脚本时下载（或直接浏览 [`skills/shijie-content-studio/`](skills/shijie-content-studio/)） |
| 📖 | [中文教程](creator/拾阶跨学科创作套件使用教程.md) | 在线阅读，四步上手（[下载 Markdown](https://github.com/nanfeng081/ShiJieMath/releases/download/v2027.4/ShiJie-Creator-Tutorial.md)） |

---

## 它长什么样

<table>
<tr>
<td width="50%" valign="top"><img src="media/demo-drag.gif" alt="拖动滑块观察抛物线图像实时变化"><br><b>动手拖，图像跟着变</b><br>数十个互动实验，告别纯文字说教。</td>
<td width="50%" valign="top"><img src="media/demo-3d.gif" alt="旋转三维立体几何四棱锥模型"><br><b>立体几何可以转</b><br>三维模型随手旋转，一键全屏放大。</td>
</tr>
<tr>
<td width="50%" valign="top"><img src="media/demo-onwrong.png" alt="答错后弹出错因引导解析图"><br><b>做错了，告诉你错在哪</b><br>按分数段分层提示，不提前剧透答案。</td>
<td width="50%" valign="top"><img src="media/demo-review.png" alt="换数复习时图上数字与题干同步变化"><br><b>隔天换数再练</b><br>换数复习，图上数字与题干同步。</td>
</tr>
</table>

- **五段阶梯**：同一知识点按 0～40、40～60、60～80、80～100、100～120 分拆成不同深度，112 个课程入口（70 节基础、27 节进阶、15 个实验或专题），覆盖 350 道换数实例。可随时跳读或回退补基础。 [课程清单](curriculum/README.md)
- **真题就在页面里**：原题卡、分步解析、互动图示，不用翻纸质试卷。
- **完全本地**：零广告、零登录、零联网；学习进度保存在本机，可导出备份。

<details>
<summary><b>知识模块全景</b>（紧扣人教 A 版与 2024–2026 安徽高考）</summary>

<br>

| 核心模块 | 基础层（0～60） | 中档层（60～100） | 高阶层（100～120） |
|---|---|---|---|
| **函数与指对** | 定义域、基本图像、指数与自然对数、指对互化 | 单调性、奇偶性与周期、对数运算律、指数换元、复合函数同增异减 | 分段含参递增、指对压轴临界点比较、零点个数与含参讨论 |
| **导数** | 割线与切线、求导起步、切线反推、导数正负判单调性 | 极值判别、闭区间最值、两条曲线公切线 | 参变分离与不等式恒成立 |
| **立体几何** | 中位线、圆柱圆锥展开、空间直角坐标系建系 | 三年平行/垂直证明、空间法向量 | 线面角与空间距离、二面角、外接球与球心定位 |
| **数列** | 项号与通项、$S_n$ 与 $a_n$ 区别、等差/等比标准求和 | 等比分组和、去分母递推构造 | 裂项相消、错位相减 |
| **圆锥曲线** | 椭圆/双曲线/抛物线定义、焦点、离心率、直线联立 $\Delta$ | 三年椭圆首问方程、韦达定理与弦长/面积 | 定点、定值与最值思路 |
| **概率统计** | 中位数/平均数、古典概型计数 | 列联表条件概率、投篮分布列、排列组合与二项式、数学期望 $E(X)$、正态分布、独立性检验 $\chi^2$ | 尾概率、条件尾概率综合 |
| **其他高频基础** | 集合交并补、常用逻辑（充要与量词否定）、复数、向量坐标、弧度与特殊角、二次不等式 | 基本不等式、同角与二倍角公式、正余弦定理与三角形面积、直线与圆 | 延长线坐标法、三角参数周期综合 |

</details>

---

## 用 AI 复刻一本新教材

拾阶的整套做法是开源的。把你的教材和真题交给 AI，就能做出一本同样能互动、能离线的新学科教材。

<img src="media/creator-demos.png" width="860" alt="物理和历史复刻示例">

**1 下载** Creator Kit → **2 放入** 教材与真题 → **3 交给 AI**（Codex、Claude Code、Cursor、Antigravity 等）→ **4 得到** 单文件离线教材

现成示例，可直接打开体验：
[物理 · 牛顿第二定律](https://nanfeng081.github.io/ShiJieMath/demos/physics-newton2/)（[示例说明](skills/shijie-content-studio/examples/physics-newton2/README.md)） ·
[历史 · 商鞅变法](https://nanfeng081.github.io/ShiJieMath/demos/history-shangyang/)（[示例说明](skills/shijie-content-studio/examples/history-shangyang/README.md)）

延伸阅读：[Agent Skill 主入口](skills/shijie-content-studio/SKILL.md) · [多 AI 接力手册](skills/shijie-content-studio/references/multi-ai-workflow.md) · [跨学科二次开发指南](skills/shijie-content-studio/references/cross-subject-guide.md) · [提示词模板](skills/shijie-content-studio/references/prompt-templates.md)

---

<details>
<summary><b>本地构建与打包</b>（开发者）</summary>

### 1. 环境要求与离线单文件 HTML 构建
需要 **Node.js 26.13.0+**（全量公开回归与统一打包另需 Python 3 + SymPy）：

```bash
# 环境一键自检
node skills/shijie-content-studio/scripts/check-env.mjs

# 安装依赖并构建主交付离线单文件 HTML
npm ci
node offline.mjs --first
```

构建完成后会在 `delivery/拾阶数学·2027安徽完整版.html` 生成完全独立的单文件离线网页。

单独执行 `npm run build:pages`，在 `web/` 生成 `/ShiJieMath/` 子路径下的 PWA、预缓存与 `demos/` 示例。首次加载等页面提示已缓存，再断网。可用 `node tests/pages-acceptance.mjs --webkit` 在本机用 Chromium 和已安装的 Playwright WebKit 验证。

### 2. 公开回归验证与统一发布打包

```bash
# 生成课程清单并核对静态结构与答案参数
npm run curriculum

# 运行完整公开回归（Python/SymPy、Skills、离线构建、浏览器交互与备份）
npm run test:public

# 统一构建并打包 4 个规范发布 ZIP（100% POSIX 正斜杠与零敏感审计）
npm run bundle
```

### 3. 打包安卓 APK 外壳
详见 [android-app/APK更新与打包说明.md](android-app/APK更新与打包说明.md)。使用原生 Android WebView 零权限方案，支持 `-CheckBuildOnly` 无签名编译验证；正式签名需自行准备本地 keystore 并设置 `SHIJIE_KEYSTORE_PASS` 环境变量后运行 `android-app/build-apk.ps1`。

### 4. 更多工程规范与自动化脚本
- [工程修复与通用教学能力](skills/shijie-content-studio/references/compatibility-patches.md) · [课程包 Schema 草案](skills/shijie-content-studio/references/schema/course-pack.schema.json) · [交互组件参考](skills/shijie-content-studio/references/visual-widgets.md)
- 自动化脚本：[check-env.mjs](skills/shijie-content-studio/scripts/check-env.mjs) · [validate-lessons.mjs](skills/shijie-content-studio/scripts/validate-lessons.mjs) · [smoke-test.mjs](skills/shijie-content-studio/scripts/smoke-test.mjs) · [validate-pack.mjs](skills/shijie-content-studio/scripts/validate-pack.mjs) · [verify-math.py](skills/shijie-content-studio/scripts/verify-math.py)

</details>

## 许可

原创代码采用 [MIT License](LICENSE)。第三方库与模型的许可见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。本项目不含教材原件扫描件或商业教辅资源。
