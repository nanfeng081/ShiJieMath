# 拾阶数学跨学科二次开发指南（零基础 AI 辅助版）

> 本文基于 **拾阶数学（ShiJieMath）** 实际开源源码与完整工程链路梳理，专门面向**没有编程基础、希望借助 AI（如 Claude / Codex / Gemini / DeepSeek 等）将本项目改造成物理、化学、历史、政治、地理等其他学科离线学习软件**的用户编写。
>
> **核心原则**：先理解架构与“坑点”，再先跑通 **1 个最小知识点**，验证无误后再按模块批量扩充，切忌一上来让 AI 大规模重写整个项目。

---

## 一、先解谜：为什么“改理科基本能跑，改文科却不显示知识点”？

很多开发者在拿 AI 改造拾阶数学时，都会遇到一个奇怪现象：**改物理、化学通常能正常显示，但一改历史、政治、地理，网页要么空白卡在“正在打开离线课程…”，要么首页空空如也、点开直接崩溃。**

经逐行排查源码与真实浏览器实测，根本原因不是 AI 不会写文科内容，而是原项目存在 **8 处隐藏的工程机制与数学专用硬编码**，理科碰巧绕过了其中几处，而文科几乎会**精准踩中全部雷区**：

| 序号 | 现象 | 真正原因（源码位置） | 为什么理科不易炸、文科必炸？ |
| :---: | :--- | :--- | :--- |
| **1** | **打开离线 HTML 永远卡在“正在打开离线课程…”（白屏）** | `offline.mjs` 第 50–51 行：打包时先注入 `<script>`，再用 `.replace('</body>', ...)` 注入开源协议。由于 `Trial.tsx` 内嵌的第三方动态图源码里本身含有 `</body>`，且开源仓不含 `dist/THIRD_PARTY.txt`、回退读取带反引号 `` ` `` 的 `THIRD_PARTY_NOTICES.md`，导致协议被错误插进 JS 字符串内部，触发 `SyntaxError: Unexpected identifier 'https'`！ | 只要从公开仓库拉代码后直接跑 `node offline.mjs --first`（未先跑 `npm run build`），就会直接触发语法崩溃，首页完全不渲染。 |
| **2** | **写了新知识点，但首页目录里一条都看不到** | `src/Trial.tsx` 第 63–69 行：离线成品首页并不是 `Catalog.tsx`，而是 `offline.mjs` 在构建时强行替换成的 `Trial.tsx`。目录渲染**严格按 `groups` 白名单数组**显示，只改 `src/foundations.ts` 不把 ID 注册进 `groups`，页面永远不会显示新课。 | 很多 AI 只改了 `content.ts` 或 `foundations.ts`，或者改错了 `Catalog.tsx`。 |
| **3** | **一答对自测题（或隔天再点）整页白屏崩溃** | `src/Foundation.tsx` 第 61、65 行与 `src/Recall.tsx` 第 6 行：学生答对后立刻渲染 `<Recall>`，而 `recall(id, round)` 查 `src/recallData.ts` 时若找不到新 ID 会返回 `undefined`，解构 `const [ask, x, why] = recall(...)` 直接抛出 `TypeError: undefined is not iterable`！ | 理科（物/化）有大量计算题，AI 容易顺手补上数字复习题；文科（史/政/地）没有“换数计算题”，AI 往往直接漏写或清空 `recallData.ts`，一答对立刻炸页。 |
| **4** | **自测选择题崩掉，或第 4 个选项（D 项）消失** | `src/Foundation.tsx` 第 33–35、63 行：选项打乱逻辑硬编码为 `[0, 1, 2]`（**强制恰好 3 个选项**）。如果文科题只写了 2 个选项，索引 `2` 为 `undefined` 会导致 `Text` 崩溃；如果按文科习惯写了 4 个选项（A/B/C/D），第 4 项永远渲染不出来，正确答案在索引 3 时永远选不到！ | 数学原版全套都是 3 选 1；文科高考标配 4 选 1（或纯背诵无选项）。 |
| **5** | **改了分数段数量（如 100 分制改 3 段）直接白屏** | `src/Trial.tsx` 第 63–69、159、169–170、206–207 行：`groups`、`paths`、`bands`、`pick` 默认起点数组（`['dataTable','parallel','cosine','area','speed']`）以及助教引导语全写死为 **5 段**；且浏览器 `localStorage` 若残留旧 `trial-stage`，数组越界直接崩溃。 | 数学 150 分制对应 5 段；史政地 100 分制常被改成 3～4 段，删段后没同步改 `pick` 与边界保护就会白屏。 |
| **6** | **文科知识点里突然冒出一张“椭圆焦点离心率”图** | `src/BasicVisual.tsx` 第 527–533 行：所有互动图靠 `if (id === '...')` 匹配，**函数末尾没有 `return null`，而是直接兜底画了一张数学椭圆图**！ | 理科有时还能复用曲线/坐标；文科新增 ID 没配图时，页面上赫然出现“向两侧拉开焦点，调整离心率 e”的数学图，极易被误判为“数据没加载进去”。 |
| **7** | **经济史/政治/地理题里写了美元符号 `$`，整段文字乱码或消失** | `src/ui.tsx` 第 18–20 行：`Text` 组件用 `text.split('$')` 把成对 `$` 之间交给 KaTeX 渲染公式，且没有判空保护。文科材料一旦出现单个 `$`（如 `$500亿`），后半段中文会被当成非法 LaTeX 公式吞掉。 | 理科习惯写 `$F=ma$` 成对公式；文科常在材料里自然出现单个 `$`。 |
| **8** | **把 `research/` 当无用文件夹删掉，或用格式化工具改了 `Catalog.tsx`/`main.tsx`** | `src/Trial.tsx` 第 5–11、16 行直接 `?raw` 导入了 `research/reuse/` 下的开源交互页与许可文件；`offline.mjs` 第 11–38 行依赖精确字符串切片（如 `code.indexOf(' let last=')`）劫持入口。 | 删掉 `research/` 直接编译报错；美化代码空格会导致 `offline.mjs` 替换失效。 |

> **一句话总结**：要让文科知识点 100% 稳定加载，只需先打上本文第四章提供的 **5 处最小解耦补丁**，并保证新课 ID 在 **`foundations.ts` + `Trial.tsx`（`groups`）** 两处同步登记即可！

---

## 二、从原始资料到最终 APK 的完整开发流程

拾阶数学不是一次生成的，而是按照 **“教研拆解 → 结构化录入 → 单文件编译验收 → 安卓外壳封装”** 的六步流水线做出来的：

```text
[1. 原始教学资料]        教材正文 + 课标范围 + 近 3 年真题与评分细则
        │
        ▼
