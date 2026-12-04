# DTI 重构项目复盘（2026-12-04）

> 复盘对象：`digital-twin-intel-plugin`
> 基线：`main @ b928970` → 重构分支 `refactor/dti-engine`
> 唯一任务源：`dsh-team-dev-plan.md`（445 行，v1.0）
> 复盘人：Lead · 时间：2026-12-04 12:25 (GMT+8)

## 一、回顾目标

这次不是“改几个文件”，是把 DTI 的执行层从宿主 `schedule` 手里拿回来：

| 目标 | 原始要求 | 验收 |
|---|---|---|
| S0 | 探针验证 `startActivation` 与 `schedule.list` 真实形状 | C1 |
| S1–S2 | 纯函数触发计算 + Runner 骨架 | C2、C3 |
| S3–S4 | 非预制子智能体 + 四波编排 | C4、C5 |
| S5–S6 | 三层状态日志 + 自建调度器 | C6、C7 |
| S7 | 36 处 `schedule` 触点全量迁移 | C8 |
| S8–S9 | 配置消费 + 页面波次视图 | C9、C10 |
| 总验收 | C0–C12 全 exit 0、阻塞 0 | C11、C12 |

## 二、评估结果

| 指标 | 结果 |
|---|---|
| 任务节点 | 17/17 `done` |
| 团队 | 6 名成员，0 写冲突，0 审批阻塞 |
| 全量测试 | 362/362 pass / 0 fail |
| 评分卡 | 100.0% |
| 兼容检查 | 8/8 |
| 打包 | 61 files / 12 required / 0 forbidden |
| C12 端到端 | `succeeded 1` + `artifact ok` |
| 代码提交 | S0–S9 共 13 个阶段提交 + 验收日志提交 |

结论：产品层验收通过，任务覆盖 100%，没有把“已完成”当“已验证”。

## 三、分析原因

### 做对了什么

1. **唯一任务源 + 事实校正**：先逐条核对 `refactor-plan.md` 与仓库，11 处偏差在开工前被钉死，特别是 S7 从 12 处扩到 36 处。
2. **硬门禁前置**：S0 先验证 rc.1/rc.5 的 `SubagentActivationSpec` 形状差异，避免 O1 按错 API 写。
3. **执行与验收分离**：verifier 独立写 `runs/round-1..5.md` 与 `final-acceptance.md`，执行者不能改判据。
4. **异常不掩盖**：npm 缓存 EPERM 只用可写缓存复跑，并保留 as-is 失败日志；没有把环境问题写成产品通过。

### 暴露的问题

1. **模型额度是单点**：DeepSeek 账号余额不足，第一批 6 名成员全部被打回；后切 Z.ai，最终统一切回主智能体 `group/never-stuck`。
2. **Q9 技术债遗留**：模板 `agentPreset` 兼容字段在验收时未删除，`template-engine` 仍强制要求它。
3. **文档滞后**：README 仍写 `v0.3.0`、`check:pack 10 项`；CHANGELOG 停在 0.23.0，重构成果没有版本记录。
4. **环境口径**：subagent 沙箱写不了 `~/.npm`，as-is `npm test` 的 packaging 用例会误报 EPERM。

## 四、沉淀规律

1. **计划里的总量必须带统计范围与命令**：12 处只是 `task-service.js`，全仓是 36 处；单文件计数不能当全局结论。
2. **API 探针先于实现**：rc.1 嵌套 `request`、rc.5 扁平 spec 这种差异，静态阅读看不出，必须用一次性宿主实测。
3. **验收日志按轮落盘**：`runs/round-N.md` + `.evidence/*.log` 让每一步可复算，返工时只改失败项。
4. **环境异常要隔离复跑**：用 `npm_config_cache=<工作区目录>` 复现 362/362，再让正常 shell 复跑 C11，避免“环境红”被误判为代码回归。

## 五、本次闭环优化

| 问题 | 动作 | 文件 | 验收 |
|---|---|---|---|
| Q9 `agentPreset` 残留 | 删除模板 frontmatter、`template-engine` 必填校验与字段、工具/页面消费；测试改为断言不存在 | 3 个模板、`template-engine.js`、`automation/index.js`、`plugin-page/data.js`、`plugin-page/client.js`、`test/templates.test.mjs`、`test/plugin-page.test.mjs` | `npm test` 362/362；定向 125/125 |
| 版本记录滞后 | 版本升 `0.24.0`，补 CHANGELOG 重构条目 | `package.json`、`CHANGELOG.md` | `npm run check` 通过 |
| README 过期 | 当前版本改 `v0.24.0`，`check:pack` 改 12 项 | `README.md` | 文档与实际一致 |
| 调度注释与默认值不符 | 改为 own mode 默认、dual-write 为回滚缝 | `automation/index.js` | `node --check` 通过 |

闭环后全量门禁：`npm test` 362/362、rubric 100%、compat 8/8、pack 61/12/0。

## 六、剩余风险与未完成项

| 编号 | 事项 | 根因 | 处置 |
|---|---|---|---|
| Q5 | 连续 7 天双写观察 | 开发期无法模拟真实 7 天调度 | 发布灰度门禁，不作为开发验收通过项 |
| Q1 | 38 端点计数口径 | 方案与仓库计数不一致，实测路由分支 25 个 | 后续文档统一口径，不阻塞功能 |
| Q7 | 飞书应用模式是否保留 | 当前只有 webhook 单通道，产品未确认 | 保留现状，后续按产品决策扩展 |
| 环境 | subagent npm 缓存 EPERM | workspace-write 写不了 `~/.npm` | 验收用可写缓存；正常 shell 已复跑 C11 全绿 |

## 七、结论

这次复盘的价值不在“总结成功”，而在把遗留债真正清掉：Q9 字段删除、版本和文档对齐、调度注释准确。下一次同类重构的可复用抓手是：**先做事实校正，再做探针门禁，再按文件拆 DAG，最后用独立 verifier 的轮次日志收口**。
