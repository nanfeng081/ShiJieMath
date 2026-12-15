# 理科示例接入清单：`newton2`（高中物理 · 牛顿第二定律）

把这份示例接入拾阶工程（路线 A）只需改动 4 处，非常适合作为物理/化学等理科最小验证标杆：

1. **`src/foundations.ts`**：新增键 `newton2`，包含 4 步教学内容（`intro`、`why`、`rule`、`ask`、`hints`、`result`、`test`、4 个 `options` + 对应 `feedback`）。
2. **`src/Trial.tsx`**：在 `groups[0]` 登记 `'newton2'`，并加入 `aliases`、`hotKeys` 与默认 `pick`。
3. **`src/BasicVisual.tsx`**：为 `newton2` 添加滑块交互 SVG——用户可实时拖动**拉力 $F$** 与**质量 $m$**，页面即时算出合外力、加速度 $a = F_{\text{合}}/m$ 并缩放受力/加速度矢量箭头长度。
4. **`src/ExamWalkthrough.tsx` & `src/recallData.ts`**：为 `newton2` 补充受力图解原题卡，以及可换数验算的数值复习题（如 `F_合 / m`），并可用 `scripts/verify-math.py` 或 SymPy 复核全部算式。
