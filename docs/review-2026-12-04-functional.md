# DTI 功能复查与完善记录（2026-12-04）

> 复查范围：页面交互、任务服务、工具描述、dormant 状态语义
> 复查方式：真实 DSH 页面 + 页面 handler 业务链路 + 单测/全量门禁
> 当前分支：`refactor/dti-engine`

## 一、复查经验总结

这轮从界面问题往执行层追，沉淀出 6 条：

1. **视觉验收不能只看源码断言。** 任务菜单被表格裁切、按钮文案把状态当动作，都是只有真实页面才会暴露的问题。
2. **状态标签和动作标签必须分开。** `paused` 是状态，`pause` 是动作；一个按钮文案错位会让用户误判任务当前是否已暂停。
3. **dormant 和 paused 不是同一类。** dormant 是模板定义，不应出现在任务列表；paused 是可恢复的任务状态。过滤要放在服务层，而不是只补页面。
4. **配置值要防御性归一化。** `pushChannels` 缺失/非数组会让页面触发的 Runner 在第一步直接崩；默认值归一化要放在 `getRuntimeConfig()`。
5. **HMR 下样式节点可能残留。** `ensureStyle()` 只看 `<style>` 是否存在会把旧 CSS 一直留在页面上；应比较 `textContent` 并更新。
6. **工具描述也会漂移。** `dti_task_create` 仍写“使用宿主 schedule”，实际已走本地任务表；描述错误会让调用方按错的宿主契约使用工具。

## 二、本轮进一步复查发现

| 问题 | 根因 | 处理 |
|---|---|---|
| `task-service.list()` 返回 dormant 内置模板 | 服务层把 dormant 当普通任务 | 服务层过滤 `state === 'dormant'`，页面和 `dti_task_list` 统一不再看到模板 |
| `dti_task_list` 可能列出已休眠模板 | 直接消费未过滤的 `task-service.list()` | 随服务层修复，工具自动收敛 |
| 工具描述过时 | locale 文案仍指向宿主 `schedule` | 改为“本地任务表，由 DTI 调度器执行”；任务列表说明休眠模板不出现 |
| `feishu.send` 忽略推送配置 | `pushTimeoutMs` / `pushRetryCount` / `quietHours*` 未消费 | 加入超时、重试、安静时段，并补配置测试 |
| `autoPublish` / `notifyOnFailure` 未控制投递 | Runner 的 `onComplete` 无条件调用 | Runner 增加三层投递门控并补测试 |

## 三、仍待补齐的功能边界

| 项 | 现状 | 处理 |
|---|---|---|
| `autoPublish` / `notifyOnFailure` 的生产投递调用 | Runner 门控已实现，但页面/定时调度的生产 `onComplete` 调用仍未接线 | 下一步把 `feishu.send` 注入页面 run 与调度 run，不能只说配置已读 |
| `dailySchedule` / `weeklySchedule` | 配置卡可编辑，模板创建仍使用模板自带时刻 | 需产品确认是否覆盖模板默认，避免 UI 与实际不一致 |
| `feishuAppId` / `feishuAppSecretRef` / `feishuHomeChatId` | 当前走 webhook 单通道，应用模式 Q7 未决 | 保留配置，按 Q7 决策后实现 |
| 真实页面「立即运行」 | `pushChannels` 修复已落代码与测试，需 DSH 重启加载宿主 config 模块后复测 | 未复测前不宣称全流程最终通过 |

## 四、验证与结论

- `npm test`：369/369
- `npm run check`：通过
- `npm run check:rubric`：100%
- `npm run check:compat`：8/8
- `npm run check:pack`：61 files / 12 required / 0 forbidden
- 结论：本轮复查修复了 dormant 任务语义和工具描述漂移；其余配置项已明确列为待补，不把 UI 可编辑当成已消费。