[2. 教研拆解为单节小课]   把大考点拆成 3～5 分钟学完的“单步小节”，写清四步内容：
                         ① 理解（生活/情境导入） ② 原理（为什么/规律）
                         ③ 真题（分步拆解）      ④ 自测（独立换题检验）
        │
        ▼
[3. 写入源码数据层]       主数据写入 src/foundations.ts（唯一 ID）
                         同步补配：互动图(BasicVisual.tsx)、原题卡(ExamWalkthrough.tsx)、
                         术语解释(ReadPrompt.tsx)、错因追问(QuickDiagnosis.tsx)、复习题(recallData.ts)
        │
        ▼
[4. 挂载目录与检索]       在 src/Trial.tsx 的 groups / paths / aliases / hotKeys / pick 注册该 ID
        │
        ▼
[5. 构建单文件离线 HTML]  执行类型检查 (tsc --noEmit) → 打包单文件 (node offline.mjs --first)
                         → 用手机尺寸浏览器断网打开，实测首页、搜索、四步切换、自测、零报错
        │
        ▼
[6. 封装原生 Android APK] 修改 android-app/AndroidManifest.xml（应用名、包名、版本号）与图标
                         → 将离线 HTML 复制为 android-app/assets/index.html
                         → 运行打包脚本（aapt2 → javac → d8 → zipalign → apksigner 签名）
                         → 输出零联网权限、无地址栏、带本地进度存储的独立 APK
