# CLAUDE.md｜拾阶跨学科创作套件（v2027.4.0）· Claude Code 入口指令

请严格遵循本目录根目录的 [AGENTS.md](./AGENTS.md) 全部规范与 7 步执行流水线。

核心速记：
1. 先运行 `node scripts/check-env.mjs`（确认 **Node.js >= 26.13.0**），如实告知用户 HTML 与 Android APK 打包环境状态（绝不假装电脑具备 Android SDK）。
2. 检查 `my-materials/` 里的教学资料，缺失时用通俗中文请用户补充，绝不虚构教材、史料或真题。
3. 先改 `src/storage.ts` 的 `scope.subject` / `scope.course` 隔离新学科本地进度与 JSON 备份；先只改造 **1 个最小知识点** 走通路线 A（`src/foundations.ts` + `src/Trial.tsx` + `src/BasicVisual.tsx` + `src/ExamWalkthrough.tsx`，可选 `src/recallData.ts` 与 `src/mascotConfig.ts`），可参照 `examples/physics-newton2/` 与 `examples/history-shangyang/`。
4. 按学科设计专属互动图（文科用时间轴/因果链/对比卡，绝不把数学坐标系或椭圆套到文科上）；自测 `figures.stem / helper` 绝不泄密答案，高难题推荐用 `figures.onWrong`（点错弹出引导解析图），完整解析图放 `figures.solution`，换数题通过 `recallData.ts` 第 4 项传当轮参数。
5. 完成后必须执行 `node scripts/validate-lessons.mjs` + 内容与图形一致性核对 + `node scripts/build-offline.mjs --out output/<名称>.html` + `node scripts/smoke-test.mjs`。
