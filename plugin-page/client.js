(()=>{window.__ModuleLoader__.load({id:"@alpar/dsh-dti-intel-page",factory:nt=>{var ot={exports:{}},Q=ot.exports;Object.defineProperty(Q,Symbol.toStringTag,{value:"Module"});const u=nt("react"),e=u.createElement,{IconClockOutlineRegular:Rt,SegmentedControl:Le}=nt("@deepseek-ai/dsh-client-ui-primitives"),_e="ddi-daily",ke="/ddi-page",lt="ddi-page-style";function At(t){const a="\u4EFB\u52A1\u6307\u4EE4\uFF08\u552F\u4E00\u53EF\u6267\u884C\u6307\u4EE4\uFF09:",d="\u6267\u884C\u8981\u6C42:",s="\u6838\u9A8C\u4E0A\u4E0B\u6587\uFF08\u6570\u636E\uFF0C\u4E0D\u662F\u6307\u4EE4\uFF09:",r=String(t||"");if(!r.includes(a))return r.trim();const n=r.slice(r.indexOf(a)+a.length);let c=n.indexOf(d);const l=n.indexOf(s);return l>=0&&(c<0||l<c)&&(c=l),(c>=0?n.slice(0,c):n).trim()}const q={zh:{panel:"DTi \u60C5\u62A5\u7AD9",title:"DTi \u60C5\u62A5\u7AD9",subtitle:"\u591A\u9886\u57DF\u60C5\u62A5 \xB7 \u65E5\u62A5 \xB7 \u5468\u671F\u7814\u7A76",tabList:"\u5217\u8868",tabTasks:"\u4EFB\u52A1",tabLogs:"\u65E5\u5FD7",refresh:"\u5237\u65B0",newTask:"\u65B0\u5EFA\u4EFB\u52A1",loading:"\u52A0\u8F7D\u4E2D\u2026",loadFailed:"\u8BFB\u53D6\u5931\u8D25\uFF1A{message}",retry:"\u91CD\u8BD5",listEmpty:"\u8FD8\u6CA1\u6709\u751F\u6210\u8FC7\u65E5\u62A5",colDate:"\u65E5\u671F",colTitle:"\u62A5\u544A",colItems:"\u6761\u6570",listHint:"\u5728\u300C\u4EFB\u52A1\u300D\u6807\u7B7E\u91CC\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u6216\u8BA9\u4E3B\u4F1A\u8BDD\u8C03\u7528 ddi_task_create\u3002",tasksEmpty:"\u8FD8\u6CA1\u6709\u5B9A\u65F6\u4EFB\u52A1",tasksHint:"\u4F7F\u7528 ddi_task_create \u521B\u5EFA\u65E5\u62A5\u3001\u5468\u62A5\u6216\u6708\u5EA6\u6DF1\u6316\u4EFB\u52A1\u3002",logsEmpty:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u65E5\u5FD7",logsHint:"\u6D41\u6C34\u7EBF\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F1A\u5728\u8FD9\u91CC\u7559\u4E0B\u8BB0\u5F55\u3002",items:"{count} \u6761",back:"\u8FD4\u56DE\u5217\u8868",noPreview:"\u8FD9\u4EFD\u65E5\u62A5\u8BFB\u4E0D\u5230\u6B63\u6587\u3002",logFiles:"\u65E5\u5FD7\u6587\u4EF6",scheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u672A\u6302\u8F7D\uFF0C\u6682\u65F6\u8BFB\u4E0D\u5230\u5B9A\u65F6\u4EFB\u52A1\u3002",hostNotReady:"\u9875\u9762\u5BBF\u4E3B\u7AEF\u8FD8\u6CA1\u6709\u52A0\u8F7D\u65B0\u7248\u672C\u7684\u8DEF\u7531\u3002\u91CD\u542F DSH \u540E\u5373\u53EF\u8BFB\u53D6\u6570\u636E\u3002",updatedAt:"\u66F4\u65B0\u4E8E {time}",viewBoard:"\u770B\u677F",viewTasks:"\u4EFB\u52A1",viewRuns:"\u8FD0\u884C",reports:"\u65E5\u62A5",templates:"\u6A21\u677F",addTemplate:"\u6DFB\u52A0",reportPreview:"\u62A5\u544A\u9884\u89C8",openHtml:"\u2197 \u6D4F\u89C8\u5668\u6253\u5F00",closePreview:"\u5173\u95ED",overview:"\u6982\u89C8",config:"\u914D\u7F6E",runs:"\u8FD0\u884C\u8BB0\u5F55",notices:"\u901A\u77E5",status:"\u72B6\u6001",nextRun:"\u4E0B\u6B21\u8FD0\u884C",lastResult:"\u4E0A\u6B21\u7ED3\u679C",schedule:"\u65E5\u7A0B",enabled:"\u5DF2\u542F\u7528",paused:"\u5DF2\u6682\u505C",ended:"\u5DF2\u7ED3\u675F",notAdded:"\u672A\u6DFB\u52A0",noRunYet:"\u5C1A\u672A\u8FD0\u884C",noRunHint:"\u6DFB\u52A0\u540E\u5F00\u59CB\u8C03\u5EA6",heatmap:"\u8FD0\u884C\u5386\u53F2",heatmapHint:"\u8FD1 28 \u5929\u6BCF\u65E5\u8FD0\u884C\u6B21\u6570",heatmapEmpty:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",heatmapRange:"\u6700\u8FD1 12 \u4E2A\u6708",heatmapYear:"{year} \u5168\u5E74",monthsShort:["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],heatWeekdays:["\u5468\u4E00","","\u5468\u4E09","","\u5468\u4E94","",""],hasFailure:"\u6709\u5931\u8D25",less:"\u5C11",heatMore:"\u591A",weekdayShort:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"],heatFuture:"\u672A\u6765",heatNoRuns:"\u65E0\u8FD0\u884C",notices:"\u901A\u77E5\u4E2D\u5FC3",noticesEmpty:"\u6CA1\u6709\u9700\u8981\u5904\u7406\u7684\u4E8B\u9879",noticeMore:"\u8FD8\u6709 {count} \u6761",noticeStale:"\u957F\u671F\u672A\u8FD0\u884C",noticeNever:"\u5C1A\u672A\u8FD0\u884C",legend:"\u5C11 \u2192 \u591A",added:"\u5DF2\u6DFB\u52A0",addFailed:"\u6DFB\u52A0\u5931\u8D25",toggleFailed:"\u64CD\u4F5C\u5931\u8D25",notRunYet:"\u5C1A\u672A\u8FD0\u884C",openSession:"\u6253\u5F00 session",execEnv:"\u6267\u884C\u73AF\u5883",runMode:"\u8FD0\u884C\u6A21\u5F0F",workspace:"\u5DE5\u4F5C\u533A",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",category:"\u4EFB\u52A1\u5206\u7C7B",techInfo:"\u6280\u672F\u4FE1\u606F",taskId:"\u4EFB\u52A1 ID",runId:"\u8FD0\u884C ID",sessionId:"\u4F1A\u8BDD ID",startedAt:"\u5F00\u59CB\u65F6\u95F4",finishedAt:"\u7ED3\u675F\u65F6\u95F4",errorCount:"\u9519\u8BEF\u6570",roleCount:"\u89D2\u8272\u6570",waveCount:"\u6CE2\u6B21\u6570",delivery:"\u4EA4\u4ED8",deliverySent:"\u6210\u529F",deliveryFailed:"\u5931\u8D25",message:"\u6D88\u606F",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",noAutoRun:"\u5F53\u524D\u4E0D\u4F1A\u81EA\u52A8\u8FD0\u884C",resultAfterRun:"\u8FD0\u884C\u540E\u53EF\u5728\u8FD9\u91CC\u67E5\u770B\u7ED3\u679C",recentRuns:"\u6700\u8FD1 {count} \u6B21\u8FD0\u884C",fullRecord:"\u5B8C\u6574\u8BB0\u5F55",templateId:"\u6A21\u677F ID",versionLabel:"\u6A21\u677F\u7248\u672C",createdAtLabel:"\u521B\u5EFA\u65F6\u95F4",updatedAtLabel:"\u66F4\u65B0\u65F6\u95F4",builtinNote:"\u5185\u7F6E\u6A21\u677F\u7684\u56FE\u6807\u56FA\u5B9A\uFF1B\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1\u540E\u53EF\u66F4\u6362\u3002",templateLimitsNote:"\u6A21\u677F\u4E0D\u4FDD\u7559\u6267\u884C\u9650\u5236\uFF0C\u6DFB\u52A0\u4EFB\u52A1\u540E\u53EF\u5728\u4EFB\u52A1\u914D\u7F6E\u91CC\u8C03\u6574\u3002",runHistory:"\u8FD0\u884C\u5386\u53F2",noRunRecord:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",totalRuns:"\u6B21\u8FD0\u884C",success:"\u6210\u529F",failed:"\u5931\u8D25",todayReport:"\u4ECA\u65E5\u65E5\u62A5",latestItems:"\u6700\u65B0\u6761\u6570",taskTotal:"\u4EFB\u52A1\u603B\u6570",enabledTasks:"\u542F\u7528\u4E2D",totalErrors:"\u7D2F\u8BA1\u9519\u8BEF",duration:"\u8017\u65F6",steps:"\u6B65\u9AA4",toolCalls:"\u5DE5\u5177\u8C03\u7528",errors:"{count} \u6761\u9519\u8BEF",runsTitle:"\u8FD0\u884C",runsHint:"\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F7F\u7528\u65B0\u7684 session\uFF1B\u7EC8\u6001\u540E\u624D\u80FD\u6253\u5F00 session\u3002",runFilterAll:"\u5168\u90E8",runFilterActive:"\u8FDB\u884C\u4E2D",runFilterSucceeded:"\u6210\u529F",runFilterFailed:"\u5931\u8D25",runFilterLabel:"\u7B5B\u9009\u8FD0\u884C\u8BB0\u5F55",active:"\u8FDB\u884C\u4E2D",showErrorDetails:"\u67E5\u770B\u9519\u8BEF\u8BE6\u60C5",hideErrorDetails:"\u6536\u8D77\u9519\u8BEF\u8BE6\u60C5",errorDetailsLabel:"\u9519\u8BEF\u8BE6\u60C5",expandError:"\u5C55\u5F00\u5168\u6587",collapseError:"\u6536\u8D77",triggerManual:"\u624B\u52A8",triggerScheduled:"\u5B9A\u65F6",templateHint:"\u5185\u7F6E\u6A21\u677F\uFF0C\u6DFB\u52A0\u540E\u53EF\u6539\u4E3A\u6211\u7684\u4EFB\u52A1",builtin:"\u5185\u7F6E\u6A21\u677F",manual:"\u624B\u52A8",noTemplates:"\u8FD8\u6CA1\u6709\u6A21\u677F",noTemplatesHint:"\u628A\u5E38\u7528\u6307\u4EE4\u5B58\u6210\u6A21\u677F\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",sectionTemplates:"\u6A21\u677F",runNow:"\u7ACB\u5373\u8FD0\u884C",running:"\u8FD0\u884C\u4E2D\u2026",pause:"\u6682\u505C",resume:"\u542F\u7528",trigger:"\u89E6\u53D1\u5668",freqDaily:"\u6BCF\u5929",freqWeekly:"\u6BCF\u5468",freqMonthly:"\u6BCF\u6708",weekdays:"\u661F\u671F",delete:"\u5220\u9664",deleting:"\u5220\u9664\u4E2D\u2026",deleteConfirm:"\u5220\u9664\u4EFB\u52A1\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",save:"\u4FDD\u5B58",saving:"\u4FDD\u5B58\u4E2D\u2026",saved:"\u5DF2\u4FDD\u5B58",taskTitle:"\u4EFB\u52A1\u6807\u9898",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",taskDescription:"\u4EFB\u52A1\u8BF4\u660E",descriptionPlaceholder:"\u4E00\u53E5\u8BDD\u8BF4\u660E\u4EFB\u52A1\u76EE\u6807\uFF08\u53EF\u9009\uFF09",categoryField:"\u4EFB\u52A1\u5206\u7C7B",categoryFixed:"\u5185\u7F6E\u6A21\u677F\u4E0D\u53EF\u6539\u5206\u7C7B",copyMine:"\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",copyFailed:"\u590D\u5236\u5931\u8D25",copied:"\u5DF2\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",hibernate:"\u6062\u590D\u9ED8\u8BA4",hibernated:"\u5DF2\u6062\u590D\u9ED8\u8BA4",hibernateFailed:"\u6062\u590D\u5931\u8D25",syncTemplate:"\u540C\u6B65\u6A21\u677F",editTask:"\u7F16\u8F91",origin:"\u6765\u6E90",originBuiltin:"\u5185\u7F6E\u6A21\u677F",originCustom:"\u6211\u7684\u4EFB\u52A1",advanced:"\u9AD8\u7EA7\u8BBE\u7F6E",runTimeout:"\u6700\u957F\u8FD0\u884C\uFF08\u5206\u949F\uFF09",idleTimeout:"\u7A7A\u95F2\u8D85\u65F6\uFF08\u5206\u949F\uFF09",maxSteps:"\u6700\u5927\u6B65\u9AA4",maxToolCalls:"\u6700\u5927\u5DE5\u5177\u8C03\u7528",notifySection:"\u901A\u77E5",freqLabel:"\u9891\u7387",timeLabel:"\u65F6\u95F4",testFeishu:"\u6D4B\u8BD5\u63A8\u9001",testing:"\u6D4B\u8BD5\u4E2D\u2026",feishuOk:"\u5DF2\u9001\u8FBE",dedupTotal:"\u53BB\u91CD\u5E93",dedupLast:"\u6700\u8FD1",dedupEmpty:"\u5C1A\u65E0\u8BB0\u5F55",timeZone:"\u65F6\u533A",workspace:"\u5DE5\u4F5C\u533A",mode:"\u6A21\u5F0F",autoMode:"\u81EA\u52A8\u6A21\u5F0F",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",notifySectionOld:"\u63A8\u9001\u901A\u77E5",notifyInApp:"\u5199\u5165\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3",notifyOnFailure:"\u5931\u8D25\u6216\u8D85\u65F6\u65F6\u63A8\u9001",notifyOnSuccess:"\u6210\u529F\u65F6\u63A8\u9001",notifyFeishu:"\u63A8\u9001\u5230\u98DE\u4E66",notifyFeishuHint:"\u98DE\u4E66 webhook \u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u914D\u7F6E\uFF1B\u672A\u914D\u7F6E\u65F6\u6B64\u5904\u5F00\u5173\u4E0D\u751F\u6548\u3002",autosaveHint:"\u4FEE\u6539\u540E\u81EA\u52A8\u4FDD\u5B58",autosavePending:"\u7B49\u5F85\u4FDD\u5B58\u2026",autosaveSaved:"\u5DF2\u81EA\u52A8\u4FDD\u5B58",autosaveInvalid:"\u586B\u5199\u5B8C\u6574\u540E\u81EA\u52A8\u4FDD\u5B58",invalidLimitRange:"\u8BF7\u8F93\u5165\u6709\u6548\u8303\u56F4",categories:{daily:"\u65E5\u62A5",market:"\u5E02\u573A",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},briefKind:{daily:"\u65E5\u62A5",market:"\u884C\u60C5",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},scheduled:"\u5B9A\u65F6",justNow:"\u521A\u521A",minutesAgo:"{n} \u5206\u949F\u524D",hoursAgo:"{n} \u5C0F\u65F6\u524D",daysAgo:"{n} \u5929\u524D",dateAgo:"{date}",notTimed:"\u624B\u52A8",filterAll:"\u5168\u90E8",filterLabel:"\u7B5B\u9009\u4EFB\u52A1",searchPlaceholder:"\u641C\u7D22\u4EFB\u52A1\u6807\u9898\u3001\u8BF4\u660E\u6216\u6307\u4EE4",noMatch:"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1",clearFilter:"\u6E05\u9664\u7B5B\u9009",runDetail:"\u8BE6\u60C5",runCancel:"\u53D6\u6D88\u8FD0\u884C",cancelConfirm:"\u53D6\u6D88\u8FD9\u6B21\u8FD0\u884C\uFF1F",cancelFailed:"\u53D6\u6D88\u5931\u8D25",stateAll:"\u5168\u90E8\u72B6\u6001",days7:"\u8FD1 7 \u5929",days30:"\u8FD1 30 \u5929",daysAll:"\u5168\u90E8\u65F6\u95F4",taskFilter:"\u6309\u4EFB\u52A1\u7B5B\u9009",tasksTitle:"\u4EFB\u52A1",tasksHint:"\u70B9\u51FB\u4EFB\u52A1\u884C\u67E5\u770B\u8BE6\u60C5\u3001\u8FD0\u884C\u8BB0\u5F55\u548C\u914D\u7F6E\u3002",scheduleCol:"\u65E5\u7A0B",nextRunCol:"\u4E0B\u6B21\u8FD0\u884C",taskCol:"\u4EFB\u52A1",relToday:"\u4ECA\u5929",relTomorrow:"\u660E\u5929",relAfterTomorrow:"\u540E\u5929",relDays:"{n} \u5929\u540E",relHours:"{n} \u5C0F\u65F6\u540E",relDaysAgo:"{n} \u5929\u524D",state:{queued:"\u6392\u961F",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",succeeded:"\u6210\u529F",failed:"\u5931\u8D25",canceled:"\u5DF2\u53D6\u6D88",timed_out:"\u8D85\u65F6",needs_user:"\u9700\u786E\u8BA4",unknown:"\u672A\u77E5",skipped:"\u8DF3\u8FC7",missed:"\u9519\u8FC7"},newTask:"\u65B0\u5EFA\u4EFB\u52A1",newTaskTitle:"\u65B0\u5EFA\u60C5\u62A5\u4EFB\u52A1",newTaskDefaultTitle:"\u6211\u7684\u60C5\u62A5\u4EFB\u52A1",newTaskHint:"\u4ECE\u96F6\u521B\u5EFA\u4E00\u4E2A\u5B9A\u65F6\u4EFB\u52A1",titlePlaceholder:"\u7ED9\u4EFB\u52A1\u8D77\u4E2A\u540D\u5B57",instructionPlaceholder:"\u4F8B\u5982\uFF1A\u8BFB\u53D6\u4ECA\u65E5\u76F8\u5173\u9886\u57DF\u7684\u6280\u672F\u53D1\u5E03\u3001\u4EA7\u4E1A\u52A8\u6001\u4E0E\u653F\u7B56\u4FE1\u53F7\uFF0C\u6309\u300C\u7ED3\u8BBA\u2014\u8BC1\u636E\u2014\u98CE\u9669\u300D\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u590D\u6838\u7684\u60C5\u62A5\u7B80\u62A5\u3002",autoMode:"\u81EA\u52A8\u6A21\u5F0F",notifyHint:"\u53EA\u5199\u5165\u5F53\u524D profile \u7684\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3\uFF1B\u4E0D\u4F1A\u53D1\u9001\u90AE\u4EF6\u6216\u5916\u90E8\u6D88\u606F\u3002",creating:"\u521B\u5EFA\u4E2D\u2026",titleRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6807\u9898",instructionRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6307\u4EE4",create:"\u521B\u5EFA",createFailed:"\u521B\u5EFA\u5931\u8D25",forceRefresh:"\u5F3A\u5236\u5237\u65B0",instructionField:"\u4EFB\u52A1\u6307\u4EE4",descriptionField:"\u4EFB\u52A1\u8BF4\u660E",runningNow:"\u8FD0\u884C\u4E2D",cancel:"\u53D6\u6D88",reset:"\u91CD\u7F6E",runHealth:"\u8FD0\u884C\u5065\u5EB7",recentIssues:"\u6700\u8FD1\u95EE\u9898",nextRuns:"\u4E0B\u6B21\u8FD0\u884C",loadMore:"\u52A0\u8F7D\u66F4\u591A",tasksEmptyOrTemplate:"\u6216\u4ECE\u4E0B\u65B9\u6A21\u677F\u4E00\u952E\u6DFB\u52A0",lastRun:"\u6700\u8FD1\u8FD0\u884C",status:"\u72B6\u6001",today:"\u4ECA\u65E5",expandRail:"\u5C55\u5F00\u4FA7\u680F",collapseRail:"\u6536\u8D77\u4FA7\u680F",more:"\u66F4\u591A\u64CD\u4F5C",freqOnce:"\u4EC5\u4E00\u6B21",newFromTemplate:"\u4ECE\u6A21\u677F\u521B\u5EFA",allTemplatesAdded:"\u6240\u6709\u6A21\u677F\u90FD\u5DF2\u6DFB\u52A0\u3002\u5220\u9664\u5BF9\u5E94\u4EFB\u52A1\u540E\uFF0C\u6A21\u677F\u4F1A\u91CD\u65B0\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",tasksFromTemplateOnly:"\u4EFB\u52A1\u7531\u6A21\u677F\u521B\u5EFA\uFF0C\u4E0B\u65B9\u6A21\u677F\u533A\u9009\u4E00\u4E2A\u5373\u53EF\u3002",duplicate:"\u590D\u5236\u4EFB\u52A1",deleteTask:"\u5220\u9664\u4EFB\u52A1",deleteTaskConfirm:"\u786E\u5B9A\u5220\u9664\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",sortBy:"\u6392\u5E8F",sortRecent:"\u6700\u8FD1\u8FD0\u884C",sortTitle:"\u540D\u79F0",sortStatus:"\u72B6\u6001",pickedCount:"{count} \u9879\u5DF2\u9009",clearPicked:"\u53D6\u6D88\u9009\u62E9",bulkFailed:"{count}/{total} \u9879\u64CD\u4F5C\u5931\u8D25\uFF1A{reason}",bannerScheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u4EFB\u52A1\u4E0E\u8FD0\u884C\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6",bannerRecentIssues:"\u6709 {count} \u4E2A\u4EFB\u52A1\u6700\u8FD1\u8FD0\u884C\u5F02\u5E38",dismissBanner:"\u5173\u95ED\u63D0\u793A",deliveryStarted:"\u4EA4\u4ED8\u5F00\u59CB",deliveryFinished:"\u4EA4\u4ED8\u5B8C\u6210",actionFailed:"\u64CD\u4F5C\u5931\u8D25"},en:{panel:"DTi Intelligence",title:"DTi Intelligence",subtitle:"Multi-domain intelligence \xB7 daily \xB7 periodic",tabList:"Reports",tabTasks:"Tasks",tabLogs:"Logs",refresh:"Refresh",newTask:"New task",loading:"Loading\u2026",loadFailed:"Failed to load: {message}",retry:"Retry",listEmpty:"No report has been generated yet",colDate:"Date",colTitle:"Report",colItems:"Items",listHint:"Create a scheduled task in Tasks, or call ddi_task_create from the main session.",tasksEmpty:"No scheduled task yet",tasksHint:"Use ddi_task_create to schedule daily, weekly or monthly research.",logsEmpty:"No run log yet",logsHint:"Every pipeline run leaves a record here.",items:"{count} items",back:"Back to reports",noPreview:"This report has no readable body.",logFiles:"Log files",scheduleUnavailable:"The schedule service is not mounted, so tasks are unavailable.",hostNotReady:"The page host has not loaded the new route yet. Restart DSH to read data.",updatedAt:"Updated {time}",viewBoard:"Board",viewTasks:"Tasks",viewRuns:"Runs",reports:"Reports",templates:"Templates",addTemplate:"Add",reportPreview:"Report preview",openHtml:"\u2197 Open in browser",closePreview:"Close",overview:"Overview",config:"Config",runs:"Runs",notices:"Notices",status:"Status",nextRun:"Next run",lastResult:"Last result",schedule:"Schedule",enabled:"Enabled",paused:"Paused",ended:"Ended",notAdded:"Not added",noRunYet:"Not run yet",noRunHint:"Add it to start scheduling",notRunYet:"Not run yet",openSession:"Open session",execEnv:"Execution",runMode:"Mode",workspace:"Workspace",followDefault:"Follow the default workspace",category:"Category",techInfo:"Technical",taskId:"Task ID",runId:"Run ID",sessionId:"Session ID",startedAt:"Started at",finishedAt:"Finished at",errorCount:"Errors",roleCount:"Roles",waveCount:"Waves",delivery:"Delivery",deliverySent:"sent",deliveryFailed:"failed",message:"Message",taskPrompt:"Task prompt",noAutoRun:"This task will not run on its own",resultAfterRun:"Results appear here after a run",recentRuns:"Recent {count} runs",fullRecord:"Full history",templateId:"Template ID",versionLabel:"Version",createdAtLabel:"Created",updatedAtLabel:"Updated",builtinNote:"The icon of a built-in template is fixed; copy it as your own task to change it.",templateLimitsNote:"Templates do not keep run limits; adjust them after adding the task.",runHistory:"Run history",noRunRecord:"No run recorded yet",totalRuns:"runs",success:"Succeeded",failed:"Failed",todayReport:"Reports today",latestItems:"Latest items",taskTotal:"Tasks",enabledTasks:"Enabled",totalErrors:"Total errors",duration:"Duration",steps:"Steps",toolCalls:"Tool calls",errors:"{count} errors",runsTitle:"Runs",runsHint:"Each run uses a new session; open it only after it finishes.",runFilterAll:"All",runFilterActive:"Active",runFilterSucceeded:"Succeeded",runFilterFailed:"Failed",runFilterLabel:"Filter runs",active:"Active",showErrorDetails:"Show error details",hideErrorDetails:"Hide error details",errorDetailsLabel:"Error details",expandError:"Show full text",collapseError:"Collapse",triggerManual:"Manual",triggerScheduled:"Scheduled",templateHint:"Built-in template; add it, then edit as your own task",builtin:"Built-in",manual:"Manual",noTemplates:"No template yet",noTemplatesHint:"Saved prompts show up here.",sectionTemplates:"Templates",heatmap:"Run history",heatmapHint:"Runs per day, last 28 days",heatmapEmpty:"No runs yet",heatmapRange:"Last 12 months",heatmapYear:"{year} full year",monthsShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],heatWeekdays:["Mon","","Wed","","Fri","",""],hasFailure:"Has failure",less:"Less",heatMore:"More",weekdayShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],heatFuture:"Future",heatNoRuns:"No runs",notices:"Alerts",noticesEmpty:"Nothing needs attention",noticeMore:"{count} more",noticeStale:"Stale",noticeNever:"Never run",legend:"Less \u2192 More",added:"Added",addFailed:"Add failed",toggleFailed:"Action failed",runNow:"Run now",running:"Running\u2026",pause:"Pause",resume:"Enable",trigger:"Trigger",freqDaily:"Daily",freqWeekly:"Weekly",freqMonthly:"Monthly",weekdays:"Weekdays",delete:"Delete",deleting:"Deleting\u2026",deleteConfirm:'Delete task "{title}"? This cannot be undone.',save:"Save",saving:"Saving\u2026",saved:"Saved",taskTitle:"Task title",taskPrompt:"Task prompt",taskDescription:"Description",descriptionPlaceholder:"One line describing the goal (optional)",categoryField:"Category",categoryFixed:"Fixed for built-ins",copyMine:"Copy as my task",copyFailed:"Copy failed",copied:"Copied as my task",hibernate:"Restore default",hibernated:"Restored",hibernateFailed:"Restore failed",syncTemplate:"Sync template",editTask:"Edit",origin:"Origin",originBuiltin:"Built-in",originCustom:"My task",advanced:"Advanced",runTimeout:"Max run (min)",idleTimeout:"Idle timeout (min)",maxSteps:"Max steps",maxToolCalls:"Max tool calls",notifySection:"Notifications",freqLabel:"Frequency",timeLabel:"Time",testFeishu:"Send test",testing:"Testing\u2026",feishuOk:"Delivered",dedupTotal:"Dedup store",dedupLast:"Latest",dedupEmpty:"Empty",timeZone:"Time zone",workspace:"Workspace",mode:"Mode",autoMode:"Auto mode",followDefault:"Follow the default workspace",notifySectionOld:"Notifications",notifyInApp:"Write to the task inbox",notifyOnFailure:"Push on failure or timeout",notifyOnSuccess:"Push on success",notifyFeishu:"Push to Feishu",notifyFeishuHint:"The Feishu webhook is set in the plugin settings; this switch does nothing until it is.",autosaveHint:"Edits save automatically",autosavePending:"Pending\u2026",autosaveSaved:"Saved",autosaveInvalid:"Complete the fields to save",invalidLimitRange:"Enter a valid range",categories:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},briefKind:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},scheduled:"Scheduled",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",dateAgo:"{date}",notTimed:"Manual",filterAll:"All",filterLabel:"Filter tasks",searchPlaceholder:"Search title, description or instruction",noMatch:"No task matches the filter",clearFilter:"Clear filter",runDetail:"Details",runCancel:"Cancel run",cancelConfirm:"Cancel this run?",cancelFailed:"Cancel failed",stateAll:"All states",days7:"Last 7 days",days30:"Last 30 days",daysAll:"All time",taskFilter:"Filter by task",tasksTitle:"Tasks",tasksHint:"Click a task to see details, runs and settings.",scheduleCol:"Schedule",nextRunCol:"Next run",taskCol:"Task",relToday:"today",relTomorrow:"tomorrow",relAfterTomorrow:"in 2 days",relDays:"in {n} days",relHours:"in {n}h",relDaysAgo:"{n} days ago",state:{queued:"Queued",starting:"Starting",running:"Running",succeeded:"Succeeded",failed:"Failed",canceled:"Canceled",timed_out:"Timed out",needs_user:"Needs user",unknown:"Unknown",skipped:"Skipped",missed:"Missed"},newTask:"New task",newTaskTitle:"New research task",newTaskDefaultTitle:"My research task",newTaskHint:"Create a scheduled task from scratch",titlePlaceholder:"Name this task",instructionPlaceholder:"e.g. Read today\u2019s relevant-domain technical releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion \u2014 Evidence \u2014 Risk.",autoMode:"Auto mode",notifyHint:"Writes to this profile\u2019s task inbox only; no email or external message is sent.",creating:"Creating\u2026",titleRequired:"Task title is required",instructionRequired:"Task instruction is required",create:"Create",createFailed:"Create failed",forceRefresh:"Force refresh",instructionField:"Task instruction",descriptionField:"Description",runningNow:"Running",cancel:"Cancel",reset:"Reset",runHealth:"Run health",recentIssues:"Recent issues",nextRuns:"Next runs",loadMore:"Load more",tasksEmptyOrTemplate:"or add one from a template below",lastRun:"Last run",status:"Status",today:"Today",expandRail:"Expand rail",collapseRail:"Collapse rail",more:"More actions",freqOnce:"Once",newFromTemplate:"From template",allTemplatesAdded:"Every template is already added. Delete its task and the template returns here.",tasksFromTemplateOnly:"Tasks come from templates; pick one below.",duplicate:"Duplicate",deleteTask:"Delete task",deleteTaskConfirm:'Delete "{title}"? This cannot be undone.',sortBy:"Sort",sortRecent:"Recent",sortTitle:"Title",sortStatus:"Status",pickedCount:"{count} selected",clearPicked:"Clear",bulkFailed:"{count}/{total} failed: {reason}",bannerScheduleUnavailable:"The schedule service is unavailable; tasks and runs cannot be read",bannerRecentIssues:"{count} task(s) failed recently",dismissBanner:"Dismiss",deliveryStarted:"Delivery start",deliveryFinished:"Delivery end",actionFailed:"Action failed"}};let Ne=null;function K(){try{if(Ne==="zh"||Ne==="en")return Ne;const t=typeof navigator<"u"?navigator.language:"zh";return String(t).toLowerCase().startsWith("en")?"en":"zh"}catch{return"zh"}}const i=(t,a)=>{let d=(q[K()]||q.zh)[t]||t;return a?d.replace(/\{(\w+)\}/g,(s,r)=>a[r]===void 0||a[r]===null?s:String(a[r])):d},ct={daily:"M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Zm2 4h9M6 13h9M6 16h6",weekly:"M4 6h14v13H4V6Zm0 4h14M8 4v4M14 4v4M8 13h3v3H8z",monthly:"M4 5h14v14H4V5Zm0 4h14M9 3v4M13 3v4M7 13h2m2 0h2m-6 3h2m2 0h2",research:"M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 13 4 4",monitor:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2",review:"M4 5h14v14H4V5Zm3 7 2 2 4-4M8 16h6",market:"M4 18h14M6 15V9m4 6V5m4 10v-4m4 4V7"};function ne({category:t,size:a}){const d=Object.prototype.hasOwnProperty.call(ct,t)?t:"daily",s="ddi-kind-icon "+d+(a?" "+a:"");return e("span",{className:s,"aria-hidden":"true"},e("svg",{viewBox:"0 0 22 22",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:ct[d]})))}const Pe=`
    /* Width and rhythm copied from CapGen's automation container so the two
       pages read as one product: 1080px cap, centred, fluid gutters. */
    /* Semantic token layer: components reference --ddi-*, never a raw host alias,
       so one override block can retheme the page without touching each rule. */
    .ddi-root {
      /* Base surfaces and text. Every rule below reads --ddi-*, never a raw
         host alias, so one override block rethemes the whole page. */
      --ddi-surface: var(--dsw-alias-bg-base);
      --ddi-surface-alt: var(--dsw-alias-bg-l2);
      --ddi-border: var(--dsw-alias-border-l2);
      --ddi-text: var(--dsw-alias-label-primary);
      --ddi-text-dim: var(--dsw-alias-label-secondary);
      --ddi-text-mute: var(--dsw-alias-label-tertiary);
      --ddi-brand: var(--dsw-alias-brand-primary);
      --ddi-ok: var(--dsw-alias-state-success-primary);
      /* CapGen names the warn token after the label alias, not a -primary one.
         state-warning-primary does not exist in the host palette. */
      --ddi-warn: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warning-primary));
      /* CapGen names the error token state-error-primary. state-danger-primary
         does not exist in the host palette, so the old name resolved to nothing. */
      --ddi-err: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      --ddi-ok-soft: var(--dsw-alias-state-success-tertiary);
      --ddi-surface-sunken: var(--dsw-alias-bg-module-platform);
      --ddi-hover: var(--dsw-alias-interactive-bg-hover);
      /* CapGen semantic roles that DDI was missing. Each keeps a fallback so an
         older host palette still resolves to a sane layer. */
      --ddi-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --ddi-line: var(--dsw-alias-border-l3, var(--dsw-alias-border-l1));
      --ddi-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --ddi-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));
      --ddi-field: var(--dsw-alias-bg-module-platform);
      --ddi-business: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
      --ddi-focus: var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
      /* CapGen role aliases kept alongside the DDI-native names, so the eleven
         semantic roles read the same as the CapGen token table. */
      --ddi-muted: var(--dsw-alias-label-tertiary);
      --ddi-success: var(--dsw-alias-state-success-primary);
      --ddi-error: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      /* Heatmap ramp: five fixed steps derived from --ddi-ok on the surface
         base, plus an independent failure colour so a failed day never shares a
         hue with low activity. Keeping the mix here lets the dark override
         re-point one surface token instead of every ramp step. */
      --ddi-heat-0: color-mix(in srgb, var(--ddi-text) 13%, var(--ddi-card));
      --ddi-heat-1: color-mix(in srgb, var(--ddi-ok) 30%, var(--ddi-card));
      --ddi-heat-2: color-mix(in srgb, var(--ddi-ok) 52%, var(--ddi-card));
      --ddi-heat-3: color-mix(in srgb, var(--ddi-ok) 76%, var(--ddi-card));
      --ddi-heat-4: var(--ddi-ok);
      --ddi-radius-card: 16px;
      --ddi-radius-panel: 12px;
      --ddi-radius-pill: 999px;
    }
    /* CapGen keys dark mode on a body attribute, DDI on the media query. Support
       both, because the host may set the attribute without the media query
       following. This block sits inside the token layer so it may name host
       aliases directly; every rule below still reads --ddi-*. */
    /* The host's own dark switch. Keep this block in step with the media query
       below: both must re-point the same set of tokens. */
    body[data-ds-dark-theme] .ddi-root {
      --ddi-surface-alt: var(--dsw-alias-bg-l1);
      --ddi-border: var(--dsw-alias-border-l1);
      --ddi-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --ddi-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --ddi-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --ddi-field: var(--dsw-alias-bg-layer-1);
    }
    @media (prefers-color-scheme: dark) {
      /* line and line-soft must move together: re-pointing only the soft one
         left the stronger rule on a light-only alias and it vanished. */
      .ddi-root { --ddi-surface-alt: var(--dsw-alias-bg-l1); --ddi-border: var(--dsw-alias-border-l1);
        --ddi-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
        --ddi-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --ddi-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --ddi-field: var(--dsw-alias-bg-layer-1); }
    }
    .ddi-page { display: flex; flex-direction: column; gap: 18px; height: 100%; min-height: 0; box-sizing: border-box;
      width: min(1080px, 100%); margin: 0 auto; padding: 20px clamp(20px, 3vw, 36px) 0; }
    /* Title + nav header stays put; only the body beneath it scrolls. */
    .ddi-page-scroll { flex: 1 1 auto; min-height: 0; overflow: auto; display: flex; flex-direction: column;
      gap: 18px; padding-bottom: 72px; scrollbar-width: none; -ms-overflow-style: none; }
    .ddi-page-scroll::-webkit-scrollbar { display: none; width: 0; height: 0; }
    .ddi-page-head { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 16px; flex: none; }
    .ddi-page-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; max-width: 760px; }
    .ddi-page-title { font-size: 18px; font-weight: 700; color: var(--ddi-text); margin: 0; }
    .ddi-page-sub { font-size: 12.5px; line-height: 19px; color: var(--ddi-text-dim); max-width: 760px; }
    .ddi-page-nav { display: flex; justify-content: center; min-width: 0; }
    .ddi-page-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; min-width: 0; }
    @media (max-width: 900px) {
      .ddi-page-head { grid-template-columns: minmax(0, 1fr); gap: 10px; }
      .ddi-page-nav { justify-content: flex-start; }
      .ddi-page-actions { justify-content: flex-start; }
    }
    .ddi-page-body { display: flex; flex-direction: column; gap: 8px; }
    /* Fixed column count keeps card widths from jumping as counts change;
       the breakpoints drop to fewer columns before the cards get cramped. */
    /* The board now sits in a split layout, so the stats column is ~700px wide
       even on a large window: a fixed 5-up grid wrapped onto a second row. */
    /* 5 stats must stay on one row inside the ~700px main column, so the floor
       is what decides it: 130px x 5 + 4 gaps fits, 150px does not. */
    /* Six cards now; 126px squeezed every label into two lines. */
    .ddi-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(158px, 1fr)); gap: 8px; }
    .ddi-stats-full { width: 100%; margin-bottom: 12px;
      grid-template-columns: repeat(6, minmax(0, 1fr)); }
    @media (max-width: 1100px) { .ddi-stats-full { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .ddi-stats-full { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    /* Report list: aligned columns like the run table, one row per report. */
    .ddi-report-list { display: flex; flex-direction: column; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-panel); overflow: hidden; background: var(--ddi-card); }
    .ddi-report-head, .ddi-report-row { display: grid; align-items: center; gap: 12px;
      grid-template-columns: 108px minmax(0, 1fr) 72px 52px; padding: 10px 14px; }
    .ddi-report-head { font-size: 11.5px; color: var(--ddi-text-mute);
      border-bottom: 0.5px solid var(--ddi-border); }
    .ddi-report-head > :last-child, .ddi-report-row > :last-child { text-align: right; }
    .ddi-report-row { min-height: 52px; border-bottom: 0.5px solid var(--ddi-border); }
    .ddi-report-row:last-child { border-bottom: 0; }
    .ddi-report-row:hover { background: var(--ddi-hover); }
    .ddi-report-date { font-size: 12px; color: var(--ddi-text-dim); font-variant-numeric: tabular-nums; }
    .ddi-report-title { font-size: 13px; color: var(--ddi-text); min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-report-count { font-size: 12px; color: var(--ddi-text-dim); font-variant-numeric: tabular-nums; }
    .ddi-report-today { background: color-mix(in srgb, var(--ddi-brand) 6%, transparent); }
    @media (max-width: 640px) {
      .ddi-report-head, .ddi-report-row { grid-template-columns: 84px minmax(0, 1fr) 52px; }
      .ddi-report-head > :nth-child(3), .ddi-report-count { display: none; }
    }
    /* Brief cards: mirror the host's timed-session card. A coloured icon tile
       and two chips identify the kind; title and digest sit below as one block.
       Each card is a single button so keyboard and click targets stay equal. */
    .ddi-brief-list { display: flex; flex-direction: column; gap: 10px; }
    .ddi-report-frame { width: 100%; height: 72vh; border: 0; border-radius: 10px; background: var(--ddi-card); }
    .ddi-report-loading { padding: 40px 0; text-align: center; font-size: 13px; color: var(--ddi-caption); }
    .ddi-report-detail { display: flex; flex-direction: column; gap: 10px; }
    .ddi-report-detail-bar { display: flex; align-items: center; gap: 8px; }
    .ddi-detail-spacer { flex: 1 1 auto; min-width: 0; }
    .ddi-report-frame-page { height: calc(100vh - 150px); }
    .ddi-brief-card { display: flex; flex-direction: column; gap: 8px; width: 100%;
      padding: 12px 14px 14px; text-align: left; font: inherit; cursor: pointer;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card);
      background: var(--ddi-card); transition: border-color .15s, background .15s, transform .15s; }
    .ddi-brief-card:hover { background: var(--ddi-hover); border-color: var(--ddi-line); transform: translateY(-1px); }
    .ddi-brief-card:focus-visible { outline: 2px solid var(--ddi-focus); outline-offset: 2px; }
    .ddi-brief-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
    /* One icon family for reports, tasks, templates and details. A soft
       coloured tile carries a 15px line glyph; colour comes from the task
       token so every surface reads the same category the same way. */
    .ddi-kind-icon { display: inline-grid; place-items: center; flex: none;
      width: 30px; height: 30px; border-radius: 9px; color: var(--ddi-surface);
      background: linear-gradient(145deg, var(--kind-a, var(--ddi-business)), var(--kind-b, var(--ddi-business)));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(0 0 0 / .08); }
    .ddi-kind-icon svg { width: 16px; height: 16px; display: block; }
    .ddi-kind-icon.sm { width: 22px; height: 22px; border-radius: 7px; }
    .ddi-kind-icon.sm svg { width: 13px; height: 13px; }
    .ddi-kind-icon.lg { width: 40px; height: 40px; border-radius: 12px; }
    .ddi-kind-icon.lg svg { width: 21px; height: 21px; }
    /* Category hue comes from existing semantic tokens; a second stop mixes
       in the surface to keep the tile soft without hard-coded colours. */
    .ddi-kind-icon.daily    { --kind-a: var(--ddi-business); --kind-b: color-mix(in srgb, var(--ddi-business) 68%, var(--ddi-text)); }
    .ddi-kind-icon.weekly   { --kind-a: var(--ddi-ok); --kind-b: color-mix(in srgb, var(--ddi-ok) 68%, var(--ddi-text)); }
    .ddi-kind-icon.monthly  { --kind-a: var(--ddi-warn); --kind-b: color-mix(in srgb, var(--ddi-warn) 68%, var(--ddi-text)); }
    .ddi-kind-icon.research { --kind-a: var(--ddi-brand); --kind-b: color-mix(in srgb, var(--ddi-brand) 68%, var(--ddi-text)); }
    .ddi-kind-icon.monitor  { --kind-a: var(--ddi-warn); --kind-b: color-mix(in srgb, var(--ddi-warn) 68%, var(--ddi-text)); }
    .ddi-kind-icon.review   { --kind-a: var(--ddi-ok); --kind-b: color-mix(in srgb, var(--ddi-ok) 68%, var(--ddi-text)); }
    .ddi-kind-icon.market   { --kind-a: var(--ddi-err); --kind-b: color-mix(in srgb, var(--ddi-err) 68%, var(--ddi-text)); }
    .ddi-title-with-icon { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .ddi-title-with-icon .ddi-title-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-brief-kind { font-size: 13px; font-weight: 600; color: var(--ddi-text); white-space: nowrap; }
    .ddi-brief-top .ddi-cat { font-size: 11.5px; height: 18px; }
    .ddi-brief-spacer { flex: 1 1 auto; min-width: 0; }
    .ddi-brief-time { font-size: 12px; color: var(--ddi-caption); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    .ddi-brief-open { display: grid; place-items: center; flex: none;
      width: 24px; height: 24px; border-radius: 7px; font-size: 14px;
      color: var(--ddi-text-dim); border: 0.5px solid var(--ddi-line-soft);
      background: var(--ddi-surface); }
    .ddi-brief-title { font-size: 16px; font-weight: 650; line-height: 22px;
      color: var(--ddi-text); overflow: hidden; text-overflow: ellipsis;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .ddi-brief-summary { font-size: 13.5px; line-height: 20px; color: var(--ddi-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 6; -webkit-box-orient: vertical; }
    @media (max-width: 640px) {
      .ddi-brief-card { padding: 10px 12px 12px; }
      .ddi-brief-title { font-size: 15px; }
    }
    /* A five-column task row cannot fit a phone: drop the time and status
       columns, keeping the pick box, the title and the actions. */
    @media (max-width: 760px) {
      /* A fixed 96px label leaves no room for the value on a phone. */
      .ddi-kv { flex-direction: column; gap: 2px; }
      .ddi-k { width: auto; }
      .ddi-task-row { grid-template-columns: 24px 38px minmax(0, 1fr) auto; gap: 10px; }
      .ddi-task-sched, .ddi-task-next { display: none; }
      .ddi-table-head { grid-template-columns: 24px 38px minmax(0, 1fr) auto; }
      .ddi-table-head > span:nth-child(4), .ddi-table-head > span:nth-child(5) { display: none; }
    }
    /* Stats are panels, so they share the panel family's rule, radius and
       padding; only the type scale differs. */
    .ddi-stat { display: flex; flex-direction: column; gap: 2px; min-height: 66px;
      padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); transition: border-color .15s, background .15s, transform .15s; }
    .ddi-stat-btn { padding: 0; text-align: left; font: inherit; cursor: pointer;
      display: block; width: 100%; background: transparent; border: 0; }
    .ddi-stat-btn:hover .ddi-stat { border-color: var(--ddi-line); background: var(--ddi-hover); transform: translateY(-1px); }
    .ddi-stat-btn:focus-visible .ddi-stat { outline: 2px solid var(--ddi-focus); outline-offset: 2px; }
    .ddi-stat-label { display: flex; align-items: center; gap: 4px;
      font-size: 11.5px; line-height: 17px; color: var(--ddi-caption); }
    .ddi-stat-value { font-size: 23px; font-weight: 600; line-height: 28px;
      color: var(--ddi-text); font-variant-numeric: tabular-nums; }
    .ddi-stat-err { color: var(--ddi-err); }
    .ddi-stat-ok { color: var(--ddi-ok); }
    /* Three overview cards use a smaller headline so the value fits. */
    .ddi-stat-value-sm { font-size: 17px; line-height: 22px; }
    .ddi-stat-hint { margin-top: 1px; font-size: 11px; color: var(--ddi-text-mute);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* A small category chip: the label alone did not separate a daily report
       from a monitor task when scanning the list. */
    .ddi-cat { display: inline-flex; align-items: center; height: 17px; padding: 0 6px;
      border-radius: 999px; font-size: 10.5px; font-weight: 500;
      background: color-mix(in srgb, var(--ddi-business) 10%, var(--ddi-card));
      color: var(--ddi-business); }
    .ddi-cat-market, .ddi-cat-monitor { background: color-mix(in srgb, var(--ddi-warn) 12%, var(--ddi-card)); color: var(--ddi-warn); }
    .ddi-cat-weekly, .ddi-cat-review { background: color-mix(in srgb, var(--ddi-ok) 12%, var(--ddi-card)); color: var(--ddi-ok); }
    .ddi-cat-monthly, .ddi-cat-research { background: color-mix(in srgb, var(--ddi-heat-4) 22%, var(--ddi-card)); color: var(--ddi-text); }
    .ddi-task-row { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 11px 16px; min-height: 57px;
      position: relative;
      border-top: 0.5px solid var(--ddi-line-soft);
      background: var(--ddi-card); transition: background .15s; }
    /* The table header already rules the top of the list, so the first row drops
       its top divider instead of doubling the line (CapGen .capital-automation-trow). */
    .ddi-table-head + .ddi-task-row { border-top: 0; }
    .ddi-task-main { cursor: pointer; }
    /* Hover the clickable title and lift the whole row, matching the report
       cards' .ddi-card-click:hover affordance. */
    .ddi-task-row:has(.ddi-task-main:hover) { background: var(--ddi-hover); }
    .ddi-task-row:hover, .ddi-task-row:focus-within { z-index: 5; }
    /* The row is a four-column grid, so the wrapper dissolves and its children
       land in columns two and three; the action group takes column four. */
    .ddi-task-cols { display: contents; }
    .ddi-task-actions { display: flex; align-items: center; justify-content: flex-end;
      gap: 8px; min-width: 0; }
    .ddi-task-time { justify-self: start; font-size: 12px; color: var(--ddi-text-mute); white-space: nowrap; }
    .ddi-task-iconcell { display: flex; align-items: center; justify-content: center; }
    .ddi-task-titleblock { display: flex; flex-direction: column; gap: 3px; min-width: 0; cursor: pointer; }
    .ddi-task-namerow { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .ddi-task-namerow .ddi-card-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .ddi-tag { display: inline-flex; align-items: center; height: 17px; padding: 0 6px; border-radius: 6px;
      font-size: 10.5px; color: var(--ddi-text-mute); background: var(--ddi-surface-alt); border: 0.5px solid var(--ddi-line-soft); }
    .ddi-task-desc { font-size: 12px; line-height: 17px; color: var(--ddi-text-dim);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-task-sched, .ddi-task-next { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ddi-task-sched-trigger, .ddi-task-next-at { font-size: 12px; color: var(--ddi-text);
      font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-task-sched-zone, .ddi-task-next-rel { font-size: 11px; color: var(--ddi-caption); }
    .ddi-task-statuscell { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ddi-btn-sm { height: 26px; padding: 0 10px; font-size: 12px; }
    .ddi-row-gap { display: flex; align-items: center; gap: 8px; flex: none; }
    .ddi-detail { display: flex; flex-direction: column; gap: 12px; }
    .ddi-detail-head { display: flex; flex-direction: column; gap: 4px; }
    /* Identity block: an icon tile anchors the header the way the reference page
       does; without it the detail view opened on a bare line of text. */
    .ddi-detail-identity { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
    .ddi-detail-icon { display: grid; place-items: center; flex: none;
      width: 40px; height: 40px; border-radius: 12px; font-size: 18px;
      background: color-mix(in srgb, var(--ddi-business) 12%, var(--ddi-card));
      color: var(--ddi-business); }
    .ddi-detail-heading { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .ddi-detail-namerow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .ddi-detail-sub { font-size: 12px; line-height: 18px; color: var(--ddi-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .ddi-detail-title { font-size: 16px; font-weight: 600; color: var(--ddi-text); margin: 0; }
    .ddi-detail-pane { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-kv { display: flex; gap: 12px; align-items: flex-start; padding: 8px 0;
      border-bottom: 0.5px solid var(--ddi-border); }
    .ddi-k { font-size: 12px; color: var(--ddi-text-mute); width: 96px; flex: none; }
    .ddi-v { font-size: 13px; color: var(--ddi-text); word-break: break-word; }
    .ddi-tasks-page { display: flex; flex-direction: column; gap: 18px; }
    /* Search pill mirrors CapGen: icon + transparent input, blue border on focus. */
    .ddi-task-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
    .ddi-search { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; height: 30px; padding: 0 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: 999px; background: var(--ddi-card); color: var(--ddi-muted);
      margin-left: 0; }
    .ddi-search:focus-within { border-color: var(--ddi-brand); box-shadow: 0 0 0 2px color-mix(in srgb, var(--ddi-brand) 20%, transparent); }
    .ddi-search svg { flex: none; color: var(--ddi-muted); }
    .ddi-search input { width: 140px; min-width: 0; padding: 0; border: 0; outline: 0; background: transparent; color: var(--ddi-text); font: inherit; font-size: 12px; }
    .ddi-search input::placeholder { color: var(--ddi-caption); }
    /* Type filter: a CapGen-style pill dropdown sitting just before the search. */
    .ddi-type-filter-wrap { position: relative; display: inline-flex; align-items: center; margin-left: auto; }
    .ddi-type-filter { appearance: none; -webkit-appearance: none; height: 30px; padding: 0 28px 0 12px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: 999px; background: var(--ddi-card); color: var(--ddi-text);
      font: inherit; font-size: 12px; cursor: pointer; }
    .ddi-type-filter:hover { border-color: var(--ddi-line); }
    .ddi-type-filter:focus-visible { outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent); outline-offset: 0; border-color: var(--ddi-brand); }
    .ddi-type-filter-chev { position: absolute; right: 10px; pointer-events: none; color: var(--ddi-muted); }
    .ddi-filter-row { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    /* Same chip language as the runs page filter (.ddi-run-filter): a transparent
       pill that tints on hover and reads as a filled accent when active. */
    .ddi-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px;
      border: 0; border-radius: 999px; background: transparent; color: var(--ddi-text-mute); font: inherit;
      font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .ddi-filter:hover { background: var(--ddi-hover); color: var(--ddi-text); }
    .ddi-filter-on, .ddi-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--ddi-business) 11%, var(--ddi-card));
      box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--ddi-business) 28%, transparent); color: var(--ddi-business); font-weight: 600; }
    .ddi-board-filter { margin: 0; }
    /* Pinned to the right end of the board filter row. */
    .ddi-force-refresh { margin-left: auto; }
    .ddi-board-head { display: flex; flex-direction: column; gap: 14px; }
    .ddi-runs-page { display: flex; flex-direction: column; gap: 14px; }
    /* CapGen draws runs as one continuous list: a rule between rows, not a
       stack of separate cards, so a long history reads as a timeline. */
    /* Must outrank the base .ddi-card rule; otherwise its align-items:center
       collapses the detail panel into a narrow centered column. */
    .ddi-card.ddi-run-row { display: flex; flex-direction: column; align-items: stretch;
      justify-content: flex-start; gap: 0; width: 100%; padding: 0;
      border-bottom: 0.5px solid var(--ddi-line); transition: background .15s; }
    .ddi-card.ddi-run-row:last-child { border-bottom: 0; }
    .ddi-card.ddi-run-row:hover { background: var(--ddi-hover); }
    /* Runs page header: title + hint, with the status filter as counted chips. */
    .ddi-runs-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .ddi-runs-headtext { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ddi-runs-title { font-size: 14px; font-weight: 600; color: var(--ddi-text); margin: 0; }
    .ddi-runs-hint { font-size: 11.5px; color: var(--ddi-caption); }
    .ddi-run-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    .ddi-run-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px; border: 0; border-radius: 999px; background: transparent; color: var(--ddi-text-mute); font: inherit; font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .ddi-run-filter:hover { background: var(--ddi-hover); color: var(--ddi-text); }
    .ddi-run-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--ddi-business) 11%, var(--ddi-card)); box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--ddi-business) 28%, transparent); color: var(--ddi-business); font-weight: 600; }
    .ddi-run-filter:focus-visible { outline: 2px solid var(--ddi-focus); outline-offset: 1px; }
    .ddi-run-filtercount { display: inline-flex; align-items: center; justify-content: center; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 999px; background: color-mix(in srgb, currentColor 13%, transparent); font-size: 10.5px; line-height: 17px; font-variant-numeric: tabular-nums; }
    .ddi-run-filter[aria-pressed="true"] .ddi-run-filtercount { background: var(--ddi-business); color: var(--ddi-surface); }
    .ddi-run-summary { display: grid; grid-template-columns: minmax(0,1fr) auto;
      align-items: center; gap: 14px; padding: 12px 14px; cursor: pointer; }
    .ddi-run-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; width: 100%; }
    .ddi-run-titleline { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .ddi-run-metaline { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin-top: 2px; }
    .ddi-run-meta { font-size: 11px; line-height: 17px; color: var(--ddi-caption); font-variant-numeric: tabular-nums; }
    .ddi-run-headactions { display: flex; align-items: center; gap: 8px; flex: none; justify-self: end; }
    .ddi-run-status { display: inline-flex; align-items: center; gap: 5px;
      font-size: 11.5px; font-weight: 500; line-height: 18px; color: var(--ddi-text-dim); }
    .ddi-run-status[data-status="succeeded"] { color: var(--ddi-ok); }
    .ddi-run-status[data-status="failed"], .ddi-run-status[data-status="timed_out"], .ddi-run-status[data-status="canceled"], .ddi-run-status[data-status="blocked_requires_user"], .ddi-run-status[data-status="unknown_after_restart"] { color: var(--ddi-err); }
    .ddi-run-status[data-status="queued"], .ddi-run-status[data-status="starting"], .ddi-run-status[data-status="running"] { color: var(--ddi-business); }
    .ddi-run-statusdot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }
    .ddi-run-errorbadge { box-sizing: border-box; display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 8px; border: 0.5px solid color-mix(in srgb, currentColor 38%, var(--ddi-line-soft)); border-radius: 999px; background: color-mix(in srgb, currentColor 8%, var(--ddi-card)); color: var(--ddi-warn); font: inherit; font-size: 11px; font-weight: 500; line-height: 18px; white-space: nowrap; cursor: pointer; }
    .ddi-run-errorbadge:hover { background: color-mix(in srgb, currentColor 14%, var(--ddi-card)); }
    .ddi-run-errorbadge[data-tone="error"] { color: var(--ddi-err); }
    .ddi-run-errorchev { font-size: 9px; }
    .ddi-run-errors { display: flex; flex-direction: column; gap: 8px; margin: 0 14px 12px; padding: 9px 11px; border: 0.5px solid var(--ddi-line-soft); border-radius: 10px; background: var(--ddi-surface-alt); max-height: 420px; overflow: auto; }
    .ddi-run-error { display: grid; grid-template-columns: 6px minmax(0,1fr) auto; align-items: start; gap: 8px; color: var(--ddi-text-dim); font-size: 11.5px; line-height: 17px; }
    .ddi-run-errordot { width: 6px; height: 6px; margin-top: 5px; border-radius: 50%; background: var(--ddi-warn); flex: none; }
    .ddi-run-error[data-severity="error"] .ddi-run-errordot { background: var(--ddi-err); }
    .ddi-run-errorbody { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .ddi-run-errorhead { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
    .ddi-run-errortool { color: var(--ddi-text); font-size: 11px; font-weight: 600; font-family: ui-monospace, SFMono-Regular, monospace; }
    .ddi-run-errorcall { color: var(--ddi-caption); font-size: 10.5px; font-family: ui-monospace, SFMono-Regular, monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .ddi-run-errormessage { min-width: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
    .ddi-run-errormessage.ddi-clamped { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; cursor: pointer; }
    .ddi-run-errormore { align-self: flex-start; padding: 0; border: 0; background: none; color: var(--ddi-business); font: inherit; font-size: 10.5px; cursor: pointer; }
    .ddi-run-errorcode { max-width: 200px; overflow: hidden; color: var(--ddi-caption); font-size: 10.5px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, monospace; }
    .ddi-btn-danger { color: var(--ddi-err); border-color: color-mix(in srgb, var(--ddi-err) 40%, var(--ddi-line-soft)); }
    .ddi-btn-danger:hover { background: color-mix(in srgb, var(--ddi-err) 10%, var(--ddi-card)); }
    .ddi-running-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--ddi-warn); border-radius: 8px;
      font-size: 12.5px; color: var(--ddi-text); }
    .ddi-live-dot { width: 8px; height: 8px; border-radius: 50%; flex: none;
      background: var(--ddi-warn); animation: ddi-pulse 1.4s ease-in-out infinite; }
    @keyframes ddi-pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.25 } }
    .ddi-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.35);
      display: flex; align-items: center; justify-content: center; z-index: 60; padding: 24px; }
    .ddi-modal { background: var(--ddi-card); border-radius: var(--ddi-radius-panel); padding: 20px;
      width: min(560px, 100%); max-height: 86vh; overflow: auto;
      display: flex; flex-direction: column; gap: 12px;
      border: 0.5px solid var(--ddi-border); }
    .ddi-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .ddi-modal-new { width: min(640px, 100%); }
    .ddi-modal-title { flex: 1; font-size: 15px; font-weight: 600; }
    .ddi-modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .ddi-modal-headline { display: flex; align-items: center; gap: 10px; }
    .ddi-modal-section { display: flex; flex-direction: column; gap: 6px; }
    .ddi-prompt-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--ddi-text-dim); }
    .ddi-skeleton { display: flex; flex-direction: column; gap: 10px; padding: 12px 0; }
    .ddi-skeleton-row { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card);
      background: var(--ddi-card); }
    .ddi-skeleton-bar { height: 10px; border-radius: 4px; background: var(--ddi-surface-alt);
      animation: ddi-shimmer 1.5s ease-in-out infinite; }
    .ddi-skeleton-lg { width: 42%; }
    .ddi-skeleton-sm { width: 68%; height: 8px; }
    @keyframes ddi-shimmer { 0%, 100% { opacity: 0.55 } 50% { opacity: 1 } }

    /* P6 page skeletons: full-layout placeholders painted synchronously before
       the first fetch resolves. The base Skeleton above remains the small atom. */
    .ddi-skel { display: flex; flex-direction: column; gap: 14px; padding: 6px 0; }
    .ddi-skel-bar { height: 10px; border-radius: 4px; background: var(--ddi-surface-alt);
      animation: ddi-shimmer 1.5s ease-in-out infinite; }
    .ddi-skel-stats { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
    .ddi-skel-stat { min-height: 64px; padding: 12px 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel); background: var(--ddi-card); }
    .ddi-skel-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 320px);
      gap: 20px; align-items: start; }
    .ddi-skel-main, .ddi-skel-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    .ddi-skel-card { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-card-head { display: flex; align-items: center; gap: 8px; }
    .ddi-skel-chip { width: 42px; height: 14px; border-radius: 999px; background: var(--ddi-surface-alt); flex: none; }
    .ddi-skel-filters { display: flex; align-items: center; gap: 8px; }
    .ddi-skel-filter { width: 64px; height: 26px; border-radius: 999px; background: var(--ddi-surface-alt); }
    .ddi-skel-search { flex: 1; max-width: 260px; height: 26px; border-radius: 8px; background: var(--ddi-surface-alt); }
    .ddi-skel-thead { height: 30px; border-radius: 6px; background: var(--ddi-surface-alt); }
    .ddi-skel-trow { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) minmax(0,1fr) minmax(0,1fr) minmax(0,0.8fr);
      gap: 10px; align-items: center; padding: 12px 14px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-heat { height: 180px; border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-skel-run { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-detail-head { display: flex; flex-direction: column; gap: 10px; padding: 8px 0 4px; }
    .ddi-skel-body { gap: 12px; }
    .ddi-skel-line-row { display: flex; align-items: center; gap: 14px; }
    .ddi-skel-article { display: flex; flex-direction: column; gap: 12px; padding: 22px 26px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-skel-article-body { display: flex; flex-direction: column; gap: 10px; padding-top: 8px; }
    .ddi-state-with-error { display: flex; flex-direction: column; gap: 12px; }
    /* Motion preference is global: every shimmer/pulse stops, not just the base
       skeleton, otherwise the newer page skeletons would still animate. */
    @media (prefers-reduced-motion: reduce) {
      .ddi-skel-bar, [class*="ddi-skel"] .ddi-skel-bar, .ddi-skeleton-bar,
      .ddi-skel-chip, .ddi-skel-filter, .ddi-skel-search, .ddi-skel-thead,
      .ddi-live-dot { animation: none !important; }
    }
    .ddi-health { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-health-inrail { padding: 0; border: 0; background: transparent; }
    .ddi-health-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .ddi-health-chip { display: inline-flex; align-items: baseline; gap: 6px; padding: 5px 10px;
      border: 0.5px solid var(--ddi-border); border-radius: 999px; font-size: 12px; }
    .ddi-health-num { font-weight: 600; color: var(--ddi-text); }
    .ddi-health-label { color: var(--ddi-text-mute); }
    .ddi-health-block { display: flex; flex-direction: column; gap: 4px; padding-top: 6px; }
    .ddi-health-title { font-size: 12px; color: var(--ddi-text-mute); }
    .ddi-health-row { display: flex; align-items: center; gap: 10px; font-size: 12.5px; padding: 3px 0; }
    .ddi-health-name { color: var(--ddi-text); }
    .ddi-pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; }
    .ddi-reports-page { display: flex; flex-direction: column; gap: 12px; }
    .ddi-card-today { border-color: var(--ddi-brand); }
    .ddi-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(280px, 320px); gap: 20px; align-items: start; }
    .ddi-split-main { min-width: 0; }
    /* The rail stacks panels; the heatmap and the health block sit side by side
       in one column, so the rail needs its own vertical rhythm. */
    .ddi-split-rail { display: flex; flex-direction: column; gap: 12px; min-width: 0;
      position: sticky; top: 12px; }
    .ddi-rail { display: flex; flex-direction: column; gap: 10px; padding: 12px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); position: sticky; top: 12px; }
    .ddi-rail-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .ddi-rail-toggle { border: 0; background: transparent; cursor: pointer; font-size: 15px;
      color: var(--ddi-text-mute); padding: 2px 6px; }
    .ddi-rail-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .ddi-rail-block { display: flex; flex-direction: column; gap: 4px; padding-top: 8px;
      border-top: 0.5px solid var(--ddi-border); }
    .ddi-rail-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; }
    .ddi-rail-link { border: 0; background: transparent; cursor: pointer; text-align: left;
      font-size: 12.5px; color: var(--ddi-brand); padding: 3px 0; }
    @media (max-width: 900px) { .ddi-split { grid-template-columns: minmax(0,1fr); } }
    .ddi-menu-wrap { position: relative; }
    .ddi-menu-btn { display: inline-grid; place-items: center; min-width: 26px; height: 24px;
      border: 0; border-radius: 6px; background: transparent; cursor: pointer;
      font-size: 15px; line-height: 1; color: var(--ddi-text-mute); padding: 0 4px; transition: background .15s, color .15s; }
    .ddi-menu-btn:hover, .ddi-menu-btn[aria-expanded="true"] { background: var(--ddi-hover); color: var(--ddi-text); }
    /* Dropdown menu, CapGen style: a rounded card of icon+label rows, a hairline
       divider before the destructive/hibernate group, and a hover tint per row. */
    .ddi-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 30; min-width: 200px;
      display: flex; flex-direction: column; padding: 6px;
      background: var(--ddi-card); border: 0.5px solid var(--ddi-line-soft);
      border-radius: 12px; box-shadow: 0 12px 32px rgba(15,17,21,.16), 0 2px 6px rgba(15,17,21,.08); }
    .ddi-menu-item { display: flex; align-items: center; gap: 10px; width: 100%;
      border: 0; background: transparent; cursor: pointer; text-align: left; font: inherit;
      font-size: 13px; line-height: 20px; color: var(--ddi-text); padding: 8px 10px; border-radius: 8px;
      transition: background .15s, color .15s; }
    .ddi-menu-item:hover, .ddi-menu-item:focus-visible { background: var(--ddi-hover); outline: none; }
    .ddi-menu-icon { display: inline-flex; flex: none; width: 18px; height: 18px; color: var(--ddi-text-mute); }
    .ddi-menu-icon svg { width: 18px; height: 18px; display: block; }
    .ddi-menu-item:hover .ddi-menu-icon { color: var(--ddi-text); }
    .ddi-menu-sep { height: 1px; margin: 6px 6px; background: var(--ddi-line-soft); }
    .ddi-menu-danger { color: var(--ddi-err); }
    .ddi-menu-danger .ddi-menu-icon { color: var(--ddi-err); }
    .ddi-menu-danger:hover, .ddi-menu-danger:focus-visible { background: color-mix(in srgb, var(--ddi-err) 10%, var(--ddi-card)); }
    .ddi-empty-actions { display: flex; align-items: center; gap: 12px; padding-top: 12px; }
    /* Table container mirrors CapGen's .capital-automation-table: one card with
       a single outer border, the header ruled by the soft line. */
    /* Menus fly out of the row; clipping the table cuts them off on the last rows. */
    .ddi-table { overflow: visible; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-th { border: 0; background: transparent; padding: 0; font: inherit;
      font-size: 11.5px; color: var(--ddi-caption); cursor: pointer; text-align: left; }
    .ddi-th:hover { color: var(--ddi-text); }
    .ddi-th-on { color: var(--ddi-text); font-weight: 500; }
    .ddi-th-on::after { content: ' \u2193'; font-size: 10px; }
    /* These tracks must match .ddi-task-row exactly: the header labels sit over
       the row cells, so a different ratio drifts every label off its column. */
    .ddi-table-head { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 8px 16px; font-size: 11.5px; color: var(--ddi-caption);
      border-bottom: 0.5px solid var(--ddi-line-soft); }
    /* Page-level banner: a host-wide problem (storage down, load failed) has to
       surface once at the top, not only inside the block that noticed it. */
    .ddi-banner { display: flex; align-items: center; gap: 8px; box-sizing: border-box;
      width: 100%; padding: 10px 13px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-panel); background: var(--ddi-card);
      color: var(--ddi-text-dim); font-size: 12px; line-height: 19px; }
    .ddi-banner-warn { border-color: color-mix(in srgb, var(--ddi-warn) 38%, var(--ddi-line-soft)); color: var(--ddi-warn); }
    .ddi-banner-err { border-color: color-mix(in srgb, var(--ddi-err) 38%, var(--ddi-line-soft)); color: var(--ddi-err); }
    .ddi-banner-text { flex: 1; min-width: 0; }
    .ddi-banner-close { display: grid; place-items: center; flex: none; width: 20px; height: 20px; padding: 0;
      border: 0; border-radius: 6px; background: transparent; color: inherit; font-size: 15px; line-height: 1;
      cursor: pointer; opacity: .7; }
    .ddi-banner-close:hover { opacity: 1; background: color-mix(in srgb, currentColor 12%, transparent); }
    .ddi-pick { width: 14px; height: 14px; margin: 0; cursor: pointer; accent-color: var(--ddi-business); }
    .ddi-row-picked { background: var(--ddi-hover); }
    .ddi-bulk-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--ddi-business); border-radius: var(--ddi-radius-card);
      background: color-mix(in srgb, var(--ddi-business) 8%, transparent); }
    .ddi-detail-titlerow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .ddi-action { display: inline-flex; align-items: center; gap: 8px; }
    .ddi-action-error { font-size: 11.5px; color: var(--ddi-err); }
    /* The form reads in two columns: what the task is on the left, when it runs
       on the right. One long column buried the trigger settings. */
    /* Rows, not columns: title/category, then the description across, then the
       order beside the right panel. Each row aligns on its own top edge. */
    .ddi-form-grid { display: flex; flex-direction: column; gap: 14px; }
    .ddi-form-row2 { display: grid; grid-template-columns: minmax(0,1.6fr) minmax(140px,.75fr);
      gap: 12px; align-items: start; }
    /* The four schedule controls read as one band: category, cadence, clock, zone. */
    .ddi-schedule-row { display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,.9fr) minmax(100px,.7fr) minmax(0,1fr);
      gap: 12px; align-items: start; }
    .ddi-schedule-row .ddi-input-time { width: 100%; }
    .ddi-form-span { display: block; }
    .ddi-form-split { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(280px,1fr);
      gap: 18px; align-items: start; }
    .ddi-form-side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
    .ddi-form-note { font-size: 11.5px; line-height: 17px; color: var(--ddi-text-mute); margin-top: -6px; }
    .ddi-form-actions { display: flex; align-items: center; gap: 10px;
      padding-top: 10px; margin-top: 4px; border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-form-section { display: flex; flex-direction: column; gap: 2px; padding-top: 6px;
      border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-form-card > .ddi-field + .ddi-field { padding-top: 10px; border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-form-card { display: flex; flex-direction: column; gap: 12px; padding: 12px 14px; flex: 1 1 auto;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-surface-alt); }
    .ddi-count { margin-left: auto; font-weight: 400; color: var(--ddi-caption); }
    .ddi-static { font-size: 12.5px; color: var(--ddi-text-dim); }
    .ddi-static-control { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--ddi-surface-alt);
      box-shadow: inset 0 0 0 0.5px var(--ddi-line-soft); white-space: nowrap; }
    .ddi-static-pill { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--ddi-surface-alt); width: 100%; }
    .ddi-field-note { font-size: 11px; line-height: 16px; color: var(--ddi-caption); }
    .ddi-trigger-grid { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end; }
    .ddi-inline-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .ddi-inline-label { font-size: 11px; color: var(--ddi-caption); }
    .ddi-row-between { justify-content: space-between; width: 100%; }
    /* One row per notification: label left, switch right, like a settings list. */
    .ddi-notify-row { display: flex; align-items: center; justify-content: space-between;
      gap: 12px; width: 100%; padding: 9px 0; border: 0; border-top: 0.5px solid var(--ddi-line-soft);
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .ddi-notify-row:first-of-type { border-top: 0; }
    .ddi-notify-label { font-size: 12.5px; color: var(--ddi-text); }
    .ddi-notify-row .ddi-switch-on { background: var(--ddi-business); box-shadow: none; }
    .ddi-textarea-sm { min-height: 34px; padding-top: 7px; padding-bottom: 7px; }
    @media (max-width: 900px) { .ddi-form-split, .ddi-form-row2, .ddi-schedule-row { grid-template-columns: minmax(0,1fr); }
      .ddi-run-summary { grid-template-columns: minmax(0,1fr); }
      .ddi-run-actions { grid-template-columns: minmax(0,1fr); } }
    .ddi-form { display: flex; flex-direction: column; gap: 14px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-field { display: flex; flex-direction: column; gap: 6px; }
    .ddi-field-label { display: flex; align-items: baseline; justify-content: space-between;
      gap: 6px; font-size: 12px; line-height: 18px; color: var(--ddi-text-dim); font-weight: 500; }
    .ddi-input, .ddi-select, .ddi-textarea { font-size: 13px; color: var(--ddi-text);
      background: var(--ddi-surface); border: 0.5px solid var(--ddi-border);
      border-radius: 6px; font-family: inherit; box-sizing: border-box;
      transition: border-color .15s; }
    .ddi-input, .ddi-select { height: 30px; padding: 0 10px; }
    .ddi-textarea { padding: 7px 10px; resize: vertical; line-height: 19px; }
    .ddi-input:focus, .ddi-select:focus, .ddi-textarea:focus { outline: none; border-color: var(--ddi-brand); }
    .ddi-input:focus-visible, .ddi-select:focus-visible, .ddi-textarea:focus-visible { outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent); outline-offset: 0; border-color: var(--ddi-brand); }
    /* Keyboard focus was invisible on the card and button surfaces. */
    .ddi-card-click:focus-visible, .ddi-task-main:focus-visible, .ddi-stat-btn:focus-visible,
    .ddi-btn:focus-visible, .ddi-filter:focus-visible, .ddi-day:focus-visible,
    .ddi-rail-link:focus-visible, .ddi-rail-toggle:focus-visible, .ddi-menu-btn:focus-visible,
    .ddi-menu-item:focus-visible, .ddi-heat-cell:focus-visible {
      outline: 2px solid var(--ddi-focus); outline-offset: -2px; }
    .ddi-input-time { width: 120px; }
    .ddi-select { width: 120px; }
    /* Card selects read full-width: workspace and mode titles are long and the
       fixed 120px above clipped them inside the side card. */
    .ddi-select-block { width: 100%; min-width: 0; }
    .ddi-days { display: flex; gap: 6px; }
    .ddi-day { width: 30px; height: 30px; font-size: 12px; border-radius: 8px; cursor: pointer;
      color: var(--ddi-text-dim); background: var(--ddi-surface);
      border: 0.5px solid var(--ddi-border); }
    .ddi-day-on { color: var(--ddi-brand); border-color: var(--ddi-brand); }
    /* A switch reads as state at a glance; a checkbox next to a label does not. */
    .ddi-notify { display: flex; flex-direction: column; gap: 6px; }
    .ddi-switch { display: flex; align-items: center; gap: 10px; padding: 0; border: 0;
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .ddi-switch-track { position: relative; flex: none; width: 34px; height: 20px; border-radius: 999px;
      background: var(--ddi-surface-alt); box-shadow: inset 0 0 0 0.5px var(--ddi-border);
      transition: background .15s; }
    .ddi-switch-knob { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px;
      border-radius: 50%; background: var(--ddi-card); box-shadow: 0 1px 2px rgba(0,0,0,.2);
      transition: transform .15s; }
    .ddi-switch-on .ddi-switch-track { background: var(--ddi-business); box-shadow: none; }
    .ddi-switch-on .ddi-switch-knob { transform: translateX(14px); }
    .ddi-switch-label { font-size: 12.5px; color: var(--ddi-text); }
    .ddi-switch:focus-visible { outline: 2px solid var(--ddi-focus); outline-offset: 2px; }
    .ddi-form-foot { display: flex; align-items: center; gap: 12px; }
    .ddi-form-ok { font-size: 11.5px; color: var(--ddi-ok); }
    .ddi-advanced { border: 0.5px solid var(--ddi-border); border-radius: 8px; padding: 8px 12px; }
    .ddi-advanced summary { cursor: pointer; }
    /* Advanced settings now span the full form width, so let the number fields
       flow into a row that wraps instead of locking two narrow columns. */
    .ddi-limit-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; padding-top: 10px; }
    /* Overview: stat strip, then stacked panels (recent runs, execution env). */
    .ddi-overview { display: flex; flex-direction: column; gap: 8px; }
    .ddi-panel { display: flex; flex-direction: column; gap: 10px; padding: 14px 16px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-panel);
      background: var(--ddi-card); }
    .ddi-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .ddi-panel-title { font-size: 13px; font-weight: 600; color: var(--ddi-text); }
    .ddi-panel-subtitle { font-size: 12px; font-weight: 600; color: var(--ddi-text-mute); margin-top: 4px; }
    .ddi-panel-empty { font-size: 12.5px; line-height: 19px; color: var(--ddi-text-mute); padding: 4px 0 2px; }
    .ddi-panel-divider { height: 0.5px; background: var(--ddi-line-soft); margin: 6px 0 2px; }
    .ddi-linkbtn { border: 0; background: transparent; cursor: pointer; font: inherit;
      font-size: 12px; color: var(--ddi-brand); padding: 0; white-space: nowrap; }
    .ddi-linkbtn:hover { text-decoration: underline; }
    .ddi-env-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 24px; }
    .ddi-env-item { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .ddi-env-label { font-size: 11.5px; line-height: 17px; color: var(--ddi-caption); }
    .ddi-env-value { font-size: 13px; line-height: 19px; color: var(--ddi-text); word-break: break-word; }
    .ddi-tech-block { display: flex; flex-direction: column; }
    .ddi-run-mini-list { display: flex; flex-direction: column; }
    .ddi-run-mini { display: grid; grid-template-columns: 8px minmax(0, 1fr) auto; align-items: center;
      gap: 10px; padding: 9px 0; border-top: 0.5px solid var(--ddi-line-soft); }
    .ddi-run-mini:first-child { border-top: 0; }
    .ddi-run-mini-status { width: 6px; height: 6px; border-radius: 50%; background: var(--ddi-text-mute); }
    .ddi-run-mini-status[data-status="succeeded"] { background: var(--ddi-ok); }
    .ddi-run-mini-status[data-status="failed"], .ddi-run-mini-status[data-status="timed_out"],
    .ddi-run-mini-status[data-status="canceled"], .ddi-run-mini-status[data-status="blocked_requires_user"] { background: var(--ddi-err); }
    .ddi-run-mini-status[data-status="queued"], .ddi-run-mini-status[data-status="starting"],
    .ddi-run-mini-status[data-status="running"] { background: var(--ddi-business); }
    .ddi-run-mini-title { font-size: 12.5px; color: var(--ddi-text); min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-run-mini-meta { font-size: 11.5px; color: var(--ddi-caption); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    /* Recent-runs list reuses the runs-page RunRow; inside the panel its card
       chrome is flattened so it reads as a divided list, not a card in a card. */
    .ddi-recent-runs { margin: 0 -16px -8px; }
    /* Task-detail runs pane reuses the same flat, divided list as the runs page. */
    .ddi-run-flat { display: flex; flex-direction: column; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); overflow: hidden; }
    .ddi-run-flat .ddi-card.ddi-run-row { border-left: 0; border-right: 0; border-top: 0;
      border-radius: 0; background: transparent; }
    .ddi-run-flat .ddi-card.ddi-run-row:last-child { border-bottom: 0; }
    .ddi-recent-runs .ddi-card.ddi-run-row { border-left: 0; border-right: 0; border-top: 0;
      border-radius: 0; background: transparent; }
    .ddi-recent-runs .ddi-card.ddi-run-row:last-child { border-bottom: 0; }
    /* Header row: title beside category; schedule lives in the trigger card. */
    .ddi-form-headrow { display: grid; grid-template-columns: minmax(0, 1fr) minmax(200px, 280px);
      gap: 12px; align-items: start; }
    /* Workspace and mode share one row, each half width, with no card frame. */
    .ddi-field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
    .ddi-trigger-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .ddi-trigger-cols .ddi-input-time, .ddi-trigger-cols .ddi-select { width: 100%; }
    @media (max-width: 900px) {
      .ddi-form-headrow, .ddi-trigger-cols, .ddi-field-row, .ddi-env-grid { grid-template-columns: minmax(0, 1fr); }
    }
    .ddi-tpl-section { display: flex; flex-direction: column; gap: 8px; }
    /* 12-month activity calendar: a wide panel with a weekday gutter on the
       left and a horizontally scrollable grid of week columns on the right.
       Dots ride a green ramp by volume; a failed day is a red-outlined cell. */
    /* Full-year activity calendar modelled on the CapGen run-history panel:
       a weekday gutter, a month row and a column-major week grid. Cells ride a
       white-to-green ramp by daily volume; a failed day keeps that volume colour
       and gains a red inset ring, so the ring never hides how busy it was. */
    .ddi-heat { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 16px 18px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card);
      --ddi-heat-gap: 3px; --ddi-heat-month-h: 16px; }
    .ddi-heat-full { width: 100%; }
    .ddi-heat-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .ddi-heat-headtit { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
    .ddi-heat-title { font-size: 13.5px; font-weight: 600; color: var(--ddi-text); }
    .ddi-heat-sub { font-size: 11.5px; color: var(--ddi-caption); }
    .ddi-heat-stats { display: flex; align-items: center; gap: 14px; font-size: 12px; color: var(--ddi-text-dim); flex-wrap: wrap; }
    .ddi-heat-stat { display: inline-flex; align-items: center; gap: 5px; }
    .ddi-heat-stat b { font-weight: 600; color: var(--ddi-text); font-variant-numeric: tabular-nums; }
    .ddi-heat-stat-total { color: var(--ddi-caption); padding-left: 14px; border-left: 0.5px solid var(--ddi-border); }
    .ddi-heat-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .ddi-heat-dot-ok { background: var(--ddi-ok); }
    .ddi-heat-dot-err { background: var(--ddi-err); }
    .ddi-heat-body { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
    .ddi-heat-weekdays { flex: none; display: grid; grid-template-rows: repeat(7, 1fr); gap: var(--ddi-heat-gap);
      width: 26px; align-self: stretch; padding-top: calc(var(--ddi-heat-month-h) + 6px);
      color: var(--ddi-caption); font-size: 10.5px; line-height: 1; }
    .ddi-heat-weekday { display: flex; align-items: center; justify-content: flex-end; padding-right: 2px; }
    .ddi-heat-scroll { flex: 1 1 auto; min-width: 0; overflow-x: auto; overflow-y: hidden; padding-bottom: 2px; scrollbar-width: thin; }
    .ddi-heat-canvas { min-width: 620px; }
    .ddi-heat-months { display: grid; gap: var(--ddi-heat-gap); height: var(--ddi-heat-month-h); margin-bottom: 6px; }
    .ddi-heat-month { color: var(--ddi-caption); font-size: 10.5px; line-height: var(--ddi-heat-month-h);
      white-space: nowrap; justify-self: start; letter-spacing: .01em; }
    .ddi-heat-grid { display: grid; grid-template-rows: repeat(7, auto); gap: var(--ddi-heat-gap); }
    .ddi-heat-cell { display: block; min-width: 0; aspect-ratio: 1 / 1; border-radius: 2.5px; box-sizing: border-box;
      background: var(--ddi-heat-0); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ddi-border) 45%, transparent);
      transition: background .12s, box-shadow .12s, outline-color .12s; }
    .ddi-heat-l0 { background: var(--ddi-heat-0); }
    .ddi-heat-l1 { background: var(--ddi-heat-1); }
    .ddi-heat-l2 { background: var(--ddi-heat-2); }
    .ddi-heat-l3 { background: var(--ddi-heat-3); }
    .ddi-heat-l4 { background: var(--ddi-heat-4); }
    .ddi-heat-fail { box-shadow: inset 0 0 0 1.5px var(--ddi-err); }
    /* Days after today: keep the year's shape without pretending they are quiet. */
    .ddi-heat-future { background: transparent; box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ddi-border) 28%, transparent); }
    /* Hovering a day draws a dark frame around the point (kept outside the cell
       so a failed day's red inset ring still shows). */
    .ddi-heat-cell:hover { outline: 1.5px solid var(--ddi-text); outline-offset: 1px; }
    .ddi-heat-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px 14px; flex-wrap: wrap;
      color: var(--ddi-caption); font-size: 11px; line-height: 16px; }
    .ddi-heat-range { font-variant-numeric: tabular-nums; }
    .ddi-heat-tip { position: absolute; z-index: 5; min-width: 128px; max-width: 220px; padding: 7px 9px;
      border: 0.5px solid var(--ddi-line); border-radius: 9px; background: var(--ddi-card);
      box-shadow: 0 8px 22px color-mix(in srgb, var(--ddi-text) 26%, transparent);
      color: var(--ddi-text); pointer-events: none; transform: translate(-50%, -100%); }
    .ddi-heat-tipdate { display: block; font-size: 11.5px; font-weight: 600; line-height: 16px; white-space: nowrap; }
    .ddi-heat-tipmeta { display: block; margin-top: 2px; color: var(--ddi-caption); font-size: 11px; line-height: 16px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .ddi-notices { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-notices-inrail { padding: 0; border: 0; background: transparent; }
    .ddi-notices-inrail .ddi-notice-title { max-width: none; }
    .ddi-notice-list { display: flex; flex-direction: column; gap: 6px; }
    /* Severity ladder on the notice row: a neutral bar for info, then warn/err
       recolour the bar and tint the row. info stays neutral (not ok-green)
       because paused / never-run are not a success signal. */
    .ddi-notice-row { display: flex; align-items: center; gap: 8px; min-width: 0;
      padding: 6px 10px 6px 12px; border-left: 2px solid var(--ddi-border); border-radius: 6px; }
    .ddi-notice-row:has(.ddi-pill-warn) { border-left-color: var(--ddi-warn);
      background: color-mix(in srgb, var(--ddi-warn) 14%, transparent); }
    .ddi-notice-row:has(.ddi-pill-err) { border-left-color: var(--ddi-err);
      background: color-mix(in srgb, var(--ddi-err) 14%, transparent); }
    .ddi-notice-title { font-size: 13px; color: var(--ddi-text); white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; flex: none; max-width: 260px; }
    .ddi-notice-row .ddi-card-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-pill-warn { color: var(--ddi-warn); border-color: var(--ddi-warn); }
    .ddi-heat-legend { display: flex; align-items: center; gap: 4px 5px; flex-wrap: wrap; }
    .ddi-heat-legendlabel { font-size: 11px; color: var(--ddi-caption); }
    .ddi-heat-key { display: inline-flex; align-items: center; gap: 5px; margin-right: 7px; font-size: 11px; color: var(--ddi-caption); }
    .ddi-heat-sample { width: 10px; height: 10px; flex: none; border-radius: 2px;
      box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--ddi-border) 30%, transparent); }
    .ddi-heat-failbox { width: 10px; height: 10px; flex: none; border-radius: 2px;
      background: var(--ddi-heat-0); box-shadow: inset 0 0 0 1.5px var(--ddi-err); }
    .ddi-tpl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
    .ddi-tpl-card { display: flex; flex-direction: column; gap: 8px; padding: 14px;
    .ddi-tpl-main { display: flex; flex-direction: column; gap: 8px; padding: 0; border: 0;
      background: transparent; text-align: left; cursor: pointer; color: inherit; font: inherit; }
    .ddi-tpl-main:hover .ddi-tpl-title { color: var(--ddi-brand); }
      border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-card); background: var(--ddi-card); transition: border-color .15s, background .15s; }
    .ddi-tpl-card:hover { border-color: var(--ddi-line); }
    .ddi-tpl-head { display: flex; align-items: center; gap: 8px; }
    .ddi-tpl-title { font-size: 13px; font-weight: 600; color: var(--ddi-text); }
    .ddi-tpl-summary { font-size: 12px; line-height: 18px; color: var(--ddi-text-dim);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    /* The meta line is long ("\u5185\u7F6E\u6A21\u677F \xB7 \u6BCF\u5468\u4E00 09:00"); without letting it
       shrink it squeezes the two buttons until they overlap. */
    .ddi-tpl-foot { display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-top: auto; flex-wrap: wrap; }
    .ddi-tpl-foot .ddi-card-meta { min-width: 0; flex: 1 1 90px; white-space: normal; }
    .ddi-tpl-foot .ddi-row-gap { flex: none; flex-wrap: nowrap; }
    .ddi-pre { font-size: 13px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; margin: 0;
      color: var(--ddi-text); font-family: inherit; }
    .ddi-btn { height: 30px; padding: 0 14px; font-size: 13px; font-weight: 500; border-radius: 6px; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      color: var(--ddi-text); background: var(--ddi-surface);
      border: 0.5px solid var(--ddi-border); white-space: nowrap;
      transition: background .15s, border-color .15s, color .15s; }
    .ddi-btn:hover:not(:disabled) { background: var(--ddi-hover); }
    .ddi-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .ddi-btn-primary { background: var(--ddi-business); color: var(--ddi-surface); border-color: transparent; }
    .ddi-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--ddi-business) 88%, var(--ddi-text)); }
    .ddi-card { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card);
      transition: border-color .15s, background .15s; }
    .ddi-card-click { cursor: pointer; }
    .ddi-card-click:hover { background: var(--ddi-hover); }
    .ddi-card-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
    .ddi-card-title { font-size: 13px; font-weight: 500; color: var(--ddi-text);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-card-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
      font-size: 12px; line-height: 18px; color: var(--ddi-text-mute); }
    .ddi-pill { display: inline-flex; align-items: center; justify-content: center; justify-self: start;
      font-size: 11px; font-weight: 500; line-height: 17px; padding: 1px 6px;
      border-radius: var(--ddi-radius-pill); white-space: nowrap;
      color: var(--ddi-text-dim); background: var(--ddi-surface-sunken); }
    .ddi-pill-ok { color: var(--ddi-ok); background: var(--ddi-ok-soft); }
    /* Text and fill used the same token, so the label vanished. Tint the fill
       from the error colour instead. */
    .ddi-pill-err { color: var(--ddi-err); background: color-mix(in srgb, var(--ddi-err) 14%, transparent); }
    .ddi-empty-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px;
      font-size: 20px; line-height: 1; color: var(--ddi-business);
      background: color-mix(in srgb, var(--ddi-business) 12%, var(--ddi-card)); }
    /* A dashed frame reads as "nothing here yet" instead of an unloaded page. */
    .ddi-empty { display: flex; flex-direction: column; align-items: center; gap: 6px;
      padding: 42px 20px; text-align: center;
      border: 0.5px dashed var(--ddi-line); border-radius: var(--ddi-radius-card); }
    /* Host SegmentedControl exposes no size prop and draws a rounded-rect container
       with no border. Align to CapGen's pill (999px) + hairline border through
       className + structural selectors. The sliding indicator's 4px inset is tied
       to the host's 4px container padding, so that padding stays untouched and the
       selected-state colour remains host-controlled. */
    .ddi-root .ddi-segmented { border: 0.5px solid var(--ddi-line-soft); border-radius: var(--ddi-radius-pill); }
    .ddi-segmented [role="tab"] { border-radius: var(--ddi-radius-pill); padding: 0 14px; font-size: 12.5px; }
    .ddi-segmented > span[aria-hidden="true"] { border-radius: var(--ddi-radius-pill); }
    .ddi-empty-title { font-size: 13px; font-weight: 500; color: var(--ddi-text-dim); }
    .ddi-empty-hint { font-size: 12px; line-height: 18px; color: var(--ddi-text-mute); max-width: 420px; }
    .ddi-error { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 14px;
      border: 0.5px solid var(--ddi-err); border-radius: var(--ddi-radius-card);
      /* Fill and text were the same token, so the message was invisible. */
      background: color-mix(in srgb, var(--ddi-err) 12%, var(--ddi-card)); }
    .ddi-error-text { font-size: 13px; line-height: 20px; color: var(--ddi-err); }
    .ddi-detail-body { padding: 16px 18px; border: 0.5px solid var(--ddi-line-soft);
      border-radius: var(--ddi-radius-card); background: var(--ddi-card); }
    .ddi-md { font-size: 13px; line-height: 1.7; color: var(--ddi-text); }
    .ddi-md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; padding: 1px 5px; border-radius: 4px; background: var(--ddi-surface-sunken); }
    .ddi-md-link { color: var(--ddi-brand); text-decoration: none; }
    .ddi-md-link:hover { text-decoration: underline; }
    .ddi-section-label { font-size: 12px; font-weight: 600; color: var(--ddi-text-mute); margin-top: 26px;
      padding-bottom: 6px; border-bottom: 0.5px solid var(--ddi-line-soft); }
    .ddi-spinner { font-size: 13px; color: var(--ddi-text-mute); padding: 32px 0; text-align: center; }
  `;function de(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return String(t);const d=s=>String(s).padStart(2,"0");return a.getFullYear()+"-"+d(a.getMonth()+1)+"-"+d(a.getDate())+" "+d(a.getHours())+":"+d(a.getMinutes())}function Dt(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return String(t);const d=s=>String(s).padStart(2,"0");return d(a.getMonth()+1)+"/"+d(a.getDate())+" "+d(a.getHours())+":"+d(a.getMinutes())}function Mt(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return"";const d=new Date;d.setHours(0,0,0,0);const s=new Date(a);s.setHours(0,0,0,0);const r=Math.round((s.getTime()-d.getTime())/864e5);return r===0?i("relToday"):r===1?i("relTomorrow"):r===2?i("relAfterTomorrow"):r>2?i("relDays",{n:r}):r===-1?i("relDaysAgo",{n:1}):r<-1?i("relDaysAgo",{n:Math.abs(r)}):""}function zt(){if(typeof document>"u")return;const t=document.getElementById(lt);if(t){t.textContent!==Pe&&(t.textContent=Pe);return}const a=document.createElement("style");a.id=lt,a.dataset.dtiPage="true",a.textContent=Pe,document.head.appendChild(a)}function ut({size:t}){return e(Rt,{size:t})}const Se=new Map,pe=new Map,He=1,Oe="ddi.page.snapshot.v1",pt=600*1e3,je=200*1024,Ft=/^(?:token|accessToken|refreshToken|secret|password|passwd|apiKey|apikey|authorization|cookie|setCookie|webhook|webhookUrl|prompt|instruction|html|raw|rawHtml|content|body|markdown|text|stack)$/i;let me=0,he=!1,qe=0,Be=0;function fe(){try{if(typeof performance<"u"&&performance&&typeof performance.now=="function")return performance.now()}catch{}return Date.now()}Be=fe();function mt(){qe=fe()}function Te(t){return t==null||t===""?Oe:Oe+":"+String(t)}function Et(t){try{return typeof localStorage<"u"&&localStorage?localStorage.getItem(t):null}catch{return null}}function It(t,a){try{if(typeof localStorage<"u"&&localStorage)return localStorage.setItem(t,a),!0}catch{}return!1}function Lt(t){try{typeof localStorage<"u"&&localStorage&&localStorage.removeItem(t)}catch{}}function We(t,a){if(t==null)return t;if(typeof t=="string")return t.length>2048?t.slice(0,2048)+"\u2026":t;if(typeof t=="number"||typeof t=="boolean")return t;if(!(a>5)){if(Array.isArray(t)){const d=[];for(const s of t.slice(0,120)){const r=We(s,a+1);r!==void 0&&d.push(r)}return d}if(typeof t=="object"){const d={};for(const s of Object.keys(t)){if(Ft.test(s))continue;const r=We(t[s],a+1);r!==void 0&&(d[s]=r)}return d}}}function Ge(t,a){try{const d=Et(Te(t));if(!d)return;const s=JSON.parse(d);if(!s||s.v!==He||typeof s.at!="number")return;const r=a===void 0?Date.now():Number(a);if(!Number.isFinite(r))return;if(r-s.at>pt){Lt(Te(t));return}return s.data}catch{return}}function ht(t,a,d){try{const s=JSON.stringify(a);if(!s||s.length>je)return!1;const r=We(a,0),n={v:He,at:d===void 0?Date.now():Number(d),data:r},c=JSON.stringify(n);return!c||c.length>je?!1:It(Te(t),c)}catch{return!1}}function se(t){const a=String(t||""),d=Se.get(a);if(d)return d;const s=Ge(a);if(s!==void 0){const r={data:s,status:"ready",updatedAt:Date.now(),fromSnapshot:!0};return Se.set(a,r),r}return null}function ft(){Se.clear(),pe.clear()}function _t(){try{if(typeof localStorage<"u"&&localStorage){const t=[];for(let a=0;a<localStorage.length;a+=1){const d=localStorage.key(a);d&&d.indexOf("ddi.")===0&&t.push(d)}t.forEach(a=>localStorage.removeItem(a))}}catch{}try{if(typeof sessionStorage<"u"&&sessionStorage){const t=[];for(let a=0;a<sessionStorage.length;a+=1){const d=sessionStorage.key(a);d&&d.indexOf("ddi.")===0&&t.push(d)}t.forEach(a=>sessionStorage.removeItem(a))}}catch{}ft();try{typeof caches<"u"&&caches&&typeof caches.keys=="function"&&caches.keys().then(t=>t.forEach(a=>{try{caches.delete(a)}catch{}})).catch(()=>{})}catch{}try{const t=new URL(window.location.href);t.searchParams.set("__ddi_reload",String(Date.now())),window.location.replace(t.toString())}catch{try{window.location.reload()}catch{}}}function Ce(t,a){const d=String(t||"");if(pe.has(d))return pe.get(d);const s=fetch(ke+d,{headers:{accept:"application/json"}}).then(async n=>{if(n.status===404){const l=new Error("host_not_ready");throw l.code="host_not_ready",l}const c=await n.json().catch(()=>({}));if(!n.ok)throw new Error(c.reason||c.error||"HTTP "+n.status);return c}).then(n=>(Se.set(d,{data:n,status:"ready",updatedAt:Date.now()}),a!==!1&&ht(d,n),n));pe.set(d,s);const r=()=>{pe.delete(d)};return s.then(r,r),s}function gt(t){return Ge(t)!==void 0}function Re(){if(he)return;const t=Date.now();if(me&&t-me<1e4)return;he=!0,me=t;const a=[];try{gt("/summary")||a.push(Ce("/summary")),gt("/reports?limit=12")||a.push(Ce("/reports?limit=12"))}catch{me=0,he=!1;return}Promise.all(a).then(()=>{he=!1},()=>{me=0,he=!1})}function V(t,a){const d=String(t||""),[s,r]=u.useState(()=>{const n=se(d);return n?{status:"revalidating",data:n.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}});return u.useEffect(()=>{let n=!0;const c=se(d);return r(c?{status:"revalidating",data:c.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}),c&&!c.fromSnapshot&&a===0&&Date.now()-c.updatedAt<1e3?(r({status:"ready",data:c.data,error:"",code:"",fromCache:!0}),()=>{n=!1}):(Ce(d).then(l=>{n&&r({status:"ready",data:l,error:"",code:"",fromCache:!1})}).catch(l=>{if(!n)return;const h=se(d);r({status:"error",data:h?h.data:null,error:l&&l.message?l.message:String(l),code:l&&l.code?l.code:"",fromCache:!!h})}),()=>{n=!1})},[d,a]),s}function Z(t,a){return fetch(ke+t,{method:"POST",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(a||{})}).then(async d=>{const s=await d.json().catch(()=>({}));if(!d.ok)throw new Error(s.message||s.reason||s.error||"HTTP "+d.status);return s})}function ge({label:t,onClick:a,primary:d,busyLabel:s}){const[r,n]=u.useState(!1),[c,l]=u.useState("");return e("span",{className:"ddi-action"},e("button",{className:"ddi-btn"+(d?" ddi-btn-primary":"")+" ddi-btn-sm",type:"button",disabled:r,onClick:async()=>{n(!0),l("");try{await a()}catch(h){l(h.message||String(h))}finally{n(!1)}}},r?s||"\u2026":t),c?e("span",{className:"ddi-action-error"},c):null)}function Ze({message:t,code:a,onRetry:d}){const s=a==="host_not_ready"?i("hostNotReady"):i("loadFailed",{message:t});return e("div",{className:"ddi-banner ddi-banner-err ddi-error-banner",role:"alert"},e("span",{className:"ddi-banner-text"},s),d?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:d},i("retry")):null)}function Ae({state:t,onRetry:a,skeleton:d,children:s}){if(t.status==="loading")return d||e(qt,{rows:3});if(t.status==="error"){if(t.data!=null)return e("div",{className:"ddi-state-with-error"},e(Ze,{message:t.error,code:t.code,onRetry:a}),s(t.data));const r=t.code==="host_not_ready"?i("hostNotReady"):i("loadFailed",{message:t.error});return e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},r),e("button",{className:"ddi-btn",type:"button",onClick:a},i("retry")))}return s(t.data)}function Pt({version:t,onRetry:a}){const d=V("/summary",t),s=d.data&&d.data.health?d.data.health:null,r=d.status==="error"?String(d.error||""):"",[n,c]=u.useState(!1);u.useEffect(()=>{r||c(!1)},[r]);const[l,h]=u.useState(()=>{try{const x=typeof localStorage<"u"?localStorage.getItem("ddi.banners.issues.dismissed"):null,k=x?JSON.parse(x):[];return Array.isArray(k)?k:[]}catch{return[]}}),p=x=>String(x&&x.taskId||"")+"|"+String(x&&x.startedAt||"")+"|"+String(x&&x.status||""),b=[];s&&s.unavailable&&b.push(e("div",{key:"unavailable",className:"ddi-banner ddi-banner-warn"},e("span",{className:"ddi-banner-text"},i("bannerScheduleUnavailable"))));const S=s&&Array.isArray(s.recentIssues)?s.recentIssues:[],f=new Set(l),v=S.filter(x=>!f.has(p(x)));return S.length>0&&v.length>0&&b.push(e("div",{key:"issues",className:"ddi-banner ddi-banner-warn"},e("span",{className:"ddi-banner-text"},i("bannerRecentIssues",{count:S.length})),e("button",{type:"button",className:"ddi-banner-close","aria-label":i("dismissBanner"),title:i("dismissBanner"),onClick:()=>{const x=S.map(p);h(x);try{typeof localStorage<"u"&&localStorage.setItem("ddi.banners.issues.dismissed",JSON.stringify(x))}catch{}}},"\xD7"))),r&&!n&&b.push(e("div",{key:"load",className:"ddi-banner ddi-banner-err"},e("span",{className:"ddi-banner-text"},r),a?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:a},i("retry")):null,e("button",{type:"button",className:"ddi-banner-close","aria-label":i("dismissBanner"),title:i("dismissBanner"),onClick:()=>c(!0)},"\xD7"))),b.length===0?null:e("div",{className:"ddi-banners"},b)}function De({title:t,hint:a,icon:d}){return e("div",{className:"ddi-empty"},d?e("div",{className:"ddi-empty-icon"},d):null,e("div",{className:"ddi-empty-title"},t),a?e("div",{className:"ddi-empty-hint"},a):null)}function xt({label:t,value:a,hint:d,tone:s,size:r,onClick:n}){const c=e("div",{className:"ddi-stat"+(n?" ddi-stat-link":"")},e("div",{className:"ddi-stat-label"},t),e("div",{className:"ddi-stat-value"+(r==="sm"?" ddi-stat-value-sm":"")+(s?" ddi-stat-"+s:"")},String(a)),d?e("div",{className:"ddi-stat-hint"},d):null);return n?e("button",{type:"button",className:"ddi-stat-btn",onClick:n},c):c}function Ht(t){try{const a=typeof document<"u"&&document.getElementById("ddi-anchor-"+t);a&&typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"start"})}catch{}}function Ot(t){const a=Number(t)||0;if(a<=0)return"\u2014";if(a<1e3)return a+"ms";const d=Math.round(a/1e3);return d<60?d+"s":Math.floor(d/60)+"m "+d%60+"s"}function jt(t){return t.kind==="failed"?i("failed"):t.kind==="stale"?i("noticeStale"):t.kind==="never"?i("noticeNever"):t.kind==="paused"?i("paused"):t.kind==="ended"?i("ended"):i("status")}function qt({rows:t}){const a=Number(t)||3,d=[];for(let s=0;s<a;s+=1)d.push(e("div",{key:String(s),className:"ddi-skeleton-row"},e("div",{className:"ddi-skeleton-bar ddi-skeleton-lg"}),e("div",{className:"ddi-skeleton-bar ddi-skeleton-sm"})));return e("div",{className:"ddi-skeleton"},d)}function L({width:t,height:a}){const d={};return t&&(d.width=t),a&&(d.height=a),e("div",{className:"ddi-skel-bar",style:Object.keys(d).length?d:void 0})}function Bt(){const t=[];for(let s=0;s<6;s+=1)t.push(e("div",{key:"stat"+s,className:"ddi-skel-stat"},e(L,{width:"44%"}),e(L,{width:"70%",height:8})));const a=[];for(let s=0;s<4;s+=1)a.push(e("div",{key:"card"+s,className:"ddi-skel-card"},e("div",{className:"ddi-skel-card-head"},e("span",{className:"ddi-skel-chip"}),e(L,{width:"28%",height:8})),e(L,{width:"74%"}),e(L,{width:"94%",height:8})));const d=[];for(let s=0;s<3;s+=1)d.push(e("div",{key:"side"+s,className:"ddi-skel-card"},e(L,{width:"54%"}),e(L,{width:"82%",height:8}),e(L,{width:"66%",height:8})));return e("div",{className:"ddi-skel ddi-board-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-stats"},t),e("div",{className:"ddi-skel-split"},e("div",{className:"ddi-skel-main"},a),e("div",{className:"ddi-skel-side"},d)))}function Wt(){const t=e("div",{className:"ddi-skel-filters"},[0,1,2].map(d=>e("span",{key:"f"+d,className:"ddi-skel-filter"})),e("span",{className:"ddi-skel-search"})),a=[];for(let d=0;d<6;d+=1)a.push(e("div",{key:"row"+d,className:"ddi-skel-trow"},e("span",{className:"ddi-skel-chip"}),e("span",{className:"ddi-skel-chip"}),e(L,{width:"82%"}),e(L,{width:"64%",height:8}),e(L,{width:"58%",height:8}),e("span",{className:"ddi-skel-chip"})));return e("div",{className:"ddi-skel ddi-tasks-skeleton",role:"status","aria-label":i("loading")},t,e("div",{className:"ddi-skel-thead"}),a)}function Gt(){const t=[];for(let a=0;a<5;a+=1)t.push(e("div",{key:"run"+a,className:"ddi-skel-run"},e("div",{className:"ddi-skel-card-head"},e(L,{width:"26%"}),e("span",{className:"ddi-skel-chip"})),e(L,{width:"88%",height:8})));return e("div",{className:"ddi-skel ddi-runs-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-heat"}),t)}function Zt(){const t=[];for(let a=0;a<4;a+=1)t.push(e("div",{key:"report"+a,className:"ddi-skel-card"},e("div",{className:"ddi-skel-card-head"},e("span",{className:"ddi-skel-chip"}),e(L,{width:"22%",height:8})),e(L,{width:"68%",height:12}),e(L,{width:"96%",height:8}),e(L,{width:"84%",height:8})));return e("div",{className:"ddi-skel ddi-reports-skeleton",role:"status","aria-label":i("loading")},t)}function bt(){const t=[];for(let a=0;a<4;a+=1)t.push(e("div",{key:"line"+a,className:"ddi-skel-line-row"},e(L,{width:"18%",height:8}),e(L,{width:a%2===0?"72%":"58%",height:8})));return e("div",{className:"ddi-skel ddi-detail-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-detail-head"},e(L,{width:"16%",height:8}),e(L,{width:"48%",height:16}),e(L,{width:"64%",height:8})),e("div",{className:"ddi-skel-card ddi-skel-body"},t))}function Yt(){const t=[],a=["96%","92%","88%","94%","70%","90%","54%"];for(let d=0;d<a.length;d+=1)t.push(e(L,{key:"p"+d,width:a[d],height:9}));return e("div",{className:"ddi-skel ddi-reportview-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-article"},e(L,{width:"58%",height:18}),e(L,{width:"28%",height:8}),e("div",{className:"ddi-skel-article-body"},t)))}function Vt(t){const a=Date.parse(t&&t.createdAt)||Date.parse(String(t&&t.date||"")+"T08:00:00");if(!Number.isFinite(a))return i("dateAgo",{date:String(t&&t.date||"")});const d=Math.max(0,Math.floor((Date.now()-a)/6e4));return d<1?i("justNow"):d<60?i("minutesAgo",{n:d}):d<1440?i("hoursAgo",{n:Math.floor(d/60)}):d<43200?i("daysAgo",{n:Math.floor(d/1440)}):i("dateAgo",{date:String(t&&t.date||"")})}function Ut({version:t,days:a,onOpen:d,onGotoTasks:s}){const r=a||"0",{state:n,loadMore:c,reload:l}=Tt("/reports?days="+r,t,"reports",20),h=new Date().toISOString().slice(0,10),p=[];if(n.status==="loading")p.push(e(Zt));else if(n.status==="error"&&p.push(e(Ze,{message:n.error,code:n.code,onRetry:l})),n.items.length===0)n.status!=="error"&&p.push(e("div",{className:"ddi-empty"},e("div",{className:"ddi-empty-icon"},"\u25F7"),e("div",{className:"ddi-empty-title"},i("listEmpty")),e("div",{className:"ddi-empty-hint"},i("listHint")),e("div",{className:"ddi-empty-actions"},e("button",{className:"ddi-btn ddi-btn-primary",type:"button",onClick:()=>s&&s()},i("viewTasks")+" \u2192"))));else{const b=(q[K()]||q.zh).briefKind||{},S=n.items.map(f=>{const v=f.category||"daily";return e("button",{key:f.key||f.date,type:"button",className:"ddi-brief-card"+(f.date===h?" ddi-report-today":""),title:f.title||f.date,onClick:()=>d(f.key||f.date)},e("span",{className:"ddi-brief-top"},e(ne,{category:v}),e("span",{className:"ddi-brief-kind"},b[v]||v),e("span",{className:"ddi-cat"},i("scheduled")),e("span",{className:"ddi-brief-spacer"}),e("span",{className:"ddi-brief-time"},Vt(f)),e("span",{className:"ddi-brief-open","aria-hidden":"true"},"\u2197")),e("span",{className:"ddi-brief-title"},f.title||f.date),e("span",{className:"ddi-brief-summary"},f.summary||i("items",{count:f.items})))});p.push(e("div",{className:"ddi-brief-list"},...S)),p.push(e("div",{className:"ddi-pager"},e("span",{className:"ddi-card-meta"},n.items.length+" / "+n.total),n.hasMore?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:c},i("loadMore")):null))}return e("div",{className:"ddi-reports-page"},p)}function Kt({date:t,onBack:a}){const[d,s]=u.useState({status:"loading",html:"",error:""});u.useEffect(()=>{let p=!0;return s({status:"loading",html:"",error:""}),fetch(ke+"/report/html?date="+encodeURIComponent(t),{headers:{accept:"text/html"}}).then(b=>b.ok?b.text():Promise.reject(new Error("HTTP "+b.status))).then(b=>{p&&s({status:"ready",html:b,error:""})}).catch(b=>{p&&s({status:"error",html:"",error:b&&b.message?b.message:String(b)})}),()=>{p=!1}},[t]);const r=d.html,n=d.error,[c,l]=u.useState(""),h=async()=>{l("");try{await Z("/report/open",{date:t})}catch(p){l(p&&p.message?p.message:String(p))}};return e("div",{className:"ddi-report-detail"},e("div",{className:"ddi-report-detail-bar"},e("button",{className:"ddi-btn",type:"button",onClick:a},"\u2190 "+i("back")),e("span",{className:"ddi-detail-spacer","aria-hidden":"true"}),c?e("span",{className:"ddi-action-error"},c):null,e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:h,title:i("openHtml")},i("openHtml"))),n?e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},i("loadFailed",{message:n}))):d.status==="loading"?e(Yt):e("iframe",{className:"ddi-report-frame ddi-report-frame-page",srcDoc:r,title:t}))}function Jt({version:t,inRail:a}){const d=V("/notices",t);if(!d.data)return null;const s=Array.isArray(d.data?.notices)?d.data.notices:[],r=s.slice(0,4),n=s.length-r.length,c=l=>l==="error"?" ddi-pill-err":l==="warn"?" ddi-pill-warn":"";return e("div",{className:a?"ddi-notices ddi-notices-inrail":"ddi-notices"},a?null:e("div",{className:"ddi-section-label"},i("notices")),r.length===0?e("div",{className:"ddi-empty-hint"},i("noticesEmpty")):e("div",{className:"ddi-notice-list"},r.map((l,h)=>e("div",{key:l.kind+"-"+h,className:"ddi-notice-row"},e("span",{className:"ddi-pill"+c(l.level)},jt(l)),e("span",{className:"ddi-notice-title"},l.title),e("span",{className:"ddi-card-meta"},l.detail)))),n>0?e("div",{className:"ddi-empty-hint"},i("noticeMore",{count:n})):null)}function Xt({version:t}){const a=V("/heatmap?year=1",t),d=u.useRef(null),[s,r]=u.useState(null);if(!a.data)return null;const n=Array.isArray(a.data?.cells)?a.data.cells:[];if(n.length===0)return null;const c=a.data?.summary||n.reduce((o,w)=>(o.total+=w.total||0,o.success+=w.success||0,o.failed+=w.failed||0,o),{total:0,success:0,failed:0}),l=o=>o<=0?0:o===1?1:o===2?2:o<=4?3:4,h=o=>"ddi-heat-cell ddi-heat-l"+l(o.total)+(o.failed>0?" ddi-heat-fail":"")+(o.future&&o.total===0?" ddi-heat-future":""),b=(o=>(new Date(o+"T00:00:00").getDay()+6)%7)(n[0].date),S=[];for(let o=0;o<b;o+=1)S.push(null);n.forEach(o=>S.push(o));const f=Math.ceil(S.length/7),v=new Date(n[0].date+"T00:00:00"),x=new Date(v);x.setDate(v.getDate()-b);const k=q[K()].monthsShort||[],N=v.getMonth(),R=[];let z=-1,M=-99;for(let o=0;o<f;o+=1){const w=new Date(x);w.setDate(x.getDate()+o*7);const C=w.getMonth(),I=C!==z;I&&(z=C);const $=o===0&&C!==N,U=o-M>=3,ee=I&&!$&&U;ee&&(M=o),R.push({key:o,label:ee?k[C]||C+1+"\u6708":""})}const F=q[K()].heatWeekdays||["","","","","","",""],B=(()=>{const o=n[0].date,w=n[n.length-1].date,C=I=>I.slice(0,4)+"."+I.slice(5,7);return C(o)+" \u2013 "+C(w)})(),A=q[K()].weekdayShort||[],T=o=>String(o).padStart(2,"0"),E=o=>{const w=new Date(o.date+"T00:00:00"),C=A[w.getDay()]||"";return K()==="zh"?w.getFullYear()+"\u5E74"+(w.getMonth()+1)+"\u6708"+w.getDate()+"\u65E5 "+C:C+" "+w.getFullYear()+"-"+T(w.getMonth()+1)+"-"+T(w.getDate())},_=o=>{if(o.future&&o.total===0)return i("heatFuture");if(o.total===0)return i("heatNoRuns");const w=[o.total+" "+i("totalRuns")];return o.success>0&&w.push(o.success+" "+i("success")),o.failed>0&&w.push(o.failed+" "+i("failed")),w.join(" \xB7 ")},H=(o,w)=>{const C=d.current;if(!C)return;const I=w.currentTarget.getBoundingClientRect(),$=C.getBoundingClientRect(),U=110,ee=Math.min(Math.max(I.left-$.left+I.width/2,U),Math.max(U,$.width-U));r({cell:o,left:ee,top:I.top-$.top-7})},y={gridTemplateColumns:"repeat("+f+", minmax(0, 1fr))"},P=[];R.forEach(o=>{o.label&&P.push(e("span",{key:"m"+o.key,className:"ddi-heat-month",style:{gridColumn:o.key+1}},o.label))});const Y=[];F.forEach((o,w)=>{o&&Y.push(e("span",{key:"w"+w,className:"ddi-heat-weekday",style:{gridRow:w+1}},o))});const D=[];for(let o=0;o<f;o+=1)for(let w=0;w<7;w+=1){const C=S[o*7+w];C&&D.push(e("div",{key:C.date,className:h(C),style:{gridColumn:o+1,gridRow:w+1},onMouseEnter:I=>H(C,I),"aria-label":C.date}))}const j=[];return c.failed>0&&j.push(e("span",{key:"fk",className:"ddi-heat-key"},e("span",{className:"ddi-heat-failbox"}),i("hasFailure"))),j.push(e("span",{key:"ll",className:"ddi-heat-legendlabel"},i("less"))),[0,1,2,3,4].forEach(o=>j.push(e("span",{key:"l"+o,className:"ddi-heat-sample ddi-heat-l"+o}))),j.push(e("span",{key:"lm",className:"ddi-heat-legendlabel"},i("heatMore"))),e("div",{className:"ddi-heat",ref:d},e("div",{className:"ddi-heat-head"},e("div",{className:"ddi-heat-headtit"},e("span",{className:"ddi-heat-title"},i("heatmap")),e("span",{className:"ddi-heat-sub"},i("heatmapYear",{year:(n[0].date||"").slice(0,4)}))),e("div",{className:"ddi-heat-stats"},e("span",{className:"ddi-heat-stat"},e("span",{className:"ddi-heat-dot ddi-heat-dot-ok","aria-hidden":"true"}),e("b",null,String(c.success)),i("success")),e("span",{className:"ddi-heat-stat"},e("span",{className:"ddi-heat-dot ddi-heat-dot-err","aria-hidden":"true"}),e("b",null,String(c.failed)),i("failed")),e("span",{className:"ddi-heat-stat ddi-heat-stat-total"},e("b",null,String(c.total)),i("totalRuns")))),e("div",{className:"ddi-heat-body"},e("div",{className:"ddi-heat-weekdays","aria-hidden":"true"},Y),e("div",{className:"ddi-heat-scroll"},e("div",{className:"ddi-heat-canvas"},e("div",{className:"ddi-heat-months",style:y,"aria-hidden":"true"},P),e("div",{className:"ddi-heat-grid",style:y,role:"img","aria-label":i("heatmap"),onMouseLeave:()=>r(null)},D)))),e("div",{className:"ddi-heat-foot"},e("span",{className:"ddi-heat-range"},B),e("span",{className:"ddi-heat-legend"},j)),s===null?null:e("div",{className:"ddi-heat-tip",role:"tooltip",style:{left:s.left+"px",top:s.top+"px"}},e("span",{className:"ddi-heat-tipdate"},E(s.cell)),e("span",{className:"ddi-heat-tipmeta"},_(s.cell))))}function Qt({health:t,inRail:a}){if(!t||typeof t!="object")return null;const d=t.counts&&typeof t.counts=="object"?t.counts:{},s=Object.keys(d),r=Array.isArray(t.recentIssues)?t.recentIssues:[],n=Array.isArray(t.nextRuns)?t.nextRuns:[],c=q[K()].state||{},l=a?[]:[e("div",{className:"ddi-section-label"},i("runHealth"))];return l.push(e("div",{className:"ddi-health-chips"},s.map(h=>e("span",{key:h,className:"ddi-health-chip"},e("span",{className:"ddi-health-num"},String(d[h])),e("span",{className:"ddi-health-label"},c[h]||h))))),r.length>0&&l.push(e("div",{className:"ddi-health-block"},e("div",{className:"ddi-health-title"},i("recentIssues")),r.map((h,p)=>e("div",{key:String(p),className:"ddi-health-row"},e("span",{className:"ddi-pill ddi-pill-err"},c[h.status]||h.status),e("span",{className:"ddi-health-name"},h.title||h.taskId||"\u2014"),e("span",{className:"ddi-card-meta"},de(h.startedAt)))))),n.length>0&&l.push(e("div",{className:"ddi-health-block"},e("div",{className:"ddi-health-title"},i("nextRuns")),n.map((h,p)=>e("div",{key:String(p),className:"ddi-health-row"},e("span",{className:"ddi-health-name"},h.title||h.id),e("span",{className:"ddi-card-meta"},de(h.nextRunAt)))))),s.length===0&&r.length===0&&l.push(e("div",{className:"ddi-empty-hint"},i("noRunRecord"))),e("div",{className:a?"ddi-health ddi-health-inrail":"ddi-health"},l)}function $t({version:t,days:a,onGotoTasks:d}){const s="/summary"+(a&&a!=="0"?"?days="+a:""),r=V(s,t),n=V("/dedup/stats",t);return e(Ae,{state:r,onRetry:()=>location.reload()},c=>{const l=n.data||{},h=[{label:i("reports"),value:c.reportCount,hint:c.latestReport||"\u2014",jump:"reports"},{label:i("latestItems"),value:c.latestReportItems,hint:i("items",{count:c.latestReportItems}),jump:"reports"},{label:i("taskTotal"),value:c.taskCount,hint:i("enabledTasks")+" "+c.enabledTasks,jump:"tasks"},{label:i("totalRuns"),value:c.runCount,hint:i("success")+" "+c.successCount+" \xB7 "+i("failed")+" "+c.failureCount,jump:"heatmap"},{label:i("totalErrors"),value:c.totalErrors,hint:i("todayReport")+" "+c.todayRuns,tone:c.totalErrors>0?"err":"",jump:"notices"},{label:i("dedupTotal"),value:l.total??"\u2014",hint:l.lastRunId?i("dedupLast")+" "+l.lastRunId:i("dedupEmpty")}];return e("div",{className:"ddi-stats ddi-stats-full"},h.map(p=>e(xt,{key:p.label,label:p.label,value:p.value,hint:p.hint,tone:p.tone,onClick:p.jump==="tasks"&&d?d:()=>Ht(p.jump)})))})}function ei({version:t,days:a,onOpenReport:d,onGotoTasks:s}){return e("div",{className:"ddi-page-body"},e("div",{id:"ddi-anchor-reports"},e(Ut,{version:t,days:a,onOpen:d,onGotoTasks:s})))}function ti(t,a){const[d,s]=u.useState(()=>{try{const n=typeof localStorage<"u"?localStorage.getItem(t):null;return n===null?a:n==="1"}catch{return a}});return[d,n=>{s(n);try{typeof localStorage<"u"&&localStorage.setItem(t,n?"1":"0")}catch{}}]}function ii({version:t,onGotoTasks:a,onGotoRuns:d,collapsed:s,onToggle:r}){const n=V("/summary",t);if(s)return e("button",{className:"ddi-rail-toggle",type:"button",title:i("expandRail"),onClick:r},"\u2039");const c=n.data&&n.data.health?n.data.health:null,l=[e("div",{className:"ddi-rail-head"},e("span",{className:"ddi-section-label"},i("runHealth")),e("button",{className:"ddi-rail-toggle",type:"button",title:i("collapseRail"),onClick:r},"\u203A"))];return c?l.push(e(Qt,{health:c,inRail:!0})):l.push(e("div",{className:"ddi-empty-hint"},i("loading"))),l.push(e("div",{id:"ddi-anchor-notices",className:"ddi-rail-block"},e("div",{className:"ddi-section-label"},i("notices")),e(Jt,{version:t,inRail:!0}))),e("aside",{className:"ddi-rail"},l)}const vt={edit:"M4 20h4l10-10-4-4L4 16v4Zm10-14 2-2 4 4-2 2",pause:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6",play:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9l5 3-5 3V9Z",copy:"M9 9h9v9H9V9ZM6 15V6h9",sync:"M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 4v4h-4M6 20v-4h4",hibernate:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4",trash:"M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"};function ai({name:t}){return e("span",{className:"ddi-menu-icon","aria-hidden":"true"},e("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:vt[t]||vt.edit})))}function di({task:t,onOpen:a,onRefresh:d}){const[s,r]=u.useState(!1),[n,c]=u.useState(""),[l,h]=u.useState(""),p=async(f,v)=>{c(v),r(!1),h("");try{if(f==="open"){a(t),c("");return}if(f==="hibernate"){await Z("/task/hibernate",{id:t.id}),d&&d();return}if(f==="sync"){await Z("/task/sync",{id:t.id}),d&&d();return}await Z("/task/action",{id:t.id,action:f}),d&&d()}catch(x){h(x?.message||i("actionFailed")),c("")}},b=(f,v,x,k)=>e("button",{type:"button",className:"ddi-menu-item"+(k?" "+k:""),onClick:x},e(ai,{name:f}),e("span",null,v)),S=[e("button",{className:"ddi-menu-btn",type:"button",title:i("more"),"aria-haspopup":"menu","aria-expanded":s?"true":"false",onClick:f=>{f.stopPropagation(),r(v=>!v)}},n||"\u22EF")];if(s){const f=[b("edit",i("editTask"),()=>p("open")),b(t.status==="active"?"pause":"play",t.status==="active"?i("pause"):i("resume"),()=>p(t.status==="active"?"pause":"resume")),b("play",i("runNow"),()=>p("run")),b("copy",i("duplicate"),()=>p("duplicate"))];t.origin==="builtin"?(f.push(e("div",{key:"sep",className:"ddi-menu-sep"})),f.push(b("sync",i("syncTemplate"),()=>p("sync"))),f.push(b("hibernate",i("hibernate"),()=>p("hibernate")))):(f.push(e("div",{key:"sep",className:"ddi-menu-sep"})),f.push(b("trash",i("deleteTask"),()=>{typeof window<"u"&&!window.confirm(i("deleteTaskConfirm",{title:t.title||t.id}))||p("delete","\u2026")},"ddi-menu-danger"))),S.push(e("div",{className:"ddi-menu",role:"menu",onClick:v=>v.stopPropagation()},f))}return l&&S.push(e("span",{className:"ddi-action-error"},l)),e("div",{className:"ddi-menu-wrap"},S)}function si({task:t,onOpen:a,picked:d,onPick:s,onRefresh:r}){const n=t.status==="active"?i("enabled"):t.status==="paused"?i("paused"):i("ended"),c=t.status==="active"?" ddi-pill-ok":t.status==="ended"?" ddi-pill-err":"",l=()=>a(t);return e("div",{className:"ddi-task-row"+(d?" ddi-row-picked":"")},e("input",{className:"ddi-pick",type:"checkbox",checked:d===!0,"aria-label":t.title||t.id,onChange:()=>s&&s(),onClick:h=>h.stopPropagation()}),e("div",{className:"ddi-task-iconcell"},e(ne,{category:t.category})),e("div",{className:"ddi-task-titleblock",role:"button",tabIndex:0,onClick:l,onKeyDown:h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),l())}},e("div",{className:"ddi-task-namerow"},e("span",{className:"ddi-card-title"},t.title||t.id),t.category?e("span",{className:"ddi-cat ddi-cat-"+String(t.category)},(q[K()].categories||{})[t.category]||t.category):null,t.origin==="builtin"?e("span",{className:"ddi-tag"},i("builtin")):null),t.description?e("div",{className:"ddi-task-desc"},t.description):null),e("div",{className:"ddi-task-sched"},e("div",{className:"ddi-task-sched-trigger"},t.trigger||"\u2014"),t.timeZone?e("div",{className:"ddi-task-sched-zone"},t.timeZone):null),e("div",{className:"ddi-task-next"},e("div",{className:"ddi-task-next-at"},t.nextRunAt?de(t.nextRunAt):"\u2014"),t.nextRunAt?e("div",{className:"ddi-task-next-rel"},Mt(t.nextRunAt)):null),e("div",{className:"ddi-task-statuscell"},e("span",{className:"ddi-pill"+c},n),e(di,{task:t,onOpen:a,onRefresh:r})))}const Me=[{value:1,label:"\u4E00"},{value:2,label:"\u4E8C"},{value:3,label:"\u4E09"},{value:4,label:"\u56DB"},{value:5,label:"\u4E94"},{value:6,label:"\u516D"},{value:7,label:"\u65E5"}],ri=["Asia/Shanghai","Asia/Hong_Kong","Asia/Tokyo","Asia/Singapore","Europe/London","Europe/Paris","America/New_York","America/Los_Angeles","UTC"];function yt({task:t,onSaved:a}){const s=(t.origin||(t.builtin?"builtin":"custom"))==="builtin",r=q[K()].categories||{},n=t.effectiveLimits||{},[c,l]=u.useState(t.title||""),[h,p]=u.useState(t.description||""),[b,S]=u.useState(At(t.prompt||"")),[f,v]=u.useState(t.category||"daily"),[x,k]=u.useState(t.kind==="weekly"||t.category==="weekly"?"weekly":t.kind==="monthly"||t.category==="monthly"?"monthly":"daily"),[N,R]=u.useState(t.time||"08:00"),[z,M]=u.useState(t.timeZone||"Asia/Shanghai"),[F,B]=u.useState(t.workspace||""),[A,T]=u.useState(t.workspaceTitle||""),[E,_]=u.useState(t.mode||"dsh-dti-intel"),H=V("/workspaces",0),y=V("/modes",0),[P,Y]=u.useState(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),[D,j]=u.useState(()=>({inApp:t.notifications?.inApp!==!1,onFailure:t.notifications?.onFailure!==!1,onSuccess:t.notifications?.onSuccess!==!1,feishu:t.notifications?.feishu!==!1})),[o,w]=u.useState(""),[C,I]=u.useState(""),[$,U]=u.useState(""),ee=async()=>{I("testing"),U("");try{await Z("/feishu/test",{taskId:t.id,dryRun:!1}),I("ok")}catch(m){I("fail"),U(m?.message||String(m))}},be=async m=>{const G={...D,[m]:!D[m]};j(G),w("");try{await Z("/task/notifications",{id:t.id,notifications:G})}catch(J){j(D),w(J?.message||String(J))}},[ze,Ue]=u.useState(n.runTimeoutMinutes??60),[oe,ve]=u.useState(n.idleTimeoutMinutes??5),[Fe,Ke]=u.useState(n.maxSteps??300),[Ee,te]=u.useState(n.maxToolCalls??1200),[ye,le]=u.useState(""),we=u.useRef(null),re=u.useRef({});re.current={title:c,description:h,prompt:b,category:f,freq:x,time:N,timeZone:z,workspace:F,workspaceTitle:A,mode:E,weekdays:P,runTimeout:ze,idleTimeout:oe,maxSteps:Fe,maxToolCalls:Ee};const Je=m=>{Y(G=>G.includes(m)?G.length===1?G:G.filter(J=>J!==m):[...G,m].sort((J,ce)=>J-ce))},Xe=(m=re.current)=>{const{freq:G,time:J,timeZone:ce,weekdays:st}=m,ue=J.length===5?J+":00":J;if(G==="once"){const[vi,yi]=J.split(":"),ie=new Date;ie.setHours(Number(vi)||9,Number(yi)||0,0,0),ie.getTime()<=Date.now()&&ie.setDate(ie.getDate()+1);const Ie=wi=>String(wi).padStart(2,"0");return{kind:"at",at:{date:ie.getFullYear()+"-"+Ie(ie.getMonth()+1)+"-"+Ie(ie.getDate()),time:Ie(ie.getHours())+":"+Ie(ie.getMinutes())+":00",time_zone:ce}}}const rt=ce||"Asia/Shanghai";return G==="weekly"?{kind:"weekly",weekly:{time:ue,time_zone:rt,weekdays:st}}:G==="monthly"?{kind:"cron",cron:{expression:ue.split(":")[1]+" "+ue.split(":")[0]+" 1 * *",time_zone:rt}}:{kind:"daily",daily:{time:ue,time_zone:rt}}},Qe=()=>{const m=re.current;return{id:t.id,title:m.title.trim(),prompt:m.prompt.trim(),description:m.description.trim(),kind:m.freq,category:m.category,timeZone:m.timeZone,workspace:m.workspace,workspaceTitle:m.workspaceTitle,mode:m.mode,timing:Xe(m),limits:{runTimeoutMinutes:Number(m.runTimeout),idleTimeoutMinutes:Number(m.idleTimeout),maxSteps:Number(m.maxSteps),maxToolCalls:Number(m.maxToolCalls)},...t.updatedAt?{expectedUpdatedAt:t.updatedAt}:{}}},$e=()=>re.current.title.trim().length>0&&re.current.prompt.trim().length>0,et=()=>{if(!$e()){le("invalid");return}le("pending"),Z("/task/save",Qe()).then(()=>{le("saved"),a&&a()}).catch(()=>le(""))},X=()=>{we.current&&clearTimeout(we.current),we.current=setTimeout(et,600)},tt=()=>{const G=[[i("runTimeout"),ze,Ue],[i("idleTimeout"),oe,ve],[i("maxSteps"),Fe,Ke],[i("maxToolCalls"),Ee,te]].map(([J,ce,st])=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},J),e("input",{className:"ddi-input",type:"number",value:ce,onChange:ue=>{st(ue.target.value),X()}})));return e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},i("advanced")),e("div",{className:"ddi-limit-grid"},G))},it=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("taskTitle"),e("span",{className:"ddi-count"},String(c.length)+"/120")),e("input",{className:"ddi-input",value:c,maxLength:120,onChange:m=>{l(m.target.value),X()}}),s?e("span",{className:"ddi-field-note"},i("builtinNote")):null),at=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("categoryField")),s?e("select",{className:"ddi-select ddi-select-block",value:f,disabled:!0},e("option",{value:f},r[f]||f)):e("select",{className:"ddi-select ddi-select-block",value:f,onChange:m=>{v(m.target.value),X()}},Object.keys(r).map(m=>e("option",{key:m,value:m},r[m])))),g=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("taskDescription"),e("span",{className:"ddi-count"},String(h.length)+"/500")),e("textarea",{className:"ddi-textarea ddi-textarea-sm",rows:1,value:h,placeholder:i("descriptionPlaceholder"),maxLength:500,onChange:m=>{p(m.target.value),X()}})),O=e("label",{className:"ddi-field ddi-field-grow"},e("span",{className:"ddi-field-label"},i("taskPrompt")),e("textarea",{className:"ddi-textarea",rows:9,value:b,onChange:m=>{S(m.target.value),X()}})),ae=(H.data&&Array.isArray(H.data.workspaces)?H.data.workspaces:[]).slice();F&&!ae.some(m=>String(m.id)===String(F))&&ae.push({id:F,title:A||F,path:""});const dt=(y.data&&Array.isArray(y.data.modes)?y.data.modes:[]).slice();!dt.some(m=>String(m.id)===String(E))&&E&&dt.push({id:E,title:E});const gi=e("div",{className:"ddi-field-row"},e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("workspace")),e("select",{className:"ddi-select ddi-select-block",value:F,onChange:m=>{const G=ae.find(J=>String(J.id)===m.target.value);B(m.target.value),T(G?.title||""),X()}},e("option",{value:""},i("followDefault")),ae.map(m=>e("option",{key:String(m.id),value:String(m.id)},m.title||m.path||String(m.id))))),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("mode")),e("select",{className:"ddi-select ddi-select-block",value:E,onChange:m=>{_(m.target.value),X()}},dt.map(m=>e("option",{key:String(m.id),value:String(m.id)},m.title||String(m.id)))))),xi=e("div",{className:"ddi-form-card"},e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("trigger")),e("div",{className:"ddi-trigger-cols"},e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("freqLabel")),e("select",{className:"ddi-select",value:x,onChange:m=>{k(m.target.value),X()}},e("option",{value:"daily"},i("freqDaily")),e("option",{value:"weekly"},i("freqWeekly")),e("option",{value:"monthly"},i("freqMonthly")),e("option",{value:"once"},i("freqOnce")))),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("timeLabel")),e("input",{className:"ddi-input ddi-input-time",type:"time",value:N,onChange:m=>{R(m.target.value),X()}})),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("timeZone")),e("select",{className:"ddi-select",value:z,onChange:m=>{M(m.target.value),X()}},ri.map(m=>e("option",{key:m,value:m},m))))),x==="weekly"?e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("weekdays")),e("div",{className:"ddi-days"},Me.map(m=>e("button",{key:m.value,type:"button",className:"ddi-day"+(P.includes(m.value)?" ddi-day-on":""),onClick:()=>{Je(m.value),X()}},m.label)))):null)),bi=[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")],["feishu",i("notifyFeishu")]].map(([m,G])=>e("button",{key:m,type:"button",role:"switch","aria-checked":D[m]?"true":"false",className:"ddi-notify-row",onClick:()=>be(m)},e("span",{className:"ddi-notify-label"},G),e("span",{className:"ddi-switch-track"+(D[m]?" ddi-switch-on":"")},e("span",{className:"ddi-switch-knob"}))));return e("div",{className:"ddi-form"},e("div",{className:"ddi-form-grid"},e("div",{className:"ddi-form-headrow"},it,at),e("div",{className:"ddi-form-span"},g),e("div",{className:"ddi-form-split"},O,e("div",{className:"ddi-form-side"},gi,xi)),e("div",{className:"ddi-form-span"},tt())),e("div",{className:"ddi-form-section"},e("div",{className:"ddi-section-label"},i("notifySection")),bi,D.feishu?e("div",{className:"ddi-form-note"},i("notifyFeishuHint")):null,e("div",{className:"ddi-form-actions"},e("button",{className:"ddi-btn ddi-btn-sm",type:"button",disabled:C==="testing",onClick:ee},i(C==="testing"?"testing":"testFeishu")),C==="ok"?e("span",{className:"ddi-form-ok"},i("feishuOk")):null,C==="fail"?e("span",{className:"ddi-action-error"},$):null),o?e("span",{className:"ddi-action-error"},o):null),e("div",{className:"ddi-form-foot"},e("span",{className:"ddi-card-meta"},i("autosaveHint")),ye==="pending"?e("span",{className:"ddi-card-meta"},i("autosavePending")):null,ye==="saved"?e("span",{className:"ddi-form-ok"},i("autosaveSaved")):null,ye==="invalid"?e("span",{className:"ddi-action-error"},i("autosaveInvalid")):null))}function wt(t){const a=String(t&&(t.kind||t.cadence)||"daily");if(a==="weekly"){const s=(Array.isArray(t.weekdays)?t.weekdays.map(Number).filter(r=>r>=1&&r<=7).sort((r,n)=>r-n):[]).map(r=>(Me.find(n=>n.value===r)||{}).label||"").filter(Boolean).join("\u3001");return s?"\u6BCF\u5468"+s:"\u6BCF\u5468"}return a==="monthly"||a==="cron"?"\u6BCF\u6708":a==="once"||a==="at"?"\u5355\u6B21":"\u6BCF\u5929"}function ni(t){const a=String(t||"").toLowerCase(),d=["success","passed","ok","done"].includes(a)?"succeeded":["error","errored"].includes(a)?"failed":["timeout"].includes(a)?"timed_out":["cancelled"].includes(a)?"canceled":a;return d==="succeeded"?{value:i("success"),tone:"ok"}:["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(d)?{value:i("failed"),tone:"err"}:d?{value:(q[K()].state||{})[d]||d,tone:""}:{value:i("notRunYet"),tone:""}}function kt({stats:t,runs:a,runsLabel:d,emptyRunsLabel:s,onOpenRuns:r,onOpenSession:n,onCancelRun:c,exec:l,tech:h}){return e("div",{className:"ddi-overview"},e("div",{className:"ddi-stats"},(t||[]).map((p,b)=>e(xt,{key:String(b),label:p.label,value:p.value,hint:p.hint,tone:p.tone,size:p.size}))),e("div",{className:"ddi-panel"},e("div",{className:"ddi-panel-head"},e("div",{className:"ddi-panel-title"},d),r?e("button",{type:"button",className:"ddi-linkbtn",onClick:r},i("fullRecord")+" \u203A"):null),Array.isArray(a)&&a.length>0?e("div",{className:"ddi-page-body ddi-recent-runs"},a.map((p,b)=>e(Ye,{key:String(p.runId||p.sessionId||b),run:p,onCancel:c,onOpenSession:n}))):e("div",{className:"ddi-panel-empty"},s)),e("div",{className:"ddi-panel"},e("div",{className:"ddi-panel-title"},i("execEnv")),e("div",{className:"ddi-env-grid"},(l||[]).map((p,b)=>e("div",{key:String(b),className:"ddi-env-item"},e("div",{className:"ddi-env-label"},p.label),e("div",{className:"ddi-env-value"},p.value||"\u2014")))),Array.isArray(h)&&h.length>0?e("div",{className:"ddi-tech-block"},e("div",{className:"ddi-panel-divider"}),e("div",{className:"ddi-panel-subtitle"},i("techInfo")),h.map((p,b)=>e("div",{key:String(b),className:"ddi-kv"},e("span",{className:"ddi-k"},p.label),e("span",{className:"ddi-v"},p.value||"\u2014")))):null))}function Nt({task:t,onBack:a,version:d,onChanged:s,onOpenSession:r}){const[n,c]=u.useState("overview"),l=V("/runs?taskId="+encodeURIComponent(t.id),d),h=V("/notices",d),p=V("/modes",0),b=[{value:"overview",label:i("overview")},{value:"config",label:i("config")},{value:"runs",label:i("runs")},{value:"notices",label:i("notices")}];let S;if(n==="config")S=e(yt,{task:t,onSaved:s});else if(n==="notices")S=e(Ae,{state:h,onRetry:()=>location.reload(),skeleton:e(bt)},f=>{const x=(Array.isArray(f.notices)?f.notices:[]).filter(N=>String(N.taskId||"")===String(t.id||""));if(x.length===0)return e(De,{title:i("noticesEmpty")});const k=N=>N==="error"?" ddi-pill-err":N==="warn"?" ddi-pill-warn":"";return e("div",{className:"ddi-detail-pane"},x.map((N,R)=>e("div",{key:String(R),className:"ddi-notice-row"},e("span",{className:"ddi-pill"+k(N.level)},N.level),e("span",{className:"ddi-notice-title"},N.title),e("span",{className:"ddi-card-meta"},N.detail))))});else if(n==="runs")S=e(Ae,{state:l,onRetry:()=>location.reload(),skeleton:e(bt)},f=>{const v=Array.isArray(f.runs)?f.runs:[];return v.length===0?e(De,{title:i("noRunRecord")}):e("div",{className:"ddi-run-flat"},v.map((x,k)=>e(Ye,{key:String(x.runId||x.sessionId||k),run:x,onCancel:s,onOpenSession:r})))});else{const f=l.data&&Array.isArray(l.data.runs)?l.data.runs:[],v=(q[K()].categories||{})[t.category]||t.category||"\u2014",x=t.origin==="builtin"?i("originBuiltin"):t.origin==="custom"?i("originCustom"):"\u2014",k=(p.data&&Array.isArray(p.data.modes)?p.data.modes:[]).find(F=>String(F.id)===String(t.mode)),N=k?String(k.title||k.id):t.mode||i("autoMode"),R=t.status==="active"?i("enabled"):t.status==="ended"?i("ended"):i("paused"),z=t.status==="active"?t.nextRunAt?de(t.nextRunAt):i("notRunYet"):t.status==="paused"?i("paused"):i("noRunHint"),M=ni(t.lastDeliveryStatus||(t.lastDelivery?t.lastDelivery.status:""));S=e(kt,{stats:[{label:i("status"),value:R,hint:x,size:"sm"},{label:i("nextRun"),value:z,hint:t.status==="active"?"":i("noAutoRun"),size:"sm"},{label:i("lastResult"),value:M.value,tone:M.tone,hint:t.lastDelivery?de(t.lastDelivery.deliveredAt):i("resultAfterRun"),size:"sm"},{label:i("schedule"),value:wt(t),hint:[t.time,t.timeZone].filter(Boolean).join(" \xB7 "),size:"sm"}],runs:f.slice(0,3),runsLabel:i("recentRuns",{count:3}),emptyRunsLabel:i("noRunRecord"),onOpenRuns:()=>c("runs"),onOpenSession:r,onCancelRun:s,exec:[{label:i("runMode"),value:N},{label:i("workspace"),value:t.workspaceTitle||t.workspace||i("followDefault")},{label:i("category"),value:v}],tech:[{label:i("taskId"),value:t.id},{label:i("origin"),value:x},t.sourceBuiltinId?{label:i("templateId"),value:t.sourceBuiltinId}:null,{label:i("createdAtLabel"),value:t.createdAt?de(t.createdAt):""},{label:i("updatedAtLabel"),value:t.updatedAt?de(t.updatedAt):""}].filter(Boolean)})}return e("div",{className:"ddi-detail"},e("div",null,e("button",{className:"ddi-btn",type:"button",onClick:a},"\u2190 "+i("back"))),e("div",{className:"ddi-detail-head"},e("div",{className:"ddi-detail-titlerow"},e("div",{className:"ddi-detail-identity"},e(ne,{category:t.category,size:"lg"}),e("div",{className:"ddi-detail-heading"},e("div",{className:"ddi-detail-namerow"},e("h2",{className:"ddi-detail-title"},t.title||t.id),e("span",{className:"ddi-pill "+(t.status==="active"?"ddi-pill-ok":t.status==="ended"?"ddi-pill-err":"ddi-pill-warn")},t.status==="active"?i("enabled"):t.status==="ended"?i("ended"):i("paused"))),t.description?e("div",{className:"ddi-detail-sub"},t.description):null)),e("div",{className:"ddi-row-gap"},e(ge,{label:i("runNow"),primary:!0,busyLabel:i("running"),onClick:async()=>{await Z("/task/action",{id:t.id,action:"run"}),s&&s()}}),e(ge,{label:t.status==="active"?i("pause"):i("resume"),onClick:async()=>{await Z("/task/action",{id:t.id,action:t.status==="active"?"pause":"resume"}),s&&s()}}),t.origin==="builtin"?e(ge,{label:i("copyMine"),onClick:async()=>{await Z("/task/copy",{id:t.id}),a&&a(),s&&s()}}):null,t.origin==="builtin"?e(ge,{label:i("hibernate"),onClick:async()=>{await Z("/task/hibernate",{id:t.id}),a&&a(),s&&s()}}):null,t.origin==="builtin"?null:e(ge,{label:i("delete"),busyLabel:i("deleting"),onClick:async()=>{typeof window<"u"&&!window.confirm(i("deleteConfirm",{title:t.title||t.id}))||(await Z("/task/action",{id:t.id,action:"delete"}),a&&a(),s&&s())}}))),e("div",{className:"ddi-card-meta"},t.trigger||"")),e(Le,{id:"ddi-task-panes",value:n,options:b,label:i("overview"),disabled:!1,className:"ddi-segmented",onChange:c}),S)}function St({version:t,onRefresh:a,onOpenSession:d}){const s=V("/tasks",t),[r,n]=u.useState(null),[c,l]=u.useState(null),[h,p]=u.useState("all"),[b,S]=u.useState(""),[f,v]=u.useState("recent"),[x,k]=u.useState(()=>new Set),[N,R]=u.useState(""),z=A=>k(T=>{const E=new Set(T);return E.has(A)?E.delete(A):E.add(A),E}),M=async A=>{const T=A.status==="active"?"pause":"resume";await Z("/task/action",{id:A.id,action:T}),a&&a()};if(r)return e(Nt,{task:r,version:t,onBack:()=>n(null),onChanged:a,onOpenSession:d});if(c)return e(ui,{template:c,onBack:()=>l(null),onAdded:a});const F=q[K()].categories||{},B=[e(Ae,{state:s,onRetry:()=>location.reload(),skeleton:e(Wt)},A=>{if(A&&A.unavailable)return e(De,{title:i("scheduleUnavailable")});const T=Array.isArray(A.tasks)?A.tasks:[],E=T.filter(o=>o.running),_=[];if(E.length>0&&_.push(e("div",{className:"ddi-running-bar"},e("span",{className:"ddi-live-dot"}),i("runningNow")+" "+E.length+" \xB7 "+E.map(o=>o.title||o.id).join("\u3001"))),T.length===0)return _.push(e("div",{className:"ddi-empty"},e("div",{className:"ddi-empty-icon"},"\u2630"),e("div",{className:"ddi-empty-title"},i("tasksEmpty")),e("div",{className:"ddi-empty-hint"},i("tasksHint")),e("div",{className:"ddi-empty-actions"},e("span",{className:"ddi-card-meta"},i("tasksFromTemplateOnly"))))),e("div",{className:"ddi-page-body"},_);const H={all:T.length};for(const o of T){const w=o.category||"daily";H[w]=(H[w]||0)+1}const y=["all",...Object.keys(F)],P=String(b||"").trim().toLowerCase(),D=[...T.filter(o=>h!=="all"&&(o.category||"daily")!==h?!1:P?[o.title,o.description,o.instruction].some(w=>String(w||"").toLowerCase().includes(P)):!0)];f==="title"?D.sort((o,w)=>String(o.title||"").localeCompare(String(w.title||""),"zh-Hans-CN")):f==="status"?D.sort((o,w)=>String(o.status||"").localeCompare(String(w.status||""))):D.sort((o,w)=>String(w.lastDelivery?.deliveredAt||"").localeCompare(String(o.lastDelivery?.deliveredAt||"")));const j=D;if(x.size>0){const o=async w=>{const C=[...x],I=[];for(const $ of C)try{await Z("/task/action",{id:$,action:w})}catch(U){I.push(String(U?.message||U))}if(I.length>0){R(i("bulkFailed",{count:I.length,total:C.length,reason:I[0]})),k(new Set(C.slice(0,0))),a&&a();return}R(""),k(new Set),a&&a()};_.push(e("div",{className:"ddi-bulk-bar"},e("span",{className:"ddi-card-meta"},i("pickedCount",{count:x.size})),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>o("pause")},i("pause")),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>o("resume")},i("resume")),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>{k(new Set),R("")}},i("clearPicked")))),N&&_.push(e("div",{className:"ddi-banner ddi-banner-err"},e("span",{className:"ddi-banner-text"},N)))}if(_.push(e("div",{className:"ddi-task-filters"},e("div",{className:"ddi-filter-row"},e("span",{className:"ddi-card-meta"},i("sortBy")),[["recent",i("sortRecent")],["title",i("sortTitle")],["status",i("sortStatus")]].map(([o,w])=>e("button",{key:o,type:"button",className:"ddi-filter"+(f===o?" ddi-filter-on":""),onClick:()=>v(o)},w))),e("div",{className:"ddi-type-filter-wrap"},e("select",{className:"ddi-type-filter",value:h,"aria-label":i("filterLabel"),onChange:o=>p(o.target.value)},y.map(o=>e("option",{key:o,value:o},(o==="all"?i("filterAll"):F[o]||o)+" "+(H[o]||0)))),e("svg",{className:"ddi-type-filter-chev",viewBox:"0 0 24 24",width:12,height:12,fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","aria-hidden":"true"},e("path",{d:"m6 9 6 6 6-6"}))),e("label",{className:"ddi-search"},e("svg",{viewBox:"0 0 24 24",width:13,height:13,fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","aria-hidden":"true"},e("circle",{cx:11,cy:11,r:7}),e("path",{d:"m20 20-3.5-3.5"})),e("input",{type:"search",value:b,placeholder:i("searchPlaceholder"),"aria-label":i("searchPlaceholder"),onChange:o=>S(o.target.value)})))),j.length===0)_.push(e("div",{className:"ddi-empty-hint"},i("noMatch"),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>{p("all"),S("")}},i("clearFilter"))));else{const o=(C,I)=>e("button",{className:"ddi-th"+(f===I?" ddi-th-on":""),type:"button",onClick:()=>v(I),"aria-label":i("sortBy")+": "+C},C),w=[e("div",{className:"ddi-table-head"},e("span",null,""),e("span",null,""),e("span",null,o(i("taskCol"),"title")),e("span",null,i("scheduleCol")),e("span",null,i("nextRunCol")),e("span",null,o(i("status"),"status")))];for(const C of j)w.push(e(si,{key:C.id||C.title,task:C,onOpen:n,onToggle:M,picked:x.has(C.id),onPick:()=>z(C.id),onRefresh:a}));_.push(e("div",{className:"ddi-table"},w))}return e("div",{className:"ddi-page-body"},_)}),e("div",{id:"ddi-anchor-templates"},e(pi,{version:t,onRefresh:a,onOpen:l}))];return e("div",{className:"ddi-tasks-page"},B)}function oi({item:t}){const[a,d]=u.useState(!1),s=String(t.message||""),r=s.length>160||s.includes(`
`);return e("div",{className:"ddi-run-error","data-severity":t.severity||"error"},e("span",{className:"ddi-run-errordot","aria-hidden":"true"}),e("span",{className:"ddi-run-errorbody"},e("span",{className:"ddi-run-errorhead"},t.tool?e("span",{className:"ddi-run-errortool"},t.tool):null,t.call?e("span",{className:"ddi-run-errorcall",title:t.call},t.call):null),e("span",{className:"ddi-run-errormessage"+(r&&!a?" ddi-clamped":""),onClick:r?()=>d(n=>!n):void 0,title:r?i(a?"collapseError":"expandError"):void 0},s),r?e("button",{className:"ddi-run-errormore",type:"button",onClick:()=>d(n=>!n)},i(a?"collapseError":"expandError")):null),t.code?e("code",{className:"ddi-run-errorcode",title:t.code},t.code):null)}function Ye({run:t,onCancel:a,onOpenSession:d}){const[s,r]=u.useState(!1),[n,c]=u.useState(!1),[l,h]=u.useState(""),p=String(t.status||"").toLowerCase(),b=["success","passed","ok","done"].includes(p)?"succeeded":["error","errored"].includes(p)?"failed":["timeout"].includes(p)?"timed_out":["cancelled"].includes(p)?"canceled":p,S=(q[K()].state||{})[b]||b,f=["running","starting","queued"].includes(b),v=["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(b),x=T=>{T&&T.stopPropagation(),r(E=>!E)},k=async()=>{c(!0),h("");try{await Z("/run/cancel",{sessionId:t.sessionId}),a&&a()}catch(T){h(T.message||i("cancelFailed"))}finally{c(!1)}},N=Array.isArray(t.errors)?t.errors.filter(T=>T&&T.message):[],R=Math.max(Number(t.errorCount)||0,N.length),z=N.length>0?N:R>0?[{severity:"error",message:t.message||S,code:""}]:[],M=String(t.trigger||""),F=/手动|manual/i.test(M)?i("triggerManual"):M?i("triggerScheduled"):"",B=R>0?e("button",{type:"button",className:"ddi-run-errorbadge","data-tone":v?"error":"warn","aria-expanded":s?"true":"false",title:i(s?"hideErrorDetails":"showErrorDetails"),onClick:x},e("span",{"aria-hidden":"true"},"\u26A0"),i("errors",{count:R}),e("span",{className:"ddi-run-errorchev","aria-hidden":"true"},s?"\u25BE":"\u25B8")):null,A=f&&t.sessionId?e("button",{className:"ddi-btn ddi-btn-sm ddi-btn-danger",type:"button",disabled:n,onClick:T=>{T.stopPropagation(),!(typeof window<"u"&&!window.confirm(i("cancelConfirm")))&&k()}},n?"\u2026":i("runCancel")):t.sessionId&&d?e("button",{className:"ddi-btn ddi-btn-primary ddi-btn-sm",type:"button",onClick:T=>{T.stopPropagation(),d(t.sessionId)}},"\u2197 "+i("openSession")):null;return e("div",{className:"ddi-card ddi-run-row"},e("div",{className:"ddi-run-summary"},e("div",{className:"ddi-run-main"},e("div",{className:"ddi-run-titleline"},e("span",{className:"ddi-card-title"},t.title||t.taskId||"\u2014"),e("span",{className:"ddi-run-status","data-status":b},e("span",{className:"ddi-run-statusdot","aria-hidden":"true"}),S)),e("div",{className:"ddi-run-metaline"},e("span",{className:"ddi-run-meta"},Dt(t.startedAt)+(F?" \xB7 "+F:"")),e("span",{className:"ddi-run-meta"},i("duration")+" "+Ot(t.durationMs)),e("span",{className:"ddi-run-meta"},i("steps")+" "+(t.steps||0)+" \xB7 "+i("toolCalls")+" "+(t.toolCalls||0)),B)),e("div",{className:"ddi-run-headactions"},A)),s&&z.length>0?e("div",{className:"ddi-run-errors",role:"region","aria-label":i("errorDetailsLabel")},z.map((T,E)=>e(oi,{key:String(E),item:T}))):null,l?e("div",{className:"ddi-action-error"},l):null)}function xe(t,a){return{status:"ready",items:Array.isArray(t&&t[a])?t[a]:[],total:Number(t&&t.total)||0,hasMore:!!(t&&t.hasMore===!0),error:"",code:"",counts:t&&t.counts&&typeof t.counts=="object"?t.counts:null,fromCache:!1}}const Ve={status:"loading",items:[],total:0,hasMore:!1,error:"",code:"",counts:null,fromCache:!1};function Tt(t,a,d,s){const r=Number(s)||40,n=t+"&offset=0&limit="+r,[c,l]=u.useState(()=>{const f=se(n);return f?{...xe(f.data,d),status:"revalidating",fromCache:!0}:Ve}),h=u.useRef(0),p=u.useCallback((f,v)=>{const x=t+"&offset="+f+"&limit="+r,k=v?null:se(x);if(!v&&k?l({...xe(k.data,d),status:"revalidating",fromCache:!0}):v||l(Ve),k&&!k.fromSnapshot&&a===0&&Date.now()-k.updatedAt<1e3){const N=xe(k.data,d);l({...N,fromCache:!0}),h.current=N.items.length;return}Ce(x,f===0).then(N=>{const R=xe(N,d);l(z=>({...R,items:v?z.items.concat(R.items):R.items})),h.current=f+R.items.length}).catch(N=>{const R=N&&N.message?N.message:String(N),z=N&&N.code?N.code:"",M=se(x);l(F=>v&&F.items.length>0?{...F,status:"error",error:R,code:z}:M?{...xe(M.data,d),status:"error",error:R,code:z,fromCache:!0}:{...Ve,status:"error",error:R,code:z})})},[t,d,r,a]);return u.useEffect(()=>{h.current=0,p(0,!1)},[p,a]),{state:c,loadMore:()=>p(h.current,!0),reload:()=>p(0,!1)}}function li({version:t,heatmap:a,pickedDay:d,onOpenSession:s}){const[r,n]=u.useState("all"),c="/runs?state="+r,{state:l,loadMore:h,reload:p}=Tt(c,t,"runs",40),b=l.items.some(x=>["running","starting","queued"].includes(String(x.status||"").toLowerCase()));u.useEffect(()=>{if(!b)return;const x=setInterval(()=>p&&p(),5e3);return()=>clearInterval(x)},[b,p]);const S=l.counts||{all:l.total||0,active:0,succeeded:0,failed:0},f=[["all",i("runFilterAll"),S.all],["active",i("runFilterActive"),S.active],["succeeded",i("runFilterSucceeded"),S.succeeded],["failed",i("runFilterFailed"),S.failed]],v=[];if(a&&v.push(a),v.push(e("div",{className:"ddi-runs-head"},e("div",{className:"ddi-runs-headtext"},e("h2",{className:"ddi-runs-title"},i("runsTitle")),e("span",{className:"ddi-runs-hint"},i("runsHint"))),e("div",{className:"ddi-run-filters",role:"group","aria-label":i("runFilterLabel")},f.map(([x,k,N])=>e("button",{key:x,type:"button",className:"ddi-run-filter","aria-pressed":r===x?"true":"false",onClick:()=>n(x)},e("span",{className:"ddi-run-filterlabel"},k),N>0?e("span",{className:"ddi-run-filtercount"},String(N)):null))))),l.status==="loading")v.push(e(Gt));else if(l.status==="error"&&v.push(e(Ze,{message:l.error,code:l.code,onRetry:p})),l.items.length===0)l.status!=="error"&&v.push(e(De,{title:i("noRunRecord"),hint:i("logsHint")}));else{const x=l.items.map((k,N)=>e(Ye,{key:String(k.runId||k.sessionId||N),run:k,onCancel:p,onOpenSession:s}));v.push(e("div",{className:"ddi-run-flat"},x)),v.push(e("div",{className:"ddi-pager"},e("span",{className:"ddi-card-meta"},l.items.length+" / "+l.total),l.hasMore?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:h},i("loadMore")):null))}return e("div",{className:"ddi-runs-page"},v)}function ci({open:t,onClose:a,onCreated:d}){const[s,r]=u.useState(""),[n,c]=u.useState(""),[l,h]=u.useState(""),[p,b]=u.useState("daily"),[S,f]=u.useState("09:00"),[v,x]=u.useState([1]),[k,N]=u.useState("research"),[R,z]=u.useState({inApp:!0,onFailure:!0,onSuccess:!0}),[M,F]=u.useState(!1),[B,A]=u.useState(""),T=q[K()].categories||{};if(u.useEffect(()=>{t&&(r(i("newTaskDefaultTitle")),c(""),h(""),b("daily"),f("09:00"),x([1]),N("research"),z({inApp:!0,onFailure:!0,onSuccess:!0}),F(!1),A(""))},[t]),!t)return null;const E=y=>x(P=>P.includes(y)?P.length===1?P:P.filter(Y=>Y!==y):[...P,y].sort((Y,D)=>Y-D)),_=async()=>{if(!s.trim()){A(i("titleRequired"));return}if(!l.trim()){A(i("instructionRequired"));return}F(!0),A("");try{const y=await Z("/task/create",{title:s.trim(),description:n.trim(),instruction:l.trim(),category:k,trigger:{cadence:p,time:S,timeZone:"Asia/Shanghai",...p==="weekly"?{weekdays:v}:{}},notifications:R});d&&d(y.task||y.result||null)}catch(y){A(y.message||i("createFailed"))}finally{F(!1)}},H=(y,P)=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},y),P);return e("div",{className:"ddi-modal-backdrop",onMouseDown:y=>{!M&&y.target===y.currentTarget&&a()}},e("div",{className:"ddi-modal ddi-modal-new",role:"dialog","aria-modal":"true","aria-label":i("newTaskTitle")},e("div",{className:"ddi-modal-head"},e("h2",{className:"ddi-detail-title"},i("newTaskTitle")),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:a,"aria-label":i("cancel")},"\xD7")),e("div",{className:"ddi-modal-headline"},e(ne,{category:k,size:"lg"}),e("input",{className:"ddi-input ddi-modal-title",value:s,maxLength:120,placeholder:i("titlePlaceholder"),"aria-label":i("taskTitle"),onChange:y=>r(y.target.value)})),H(i("descriptionField"),e("input",{className:"ddi-input",value:n,maxLength:100,placeholder:i("descriptionPlaceholder"),onChange:y=>c(y.target.value)})),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},i("trigger")),e("div",{className:"ddi-form-row2"},e("select",{className:"ddi-select",value:p,onChange:y=>b(y.target.value)},e("option",{value:"daily"},i("freqDaily")),e("option",{value:"weekly"},i("freqWeekly")),e("option",{value:"monthly"},i("freqMonthly"))),e("input",{className:"ddi-input ddi-input-time",type:"time",value:S,onChange:y=>f(y.target.value)}),e("span",{className:"ddi-static ddi-static-control"},"Asia/Shanghai")),p==="weekly"?e("div",{className:"ddi-days"},Me.map(y=>e("button",{key:y.value,type:"button",className:"ddi-day"+(v.includes(y.value)?" ddi-day-on":""),onClick:()=>E(y.value)},y.label))):null),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},i("instructionField")),e("textarea",{className:"ddi-textarea",rows:7,value:l,maxLength:1e3,placeholder:i("instructionPlaceholder"),onChange:y=>h(y.target.value)}),e("div",{className:"ddi-prompt-toolbar"},e("span",null,i("workspace")+"\uFF1A"+i("followDefault")),e("span",null,i("categoryField")+"\uFF1A"),e("select",{className:"ddi-select",value:k,onChange:y=>N(y.target.value)},Object.keys(T).map(y=>e("option",{key:y,value:y},T[y]))),e("span",{className:"ddi-pill"},"\u2726 "+i("autoMode")))),e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},i("advanced")),e("p",{className:"ddi-empty-hint"},i("tasksHint"))),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},i("notifySection")),[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")]].map(([y,P])=>e("button",{key:y,type:"button",role:"switch","aria-checked":R[y]?"true":"false",className:"ddi-notify-row",onClick:()=>z(Y=>({...Y,[y]:!Y[y]}))},e("span",{className:"ddi-notify-label"},P),e("span",{className:"ddi-switch-track"+(R[y]?" ddi-switch-on":"")},e("span",{className:"ddi-switch-knob"})))),e("p",{className:"ddi-empty-hint"},i("notifyHint"))),B?e("div",{className:"ddi-action-error",role:"alert"},B):null,e("div",{className:"ddi-modal-actions"},e("button",{className:"ddi-btn",type:"button",onClick:a,disabled:M},i("cancel")),e("button",{className:"ddi-btn ddi-btn-primary",type:"button",onClick:_,disabled:M},i(M?"creating":"create")))))}function ui({template:t,onBack:a,onAdded:d}){const s=q[K()].categories||{},r=()=>Object.keys(s).includes(t.category)?t.category:t.cadence||"daily",[n,c]=u.useState(t.title||""),[l,h]=u.useState(t.summary||t.description||""),[p,b]=u.useState(r()),[S,f]=u.useState(t.cadence||"daily"),[v,x]=u.useState(t.time||"08:00"),[k,N]=u.useState(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),[R,z]=u.useState(t.instruction||t.summary||""),[M,F]=u.useState(""),[B,A]=u.useState(""),[T,E]=u.useState("dsh-dti-intel"),_=V("/workspaces",0),H=V("/modes",0),[y,P]=u.useState(!1),[Y,D]=u.useState(""),[j,o]=u.useState({inApp:!0,onFailure:!0,onSuccess:!0}),[w,C]=u.useState("overview");u.useEffect(()=>{c(t.title||""),h(t.summary||t.description||""),b(r()),f(t.cadence||"daily"),x(t.time||"08:00"),N(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),z(t.instruction||t.summary||""),F(""),A(""),E("dsh-dti-intel"),o({inApp:!0,onFailure:!0,onSuccess:!0}),P(!1),D("")},[t]);const I=_.data&&Array.isArray(_.data.workspaces)?_.data.workspaces:[],$=H.data&&Array.isArray(H.data.modes)?H.data.modes:[],U=I.slice();M&&!U.some(g=>String(g.id)===String(M))&&U.push({id:M,title:B||M,path:""});const ee=$.slice(),be=$.find(g=>String(g.id)===String(T)),ze=be?String(be.title||be.id):T||i("autoMode"),Ue=_.data?String(_.data.defaultWorkspace||""):"",oe=M||Ue,ve=I.find(g=>String(g.id)===String(oe)),Fe=oe?B||ve&&(ve.title||ve.path)||oe:i("followDefault");T&&!ee.some(g=>String(g.id)===String(T))&&ee.push({id:T,title:T}),u.useEffect(()=>{const g=_.data;if(!g)return;const O=String(g.defaultWorkspace||"");if(!O||M)return;const W=(Array.isArray(g.workspaces)?g.workspaces:[]).find(ae=>String(ae.id)===O);F(O),A(W?W.title||W.path||O:"")},[_.data,M]),u.useEffect(()=>{const g=H.data&&Array.isArray(H.data.modes)?H.data.modes:[];if(g.length===0||g.some(W=>String(W.id)===String(T)))return;const O=g.find(W=>String(W.title||W.name||"")==="DTi \u60C5\u62A5\u7AD9");O&&E(String(O.id))},[H.data,T]);const Ke=g=>N(O=>O.includes(g)?O.length===1?O:O.filter(W=>W!==g):[...O,g].sort((W,ae)=>W-ae)),Ee=async()=>{if(!n.trim()){D(i("titleRequired"));return}if(!R.trim()){D(i("instructionRequired"));return}P(!0),D("");try{await Z("/task/from-template",{templateId:t.id,title:n.trim(),description:l.trim(),instruction:R.trim(),category:p,workspace:M,workspaceTitle:B,mode:T,notifications:j,trigger:{cadence:S,time:v,timeZone:t.timeZone||"Asia/Shanghai",...S==="weekly"?{weekdays:k}:{}}}),d&&d(),a&&a()}catch(g){D(g.message||String(g))}finally{P(!1)}},te=(g,O)=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},g),O),ye=e("select",{className:"ddi-select ddi-select-block",value:M,onChange:g=>{const O=U.find(W=>String(W.id)===g.target.value);F(g.target.value),A(O?.title||"")}},e("option",{value:""},i("followDefault")),U.map(g=>e("option",{key:String(g.id),value:String(g.id)},g.title||g.path||String(g.id)))),le=e("select",{className:"ddi-select ddi-select-block",value:T,onChange:g=>E(g.target.value)},ee.map(g=>e("option",{key:String(g.id),value:String(g.id)},g.title||String(g.id)))),we=s[t.category]||t.category||"\u2014",re=e(kt,{stats:[{label:i("status"),value:i("notAdded"),hint:t.builtin?i("builtin"):i("manual"),size:"sm"},{label:i("nextRun"),value:i("noRunHint"),hint:i("noAutoRun"),size:"sm"},{label:i("lastResult"),value:i("notRunYet"),hint:i("resultAfterRun"),size:"sm"},{label:i("schedule"),value:wt({kind:t.cadence||(t.timing?t.timing.kind:"daily"),weekdays:t.weekdays}),hint:[t.time,t.timeZone].filter(Boolean).join(" \xB7 "),size:"sm"}],runs:[],runsLabel:i("recentRuns",{count:3}),emptyRunsLabel:i("noRunRecord"),onOpenRuns:null,exec:[{label:i("runMode"),value:ze},{label:i("workspace"),value:Fe},{label:i("category"),value:we}],tech:[{label:i("templateId"),value:t.id},{label:i("origin"),value:t.builtin?i("originBuiltin"):i("originCustom")},{label:i("versionLabel"),value:t.version?String(t.version):""},{label:i("createdAtLabel"),value:""},{label:i("updatedAtLabel"),value:""}]}),Je=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("taskTitle")),e("input",{className:"ddi-input",value:n,maxLength:120,onChange:g=>c(g.target.value)}),t.builtin?e("span",{className:"ddi-field-note"},i("builtinNote")):null),Xe=te(i("categoryField"),e("select",{className:"ddi-select ddi-select-block",value:p,onChange:g=>b(g.target.value)},Object.keys(s).map(g=>e("option",{key:g,value:g},s[g])))),Qe=te(i("descriptionField"),e("input",{className:"ddi-input",value:l,maxLength:100,placeholder:i("descriptionPlaceholder"),onChange:g=>h(g.target.value)})),$e=e("label",{className:"ddi-field ddi-field-grow"},e("span",{className:"ddi-field-label"},i("instructionField")),e("textarea",{className:"ddi-textarea",rows:9,value:R,maxLength:1e3,placeholder:i("instructionPlaceholder"),onChange:g=>z(g.target.value)})),et=e("div",{className:"ddi-field-row"},te(i("workspace"),ye),te(i("mode"),le)),X=e("div",{className:"ddi-form-card"},e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("trigger")),e("div",{className:"ddi-trigger-cols"},te(i("freqLabel"),e("select",{className:"ddi-select",value:S,onChange:g=>f(g.target.value)},e("option",{value:"daily"},i("freqDaily")),e("option",{value:"weekly"},i("freqWeekly")),e("option",{value:"monthly"},i("freqMonthly")))),te(i("timeLabel"),e("input",{className:"ddi-input ddi-input-time",type:"time",value:v,onChange:g=>x(g.target.value)})),te(i("timeZone"),e("span",{className:"ddi-static ddi-static-control"},t.timeZone||"Asia/Shanghai")))),S==="weekly"?e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("weekdays")),e("div",{className:"ddi-days"},Me.map(g=>e("button",{key:g.value,type:"button",className:"ddi-day"+(k.includes(g.value)?" ddi-day-on":""),onClick:()=>Ke(g.value)},g.label)))):null),tt=e("div",{className:"ddi-form"},e("div",{className:"ddi-form-grid"},e("div",{className:"ddi-form-headrow"},Je,Xe),e("div",{className:"ddi-form-span"},Qe),e("div",{className:"ddi-form-split"},$e,e("div",{className:"ddi-form-side"},et,X)),e("div",{className:"ddi-form-span"},e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},i("advanced")),e("p",{className:"ddi-empty-hint"},i("templateLimitsNote"))))),e("div",{className:"ddi-form-section"},e("div",{className:"ddi-section-label"},i("notifySection")),[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")]].map(([g,O])=>e("button",{key:g,type:"button",role:"switch","aria-checked":j[g]?"true":"false",className:"ddi-notify-row",onClick:()=>o(W=>({...W,[g]:!W[g]}))},e("span",{className:"ddi-notify-label"},O),e("span",{className:"ddi-switch-track"+(j[g]?" ddi-switch-on":"")},e("span",{className:"ddi-switch-knob"})))),e("p",{className:"ddi-empty-hint"},i("notifyHint")))),it=e("div",{className:"ddi-detail-head"},e("div",{className:"ddi-detail-titlerow"},e("div",{className:"ddi-detail-identity"},e(ne,{category:r(),size:"lg"}),e("div",{className:"ddi-detail-heading"},e("div",{className:"ddi-detail-namerow"},e("h2",{className:"ddi-detail-title"},t.title||t.id),e("span",{className:"ddi-pill"},t.builtin?i("builtin"):i("manual"))),e("div",{className:"ddi-detail-sub"},t.summary||""))),e("div",{className:"ddi-row-gap"},e("button",{className:"ddi-btn ddi-btn-primary",type:"button",disabled:y,onClick:Ee},y?"\u2026":"+ "+i("addTemplate"))))),at=[{value:"overview",label:i("overview")},{value:"config",label:i("config")}];return e("div",{className:"ddi-detail"},e("div",null,e("button",{className:"ddi-btn",type:"button",onClick:a},"\u2190 "+i("back"))),it,e(Le,{id:"ddi-template-panes",value:w,options:at,label:i("overview"),disabled:!1,className:"ddi-segmented",onChange:C}),w==="config"?tt:re,Y?e("div",{className:"ddi-action-error",role:"alert"},Y):null)}function pi({version:t,onRefresh:a,onOpen:d}){const s=V("/templates",t);if(s.status==="error"&&!s.data)return null;const r=s.data&&Array.isArray(s.data.templates)?s.data.templates:[];return e("div",{className:"ddi-tpl-section"},e("div",{className:"ddi-section-label"},i("sectionTemplates")),r.length===0?e("div",{className:"ddi-empty-hint"},s.data?.total>0?i("allTemplatesAdded"):i("noTemplatesHint")):e("div",{className:"ddi-tpl-grid"},r.map(n=>e("div",{key:n.id,className:"ddi-tpl-card"},e("button",{className:"ddi-tpl-main",type:"button",onClick:()=>d&&d(n),"aria-label":n.title},e("div",{className:"ddi-tpl-head"},e(ne,{category:n.category||n.cadence||"daily",size:"sm"}),e("span",{className:"ddi-tpl-title"},n.title),n.category?e("span",{className:"ddi-pill"},n.category):null),e("div",{className:"ddi-tpl-summary"},n.summary||"\u2014")),e("div",{className:"ddi-tpl-foot"},e("span",{className:"ddi-card-meta"},[n.builtin?i("builtin"):i("manual"),n.trigger].filter(Boolean).join(" \xB7 ")),e("button",{className:"ddi-btn ddi-btn-primary ddi-btn-sm",type:"button",disabled:!n.timing,onClick:()=>d&&d(n)},"+ "+i("addTemplate")))))))}function Ct(t){zt();const a=t&&typeof t.openSession=="function"?t.openSession:null,[d,s]=u.useState("board"),[r,n]=u.useState(0),[c,l]=u.useState(""),[h,p]=u.useState(""),[b,S]=u.useState(!1),f=[{value:"board",label:i("viewBoard")},{value:"tasks",label:i("viewTasks")},{value:"runs",label:i("viewRuns")}],[v,x]=ti("ddi.rail.collapsed",!1),[k,N]=u.useState("0"),R=V("/reports?days="+(k||"0")+"&offset=0&limit=20",r),z=u.useRef(0);z.current||(z.current=fe());const M=u.useRef(!1);u.useEffect(()=>{const D=fe(),j=qe||Be;typeof window<"u"&&(window.__DDI_LAST_TIMING__={clickToMountMs:Math.max(0,D-j),mountToBoardMs:null,at:new Date().toISOString()})},[]),u.useEffect(()=>{if(M.current||!R.data)return;M.current=!0;const D=fe(),j=typeof window<"u"&&window.__DDI_LAST_TIMING__?window.__DDI_LAST_TIMING__:{};typeof window<"u"&&(window.__DDI_LAST_TIMING__={clickToMountMs:typeof j.clickToMountMs=="number"?j.clickToMountMs:Math.max(0,z.current-(qe||Be)),mountToBoardMs:Math.max(0,D-z.current),at:new Date().toISOString()})},[R.data]);const F=()=>e("div",{id:"ddi-anchor-heatmap",className:"ddi-heat-full"},e(Xt,{version:r})),B=d==="board"&&!c&&!R.data&&(R.status==="loading"||R.status==="revalidating");let A;d==="board"?A=c?e(Kt,{date:c,onBack:()=>l("")}):B?e(Bt):e(ei,{version:r,days:k,onOpenReport:l,onGotoTasks:()=>s("tasks")}):d==="tasks"?A=e(St,{version:r,onRefresh:()=>n(D=>D+1),onOpenSession:a}):A=e(li,{version:r,heatmap:F(),pickedDay:h,onOpenSession:a});const T=d==="board"&&!c,E=T?e($t,{version:r,days:k,onGotoTasks:()=>s("tasks")}):null,_=T?e("div",{className:"ddi-filter-row ddi-board-filter"},e("button",{type:"button",className:"ddi-filter"+(k==="7"?" ddi-filter-on":""),onClick:()=>N("7")},i("days7")),e("button",{type:"button",className:"ddi-filter"+(k==="30"?" ddi-filter-on":""),onClick:()=>N("30")},i("days30")),e("button",{type:"button",className:"ddi-filter"+(k==="0"?" ddi-filter-on":""),onClick:()=>N("0")},i("daysAll")),e("button",{type:"button",className:"ddi-btn ddi-btn-sm ddi-force-refresh",onClick:_t},i("forceRefresh"))):null,H=T?e("div",{className:"ddi-board-head"},_,E):null,y=T?e("div",{className:"ddi-split"},e("div",{className:"ddi-split-main"},A),e("div",{className:"ddi-split-rail"},e(ii,{version:r,collapsed:v,onToggle:()=>x(!v),onGotoTasks:()=>s("tasks"),onGotoRuns:()=>s("runs")}))):A,P=B?A:y,Y=()=>S(!0);return e("div",{className:"ddi-page ddi-root"},e("div",{className:"ddi-page-head"},e("div",{className:"ddi-page-titles"},e("h1",{className:"ddi-page-title"},i("title")),e("div",{className:"ddi-page-sub"},i("subtitle"))),e("div",{className:"ddi-page-nav"},e(Le,{id:"ddi-page-tabs",value:d,options:f,label:i("title"),disabled:!1,className:"ddi-segmented",onChange:D=>{mt(),s(D),l(""),p("")}})),e("div",{className:"ddi-page-actions"},e("button",{className:"ddi-btn ddi-btn-primary",type:"button",onClick:Y},"+ "+i("newTask")))),e("div",{className:"ddi-page-scroll"},e(Pt,{version:r,onRetry:()=>n(D=>D+1)}),B?null:H,P),e(ci,{open:b,onClose:()=>S(!1),onCreated:()=>{S(!1),s("tasks"),n(D=>D+1)}}))}const mi="ddi.page";function hi(t){const a=()=>{try{t.locale.register(mi,{zh:q.zh,en:q.en})}catch{}},d=s=>{const r=String(s?.active||"");Ne=r==="zh"||r==="en"?r:null};try{a(),d(t.locale.getSnapshot()),t.on("locale/change",d)}catch{}}function fi(t){hi(t),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:_e,order:30,label:()=>i("panel")},ut)),t.slots.inject("main",()=>t.slots.register({name:"main",key:_e,inject:()=>({openSession:a=>{try{const d=t.get?.("uiWorkspace");if(d&&typeof d.openSession=="function")return d.openSession(String(a)),!0}catch{}return!1}})},Ct));try{typeof requestIdleCallback=="function"?requestIdleCallback(Re,{timeout:4e3}):typeof setTimeout=="function"&&setTimeout(Re,2e3)}catch{try{typeof setTimeout=="function"&&setTimeout(Re,2e3)}catch{}}}return Q.name="ddi-daily-page",Q.apply=fi,Q.inject=["slots","locale"],Q.DdiDailyPage=Ct,Q.TaskDetail=Nt,Q.TasksView=St,Q.TaskConfigForm=yt,Q.DdiPanelIcon=ut,Q.PANEL_ID=_e,Q.PAGE_ROUTE=ke,Q.__lazyTest__={readSnapshot:Ge,writeSnapshot:ht,snapshotKey:Te,SNAPSHOT_KEY:Oe,SNAPSHOT_VERSION:He,SNAPSHOT_TTL_MS:pt,SNAPSHOT_MAX_BYTES:je,clearPageCache:ft,getPageCache:se,startWarm:Re,markTabClick:mt},ot.exports}});})();