```

### 各阶段关键实操要点
1. **资料准备原则（决定最终好不好用）**：
   - **课程标准**定边界，**正式教材**定概念与顺序，**近 3 年本地高考真题**定考法。
   - **严禁把整本教材或整套试卷原样塞给 AI**！每次只喂 **1 个小知识点对应的精简资料（约 500～1500 字）**，让 AI 一次只产 1～3 节小课，质量远高于一次性让它编 50 节。
2. **开发预览 vs 离线成品的差异（重要！）**：
   - `npm run dev` 打开的是早期开发目录 `Catalog.tsx`；
   - 真正给学生用的离线成品，必须通过 **`node offline.mjs --first`** 构建，它才会用 `Trial.tsx` 替换首页并把全部 JS、CSS、字体、助教立绘、动态模型全部内联进一个单独的 `.html` 文件。
3. **Android APK 封装机制（轻量原生 WebView）**：
   - `android-app/` 不依赖 React Native / Flutter / Cordova 等重框架，只用一个原生 `MainActivity.java` 加载内置 `assets/index.html`，**不申请任何联网、定位或存储权限**。
   - 改造为其他学科的 APK 时，只需修改 4 处：
     1. `android-app/AndroidManifest.xml`：改 `package`（例如 `com.shijie.history2027`，不同学科包名必须不同，否则会覆盖手机上已安装的拾阶数学）、`android:label`（桌面应用名）、`versionCode` / `versionName`；
     2. `android-app/src/.../MainActivity.java`：同步修改顶部 `package` 声明与目录路径；
     3. `android-app/res/mipmap-*/ic_launcher.png`：替换各分辨率应用图标；
     4. `android-app/build-apk.ps1`：修改默认 HTML 路径、输出 APK 名，并使用自己本地生成的签名 `.keystore`（**签名密钥切勿上传到公开仓库**）。

---

## 三、源码架构解析：数据结构、加载方式、分类逻辑与渲染机制

### 1. 为什么项目里有 4 套课程数据？（跨学科改造只需用第 1 套！）
拾阶数学经历了多轮迭代，源码里保留了 4 套并存的课程模块，但新学科改造**只需要聚焦最核心、最干净的第 1 套**：

| 层级 | 数据文件 | 渲染组件 | 定位 | 跨学科改造建议 |
| :---: | :--- | :--- | :--- | :--- |
| **① 新基础课（核心主力）** | `src/foundations.ts` | `src/Foundation.tsx` | 统一的四步教学卡片（理解→原理→真题→自测），占成品主体 | **✅ 强烈推荐！所有跨学科新课统一写在这里** |
| **② 旧分阶课** | `src/units.ts` | `src/Focus.tsx` + `Explore.tsx` | 早期滑块/3D 数学互动课 | 理科可参考其 SVG 滑块写法；文科直接跳过 |
| **③ 第三方内嵌模型** | `src/Trial.tsx` (`mods`/`pages`) | `<Live>` iframe | 内嵌 `research/reuse/` 的椭圆/导数/正弦/二面角 HTML | 数学专用；跨学科改造可不挂载 |
| **④ 早期基础课 & 换元专题** | `src/content.ts`、`src/advanced/` | `src/main.tsx`、`Advanced.tsx` | 集合/二次函数/导数旧课与指数换元独立专题 | 数学强绑定（含 MathLive/Compute Engine）；跨学科改造不需使用 |

### 2. 核心知识点数据结构（`src/foundations.ts` 中的 `Lesson`）
每一节小课都是 `foundations` 对象里的一个键值对，键名（如 `shangyang`）就是这节课的**全局唯一 ID**：

```ts
type Lesson = {
  stage: 0 | 1 | 2 | 3 | 4 // 所属学习阶段索引（对应 bands 数组 0~4）
  name: string             // 课程标题（首页卡片与详情页大标题）
  aim: string              // 一句话学习目标（首页副标题与搜索摘要）
  book: string             // 教材出处（如“中外历史纲要上 · 第 2 课”）
  exam: string             // 考情/真题标注（如“2025 某省高考第 17 题”）

  // --- 第 1 步：理解 ---
  intro: string            // 情境导入/通俗讲解（由助教卡片展示）

  // --- 第 2 步：原理 / 底层逻辑 ---
  why: string              // 为什么会这样？因果/机制拆解
  rule: string             // 核心规律/答题模板/易错边界

  // --- 第 3 步：真题 ---
  ask: string              // 精简后的真题设问或材料题干
  hints: string[]          // 逐步提示数组（学生每点一次显示 1 条）
  result: string           // 标准结论与评分要点解析

  // --- 第 4 步：自测 ---
  test: string             // 独立小测题干（建议换一道同类情境题）
  options: string[]        // 选项数组（打补丁后支持 2~4 个任意数量选项）
  correct: number          // 正确选项下标（从 0 开始，0=第1项，1=第2项...）
  feedback: string[]       // 与 options 一一对应的逐项解析反馈（长度必须等于 options！）

  // --- 知识导航 ---
  back: string             // 前置知识 ID（无前置填空字符串 ''）
  next: string             // 推荐下一节 ID（无下一节填空字符串 ''）
}
```

### 3. 页面加载与路由机制
1. **单文件打包劫持（`offline.mjs`）**：
   - 运行 `node offline.mjs --first` 时，Vite 插件会把 `src/Catalog.tsx` 的返回体替换成 `<Trial list={list} Mark={Mark}/>`，同时把浏览器路由从 `location.search`（`/?unit=...`）改写为 `location.hash`（`#?unit=...`），确保双击本地 `file://` 打开也能自由跳转。
2. **首页分类与显示逻辑（`src/Trial.tsx`）**：
   - `bands`（定义在 `src/Focus.tsx` 第 83 行）：顶部学习阶段切换按钮的文案（默认 5 个分数段）。
   - `groups[stage]`（`src/Trial.tsx` 第 63–69 行）：二维分组白名单 `[章节分组名, [知识点ID1, 知识点ID2, ...]]`。**只有写进这里的 ID 才会在目录渲染。**
   - `paths[stage]`（`src/Trial.tsx` 第 71–113 行）：可选的“按目标选课”短路线下拉框，每组 2～4 节，可留空数组 `[]`。
   - `aliases` & `hotKeys`（`src/Trial.tsx` 第 23–61 行）：首页搜索框的同义词索引和快捷推荐词芯片。
   - **渲染分发（`src/Trial.tsx` 第 192 行）**：点击某条目 `active` 后，按顺序判断：
     `foundations[active]`（走 `<Foundation>`） → `active === 'normal'` → `units[active]`（走 `<Focus>`） → `mods[active]`（走 `<Live>`）。
