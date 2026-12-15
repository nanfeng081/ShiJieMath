# 文科示例接入清单：`shangyang`（高中历史 · 商鞅变法）

把这份示例接入拾阶工程（路线 A）只需改动 4 处，非常适合作为历史/政治/地理等文科最小验证标杆：

1. **`src/foundations.ts`**：新增键 `shangyang`，严格按四步结构（情境导入 → 因果逻辑 → 史料真题 → 4 选 1 辨析自测）录入。
2. **`src/Trial.tsx`**：在 `groups[0]` 登记 `'shangyang'`，并加入 `aliases`、`hotKeys` 与默认 `pick`。
3. **`src/BasicVisual.tsx`**：为 `shangyang` 添加可点击三阶段历史时间轴/因果链 SVG（`① 变法背景` → `② 核心措施` → `③ 历史影响`），绝不使用数学坐标轴或椭圆图。
4. **`src/ExamWalkthrough.tsx`**：添加《史记·商君列传》原题卡与 3 步史料因果拆解图；`src/recallData.ts` 可选填年份 `356` 或直接留空（主仓已做安全防崩溃兜底）。
