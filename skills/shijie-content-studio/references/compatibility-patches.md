# 跨学科兼容性补丁说明（已合入主分支）

本仓库主分支已内置以下 **5+1 处最小解耦修复**，确保在 **100% 兼容原版高中数学所有课程与 3D/SVG 几何交互** 的同时，支持零补丁直接改造成物理、化学、历史、政治、地理等任意学科：

1. **`offline.mjs`（修复开源克隆白屏 Bug）**：将 `.replace('</body>', ...)` 移至注入 `<script>` 之前，避免内嵌第三方模型 HTML 中的 `</body>` 被误替换引发 `SyntaxError`。
2. **`src/ui.tsx`（单 `$` 文本容错）**：`Text` 组件增加空值防护；出现奇数个 `$`（如文科经济史里的 `$500亿`）时自动按纯文本显示，不再强行交给 KaTeX 渲染导致乱码或吞字。
3. **`src/Foundation.tsx`（动态 2～4 选项 + 可选复习）**：取消 `[0,1,2]` 的 3 选项硬编码，改为按 `f.options.length` 动态洗牌；仅在 `hasRecall(id)` 为真时挂载 `<Recall>`；`f.next` 为空时自动隐藏下一节跳转按钮。
4. **`src/Recall.tsx` & `src/recallData.ts`（文科无数值复习防崩溃）**：新增 `hasRecall(id)` 判定，缺失复习条目时安全返回友好提示，杜绝 `undefined is not iterable` 白屏。
5. **`src/BasicVisual.tsx`（清除无关数学椭圆兜底）**：末尾默认椭圆图仅对 `['axes','focus26','point24','corner25']` 生效，其余未定制图形的新增学科 ID 安全返回 `null`。
6. **`src/Trial.tsx`（阶段缓存防越界）**：读取 `localStorage['trial-stage']` 时限制在 `0 .. groups.length - 1` 范围内，防止改为 3～4 阶段学科时因旧缓存越界白屏。