3. **本地进度存储键名（跨学科防串课必改）**：
   - 课程四步进度与复习时间：`localStorage['base-v1-' + id]`（`src/Foundation.tsx` 第 21、40 行）
   - 当前所选阶段与上次阅读：`localStorage['trial-stage']`、`localStorage['foundation-last']`、`localStorage['lesson-path-' + at]`（`src/Trial.tsx` 第 159、163、168 行）
   - IndexedDB 数据库名：`openDB('shijie-math', 1, ...)`（`src/main.tsx` 第 32 行）
   - *建议*：改造成新学科时，把上述键名前缀统一替换（例如 `shijie-history`、`hist-v1-`），避免在同一浏览器打开不同学科 HTML 时读取到彼此的旧阶段缓存。

---

## 四、数学专用硬编码清单与“5 处最小解耦补丁”

如果要改造成任意非数学学科（特别是文科），**不需要大重构**，只需按顺序打上以下 **5 处最小补丁**（共改动不到 40 行代码），就能彻底消除白屏、崩溃和串图问题：

### 补丁 1：修复 `offline.mjs` 的 `</body>` 替换顺序（必改！否则开源版直接白屏）
打开 `offline.mjs` 第 47–51 行，把 `.replace('</body>', ...)` 挪到 `.replace(/<script.*<\/script>/, ...)` **之前**：
```js
const html = fs.readFileSync('index.html', 'utf8')
  .replace('</head>', () => '<style>' + css + '</style></head>')
  .replace('<div id="root"></div>', '<div hidden id="notice" style="padding:10px;background:#fff0c4">当前浏览器只能临时保存进度，关闭文件后将丢失。</div><div id="root">正在打开离线课程… 若一直停在这里，请下载文件并用系统浏览器打开。</div>')
  .replace('</body>', () => '<template>' + (fs.existsSync('dist/THIRD_PARTY.txt') ? fs.readFileSync('dist/THIRD_PARTY.txt', 'utf8') : fs.readFileSync('THIRD_PARTY_NOTICES.md', 'utf8')).replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</template></body>')
  .replace(/<script.*<\/script>/, () => '<script>' + js + '\n//# sourceURL=file:///shijie-offline.js\n</script>')
```

### 补丁 2：加固 `src/ui.tsx` 的 `Text` 组件（防止文科 `$` 符号与空字段崩溃）
将 `src/ui.tsx` 第 18–20 行改为：
```tsx
export function Text({ text }: { text?: string }) {
  const safe = text ?? ''
  const parts = safe.split('$')
  // 出现单个美元符号 $（非成对公式）时按纯文本输出，不强行交给 KaTeX
  if (parts.length % 2 === 0) return <>{safe}</>
  return <>{parts.map((x, i) => (i % 2 ? <Formula key={i} value={x} /> : x))}</>
}
```

### 补丁 3：解除 `src/Foundation.tsx` 的“3 选项死限制”与“强制 Recall 依赖”
1. 第 33–35 行：把 `[0,1,2]` 改为按实际选项长度动态生成：
   ```tsx
   const [order] = useState(() => {
     const a = f.options.map((_, idx) => idx)
     for (let i = a.length - 1; i > 0; i--) {
       const j = Math.floor(Math.random() * (i + 1))
       ;[a[i], a[j]] = [a[j], a[i]]
     }
     return a
   })
   ```
2. 第 61、65 行：仅当 `hasRecall(id)` 为真时才渲染 `<Recall>`，没有数值复习题时自动平滑退回选择题小测，绝不崩溃。
3. 第 71 行：加空值判断 `{f.next && title(f.next) && <button className="jump branch" onClick={() => link(f.next)}>接着学　{title(f.next)} →</button>}`。

### 补丁 4：给 `src/Recall.tsx` 和 `src/recallData.ts` 加上安全兜底
- 在 `src/recallData.ts` 中导出 `export function hasRecall(id: string) { return !!recall(id, 0) }`，并将返回类型标为 `Item | undefined`。
- 在 `src/Recall.tsx` 开头加一行空值保护：
  ```tsx
  const item = recall(id, round)
  if (!item) return <div className="recall"><small>本节暂无填空复习题，请直接回顾上方原理与真题要点。</small></div>
  const [ask, x, why] = item
  ```
- *(进阶可选)*：如果文科想保留隔天复习，可把 `Recall.tsx` 的数字校验 `numeric(value)` 扩展为关键词匹配（如允许标准答案用 `|` 分隔多个关键词），或者在历史中用**关键年份数字**（如商鞅变法 `356`）直接复用现有数字复习框架。

### 补丁 5：清除 `src/BasicVisual.tsx` 的“默认画椭圆”兜底，改为安全返回
在 `src/BasicVisual.tsx` 最底部（第 527 行之前），只有明确属于椭圆相关 ID（`axes`、`focus26`、`point24`、`corner25`）时才渲染椭圆图，其余未定制互动图的 ID 统一 `return null`（或返回一张轻量文字要点卡），这样纯文科新课即使暂时没画 SVG 图，也不会突然跳出数学椭圆。

### 其他需要留意的数学专属文案位置（改皮时一并替换）
- `index.html`：`<title>` 页面标题；
- `src/Trial.tsx`：品牌名（`拾阶数学`）、年份地区标签（`安徽 · 2027`）、搜索框占位词（第 196、202 行）、阶段引导语（第 206–207 行）、`pick` 默认起点（第 170 行）、顶部 `at` 越界保护 `Math.min(Math.max(0, Number(localStorage.getItem('trial-stage')) || 0), groups.length - 1)`；
- `src/Focus.tsx` 第 83 行：`bands` 阶段标签数组（例如 100 分制可改为 `['0～40','40～60','60～75','75～85','85～100']` 或改为能力阶段 `['基础梳理','审题拆解','核心原理','材料大题','综合迁移']`）；
- `src/Foundation.tsx` 第 16 行：四步按钮名称 `['理解','原理','真题','自测']`（文科可保持，也可改为 `['情境','逻辑','材料','自测']`）；
- `src/Mascot.tsx`：四位助教头像与角色映射（默认按 `stage` 自动分配，新 ID 不写进 `byLesson` 也能正常显示对应阶段助教，不会报错）。

---

## 五、分学科改造指南（物理 / 化学 / 历史 / 政治 / 地理）

无论改造哪个学科，都建议采用 **“保留现有四步教学骨架 + 只换内容与专属可视化”** 的策略。下表列出 5 个主要学科的资料准备清单与改造重点：

### 1. 理科类（物理、化学）—— 贴合度最高，可直接复用公式与动态图能力

| 学科 | 需要给 AI 准备的资料 | 四步教学设计思路 | 互动图（`BasicVisual.tsx`）建议 | 必改与选改文件 |
| :--- | :--- | :--- | :--- | :--- |
| **物理** | ① 教材对应章节正文与定义公式<br>② 近 3 年本省高考真题原题、受力/过程图描述及评分标准<br>③ 常见易错点（正负方向、临界条件、能量守恒对象） | **理解**：生活现象+定性猜想<br>**原理**：公式推导与适用条件（支持 `$F=ma$` LaTeX）<br>**真题**：过程拆段（初态→过程→末态）<br>**自测**：改角度/质量/初速的 3～4 选 1 + 数值计算复习 | SVG 受力分析矢量箭头、斜面倾角滑块、带电粒子偏转轨迹、闭合电路动态滑动变阻器 | **必改**：`foundations.ts`、`Trial.tsx`、`BasicVisual.tsx`、`ExamWalkthrough.tsx`<br>**建议改**：`recallData.ts`（换数算加速度/功/电压）、`ReadPrompt.tsx`（物理符号表） |
| **化学** | ① 教材原理/元素化合物核心反应方程式<br>② 近 3 年高考工艺流程/实验/反应原理真题与给分点<br>③ 常见陷阱（离子共存、电荷守恒、平衡移动条件） | **理解**：宏观实验现象导入<br>**原理**：微观粒子/平衡移动机制（可用 `$K_{\text{sp}}$`、`$\Delta H$`）<br>**真题**：拆工艺流程图关键一步<br>**自测**：条件改变判方向（3～4 选 1）+ 物质的量/pH 数值复习 | SVG 化学平衡移动条形图、pH 滴定曲线滑块、原电池/电解池电子流向切换、工艺流程高亮卡片 | **必改**：`foundations.ts`、`Trial.tsx`、`BasicVisual.tsx`、`ExamWalkthrough.tsx`<br>**建议改**：`recallData.ts`、`ReadPrompt.tsx`（化学术语与符号） |

### 2. 文科类（历史、政治、地理）—— 先打第四章 5 处补丁，再按以下方案改造

| 学科 | 需要给 AI 准备的资料 | 四步教学设计思路 | 互动图（`BasicVisual.tsx`）建议 | 必改与选改文件 |
| :--- | :--- | :--- | :--- | :--- |
| **历史** | ① 教材《中外历史纲要》/选必对应课核心史实（时间、人物、措施、意义）<br>② 1～2 段高考风格原始史料 + 设问 + 参考答案要点<br>③ 易混概念对比（如分封制 vs 郡县制、贵族政治 vs 官僚政治） | **理解**：历史时空情境导入（先把时间地点说清楚）<br>**原理**：改名为“因果逻辑”——拆解“背景→措施→影响/局限”<br>**真题**：史料关键词提取 + 分步踩点给分解析<br>**自测**：4 选 1 史料辨析选择题（每项写明错因：时空错位/以偏概全/因果倒置） | **强烈推荐用 `pick(...)` 按钮组做可点击 SVG**：① 历史时间轴阶段切换 ② 背景—措施—影响三层因果卡 ③ 中外/古今制度对比表 | **必先打 5 处解耦补丁**<br>**必改**：`foundations.ts`、`Trial.tsx`、`BasicVisual.tsx`、`ExamWalkthrough.tsx`<br>**选改**：`recallData.ts`（可放核心年份数字题，或直接不写由补丁安全跳过）、`ReadPrompt.tsx`（改成“史料生僻词/历史概念怎么读？”） |
| **政治** | ① 教材模块（经济/政治/哲学/文化/逻辑）核心原理原文<br>② 1 段时政背景材料 + 高考主观题设问 + 采分点模板<br>③ 易混主体/概念辨析（如政府 vs 党 vs 人大、主要矛盾 vs 矛盾主要方面） | **理解**：贴近现实的时政/生活案例<br>**原理**：拆出“主体—做法—意义”或“原理—方法论”公式化骨架<br>**真题**：材料句与教材术语一一对应连线<br>**自测**：4 选 1 辨析题（专治偷换主体、绝对化表述） | 可点击切换“不同行为主体视角（党/政府/市场/公民）”的 SVG 结构图，或哲学原理判断决策树 | **必先打 5 处解耦补丁**<br>**必改**：`foundations.ts`、`Trial.tsx`、`BasicVisual.tsx`、`ExamWalkthrough.tsx`<br>**选改**：`QuickDiagnosis.tsx`（改成“先查主体/范围有没有看错”） |
| **地理** | ① 教材自然地理（大气/水/地貌/整体性）或人文地理（区位/产业/城市）核心机理<br>② 高考区域材料/统计表/剖面图文字描述与标准答案<br>③ 常见归因链（如地形→气候→水文→农业） | **理解**：具体地名与自然现象导入<br>**原理**：画清自然要素相互作用链或区位因子权重<br>**真题**：从经纬度/等值线/图表提取隐含条件，分步作答<br>**自测**：4 选 1 情境迁移题（换一个相似区域判断） | 地理非常适合动态 SVG：气压带风带随季节移动滑块、洋流冷暖流切换、地形雨迎风坡/背风坡示意、区位因素雷达/柱状对比 | **必先打 5 处解耦补丁**<br>**必改**：`foundations.ts`、`Trial.tsx`、`BasicVisual.tsx`、`ExamWalkthrough.tsx`<br>**选改**：自然地理涉及经度时差/正午太阳高度时可直接复用 `recallData.ts` 数值复习！ |

> **零基础小窍门**：文科改造**绝对不要把整段教材原文直接复制进 `intro`/`why`/`rule`**！每段控制在 **2～4 句大白话**，手机竖屏一屏就能看完，再把“为什么”拆到可点击的 SVG 卡片里，体验会立刻接近成品。

---

## 六、可直接复制给其他 AI Agent 的跨学科改造提示词

下面提供两套经过验证的提示词。**强烈建议先跑模板 A（用 1 份小资料验证 1 节课）**，浏览器亲眼看到正常显示后，再用模板 B 批量扩展整科！

### 模板 A：单节知识点最小验证提示词（首次上手必用）

```markdown
你正在基于开源项目「拾阶数学（ShiJieMath）」进行跨学科最小验证，目标是把下面提供的【学科资料】改造成 1 节风格一致、可离线打开的互动小课。

【严格红线】
1. 不要重构整个项目，不要删除 research/ 目录，不要格式化未修改的文件（尤其不要改动 offline.mjs 依赖的 Catalog.tsx / main.tsx 精确字符串）。
2. 本次只走 `src/foundations.ts` + `src/Foundation.tsx` + `src/Trial.tsx` 这条主线，不要去改旧的 `units.ts` 或 `content.ts`。
3. 所有中文文本里如果出现美元符号 $（非数学公式），必须避免单个 $ 破坏 KaTeX 解析。

【第一步：先打跨学科最小解耦补丁（若尚未修复）】
1. 检查 `offline.mjs`：确保 `.replace('</body>', ...)` 放在 `.replace(/<script.*<\/script>/, ...)` 之前，避免第三方 HTML 字符串里的 `</body>` 被误替换导致语法错误白屏。
2. 检查 `src/ui.tsx` 的 `Text`：对 `text` 做空值保护；若 `text.split('$').length % 2 === 0` 则按纯文本返回。
3. 检查 `src/Foundation.tsx`：将自测选项索引从写死的 `[0,1,2]` 改为动态 `f.options.map((_, i) => i)`；仅在 `hasRecall(id)` 为真时挂载 `<Recall>`；`f.next` 为空或找不到标题时不渲染跳转按钮。
4. 检查 `src/Recall.tsx` 与 `src/recallData.ts`：新增 `hasRecall(id)`，当 `recall(id, round)` 返回 `undefined` 时安全提示而不是解构崩溃。
5. 检查 `src/BasicVisual.tsx`：不要让未匹配的新 ID 落入底部的默认数学椭圆图。

【第二步：依据下方资料生成 1 节新课】
- 目标学科：【填写：如高中历史 / 高中物理 / 高中地理】
- 新课唯一英文 ID：【填写：如 shangyang】
- 原始教学资料如下：
<<<
【在这里粘贴 500~1500 字的教材要点、1 道典型真题或材料题及参考答案】
>>>

请完成以下修改：
1. 在 `src/foundations.ts` 新增该 ID 的完整 `Lesson` 对象（包含 stage/name/aim/book/exam/intro/why/rule/ask/hints/result/test/options/correct/feedback/back/next；options 与 feedback 长度完全一致，文科用 4 个选项）。
2. 在 `src/Trial.tsx` 的 `groups[0]` 顶部新增分类并注册该 ID，同时同步加入 `aliases`、`hotKeys`，并将 stage 0 的默认 `pick` 指向该 ID，确保首页第一屏直接可见且可搜索。
3. 在 `src/BasicVisual.tsx` 为该 ID 编写一个手机竖屏友好的可点击 SVG 互动图示（例如 3 个阶段按钮切换，展示核心因果链或对比结构）。
4. 在 `src/ExamWalkthrough.tsx` 的 `examCards` 为该 ID 补充完整原题卡、关键词标签与分步图解。
5. （可选）如果该知识点有明确的数值或年份记忆点，可在 `src/recallData.ts` 加 1 条复习题；如果没有，确保不会崩溃即可。

【第三步：构建与验收（必须实际执行）】
1. 运行 `npx tsc --noEmit`（或 `.\node_modules\.bin\tsc.cmd --noEmit`）确认 0 类型错误。
2. 运行 `node offline.mjs --first` 生成离线单文件 HTML。
3. 用真实浏览器（或 Playwright 无头浏览器）以 `file://` 方式打开生成的 HTML，验证：
   - 控制台 0 报错（无 pageerror / console.error）；
   - 首页目录可见该新课，搜索框能搜到；
   - 点进后“理解→原理→真题→自测”四步全部正常渲染；
   - 互动图按钮可切换、原题讲解可展开、自测 4 个选项全部显示且答对/答错反馈正常不崩溃。
完成后向我汇报修改文件清单与验收结果。
```

---

### 模板 B：整科批量改造提示词（跑通 1 节课后再用）

```markdown
我们已验证单节小课可正常运行。现在请基于我分批提供的【学科名称】资料，把该项目改造成独立的【新应用名，如：拾阶历史】离线学习网页。

【改造规范】
1. 品牌与阶段改造：
   - 修改 `index.html` 标题、`src/Trial.tsx` 品牌名/副标题/搜索提示词/阶段引导语。
   - 按本学科特点定义 `src/Focus.tsx` 的 `bands`（如 5 段或 3~4 段），并同步更新 `src/Trial.tsx` 的 `groups`、`paths`、`pick` 默认起点、`hotKeys`、`aliases` 以及阶段数组边界保护（防止 localStorage 残留旧阶段越界）。
   - 将 `localStorage` 键名前缀（`base-v1-`、`trial-stage`、`foundation-last`、`lesson-path-`）及 `src/main.tsx` 的 IndexedDB 名称改为本学科专属前缀，防止与原版拾阶数学串档。
2. 内容录入规则：
   - 每批只新增我当前提供的 3～5 个知识点到 `src/foundations.ts`，全部使用唯一英文 ID 并立刻注册到 `Trial.tsx` 的 `groups`。
   - 语言面向自学高中生：每段 2～4 句大白话，不照搬大段教材原文；所有历史/政治/地理史料、术语、年份与真题结论严格忠于我提供的资料，禁止虚构真题题号或史实。
   - 每节课配 1 个轻量可交互 SVG 图示（时间轴/因果链/对比表/机理图）与 1 张 `ExamWalkthrough` 真题卡。
   - 文科选择题统一 4 个选项且每项给明确错因反馈；若无合适数值复习题，保持安全跳过不强造数字题。
3. 验收要求：
   - 每录入完一批，必须执行 `tsc --noEmit` + `node offline.mjs --first` + 无头浏览器断网冒烟测试（检查 0 报错、本批所有新 ID 可打开、四步可切、自测不崩），通过后再通知我提供下一批资料。
```

---

## 七、文科最小规模实测报告（历史《商鞅变法》验证记录）

为验证本指南中的所有分析与补丁真实有效，我们在**独立系统临时目录**中复制项目源码（全程未修改原项目任何代码、未触碰稳定版与公开仓库），实际模拟了一名零基础用户改造高中历史知识点的全过程：

1. **输入资料**：编写 1 份约 450 字的精简历史资料（《中外历史纲要（上）》第 2 课：**商鞅变法**，含前 356 年背景、经济/军事/政治核心措施、历史影响与局限，以及《史记·商君列传》典型材料题）。
2. **首次实测意外抓到的头号暗坑**：
   - 第一次在干净副本（无 `dist/` 目录）直接跑 `node offline.mjs --first` 后，构建虽然返回退出码 0，但用真实无头 Edge 打开生成的单文件 HTML 时，**页面直接卡死在“正在打开离线课程…”**，控制台报 `SyntaxError: Unexpected identifier 'https'`！
   - 顺藤摸瓜定位到 `offline.mjs` 第 50–51 行的 `</body>` 替换顺序缺陷（详见第一章第 1 条与第四章补丁 1）。调整两行顺序后重新打包，语法错误瞬间消失。
3. **打上 5 处最小解耦补丁并录入 `shangyang` 后复测结果**：
   - **TypeScript 静态检查**（`tsc --noEmit`）：通过（0 错误）
   - **单文件离线构建**（`node offline.mjs --first`）：成功产出约 5.53 MB 独立 HTML
   - **真实浏览器（390×844 手机竖屏，`file://` 离线打开）自动化验收**：
     - ✅ 首页目录成功显示分组「中国古代史 · 变法验证」与条目「商鞅变法 · 秦国为何能由弱转强」
     - ✅ 首页关键词搜索输入 `商鞅变法` 精准命中并可跳转
     - ✅ **第 1 步（理解）**：助教引导语 + 专属可点击历史因果 SVG 图正常显示，点击 `② 核心措施` 成功切换内容
     - ✅ **第 2 步（原理）**：三大因果链与规律框正常渲染
     - ✅ **第 3 步（真题）**：材料题干、逐步提示与可展开的 `ExamWalkthrough` 史料拆解图正常显示
     - ✅ **第 4 步（自测）**：**4 个选项完整渲染**，选对后显示助教开心反馈，展开复习区输入 `356` 核对通过，无崩溃
     - ✅ 全程控制台 **`0 pageerror`、`0 console.error`**
4. **测试收尾**：验收完毕后已彻底清理临时目录，原项目仓库与稳定成品保持原样。

---

## 八、零基础用户高频 FAQ

1. **Q：我不会写代码，怎么把这些文件交给 AI 改？**
   - 把下载解压后的源码文件夹用支持读写本地文件的 AI 工具（如 Antigravity / Claude Code / Codex / Cursor / Orca）打开，先把你整理好的 1 节资料粘贴进上面的 **模板 A 提示词**，发给 AI 即可。
2. **Q：我只是想先做一个学科的网页给同学用，一定要打包成 APK 吗？**
   - 不一定。运行 `node offline.mjs --first` 生成的单个 `.html` 文件本身就能直接离线用，也可以直接传到 GitHub Pages 生成在线链接。等全部知识点都验收稳定后，再按 `android-app/APK更新与打包说明.md` 一步封成 APK 最省事。
3. **Q：为什么我改完新课重新打开 HTML，页面还是停留在以前那个数学页面或报错？**
   - 很可能是浏览器 `localStorage` 缓存了旧版的 `trial-stage` 或 `foundation-last`。按 `F12 → Application → Local Storage` 清空一次，或按本文第三章第 3 节给新学科更换专属的 `localStorage` 键名前缀即可根治。
4. **Q：我能顺手把不用的数学文件全删掉减小文件体积吗？**
   - **新手前期千万别急着大删！** 像 `research/reuse/` 被 `Trial.tsx` 静态导入，乱删会直接编译失败。等你的新学科全部知识点跑稳后，再专门让 AI 做一次“移除未引用数学模块 + 清理 `Trial.tsx` 静态导入”的瘦身步骤，把单文件体积压到 1～2 MB 以内。
5. **Q：除了直接改当前 React 源码，有没有更适合零基础用户批量做新学科的路线？**
   - 如果未来希望完全不碰前端 TypeScript 代码，可采用**“数据（JSON 课程包）与渲染器分离”**的模板工坊路线（例如配合配套的 `shijie-content-studio` Skill 工作流，只需按 Schema 编写 `pack.json` 并一键编译离线 HTML）。需注意：将此类 JSON 工坊用于历史、政治等文科时，记得扩展文科专属交互组件（如时间轴 `timeline`、因果/主体切换卡片 `stageCards`），并跳过数理专用的 SymPy 验算步骤。
