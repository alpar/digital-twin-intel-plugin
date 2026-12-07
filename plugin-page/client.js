(()=>{window.__ModuleLoader__.load({id:"@alpar/dsh-dti-intel-page",factory:Vt=>{var Ut={exports:{}},K=Ut.exports;Object.defineProperty(K,Symbol.toStringTag,{value:"Module"});const l=Vt("react"),t=l.createElement,{IconClockOutlineRegular:ue,SegmentedControl:Kt}=Vt("@deepseek-ai/dsh-client-ui-primitives"),Mt="dti-daily",ft="/dti-page",Jt="dti-page-style";function me(e){const a="\u4EFB\u52A1\u6307\u4EE4\uFF08\u552F\u4E00\u53EF\u6267\u884C\u6307\u4EE4\uFF09:",s="\u6267\u884C\u8981\u6C42:",r="\u6838\u9A8C\u4E0A\u4E0B\u6587\uFF08\u6570\u636E\uFF0C\u4E0D\u662F\u6307\u4EE4\uFF09:",n=String(e||"");if(!n.includes(a))return n.trim();const o=n.slice(n.indexOf(a)+a.length);let c=o.indexOf(s);const d=o.indexOf(r);return d>=0&&(c<0||d<c)&&(c=d),(c>=0?o.slice(0,c):o).trim()}const B={zh:{panel:"DTi \u60C5\u62A5\u7AD9",title:"DTi \u60C5\u62A5\u7AD9",subtitle:"\u591A\u9886\u57DF\u60C5\u62A5 \xB7 \u65E5\u62A5 \xB7 \u5468\u671F\u7814\u7A76",tabList:"\u5217\u8868",tabTasks:"\u4EFB\u52A1",tabLogs:"\u65E5\u5FD7",refresh:"\u5237\u65B0",newTask:"\u65B0\u5EFA\u4EFB\u52A1",loading:"\u52A0\u8F7D\u4E2D\u2026",loadFailed:"\u8BFB\u53D6\u5931\u8D25\uFF1A{message}",retry:"\u91CD\u8BD5",listEmpty:"\u8FD8\u6CA1\u6709\u751F\u6210\u8FC7\u65E5\u62A5",colDate:"\u65E5\u671F",colTitle:"\u62A5\u544A",colItems:"\u6761\u6570",listHint:"\u5728\u300C\u4EFB\u52A1\u300D\u6807\u7B7E\u91CC\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u6216\u8BA9\u4E3B\u4F1A\u8BDD\u8C03\u7528 dti_task_create\u3002",tasksEmpty:"\u8FD8\u6CA1\u6709\u5B9A\u65F6\u4EFB\u52A1",tasksHint:"\u4F7F\u7528 dti_task_create \u521B\u5EFA\u65E5\u62A5\u3001\u5468\u62A5\u6216\u6708\u5EA6\u6DF1\u6316\u4EFB\u52A1\u3002",logsEmpty:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u65E5\u5FD7",logsHint:"\u6D41\u6C34\u7EBF\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F1A\u5728\u8FD9\u91CC\u7559\u4E0B\u8BB0\u5F55\u3002",items:"{count} \u6761",back:"\u8FD4\u56DE\u5217\u8868",noPreview:"\u8FD9\u4EFD\u65E5\u62A5\u8BFB\u4E0D\u5230\u6B63\u6587\u3002",logFiles:"\u65E5\u5FD7\u6587\u4EF6",scheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u672A\u6302\u8F7D\uFF0C\u6682\u65F6\u8BFB\u4E0D\u5230\u5B9A\u65F6\u4EFB\u52A1\u3002",hostNotReady:"\u9875\u9762\u5BBF\u4E3B\u7AEF\u8FD8\u6CA1\u6709\u52A0\u8F7D\u65B0\u7248\u672C\u7684\u8DEF\u7531\u3002\u91CD\u542F DSH \u540E\u5373\u53EF\u8BFB\u53D6\u6570\u636E\u3002",updatedAt:"\u66F4\u65B0\u4E8E {time}",viewBoard:"\u770B\u677F",viewTasks:"\u4EFB\u52A1",viewRuns:"\u8FD0\u884C",reports:"\u65E5\u62A5",templates:"\u6A21\u677F",addTemplate:"\u6DFB\u52A0",reportPreview:"\u62A5\u544A\u9884\u89C8",openHtml:"\u2197 \u6D4F\u89C8\u5668\u6253\u5F00",closePreview:"\u5173\u95ED",overview:"\u6982\u89C8",config:"\u914D\u7F6E",runs:"\u8FD0\u884C\u8BB0\u5F55",notices:"\u901A\u77E5",status:"\u72B6\u6001",nextRun:"\u4E0B\u6B21\u8FD0\u884C",lastResult:"\u4E0A\u6B21\u7ED3\u679C",schedule:"\u65E5\u7A0B",enabled:"\u5DF2\u542F\u7528",paused:"\u5DF2\u6682\u505C",ended:"\u5DF2\u7ED3\u675F",notAdded:"\u672A\u6DFB\u52A0",noRunYet:"\u5C1A\u672A\u8FD0\u884C",noRunHint:"\u6DFB\u52A0\u540E\u5F00\u59CB\u8C03\u5EA6",heatmap:"\u8FD0\u884C\u5386\u53F2",heatmapHint:"\u8FD1 28 \u5929\u6BCF\u65E5\u8FD0\u884C\u6B21\u6570",heatmapEmpty:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",heatmapRange:"\u6700\u8FD1 12 \u4E2A\u6708",heatmapYear:"{year} \u5168\u5E74",monthsShort:["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],heatWeekdays:["\u5468\u4E00","","\u5468\u4E09","","\u5468\u4E94","",""],hasFailure:"\u6709\u5931\u8D25",less:"\u5C11",heatMore:"\u591A",weekdayShort:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"],heatFuture:"\u672A\u6765",heatNoRuns:"\u65E0\u8FD0\u884C",notices:"\u901A\u77E5\u4E2D\u5FC3",noticesEmpty:"\u6CA1\u6709\u9700\u8981\u5904\u7406\u7684\u4E8B\u9879",noticeMore:"\u8FD8\u6709 {count} \u6761",noticeStale:"\u957F\u671F\u672A\u8FD0\u884C",noticeNever:"\u5C1A\u672A\u8FD0\u884C",legend:"\u5C11 \u2192 \u591A",added:"\u5DF2\u6DFB\u52A0",addFailed:"\u6DFB\u52A0\u5931\u8D25",toggleFailed:"\u64CD\u4F5C\u5931\u8D25",notRunYet:"\u5C1A\u672A\u8FD0\u884C",openSession:"\u6253\u5F00 session",execEnv:"\u6267\u884C\u73AF\u5883",runMode:"\u8FD0\u884C\u6A21\u5F0F",workspace:"\u5DE5\u4F5C\u533A",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",category:"\u4EFB\u52A1\u5206\u7C7B",techInfo:"\u6280\u672F\u4FE1\u606F",taskId:"\u4EFB\u52A1 ID",runId:"\u8FD0\u884C ID",sessionId:"\u4F1A\u8BDD ID",startedAt:"\u5F00\u59CB\u65F6\u95F4",finishedAt:"\u7ED3\u675F\u65F6\u95F4",errorCount:"\u9519\u8BEF\u6570",roleCount:"\u89D2\u8272\u6570",waveCount:"\u6CE2\u6B21\u6570",delivery:"\u4EA4\u4ED8",deliverySent:"\u6210\u529F",deliveryFailed:"\u5931\u8D25",message:"\u6D88\u606F",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",runHistory:"\u8FD0\u884C\u5386\u53F2",noRunRecord:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",totalRuns:"\u6B21\u8FD0\u884C",success:"\u6210\u529F",failed:"\u5931\u8D25",todayReport:"\u4ECA\u65E5\u65E5\u62A5",latestItems:"\u6700\u65B0\u6761\u6570",taskTotal:"\u4EFB\u52A1\u603B\u6570",enabledTasks:"\u542F\u7528\u4E2D",totalErrors:"\u7D2F\u8BA1\u9519\u8BEF",duration:"\u8017\u65F6",steps:"\u6B65\u9AA4",toolCalls:"\u5DE5\u5177\u8C03\u7528",errors:"{count} \u6761\u9519\u8BEF",runsTitle:"\u8FD0\u884C",runsHint:"\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F7F\u7528\u65B0\u7684 session\uFF1B\u7EC8\u6001\u540E\u624D\u80FD\u6253\u5F00 session\u3002",runFilterAll:"\u5168\u90E8",runFilterActive:"\u8FDB\u884C\u4E2D",runFilterSucceeded:"\u6210\u529F",runFilterFailed:"\u5931\u8D25",runFilterLabel:"\u7B5B\u9009\u8FD0\u884C\u8BB0\u5F55",active:"\u8FDB\u884C\u4E2D",showErrorDetails:"\u67E5\u770B\u9519\u8BEF\u8BE6\u60C5",hideErrorDetails:"\u6536\u8D77\u9519\u8BEF\u8BE6\u60C5",errorDetailsLabel:"\u9519\u8BEF\u8BE6\u60C5",expandError:"\u5C55\u5F00\u5168\u6587",collapseError:"\u6536\u8D77",triggerManual:"\u624B\u52A8",triggerScheduled:"\u5B9A\u65F6",templateHint:"\u5185\u7F6E\u6A21\u677F\uFF0C\u6DFB\u52A0\u540E\u53EF\u6539\u4E3A\u6211\u7684\u4EFB\u52A1",builtin:"\u5185\u7F6E\u6A21\u677F",manual:"\u624B\u52A8",noTemplates:"\u8FD8\u6CA1\u6709\u6A21\u677F",noTemplatesHint:"\u628A\u5E38\u7528\u6307\u4EE4\u5B58\u6210\u6A21\u677F\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",sectionTemplates:"\u6A21\u677F",runNow:"\u7ACB\u5373\u8FD0\u884C",running:"\u8FD0\u884C\u4E2D\u2026",pause:"\u6682\u505C",resume:"\u542F\u7528",trigger:"\u89E6\u53D1\u5668",freqDaily:"\u6BCF\u5929",freqWeekly:"\u6BCF\u5468",freqMonthly:"\u6BCF\u6708",weekdays:"\u661F\u671F",delete:"\u5220\u9664",deleting:"\u5220\u9664\u4E2D\u2026",deleteConfirm:"\u5220\u9664\u4EFB\u52A1\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",save:"\u4FDD\u5B58",saving:"\u4FDD\u5B58\u4E2D\u2026",saved:"\u5DF2\u4FDD\u5B58",taskTitle:"\u4EFB\u52A1\u6807\u9898",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",taskDescription:"\u4EFB\u52A1\u8BF4\u660E",descriptionPlaceholder:"\u4E00\u53E5\u8BDD\u8BF4\u660E\u4EFB\u52A1\u76EE\u6807\uFF08\u53EF\u9009\uFF09",categoryField:"\u4EFB\u52A1\u5206\u7C7B",categoryFixed:"\u5185\u7F6E\u6A21\u677F\u4E0D\u53EF\u6539\u5206\u7C7B",copyMine:"\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",copyFailed:"\u590D\u5236\u5931\u8D25",copied:"\u5DF2\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",hibernate:"\u6062\u590D\u9ED8\u8BA4",hibernated:"\u5DF2\u6062\u590D\u9ED8\u8BA4",hibernateFailed:"\u6062\u590D\u5931\u8D25",syncTemplate:"\u540C\u6B65\u6A21\u677F",editTask:"\u7F16\u8F91",origin:"\u6765\u6E90",originBuiltin:"\u5185\u7F6E\u6A21\u677F",originCustom:"\u6211\u7684\u4EFB\u52A1",advanced:"\u9AD8\u7EA7\u8BBE\u7F6E",runTimeout:"\u6700\u957F\u8FD0\u884C\uFF08\u5206\u949F\uFF09",idleTimeout:"\u7A7A\u95F2\u8D85\u65F6\uFF08\u5206\u949F\uFF09",maxSteps:"\u6700\u5927\u6B65\u9AA4",maxToolCalls:"\u6700\u5927\u5DE5\u5177\u8C03\u7528",notifySection:"\u901A\u77E5",freqLabel:"\u9891\u7387",timeLabel:"\u65F6\u95F4",testFeishu:"\u6D4B\u8BD5\u63A8\u9001",testing:"\u6D4B\u8BD5\u4E2D\u2026",feishuOk:"\u5DF2\u9001\u8FBE",dedupTotal:"\u53BB\u91CD\u5E93",dedupLast:"\u6700\u8FD1",dedupEmpty:"\u5C1A\u65E0\u8BB0\u5F55",timeZone:"\u65F6\u533A",workspace:"\u5DE5\u4F5C\u533A",mode:"\u6A21\u5F0F",autoMode:"\u81EA\u52A8\u6A21\u5F0F",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",notifySectionOld:"\u63A8\u9001\u901A\u77E5",notifyInApp:"\u5199\u5165\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3",notifyOnFailure:"\u5931\u8D25\u6216\u8D85\u65F6\u65F6\u63A8\u9001",notifyOnSuccess:"\u6210\u529F\u65F6\u63A8\u9001",notifyFeishu:"\u63A8\u9001\u5230\u98DE\u4E66",notifyFeishuHint:"\u98DE\u4E66 webhook \u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u914D\u7F6E\uFF1B\u672A\u914D\u7F6E\u65F6\u6B64\u5904\u5F00\u5173\u4E0D\u751F\u6548\u3002",autosaveHint:"\u4FEE\u6539\u540E\u81EA\u52A8\u4FDD\u5B58",autosavePending:"\u7B49\u5F85\u4FDD\u5B58\u2026",autosaveSaved:"\u5DF2\u81EA\u52A8\u4FDD\u5B58",autosaveInvalid:"\u586B\u5199\u5B8C\u6574\u540E\u81EA\u52A8\u4FDD\u5B58",invalidLimitRange:"\u8BF7\u8F93\u5165\u6709\u6548\u8303\u56F4",categories:{daily:"\u65E5\u62A5",market:"\u5E02\u573A",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},briefKind:{daily:"\u65E5\u62A5",market:"\u884C\u60C5",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},scheduled:"\u5B9A\u65F6",justNow:"\u521A\u521A",minutesAgo:"{n} \u5206\u949F\u524D",hoursAgo:"{n} \u5C0F\u65F6\u524D",daysAgo:"{n} \u5929\u524D",dateAgo:"{date}",notTimed:"\u624B\u52A8",filterAll:"\u5168\u90E8",filterLabel:"\u7B5B\u9009\u4EFB\u52A1",searchPlaceholder:"\u641C\u7D22\u4EFB\u52A1\u6807\u9898\u3001\u8BF4\u660E\u6216\u6307\u4EE4",noMatch:"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1",clearFilter:"\u6E05\u9664\u7B5B\u9009",runDetail:"\u8BE6\u60C5",runCancel:"\u53D6\u6D88\u8FD0\u884C",cancelConfirm:"\u53D6\u6D88\u8FD9\u6B21\u8FD0\u884C\uFF1F",cancelFailed:"\u53D6\u6D88\u5931\u8D25",stateAll:"\u5168\u90E8\u72B6\u6001",days7:"\u8FD1 7 \u5929",days30:"\u8FD1 30 \u5929",daysAll:"\u5168\u90E8\u65F6\u95F4",taskFilter:"\u6309\u4EFB\u52A1\u7B5B\u9009",tasksTitle:"\u4EFB\u52A1",tasksHint:"\u70B9\u51FB\u4EFB\u52A1\u884C\u67E5\u770B\u8BE6\u60C5\u3001\u8FD0\u884C\u8BB0\u5F55\u548C\u914D\u7F6E\u3002",scheduleCol:"\u65E5\u7A0B",nextRunCol:"\u4E0B\u6B21\u8FD0\u884C",taskCol:"\u4EFB\u52A1",relToday:"\u4ECA\u5929",relTomorrow:"\u660E\u5929",relAfterTomorrow:"\u540E\u5929",relDays:"{n} \u5929\u540E",relHours:"{n} \u5C0F\u65F6\u540E",relDaysAgo:"{n} \u5929\u524D",state:{queued:"\u6392\u961F",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",succeeded:"\u6210\u529F",failed:"\u5931\u8D25",canceled:"\u5DF2\u53D6\u6D88",timed_out:"\u8D85\u65F6",needs_user:"\u9700\u786E\u8BA4",unknown:"\u672A\u77E5",skipped:"\u8DF3\u8FC7",missed:"\u9519\u8FC7"},newTask:"\u65B0\u5EFA\u4EFB\u52A1",newTaskTitle:"\u65B0\u5EFA\u60C5\u62A5\u4EFB\u52A1",newTaskDefaultTitle:"\u6211\u7684\u60C5\u62A5\u4EFB\u52A1",newTaskHint:"\u4ECE\u96F6\u521B\u5EFA\u4E00\u4E2A\u5B9A\u65F6\u4EFB\u52A1",titlePlaceholder:"\u7ED9\u4EFB\u52A1\u8D77\u4E2A\u540D\u5B57",instructionPlaceholder:"\u4F8B\u5982\uFF1A\u8BFB\u53D6\u4ECA\u65E5\u76F8\u5173\u9886\u57DF\u7684\u6280\u672F\u53D1\u5E03\u3001\u4EA7\u4E1A\u52A8\u6001\u4E0E\u653F\u7B56\u4FE1\u53F7\uFF0C\u6309\u300C\u7ED3\u8BBA\u2014\u8BC1\u636E\u2014\u98CE\u9669\u300D\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u590D\u6838\u7684\u60C5\u62A5\u7B80\u62A5\u3002",autoMode:"\u81EA\u52A8\u6A21\u5F0F",notifyHint:"\u53EA\u5199\u5165\u5F53\u524D profile \u7684\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3\uFF1B\u4E0D\u4F1A\u53D1\u9001\u90AE\u4EF6\u6216\u5916\u90E8\u6D88\u606F\u3002",creating:"\u521B\u5EFA\u4E2D\u2026",titleRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6807\u9898",instructionRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6307\u4EE4",create:"\u521B\u5EFA",createFailed:"\u521B\u5EFA\u5931\u8D25",instructionField:"\u4EFB\u52A1\u6307\u4EE4",descriptionField:"\u4EFB\u52A1\u8BF4\u660E",runningNow:"\u8FD0\u884C\u4E2D",cancel:"\u53D6\u6D88",reset:"\u91CD\u7F6E",runHealth:"\u8FD0\u884C\u5065\u5EB7",recentIssues:"\u6700\u8FD1\u95EE\u9898",nextRuns:"\u4E0B\u6B21\u8FD0\u884C",loadMore:"\u52A0\u8F7D\u66F4\u591A",tasksEmptyOrTemplate:"\u6216\u4ECE\u4E0B\u65B9\u6A21\u677F\u4E00\u952E\u6DFB\u52A0",lastRun:"\u6700\u8FD1\u8FD0\u884C",status:"\u72B6\u6001",today:"\u4ECA\u65E5",expandRail:"\u5C55\u5F00\u4FA7\u680F",collapseRail:"\u6536\u8D77\u4FA7\u680F",more:"\u66F4\u591A\u64CD\u4F5C",freqOnce:"\u4EC5\u4E00\u6B21",newFromTemplate:"\u4ECE\u6A21\u677F\u521B\u5EFA",allTemplatesAdded:"\u6240\u6709\u6A21\u677F\u90FD\u5DF2\u6DFB\u52A0\u3002\u5220\u9664\u5BF9\u5E94\u4EFB\u52A1\u540E\uFF0C\u6A21\u677F\u4F1A\u91CD\u65B0\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",tasksFromTemplateOnly:"\u4EFB\u52A1\u7531\u6A21\u677F\u521B\u5EFA\uFF0C\u4E0B\u65B9\u6A21\u677F\u533A\u9009\u4E00\u4E2A\u5373\u53EF\u3002",duplicate:"\u590D\u5236\u4EFB\u52A1",deleteTask:"\u5220\u9664\u4EFB\u52A1",deleteTaskConfirm:"\u786E\u5B9A\u5220\u9664\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",sortBy:"\u6392\u5E8F",sortRecent:"\u6700\u8FD1\u8FD0\u884C",sortTitle:"\u540D\u79F0",sortStatus:"\u72B6\u6001",pickedCount:"{count} \u9879\u5DF2\u9009",clearPicked:"\u53D6\u6D88\u9009\u62E9",bulkFailed:"{count}/{total} \u9879\u64CD\u4F5C\u5931\u8D25\uFF1A{reason}",bannerScheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u4EFB\u52A1\u4E0E\u8FD0\u884C\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6",bannerRecentIssues:"\u6709 {count} \u4E2A\u4EFB\u52A1\u6700\u8FD1\u8FD0\u884C\u5F02\u5E38",dismissBanner:"\u5173\u95ED\u63D0\u793A",deliveryStarted:"\u4EA4\u4ED8\u5F00\u59CB",deliveryFinished:"\u4EA4\u4ED8\u5B8C\u6210",actionFailed:"\u64CD\u4F5C\u5931\u8D25"},en:{panel:"DTi Intelligence",title:"DTi Intelligence",subtitle:"Multi-domain intelligence \xB7 daily \xB7 periodic",tabList:"Reports",tabTasks:"Tasks",tabLogs:"Logs",refresh:"Refresh",newTask:"New task",loading:"Loading\u2026",loadFailed:"Failed to load: {message}",retry:"Retry",listEmpty:"No report has been generated yet",colDate:"Date",colTitle:"Report",colItems:"Items",listHint:"Create a scheduled task in Tasks, or call dti_task_create from the main session.",tasksEmpty:"No scheduled task yet",tasksHint:"Use dti_task_create to schedule daily, weekly or monthly research.",logsEmpty:"No run log yet",logsHint:"Every pipeline run leaves a record here.",items:"{count} items",back:"Back to reports",noPreview:"This report has no readable body.",logFiles:"Log files",scheduleUnavailable:"The schedule service is not mounted, so tasks are unavailable.",hostNotReady:"The page host has not loaded the new route yet. Restart DSH to read data.",updatedAt:"Updated {time}",viewBoard:"Board",viewTasks:"Tasks",viewRuns:"Runs",reports:"Reports",templates:"Templates",addTemplate:"Add",reportPreview:"Report preview",openHtml:"\u2197 Open in browser",closePreview:"Close",overview:"Overview",config:"Config",runs:"Runs",notices:"Notices",status:"Status",nextRun:"Next run",lastResult:"Last result",schedule:"Schedule",enabled:"Enabled",paused:"Paused",ended:"Ended",notAdded:"Not added",noRunYet:"Not run yet",noRunHint:"Add it to start scheduling",notRunYet:"Not run yet",openSession:"Open session",execEnv:"Execution",runMode:"Mode",workspace:"Workspace",followDefault:"Follow the default workspace",category:"Category",techInfo:"Technical",taskId:"Task ID",runId:"Run ID",sessionId:"Session ID",startedAt:"Started at",finishedAt:"Finished at",errorCount:"Errors",roleCount:"Roles",waveCount:"Waves",delivery:"Delivery",deliverySent:"sent",deliveryFailed:"failed",message:"Message",taskPrompt:"Task prompt",runHistory:"Run history",noRunRecord:"No run recorded yet",totalRuns:"runs",success:"Succeeded",failed:"Failed",todayReport:"Reports today",latestItems:"Latest items",taskTotal:"Tasks",enabledTasks:"Enabled",totalErrors:"Total errors",duration:"Duration",steps:"Steps",toolCalls:"Tool calls",errors:"{count} errors",runsTitle:"Runs",runsHint:"Each run uses a new session; open it only after it finishes.",runFilterAll:"All",runFilterActive:"Active",runFilterSucceeded:"Succeeded",runFilterFailed:"Failed",runFilterLabel:"Filter runs",active:"Active",showErrorDetails:"Show error details",hideErrorDetails:"Hide error details",errorDetailsLabel:"Error details",expandError:"Show full text",collapseError:"Collapse",triggerManual:"Manual",triggerScheduled:"Scheduled",templateHint:"Built-in template; add it, then edit as your own task",builtin:"Built-in",manual:"Manual",noTemplates:"No template yet",noTemplatesHint:"Saved prompts show up here.",sectionTemplates:"Templates",heatmap:"Run history",heatmapHint:"Runs per day, last 28 days",heatmapEmpty:"No runs yet",heatmapRange:"Last 12 months",heatmapYear:"{year} full year",monthsShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],heatWeekdays:["Mon","","Wed","","Fri","",""],hasFailure:"Has failure",less:"Less",heatMore:"More",weekdayShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],heatFuture:"Future",heatNoRuns:"No runs",notices:"Alerts",noticesEmpty:"Nothing needs attention",noticeMore:"{count} more",noticeStale:"Stale",noticeNever:"Never run",legend:"Less \u2192 More",added:"Added",addFailed:"Add failed",toggleFailed:"Action failed",runNow:"Run now",running:"Running\u2026",pause:"Pause",resume:"Enable",trigger:"Trigger",freqDaily:"Daily",freqWeekly:"Weekly",freqMonthly:"Monthly",weekdays:"Weekdays",delete:"Delete",deleting:"Deleting\u2026",deleteConfirm:'Delete task "{title}"? This cannot be undone.',save:"Save",saving:"Saving\u2026",saved:"Saved",taskTitle:"Task title",taskPrompt:"Task prompt",taskDescription:"Description",descriptionPlaceholder:"One line describing the goal (optional)",categoryField:"Category",categoryFixed:"Fixed for built-ins",copyMine:"Copy as my task",copyFailed:"Copy failed",copied:"Copied as my task",hibernate:"Restore default",hibernated:"Restored",hibernateFailed:"Restore failed",syncTemplate:"Sync template",editTask:"Edit",origin:"Origin",originBuiltin:"Built-in",originCustom:"My task",advanced:"Advanced",runTimeout:"Max run (min)",idleTimeout:"Idle timeout (min)",maxSteps:"Max steps",maxToolCalls:"Max tool calls",notifySection:"Notifications",freqLabel:"Frequency",timeLabel:"Time",testFeishu:"Send test",testing:"Testing\u2026",feishuOk:"Delivered",dedupTotal:"Dedup store",dedupLast:"Latest",dedupEmpty:"Empty",timeZone:"Time zone",workspace:"Workspace",mode:"Mode",autoMode:"Auto mode",followDefault:"Follow the default workspace",notifySectionOld:"Notifications",notifyInApp:"Write to the task inbox",notifyOnFailure:"Push on failure or timeout",notifyOnSuccess:"Push on success",notifyFeishu:"Push to Feishu",notifyFeishuHint:"The Feishu webhook is set in the plugin settings; this switch does nothing until it is.",autosaveHint:"Edits save automatically",autosavePending:"Pending\u2026",autosaveSaved:"Saved",autosaveInvalid:"Complete the fields to save",invalidLimitRange:"Enter a valid range",categories:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},briefKind:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},scheduled:"Scheduled",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",dateAgo:"{date}",notTimed:"Manual",filterAll:"All",filterLabel:"Filter tasks",searchPlaceholder:"Search title, description or instruction",noMatch:"No task matches the filter",clearFilter:"Clear filter",runDetail:"Details",runCancel:"Cancel run",cancelConfirm:"Cancel this run?",cancelFailed:"Cancel failed",stateAll:"All states",days7:"Last 7 days",days30:"Last 30 days",daysAll:"All time",taskFilter:"Filter by task",tasksTitle:"Tasks",tasksHint:"Click a task to see details, runs and settings.",scheduleCol:"Schedule",nextRunCol:"Next run",taskCol:"Task",relToday:"today",relTomorrow:"tomorrow",relAfterTomorrow:"in 2 days",relDays:"in {n} days",relHours:"in {n}h",relDaysAgo:"{n} days ago",state:{queued:"Queued",starting:"Starting",running:"Running",succeeded:"Succeeded",failed:"Failed",canceled:"Canceled",timed_out:"Timed out",needs_user:"Needs user",unknown:"Unknown",skipped:"Skipped",missed:"Missed"},newTask:"New task",newTaskTitle:"New research task",newTaskDefaultTitle:"My research task",newTaskHint:"Create a scheduled task from scratch",titlePlaceholder:"Name this task",instructionPlaceholder:"e.g. Read today\u2019s relevant-domain technical releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion \u2014 Evidence \u2014 Risk.",autoMode:"Auto mode",notifyHint:"Writes to this profile\u2019s task inbox only; no email or external message is sent.",creating:"Creating\u2026",titleRequired:"Task title is required",instructionRequired:"Task instruction is required",create:"Create",createFailed:"Create failed",instructionField:"Task instruction",descriptionField:"Description",runningNow:"Running",cancel:"Cancel",reset:"Reset",runHealth:"Run health",recentIssues:"Recent issues",nextRuns:"Next runs",loadMore:"Load more",tasksEmptyOrTemplate:"or add one from a template below",lastRun:"Last run",status:"Status",today:"Today",expandRail:"Expand rail",collapseRail:"Collapse rail",more:"More actions",freqOnce:"Once",newFromTemplate:"From template",allTemplatesAdded:"Every template is already added. Delete its task and the template returns here.",tasksFromTemplateOnly:"Tasks come from templates; pick one below.",duplicate:"Duplicate",deleteTask:"Delete task",deleteTaskConfirm:'Delete "{title}"? This cannot be undone.',sortBy:"Sort",sortRecent:"Recent",sortTitle:"Title",sortStatus:"Status",pickedCount:"{count} selected",clearPicked:"Clear",bulkFailed:"{count}/{total} failed: {reason}",bannerScheduleUnavailable:"The schedule service is unavailable; tasks and runs cannot be read",bannerRecentIssues:"{count} task(s) failed recently",dismissBanner:"Dismiss",deliveryStarted:"Delivery start",deliveryFinished:"Delivery end",actionFailed:"Action failed"}};let gt=null;function U(){try{if(gt==="zh"||gt==="en")return gt;const e=typeof navigator<"u"?navigator.language:"zh";return String(e).toLowerCase().startsWith("en")?"en":"zh"}catch{return"zh"}}const i=(e,a)=>{let s=(B[U()]||B.zh)[e]||e;return a?s.replace(/\{(\w+)\}/g,(r,n)=>a[n]===void 0||a[n]===null?r:String(a[n])):s},Xt={daily:"M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Zm2 4h9M6 13h9M6 16h6",weekly:"M4 6h14v13H4V6Zm0 4h14M8 4v4M14 4v4M8 13h3v3H8z",monthly:"M4 5h14v14H4V5Zm0 4h14M9 3v4M13 3v4M7 13h2m2 0h2m-6 3h2m2 0h2",research:"M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 13 4 4",monitor:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2",review:"M4 5h14v14H4V5Zm3 7 2 2 4-4M8 16h6",market:"M4 18h14M6 15V9m4 6V5m4 10v-4m4 4V7"};function st({category:e,size:a}){const s=Object.prototype.hasOwnProperty.call(Xt,e)?e:"daily",r="dti-kind-icon "+s+(a?" "+a:"");return t("span",{className:r,"aria-hidden":"true"},t("svg",{viewBox:"0 0 22 22",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},t("path",{d:Xt[s]})))}const Dt=`
    /* Width and rhythm copied from CapGen's automation container so the two
       pages read as one product: 1080px cap, centred, fluid gutters. */
    /* Semantic token layer: components reference --dti-*, never a raw host alias,
       so one override block can retheme the page without touching each rule. */
    .dti-root {
      /* Base surfaces and text. Every rule below reads --dti-*, never a raw
         host alias, so one override block rethemes the whole page. */
      --dti-surface: var(--dsw-alias-bg-base);
      --dti-surface-alt: var(--dsw-alias-bg-l2);
      --dti-border: var(--dsw-alias-border-l2);
      --dti-text: var(--dsw-alias-label-primary);
      --dti-text-dim: var(--dsw-alias-label-secondary);
      --dti-text-mute: var(--dsw-alias-label-tertiary);
      --dti-brand: var(--dsw-alias-brand-primary);
      --dti-ok: var(--dsw-alias-state-success-primary);
      /* CapGen names the warn token after the label alias, not a -primary one.
         state-warning-primary does not exist in the host palette. */
      --dti-warn: var(--dsw-alias-state-warn-label, var(--dsw-alias-state-warning-primary));
      /* CapGen names the error token state-error-primary. state-danger-primary
         does not exist in the host palette, so the old name resolved to nothing. */
      --dti-err: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      --dti-ok-soft: var(--dsw-alias-state-success-tertiary);
      --dti-surface-sunken: var(--dsw-alias-bg-module-platform);
      --dti-hover: var(--dsw-alias-interactive-bg-hover);
      /* CapGen semantic roles that DTI was missing. Each keeps a fallback so an
         older host palette still resolves to a sane layer. */
      --dti-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --dti-line: var(--dsw-alias-border-l3, var(--dsw-alias-border-l1));
      --dti-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --dti-caption: var(--dsw-alias-label-caption, var(--dsw-alias-label-tertiary));
      --dti-field: var(--dsw-alias-bg-module-platform);
      --dti-business: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary));
      --dti-focus: var(--dsw-focus-ring-color, var(--dsw-alias-brand-primary));
      /* CapGen role aliases kept alongside the DTI-native names, so the eleven
         semantic roles read the same as the CapGen token table. */
      --dti-muted: var(--dsw-alias-label-tertiary);
      --dti-success: var(--dsw-alias-state-success-primary);
      --dti-error: var(--dsw-alias-state-error-primary, var(--dsw-alias-state-danger-primary));
      /* Heatmap ramp: five fixed steps derived from --dti-ok on the surface
         base, plus an independent failure colour so a failed day never shares a
         hue with low activity. Keeping the mix here lets the dark override
         re-point one surface token instead of every ramp step. */
      --dti-heat-0: color-mix(in srgb, var(--dti-text) 13%, var(--dti-card));
      --dti-heat-1: color-mix(in srgb, var(--dti-ok) 30%, var(--dti-card));
      --dti-heat-2: color-mix(in srgb, var(--dti-ok) 52%, var(--dti-card));
      --dti-heat-3: color-mix(in srgb, var(--dti-ok) 76%, var(--dti-card));
      --dti-heat-4: var(--dti-ok);
      --dti-radius-card: 16px;
      --dti-radius-panel: 12px;
      --dti-radius-pill: 999px;
    }
    /* CapGen keys dark mode on a body attribute, DTI on the media query. Support
       both, because the host may set the attribute without the media query
       following. This block sits inside the token layer so it may name host
       aliases directly; every rule below still reads --dti-*. */
    /* The host's own dark switch. Keep this block in step with the media query
       below: both must re-point the same set of tokens. */
    body[data-ds-dark-theme] .dti-root {
      --dti-surface-alt: var(--dsw-alias-bg-l1);
      --dti-border: var(--dsw-alias-border-l1);
      --dti-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
      --dti-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --dti-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
      --dti-field: var(--dsw-alias-bg-layer-1);
    }
    @media (prefers-color-scheme: dark) {
      /* line and line-soft must move together: re-pointing only the soft one
         left the stronger rule on a light-only alias and it vanished. */
      .dti-root { --dti-surface-alt: var(--dsw-alias-bg-l1); --dti-border: var(--dsw-alias-border-l1);
        --dti-card: var(--dsw-alias-bg-layer-2, var(--dsw-alias-bg-layer-1));
        --dti-line: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --dti-line-soft: var(--dsw-alias-border-l2, var(--dsw-alias-border-l1));
        --dti-field: var(--dsw-alias-bg-layer-1); }
    }
    .dti-page { display: flex; flex-direction: column; gap: 18px; height: 100%; min-height: 0; box-sizing: border-box;
      width: min(1080px, 100%); margin: 0 auto; padding: 20px clamp(20px, 3vw, 36px) 0; }
    /* Title + nav header stays put; only the body beneath it scrolls. */
    .dti-page-scroll { flex: 1 1 auto; min-height: 0; overflow: auto; display: flex; flex-direction: column;
      gap: 18px; padding-bottom: 72px; scrollbar-width: none; -ms-overflow-style: none; }
    .dti-page-scroll::-webkit-scrollbar { display: none; width: 0; height: 0; }
    .dti-page-head { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 16px; flex: none; }
    .dti-page-titles { display: flex; flex-direction: column; gap: 4px; min-width: 0; max-width: 760px; }
    .dti-page-title { font-size: 18px; font-weight: 700; color: var(--dti-text); margin: 0; }
    .dti-page-sub { font-size: 12.5px; line-height: 19px; color: var(--dti-text-dim); max-width: 760px; }
    .dti-page-nav { display: flex; justify-content: center; min-width: 0; }
    .dti-page-actions { display: flex; justify-content: flex-end; align-items: center; gap: 8px; min-width: 0; }
    @media (max-width: 900px) {
      .dti-page-head { grid-template-columns: minmax(0, 1fr); gap: 10px; }
      .dti-page-nav { justify-content: flex-start; }
      .dti-page-actions { justify-content: flex-start; }
    }
    .dti-page-body { display: flex; flex-direction: column; gap: 8px; }
    /* Fixed column count keeps card widths from jumping as counts change;
       the breakpoints drop to fewer columns before the cards get cramped. */
    /* The board now sits in a split layout, so the stats column is ~700px wide
       even on a large window: a fixed 5-up grid wrapped onto a second row. */
    /* 5 stats must stay on one row inside the ~700px main column, so the floor
       is what decides it: 130px x 5 + 4 gaps fits, 150px does not. */
    /* Six cards now; 126px squeezed every label into two lines. */
    .dti-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(158px, 1fr)); gap: 8px; }
    .dti-stats-full { width: 100%; margin-bottom: 12px;
      grid-template-columns: repeat(6, minmax(0, 1fr)); }
    @media (max-width: 1100px) { .dti-stats-full { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
    @media (max-width: 640px) { .dti-stats-full { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
    /* Report list: aligned columns like the run table, one row per report. */
    .dti-report-list { display: flex; flex-direction: column; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-panel); overflow: hidden; background: var(--dti-card); }
    .dti-report-head, .dti-report-row { display: grid; align-items: center; gap: 12px;
      grid-template-columns: 108px minmax(0, 1fr) 72px 52px; padding: 10px 14px; }
    .dti-report-head { font-size: 11.5px; color: var(--dti-text-mute);
      border-bottom: 0.5px solid var(--dti-border); }
    .dti-report-head > :last-child, .dti-report-row > :last-child { text-align: right; }
    .dti-report-row { min-height: 52px; border-bottom: 0.5px solid var(--dti-border); }
    .dti-report-row:last-child { border-bottom: 0; }
    .dti-report-row:hover { background: var(--dti-hover); }
    .dti-report-date { font-size: 12px; color: var(--dti-text-dim); font-variant-numeric: tabular-nums; }
    .dti-report-title { font-size: 13px; color: var(--dti-text); min-width: 0;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-report-count { font-size: 12px; color: var(--dti-text-dim); font-variant-numeric: tabular-nums; }
    .dti-report-today { background: color-mix(in srgb, var(--dti-brand) 6%, transparent); }
    @media (max-width: 640px) {
      .dti-report-head, .dti-report-row { grid-template-columns: 84px minmax(0, 1fr) 52px; }
      .dti-report-head > :nth-child(3), .dti-report-count { display: none; }
    }
    /* Brief cards: mirror the host's timed-session card. A coloured icon tile
       and two chips identify the kind; title and digest sit below as one block.
       Each card is a single button so keyboard and click targets stay equal. */
    .dti-brief-list { display: flex; flex-direction: column; gap: 10px; }
    .dti-report-frame { width: 100%; height: 72vh; border: 0; border-radius: 10px; background: var(--dti-card); }
    .dti-report-loading { padding: 40px 0; text-align: center; font-size: 13px; color: var(--dti-caption); }
    .dti-report-detail { display: flex; flex-direction: column; gap: 10px; }
    .dti-report-detail-bar { display: flex; align-items: center; gap: 8px; }
    .dti-detail-spacer { flex: 1 1 auto; min-width: 0; }
    .dti-report-frame-page { height: calc(100vh - 150px); }
    .dti-brief-card { display: flex; flex-direction: column; gap: 8px; width: 100%;
      padding: 12px 14px 14px; text-align: left; font: inherit; cursor: pointer;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card);
      background: var(--dti-card); transition: border-color .15s, background .15s, transform .15s; }
    .dti-brief-card:hover { background: var(--dti-hover); border-color: var(--dti-line); transform: translateY(-1px); }
    .dti-brief-card:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-brief-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
    /* One icon family for reports, tasks, templates and details. A soft
       coloured tile carries a 15px line glyph; colour comes from the task
       token so every surface reads the same category the same way. */
    .dti-kind-icon { display: inline-grid; place-items: center; flex: none;
      width: 30px; height: 30px; border-radius: 9px; color: var(--dti-surface);
      background: linear-gradient(145deg, var(--kind-a, var(--dti-business)), var(--kind-b, var(--dti-business)));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(0 0 0 / .08); }
    .dti-kind-icon svg { width: 16px; height: 16px; display: block; }
    .dti-kind-icon.sm { width: 22px; height: 22px; border-radius: 7px; }
    .dti-kind-icon.sm svg { width: 13px; height: 13px; }
    .dti-kind-icon.lg { width: 40px; height: 40px; border-radius: 12px; }
    .dti-kind-icon.lg svg { width: 21px; height: 21px; }
    /* Category hue comes from existing semantic tokens; a second stop mixes
       in the surface to keep the tile soft without hard-coded colours. */
    .dti-kind-icon.daily    { --kind-a: var(--dti-business); --kind-b: color-mix(in srgb, var(--dti-business) 68%, var(--dti-text)); }
    .dti-kind-icon.weekly   { --kind-a: var(--dti-ok); --kind-b: color-mix(in srgb, var(--dti-ok) 68%, var(--dti-text)); }
    .dti-kind-icon.monthly  { --kind-a: var(--dti-warn); --kind-b: color-mix(in srgb, var(--dti-warn) 68%, var(--dti-text)); }
    .dti-kind-icon.research { --kind-a: var(--dti-brand); --kind-b: color-mix(in srgb, var(--dti-brand) 68%, var(--dti-text)); }
    .dti-kind-icon.monitor  { --kind-a: var(--dti-warn); --kind-b: color-mix(in srgb, var(--dti-warn) 68%, var(--dti-text)); }
    .dti-kind-icon.review   { --kind-a: var(--dti-ok); --kind-b: color-mix(in srgb, var(--dti-ok) 68%, var(--dti-text)); }
    .dti-kind-icon.market   { --kind-a: var(--dti-err); --kind-b: color-mix(in srgb, var(--dti-err) 68%, var(--dti-text)); }
    .dti-title-with-icon { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .dti-title-with-icon .dti-title-text { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-brief-kind { font-size: 13px; font-weight: 600; color: var(--dti-text); white-space: nowrap; }
    .dti-brief-top .dti-cat { font-size: 11.5px; height: 18px; }
    .dti-brief-spacer { flex: 1 1 auto; min-width: 0; }
    .dti-brief-time { font-size: 12px; color: var(--dti-caption); white-space: nowrap;
      font-variant-numeric: tabular-nums; }
    .dti-brief-open { display: grid; place-items: center; flex: none;
      width: 24px; height: 24px; border-radius: 7px; font-size: 14px;
      color: var(--dti-text-dim); border: 0.5px solid var(--dti-line-soft);
      background: var(--dti-surface); }
    .dti-brief-title { font-size: 16px; font-weight: 650; line-height: 22px;
      color: var(--dti-text); overflow: hidden; text-overflow: ellipsis;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .dti-brief-summary { font-size: 13.5px; line-height: 20px; color: var(--dti-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 6; -webkit-box-orient: vertical; }
    @media (max-width: 640px) {
      .dti-brief-card { padding: 10px 12px 12px; }
      .dti-brief-title { font-size: 15px; }
    }
    /* A five-column task row cannot fit a phone: drop the time and status
       columns, keeping the pick box, the title and the actions. */
    @media (max-width: 760px) {
      /* A fixed 96px label leaves no room for the value on a phone. */
      .dti-kv { flex-direction: column; gap: 2px; }
      .dti-k { width: auto; }
      .dti-task-row { grid-template-columns: 24px 38px minmax(0, 1fr) auto; gap: 10px; }
      .dti-task-sched, .dti-task-next { display: none; }
      .dti-table-head { grid-template-columns: 24px 38px minmax(0, 1fr) auto; }
      .dti-table-head > span:nth-child(4), .dti-table-head > span:nth-child(5) { display: none; }
    }
    /* Stats are panels, so they share the panel family's rule, radius and
       padding; only the type scale differs. */
    .dti-stat { display: flex; flex-direction: column; gap: 2px; min-height: 66px;
      padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); transition: border-color .15s, background .15s, transform .15s; }
    .dti-stat-btn { padding: 0; text-align: left; font: inherit; cursor: pointer;
      display: block; width: 100%; background: transparent; border: 0; }
    .dti-stat-btn:hover .dti-stat { border-color: var(--dti-line); background: var(--dti-hover); transform: translateY(-1px); }
    .dti-stat-btn:focus-visible .dti-stat { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-stat-label { display: flex; align-items: center; gap: 4px;
      font-size: 11.5px; line-height: 17px; color: var(--dti-caption); }
    .dti-stat-value { font-size: 23px; font-weight: 600; line-height: 28px;
      color: var(--dti-text); font-variant-numeric: tabular-nums; }
    .dti-stat-err { color: var(--dti-err); }
    .dti-stat-hint { margin-top: 1px; font-size: 11px; color: var(--dti-text-mute);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* A small category chip: the label alone did not separate a daily report
       from a monitor task when scanning the list. */
    .dti-cat { display: inline-flex; align-items: center; height: 17px; padding: 0 6px;
      border-radius: 999px; font-size: 10.5px; font-weight: 500;
      background: color-mix(in srgb, var(--dti-business) 10%, var(--dti-card));
      color: var(--dti-business); }
    .dti-cat-market, .dti-cat-monitor { background: color-mix(in srgb, var(--dti-warn) 12%, var(--dti-card)); color: var(--dti-warn); }
    .dti-cat-weekly, .dti-cat-review { background: color-mix(in srgb, var(--dti-ok) 12%, var(--dti-card)); color: var(--dti-ok); }
    .dti-cat-monthly, .dti-cat-research { background: color-mix(in srgb, var(--dti-heat-4) 22%, var(--dti-card)); color: var(--dti-text); }
    .dti-task-row { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 11px 16px; min-height: 57px;
      position: relative;
      border-top: 0.5px solid var(--dti-line-soft);
      background: var(--dti-card); transition: background .15s; }
    /* The table header already rules the top of the list, so the first row drops
       its top divider instead of doubling the line (CapGen .capital-automation-trow). */
    .dti-table-head + .dti-task-row { border-top: 0; }
    .dti-task-main { cursor: pointer; }
    /* Hover the clickable title and lift the whole row, matching the report
       cards' .dti-card-click:hover affordance. */
    .dti-task-row:has(.dti-task-main:hover) { background: var(--dti-hover); }
    .dti-task-row:hover, .dti-task-row:focus-within { z-index: 5; }
    /* The row is a four-column grid, so the wrapper dissolves and its children
       land in columns two and three; the action group takes column four. */
    .dti-task-cols { display: contents; }
    .dti-task-actions { display: flex; align-items: center; justify-content: flex-end;
      gap: 8px; min-width: 0; }
    .dti-task-time { justify-self: start; font-size: 12px; color: var(--dti-text-mute); white-space: nowrap; }
    .dti-task-iconcell { display: flex; align-items: center; justify-content: center; }
    .dti-task-titleblock { display: flex; flex-direction: column; gap: 3px; min-width: 0; cursor: pointer; }
    .dti-task-namerow { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .dti-task-namerow .dti-card-title { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .dti-tag { display: inline-flex; align-items: center; height: 17px; padding: 0 6px; border-radius: 6px;
      font-size: 10.5px; color: var(--dti-text-mute); background: var(--dti-surface-alt); border: 0.5px solid var(--dti-line-soft); }
    .dti-task-desc { font-size: 12px; line-height: 17px; color: var(--dti-text-dim);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-task-sched, .dti-task-next { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-task-sched-trigger, .dti-task-next-at { font-size: 12px; color: var(--dti-text);
      font-variant-numeric: tabular-nums; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-task-sched-zone, .dti-task-next-rel { font-size: 11px; color: var(--dti-caption); }
    .dti-task-statuscell { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .dti-btn-sm { height: 26px; padding: 0 10px; font-size: 12px; }
    .dti-row-gap { display: flex; align-items: center; gap: 8px; flex: none; }
    .dti-detail { display: flex; flex-direction: column; gap: 12px; }
    .dti-detail-head { display: flex; flex-direction: column; gap: 4px; }
    /* Identity block: an icon tile anchors the header the way the reference page
       does; without it the detail view opened on a bare line of text. */
    .dti-detail-identity { display: flex; align-items: flex-start; gap: 12px; min-width: 0; }
    .dti-detail-icon { display: grid; place-items: center; flex: none;
      width: 40px; height: 40px; border-radius: 12px; font-size: 18px;
      background: color-mix(in srgb, var(--dti-business) 12%, var(--dti-card));
      color: var(--dti-business); }
    .dti-detail-heading { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .dti-detail-namerow { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .dti-detail-sub { font-size: 12px; line-height: 18px; color: var(--dti-text-dim);
      overflow: hidden; text-overflow: ellipsis; display: -webkit-box;
      -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
    .dti-detail-title { font-size: 16px; font-weight: 600; color: var(--dti-text); margin: 0; }
    .dti-detail-pane { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-kv { display: flex; gap: 12px; align-items: flex-start; padding: 8px 0;
      border-bottom: 0.5px solid var(--dti-border); }
    .dti-k { font-size: 12px; color: var(--dti-text-mute); width: 96px; flex: none; }
    .dti-v { font-size: 13px; color: var(--dti-text); word-break: break-word; }
    .dti-tasks-page { display: flex; flex-direction: column; gap: 18px; }
    /* Search pill mirrors CapGen: icon + transparent input, blue border on focus. */
    .dti-task-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px; }
    .dti-search { display: inline-flex; align-items: center; gap: 6px; box-sizing: border-box; height: 30px; padding: 0 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: 999px; background: var(--dti-card); color: var(--dti-muted);
      margin-left: 0; }
    .dti-search:focus-within { border-color: var(--dti-brand); box-shadow: 0 0 0 2px color-mix(in srgb, var(--dti-brand) 20%, transparent); }
    .dti-search svg { flex: none; color: var(--dti-muted); }
    .dti-search input { width: 140px; min-width: 0; padding: 0; border: 0; outline: 0; background: transparent; color: var(--dti-text); font: inherit; font-size: 12px; }
    .dti-search input::placeholder { color: var(--dti-caption); }
    /* Type filter: a CapGen-style pill dropdown sitting just before the search. */
    .dti-type-filter-wrap { position: relative; display: inline-flex; align-items: center; margin-left: auto; }
    .dti-type-filter { appearance: none; -webkit-appearance: none; height: 30px; padding: 0 28px 0 12px;
      border: 0.5px solid var(--dti-line-soft); border-radius: 999px; background: var(--dti-card); color: var(--dti-text);
      font: inherit; font-size: 12px; cursor: pointer; }
    .dti-type-filter:hover { border-color: var(--dti-line); }
    .dti-type-filter:focus-visible { outline: 2px solid color-mix(in srgb, var(--dti-brand) 22%, transparent); outline-offset: 0; border-color: var(--dti-brand); }
    .dti-type-filter-chev { position: absolute; right: 10px; pointer-events: none; color: var(--dti-muted); }
    .dti-filter-row { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    /* Same chip language as the runs page filter (.dti-run-filter): a transparent
       pill that tints on hover and reads as a filled accent when active. */
    .dti-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px;
      border: 0; border-radius: 999px; background: transparent; color: var(--dti-text-mute); font: inherit;
      font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .dti-filter:hover { background: var(--dti-hover); color: var(--dti-text); }
    .dti-filter-on, .dti-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--dti-business) 11%, var(--dti-card));
      box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--dti-business) 28%, transparent); color: var(--dti-business); font-weight: 600; }
    .dti-board-filter { margin: 0; }
    .dti-board-head { display: flex; flex-direction: column; gap: 14px; }
    .dti-runs-page { display: flex; flex-direction: column; gap: 14px; }
    /* CapGen draws runs as one continuous list: a rule between rows, not a
       stack of separate cards, so a long history reads as a timeline. */
    /* Must outrank the base .dti-card rule; otherwise its align-items:center
       collapses the detail panel into a narrow centered column. */
    .dti-card.dti-run-row { display: flex; flex-direction: column; align-items: stretch;
      justify-content: flex-start; gap: 0; width: 100%; padding: 0;
      border-bottom: 0.5px solid var(--dti-line); transition: background .15s; }
    .dti-card.dti-run-row:last-child { border-bottom: 0; }
    .dti-card.dti-run-row:hover { background: var(--dti-hover); }
    /* Runs page header: title + hint, with the status filter as counted chips. */
    .dti-runs-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .dti-runs-headtext { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-runs-title { font-size: 14px; font-weight: 600; color: var(--dti-text); margin: 0; }
    .dti-runs-hint { font-size: 11.5px; color: var(--dti-caption); }
    .dti-run-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; }
    .dti-run-filter { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 28px; padding: 0 10px; border: 0; border-radius: 999px; background: transparent; color: var(--dti-text-mute); font: inherit; font-size: 12px; line-height: 28px; cursor: pointer; transition: background .15s, color .15s, box-shadow .15s; }
    .dti-run-filter:hover { background: var(--dti-hover); color: var(--dti-text); }
    .dti-run-filter[aria-pressed="true"] { background: color-mix(in srgb, var(--dti-business) 11%, var(--dti-card)); box-shadow: inset 0 0 0 .5px color-mix(in srgb, var(--dti-business) 28%, transparent); color: var(--dti-business); font-weight: 600; }
    .dti-run-filter:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 1px; }
    .dti-run-filtercount { display: inline-flex; align-items: center; justify-content: center; min-width: 17px; height: 17px; padding: 0 4px; border-radius: 999px; background: color-mix(in srgb, currentColor 13%, transparent); font-size: 10.5px; line-height: 17px; font-variant-numeric: tabular-nums; }
    .dti-run-filter[aria-pressed="true"] .dti-run-filtercount { background: var(--dti-business); color: var(--dti-surface); }
    .dti-run-summary { display: grid; grid-template-columns: minmax(0,1fr) auto;
      align-items: center; gap: 14px; padding: 12px 14px; cursor: pointer; }
    .dti-run-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; width: 100%; }
    .dti-run-titleline { display: flex; align-items: center; gap: 8px; min-width: 0; flex-wrap: wrap; }
    .dti-run-metaline { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; margin-top: 2px; }
    .dti-run-meta { font-size: 11px; line-height: 17px; color: var(--dti-caption); font-variant-numeric: tabular-nums; }
    .dti-run-headactions { display: flex; align-items: center; gap: 8px; flex: none; justify-self: end; }
    .dti-run-status { display: inline-flex; align-items: center; gap: 5px;
      font-size: 11.5px; font-weight: 500; line-height: 18px; color: var(--dti-text-dim); }
    .dti-run-status[data-status="succeeded"] { color: var(--dti-ok); }
    .dti-run-status[data-status="failed"], .dti-run-status[data-status="timed_out"], .dti-run-status[data-status="canceled"], .dti-run-status[data-status="blocked_requires_user"], .dti-run-status[data-status="unknown_after_restart"] { color: var(--dti-err); }
    .dti-run-status[data-status="queued"], .dti-run-status[data-status="starting"], .dti-run-status[data-status="running"] { color: var(--dti-business); }
    .dti-run-statusdot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; flex: none; }
    .dti-run-errorbadge { box-sizing: border-box; display: inline-flex; align-items: center; gap: 4px; height: 20px; padding: 0 8px; border: 0.5px solid color-mix(in srgb, currentColor 38%, var(--dti-line-soft)); border-radius: 999px; background: color-mix(in srgb, currentColor 8%, var(--dti-card)); color: var(--dti-warn); font: inherit; font-size: 11px; font-weight: 500; line-height: 18px; white-space: nowrap; cursor: pointer; }
    .dti-run-errorbadge:hover { background: color-mix(in srgb, currentColor 14%, var(--dti-card)); }
    .dti-run-errorbadge[data-tone="error"] { color: var(--dti-err); }
    .dti-run-errorchev { font-size: 9px; }
    .dti-run-errors { display: flex; flex-direction: column; gap: 8px; margin: 0 14px 12px; padding: 9px 11px; border: 0.5px solid var(--dti-line-soft); border-radius: 10px; background: var(--dti-surface-alt); max-height: 420px; overflow: auto; }
    .dti-run-error { display: grid; grid-template-columns: 6px minmax(0,1fr) auto; align-items: start; gap: 8px; color: var(--dti-text-dim); font-size: 11.5px; line-height: 17px; }
    .dti-run-errordot { width: 6px; height: 6px; margin-top: 5px; border-radius: 50%; background: var(--dti-warn); flex: none; }
    .dti-run-error[data-severity="error"] .dti-run-errordot { background: var(--dti-err); }
    .dti-run-errorbody { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
    .dti-run-errorhead { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; min-width: 0; }
    .dti-run-errortool { color: var(--dti-text); font-size: 11px; font-weight: 600; font-family: ui-monospace, SFMono-Regular, monospace; }
    .dti-run-errorcall { color: var(--dti-caption); font-size: 10.5px; font-family: ui-monospace, SFMono-Regular, monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .dti-run-errormessage { min-width: 0; overflow-wrap: anywhere; white-space: pre-wrap; }
    .dti-run-errormessage.dti-clamped { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; cursor: pointer; }
    .dti-run-errormore { align-self: flex-start; padding: 0; border: 0; background: none; color: var(--dti-business); font: inherit; font-size: 10.5px; cursor: pointer; }
    .dti-run-errorcode { max-width: 200px; overflow: hidden; color: var(--dti-caption); font-size: 10.5px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, monospace; }
    .dti-btn-danger { color: var(--dti-err); border-color: color-mix(in srgb, var(--dti-err) 40%, var(--dti-line-soft)); }
    .dti-btn-danger:hover { background: color-mix(in srgb, var(--dti-err) 10%, var(--dti-card)); }
    .dti-running-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--dti-warn); border-radius: 8px;
      font-size: 12.5px; color: var(--dti-text); }
    .dti-live-dot { width: 8px; height: 8px; border-radius: 50%; flex: none;
      background: var(--dti-warn); animation: dti-pulse 1.4s ease-in-out infinite; }
    @keyframes dti-pulse { 0%, 100% { opacity: 1 } 50% { opacity: 0.25 } }
    .dti-modal-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.35);
      display: flex; align-items: center; justify-content: center; z-index: 60; padding: 24px; }
    .dti-modal { background: var(--dti-card); border-radius: var(--dti-radius-panel); padding: 20px;
      width: min(560px, 100%); max-height: 86vh; overflow: auto;
      display: flex; flex-direction: column; gap: 12px;
      border: 0.5px solid var(--dti-border); }
    .dti-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-modal-new { width: min(640px, 100%); }
    .dti-modal-title { flex: 1; font-size: 15px; font-weight: 600; }
    .dti-modal-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 4px; }
    .dti-modal-headline { display: flex; align-items: center; gap: 10px; }
    .dti-modal-section { display: flex; flex-direction: column; gap: 6px; }
    .dti-prompt-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--dti-text-dim); }
    .dti-skeleton { display: flex; flex-direction: column; gap: 10px; padding: 12px 0; }
    .dti-skeleton-row { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card);
      background: var(--dti-card); }
    .dti-skeleton-bar { height: 10px; border-radius: 4px; background: var(--dti-surface-alt);
      animation: dti-shimmer 1.5s ease-in-out infinite; }
    .dti-skeleton-lg { width: 42%; }
    .dti-skeleton-sm { width: 68%; height: 8px; }
    @keyframes dti-shimmer { 0%, 100% { opacity: 0.55 } 50% { opacity: 1 } }

    /* P6 page skeletons: full-layout placeholders painted synchronously before
       the first fetch resolves. The base Skeleton above remains the small atom. */
    .dti-skel { display: flex; flex-direction: column; gap: 14px; padding: 6px 0; }
    .dti-skel-bar { height: 10px; border-radius: 4px; background: var(--dti-surface-alt);
      animation: dti-shimmer 1.5s ease-in-out infinite; }
    .dti-skel-stats { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; }
    .dti-skel-stat { min-height: 64px; padding: 12px 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel); background: var(--dti-card); }
    .dti-skel-split { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 320px);
      gap: 20px; align-items: start; }
    .dti-skel-main, .dti-skel-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
    .dti-skel-card { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-card-head { display: flex; align-items: center; gap: 8px; }
    .dti-skel-chip { width: 42px; height: 14px; border-radius: 999px; background: var(--dti-surface-alt); flex: none; }
    .dti-skel-filters { display: flex; align-items: center; gap: 8px; }
    .dti-skel-filter { width: 64px; height: 26px; border-radius: 999px; background: var(--dti-surface-alt); }
    .dti-skel-search { flex: 1; max-width: 260px; height: 26px; border-radius: 8px; background: var(--dti-surface-alt); }
    .dti-skel-thead { height: 30px; border-radius: 6px; background: var(--dti-surface-alt); }
    .dti-skel-trow { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) minmax(0,1fr) minmax(0,1fr) minmax(0,0.8fr);
      gap: 10px; align-items: center; padding: 12px 14px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-heat { height: 180px; border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-skel-run { padding: 14px; display: flex; flex-direction: column; gap: 9px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-detail-head { display: flex; flex-direction: column; gap: 10px; padding: 8px 0 4px; }
    .dti-skel-body { gap: 12px; }
    .dti-skel-line-row { display: flex; align-items: center; gap: 14px; }
    .dti-skel-article { display: flex; flex-direction: column; gap: 12px; padding: 22px 26px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-skel-article-body { display: flex; flex-direction: column; gap: 10px; padding-top: 8px; }
    .dti-state-with-error { display: flex; flex-direction: column; gap: 12px; }
    /* Motion preference is global: every shimmer/pulse stops, not just the base
       skeleton, otherwise the newer page skeletons would still animate. */
    @media (prefers-reduced-motion: reduce) {
      .dti-skel-bar, [class*="dti-skel"] .dti-skel-bar, .dti-skeleton-bar,
      .dti-skel-chip, .dti-skel-filter, .dti-skel-search, .dti-skel-thead,
      .dti-live-dot { animation: none !important; }
    }
    .dti-health { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-health-inrail { padding: 0; border: 0; background: transparent; }
    .dti-health-chips { display: flex; flex-wrap: wrap; gap: 8px; }
    .dti-health-chip { display: inline-flex; align-items: baseline; gap: 6px; padding: 5px 10px;
      border: 0.5px solid var(--dti-border); border-radius: 999px; font-size: 12px; }
    .dti-health-num { font-weight: 600; color: var(--dti-text); }
    .dti-health-label { color: var(--dti-text-mute); }
    .dti-health-block { display: flex; flex-direction: column; gap: 4px; padding-top: 6px; }
    .dti-health-title { font-size: 12px; color: var(--dti-text-mute); }
    .dti-health-row { display: flex; align-items: center; gap: 10px; font-size: 12.5px; padding: 3px 0; }
    .dti-health-name { color: var(--dti-text); }
    .dti-pager { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; }
    .dti-reports-page { display: flex; flex-direction: column; gap: 12px; }
    .dti-card-today { border-color: var(--dti-brand); }
    .dti-split { display: grid; grid-template-columns: minmax(0,1fr) minmax(280px, 320px); gap: 20px; align-items: start; }
    .dti-split-main { min-width: 0; }
    /* The rail stacks panels; the heatmap and the health block sit side by side
       in one column, so the rail needs its own vertical rhythm. */
    .dti-split-rail { display: flex; flex-direction: column; gap: 12px; min-width: 0;
      position: sticky; top: 12px; }
    .dti-rail { display: flex; flex-direction: column; gap: 10px; padding: 12px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); position: sticky; top: 12px; }
    .dti-rail-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
    .dti-rail-toggle { border: 0; background: transparent; cursor: pointer; font-size: 15px;
      color: var(--dti-text-mute); padding: 2px 6px; }
    .dti-rail-chips { display: flex; flex-wrap: wrap; gap: 6px; }
    .dti-rail-block { display: flex; flex-direction: column; gap: 4px; padding-top: 8px;
      border-top: 0.5px solid var(--dti-border); }
    .dti-rail-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; }
    .dti-rail-link { border: 0; background: transparent; cursor: pointer; text-align: left;
      font-size: 12.5px; color: var(--dti-brand); padding: 3px 0; }
    @media (max-width: 900px) { .dti-split { grid-template-columns: minmax(0,1fr); } }
    .dti-menu-wrap { position: relative; }
    .dti-menu-btn { display: inline-grid; place-items: center; min-width: 26px; height: 24px;
      border: 0; border-radius: 6px; background: transparent; cursor: pointer;
      font-size: 15px; line-height: 1; color: var(--dti-text-mute); padding: 0 4px; transition: background .15s, color .15s; }
    .dti-menu-btn:hover, .dti-menu-btn[aria-expanded="true"] { background: var(--dti-hover); color: var(--dti-text); }
    /* Dropdown menu, CapGen style: a rounded card of icon+label rows, a hairline
       divider before the destructive/hibernate group, and a hover tint per row. */
    .dti-menu { position: absolute; right: 0; top: calc(100% + 6px); z-index: 30; min-width: 200px;
      display: flex; flex-direction: column; padding: 6px;
      background: var(--dti-card); border: 0.5px solid var(--dti-line-soft);
      border-radius: 12px; box-shadow: 0 12px 32px rgba(15,17,21,.16), 0 2px 6px rgba(15,17,21,.08); }
    .dti-menu-item { display: flex; align-items: center; gap: 10px; width: 100%;
      border: 0; background: transparent; cursor: pointer; text-align: left; font: inherit;
      font-size: 13px; line-height: 20px; color: var(--dti-text); padding: 8px 10px; border-radius: 8px;
      transition: background .15s, color .15s; }
    .dti-menu-item:hover, .dti-menu-item:focus-visible { background: var(--dti-hover); outline: none; }
    .dti-menu-icon { display: inline-flex; flex: none; width: 18px; height: 18px; color: var(--dti-text-mute); }
    .dti-menu-icon svg { width: 18px; height: 18px; display: block; }
    .dti-menu-item:hover .dti-menu-icon { color: var(--dti-text); }
    .dti-menu-sep { height: 1px; margin: 6px 6px; background: var(--dti-line-soft); }
    .dti-menu-danger { color: var(--dti-err); }
    .dti-menu-danger .dti-menu-icon { color: var(--dti-err); }
    .dti-menu-danger:hover, .dti-menu-danger:focus-visible { background: color-mix(in srgb, var(--dti-err) 10%, var(--dti-card)); }
    .dti-empty-actions { display: flex; align-items: center; gap: 12px; padding-top: 12px; }
    /* Table container mirrors CapGen's .capital-automation-table: one card with
       a single outer border, the header ruled by the soft line. */
    /* Menus fly out of the row; clipping the table cuts them off on the last rows. */
    .dti-table { overflow: visible; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-th { border: 0; background: transparent; padding: 0; font: inherit;
      font-size: 11.5px; color: var(--dti-caption); cursor: pointer; text-align: left; }
    .dti-th:hover { color: var(--dti-text); }
    .dti-th-on { color: var(--dti-text); font-weight: 500; }
    .dti-th-on::after { content: ' \u2193'; font-size: 10px; }
    /* These tracks must match .dti-task-row exactly: the header labels sit over
       the row cells, so a different ratio drifts every label off its column. */
    .dti-table-head { display: grid; grid-template-columns: 24px 38px minmax(0,1.8fr) 168px 150px 120px;
      align-items: center; gap: 14px; padding: 8px 16px; font-size: 11.5px; color: var(--dti-caption);
      border-bottom: 0.5px solid var(--dti-line-soft); }
    /* Page-level banner: a host-wide problem (storage down, load failed) has to
       surface once at the top, not only inside the block that noticed it. */
    .dti-banner { display: flex; align-items: center; gap: 8px; box-sizing: border-box;
      width: 100%; padding: 10px 13px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-panel); background: var(--dti-card);
      color: var(--dti-text-dim); font-size: 12px; line-height: 19px; }
    .dti-banner-warn { border-color: color-mix(in srgb, var(--dti-warn) 38%, var(--dti-line-soft)); color: var(--dti-warn); }
    .dti-banner-err { border-color: color-mix(in srgb, var(--dti-err) 38%, var(--dti-line-soft)); color: var(--dti-err); }
    .dti-banner-text { flex: 1; min-width: 0; }
    .dti-banner-close { display: grid; place-items: center; flex: none; width: 20px; height: 20px; padding: 0;
      border: 0; border-radius: 6px; background: transparent; color: inherit; font-size: 15px; line-height: 1;
      cursor: pointer; opacity: .7; }
    .dti-banner-close:hover { opacity: 1; background: color-mix(in srgb, currentColor 12%, transparent); }
    .dti-pick { width: 14px; height: 14px; margin: 0; cursor: pointer; accent-color: var(--dti-business); }
    .dti-row-picked { background: var(--dti-hover); }
    .dti-bulk-bar { display: flex; align-items: center; gap: 8px; padding: 8px 12px;
      border: 0.5px solid var(--dti-business); border-radius: var(--dti-radius-card);
      background: color-mix(in srgb, var(--dti-business) 8%, transparent); }
    .dti-detail-titlerow { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-action { display: inline-flex; align-items: center; gap: 8px; }
    .dti-action-error { font-size: 11.5px; color: var(--dti-err); }
    /* The form reads in two columns: what the task is on the left, when it runs
       on the right. One long column buried the trigger settings. */
    /* Rows, not columns: title/category, then the description across, then the
       order beside the right panel. Each row aligns on its own top edge. */
    .dti-form-grid { display: flex; flex-direction: column; gap: 14px; }
    .dti-form-row2 { display: grid; grid-template-columns: minmax(0,1.6fr) minmax(140px,.75fr);
      gap: 12px; align-items: start; }
    /* The four schedule controls read as one band: category, cadence, clock, zone. */
    .dti-schedule-row { display: grid; grid-template-columns: minmax(0,1.2fr) minmax(0,.9fr) minmax(100px,.7fr) minmax(0,1fr);
      gap: 12px; align-items: start; }
    .dti-schedule-row .dti-input-time { width: 100%; }
    .dti-form-span { display: block; }
    .dti-form-split { display: grid; grid-template-columns: minmax(0,1.35fr) minmax(280px,1fr);
      gap: 18px; align-items: start; }
    .dti-form-side { display: flex; flex-direction: column; gap: 14px; min-width: 0; }
    .dti-form-note { font-size: 11.5px; line-height: 17px; color: var(--dti-text-mute); margin-top: -6px; }
    .dti-form-actions { display: flex; align-items: center; gap: 10px;
      padding-top: 10px; margin-top: 4px; border-top: 0.5px solid var(--dti-line-soft); }
    .dti-form-section { display: flex; flex-direction: column; gap: 2px; padding-top: 6px;
      border-top: 0.5px solid var(--dti-line-soft); }
    .dti-form-card > .dti-field + .dti-field { padding-top: 10px; border-top: 0.5px solid var(--dti-line-soft); }
    .dti-form-card { display: flex; flex-direction: column; gap: 12px; padding: 12px 14px; flex: 1 1 auto;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-surface-alt); }
    .dti-count { margin-left: auto; font-weight: 400; color: var(--dti-caption); }
    .dti-static { font-size: 12.5px; color: var(--dti-text-dim); }
    .dti-static-control { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--dti-surface-alt);
      box-shadow: inset 0 0 0 0.5px var(--dti-line-soft); white-space: nowrap; }
    .dti-static-pill { display: inline-flex; align-items: center; height: 30px; padding: 0 10px;
      border-radius: 6px; background: var(--dti-surface-alt); width: 100%; }
    .dti-field-note { font-size: 11px; line-height: 16px; color: var(--dti-caption); }
    .dti-trigger-grid { display: flex; flex-wrap: wrap; gap: 10px; align-items: flex-end; }
    .dti-inline-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
    .dti-inline-label { font-size: 11px; color: var(--dti-caption); }
    .dti-row-between { justify-content: space-between; width: 100%; }
    /* One row per notification: label left, switch right, like a settings list. */
    .dti-notify-row { display: flex; align-items: center; justify-content: space-between;
      gap: 12px; width: 100%; padding: 9px 0; border: 0; border-top: 0.5px solid var(--dti-line-soft);
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .dti-notify-row:first-of-type { border-top: 0; }
    .dti-notify-label { font-size: 12.5px; color: var(--dti-text); }
    .dti-notify-row .dti-switch-on { background: var(--dti-business); box-shadow: none; }
    .dti-textarea-sm { min-height: 34px; padding-top: 7px; padding-bottom: 7px; }
    @media (max-width: 900px) { .dti-form-split, .dti-form-row2, .dti-schedule-row { grid-template-columns: minmax(0,1fr); }
      .dti-run-summary { grid-template-columns: minmax(0,1fr); }
      .dti-run-actions { grid-template-columns: minmax(0,1fr); } }
    .dti-form { display: flex; flex-direction: column; gap: 14px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-field { display: flex; flex-direction: column; gap: 6px; }
    .dti-field-label { display: flex; align-items: baseline; justify-content: space-between;
      gap: 6px; font-size: 12px; line-height: 18px; color: var(--dti-text-dim); font-weight: 500; }
    .dti-input, .dti-select, .dti-textarea { font-size: 13px; color: var(--dti-text);
      background: var(--dti-surface); border: 0.5px solid var(--dti-border);
      border-radius: 6px; font-family: inherit; box-sizing: border-box;
      transition: border-color .15s; }
    .dti-input, .dti-select { height: 30px; padding: 0 10px; }
    .dti-textarea { padding: 7px 10px; resize: vertical; line-height: 19px; }
    .dti-input:focus, .dti-select:focus, .dti-textarea:focus { outline: none; border-color: var(--dti-brand); }
    .dti-input:focus-visible, .dti-select:focus-visible, .dti-textarea:focus-visible { outline: 2px solid color-mix(in srgb, var(--dti-brand) 22%, transparent); outline-offset: 0; border-color: var(--dti-brand); }
    /* Keyboard focus was invisible on the card and button surfaces. */
    .dti-card-click:focus-visible, .dti-task-main:focus-visible, .dti-stat-btn:focus-visible,
    .dti-btn:focus-visible, .dti-filter:focus-visible, .dti-day:focus-visible,
    .dti-rail-link:focus-visible, .dti-rail-toggle:focus-visible, .dti-menu-btn:focus-visible,
    .dti-menu-item:focus-visible, .dti-heat-cell:focus-visible {
      outline: 2px solid var(--dti-focus); outline-offset: -2px; }
    .dti-input-time { width: 120px; }
    .dti-select { width: 120px; }
    .dti-days { display: flex; gap: 6px; }
    .dti-day { width: 30px; height: 30px; font-size: 12px; border-radius: 8px; cursor: pointer;
      color: var(--dti-text-dim); background: var(--dti-surface);
      border: 0.5px solid var(--dti-border); }
    .dti-day-on { color: var(--dti-brand); border-color: var(--dti-brand); }
    /* A switch reads as state at a glance; a checkbox next to a label does not. */
    .dti-notify { display: flex; flex-direction: column; gap: 6px; }
    .dti-switch { display: flex; align-items: center; gap: 10px; padding: 0; border: 0;
      background: transparent; font: inherit; cursor: pointer; text-align: left; }
    .dti-switch-track { position: relative; flex: none; width: 34px; height: 20px; border-radius: 999px;
      background: var(--dti-surface-alt); box-shadow: inset 0 0 0 0.5px var(--dti-border);
      transition: background .15s; }
    .dti-switch-knob { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px;
      border-radius: 50%; background: var(--dti-card); box-shadow: 0 1px 2px rgba(0,0,0,.2);
      transition: transform .15s; }
    .dti-switch-on .dti-switch-track { background: var(--dti-business); box-shadow: none; }
    .dti-switch-on .dti-switch-knob { transform: translateX(14px); }
    .dti-switch-label { font-size: 12.5px; color: var(--dti-text); }
    .dti-switch:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-form-foot { display: flex; align-items: center; gap: 12px; }
    .dti-form-ok { font-size: 11.5px; color: var(--dti-ok); }
    .dti-advanced { border: 0.5px solid var(--dti-border); border-radius: 8px; padding: 8px 12px; }
    .dti-advanced summary { cursor: pointer; }
    .dti-limit-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding-top: 10px; }
    .dti-tpl-section { display: flex; flex-direction: column; gap: 8px; }
    /* 12-month activity calendar: a wide panel with a weekday gutter on the
       left and a horizontally scrollable grid of week columns on the right.
       Dots ride a green ramp by volume; a failed day is a red-outlined cell. */
    /* Full-year activity calendar modelled on the CapGen run-history panel:
       a weekday gutter, a month row and a column-major week grid. Cells ride a
       white-to-green ramp by daily volume; a failed day keeps that volume colour
       and gains a red inset ring, so the ring never hides how busy it was. */
    .dti-heat { position: relative; display: flex; flex-direction: column; gap: 12px; padding: 16px 18px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card);
      --dti-heat-gap: 3px; --dti-heat-month-h: 16px; }
    .dti-heat-full { width: 100%; }
    .dti-heat-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px 16px; flex-wrap: wrap; }
    .dti-heat-headtit { display: flex; align-items: baseline; gap: 8px; min-width: 0; }
    .dti-heat-title { font-size: 13.5px; font-weight: 600; color: var(--dti-text); }
    .dti-heat-sub { font-size: 11.5px; color: var(--dti-caption); }
    .dti-heat-stats { display: flex; align-items: center; gap: 14px; font-size: 12px; color: var(--dti-text-dim); flex-wrap: wrap; }
    .dti-heat-stat { display: inline-flex; align-items: center; gap: 5px; }
    .dti-heat-stat b { font-weight: 600; color: var(--dti-text); font-variant-numeric: tabular-nums; }
    .dti-heat-stat-total { color: var(--dti-caption); padding-left: 14px; border-left: 0.5px solid var(--dti-border); }
    .dti-heat-dot { width: 8px; height: 8px; border-radius: 50%; flex: none; }
    .dti-heat-dot-ok { background: var(--dti-ok); }
    .dti-heat-dot-err { background: var(--dti-err); }
    .dti-heat-body { display: flex; align-items: flex-start; gap: 8px; min-width: 0; }
    .dti-heat-weekdays { flex: none; display: grid; grid-template-rows: repeat(7, 1fr); gap: var(--dti-heat-gap);
      width: 26px; align-self: stretch; padding-top: calc(var(--dti-heat-month-h) + 6px);
      color: var(--dti-caption); font-size: 10.5px; line-height: 1; }
    .dti-heat-weekday { display: flex; align-items: center; justify-content: flex-end; padding-right: 2px; }
    .dti-heat-scroll { flex: 1 1 auto; min-width: 0; overflow-x: auto; overflow-y: hidden; padding-bottom: 2px; scrollbar-width: thin; }
    .dti-heat-canvas { min-width: 620px; }
    .dti-heat-months { display: grid; gap: var(--dti-heat-gap); height: var(--dti-heat-month-h); margin-bottom: 6px; }
    .dti-heat-month { color: var(--dti-caption); font-size: 10.5px; line-height: var(--dti-heat-month-h);
      white-space: nowrap; justify-self: start; letter-spacing: .01em; }
    .dti-heat-grid { display: grid; grid-template-rows: repeat(7, auto); gap: var(--dti-heat-gap); }
    .dti-heat-cell { display: block; min-width: 0; aspect-ratio: 1 / 1; border-radius: 2.5px; box-sizing: border-box;
      background: var(--dti-heat-0); box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dti-border) 45%, transparent);
      transition: background .12s, box-shadow .12s, outline-color .12s; }
    .dti-heat-l0 { background: var(--dti-heat-0); }
    .dti-heat-l1 { background: var(--dti-heat-1); }
    .dti-heat-l2 { background: var(--dti-heat-2); }
    .dti-heat-l3 { background: var(--dti-heat-3); }
    .dti-heat-l4 { background: var(--dti-heat-4); }
    .dti-heat-fail { box-shadow: inset 0 0 0 1.5px var(--dti-err); }
    /* Days after today: keep the year's shape without pretending they are quiet. */
    .dti-heat-future { background: transparent; box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dti-border) 28%, transparent); }
    /* Hovering a day draws a dark frame around the point (kept outside the cell
       so a failed day's red inset ring still shows). */
    .dti-heat-cell:hover { outline: 1.5px solid var(--dti-text); outline-offset: 1px; }
    .dti-heat-foot { display: flex; align-items: center; justify-content: space-between; gap: 8px 14px; flex-wrap: wrap;
      color: var(--dti-caption); font-size: 11px; line-height: 16px; }
    .dti-heat-range { font-variant-numeric: tabular-nums; }
    .dti-heat-tip { position: absolute; z-index: 5; min-width: 128px; max-width: 220px; padding: 7px 9px;
      border: 0.5px solid var(--dti-line); border-radius: 9px; background: var(--dti-card);
      box-shadow: 0 8px 22px color-mix(in srgb, var(--dti-text) 26%, transparent);
      color: var(--dti-text); pointer-events: none; transform: translate(-50%, -100%); }
    .dti-heat-tipdate { display: block; font-size: 11.5px; font-weight: 600; line-height: 16px; white-space: nowrap; }
    .dti-heat-tipmeta { display: block; margin-top: 2px; color: var(--dti-caption); font-size: 11px; line-height: 16px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .dti-notices { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-notices-inrail { padding: 0; border: 0; background: transparent; }
    .dti-notices-inrail .dti-notice-title { max-width: none; }
    .dti-notice-list { display: flex; flex-direction: column; gap: 6px; }
    /* Severity ladder on the notice row: a neutral bar for info, then warn/err
       recolour the bar and tint the row. info stays neutral (not ok-green)
       because paused / never-run are not a success signal. */
    .dti-notice-row { display: flex; align-items: center; gap: 8px; min-width: 0;
      padding: 6px 10px 6px 12px; border-left: 2px solid var(--dti-border); border-radius: 6px; }
    .dti-notice-row:has(.dti-pill-warn) { border-left-color: var(--dti-warn);
      background: color-mix(in srgb, var(--dti-warn) 14%, transparent); }
    .dti-notice-row:has(.dti-pill-err) { border-left-color: var(--dti-err);
      background: color-mix(in srgb, var(--dti-err) 14%, transparent); }
    .dti-notice-title { font-size: 13px; color: var(--dti-text); white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; flex: none; max-width: 260px; }
    .dti-notice-row .dti-card-meta { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-pill-warn { color: var(--dti-warn); border-color: var(--dti-warn); }
    .dti-heat-legend { display: flex; align-items: center; gap: 4px 5px; flex-wrap: wrap; }
    .dti-heat-legendlabel { font-size: 11px; color: var(--dti-caption); }
    .dti-heat-key { display: inline-flex; align-items: center; gap: 5px; margin-right: 7px; font-size: 11px; color: var(--dti-caption); }
    .dti-heat-sample { width: 10px; height: 10px; flex: none; border-radius: 2px;
      box-shadow: inset 0 0 0 0.5px color-mix(in srgb, var(--dti-border) 30%, transparent); }
    .dti-heat-failbox { width: 10px; height: 10px; flex: none; border-radius: 2px;
      background: var(--dti-heat-0); box-shadow: inset 0 0 0 1.5px var(--dti-err); }
    .dti-tpl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 10px; }
    .dti-tpl-card { display: flex; flex-direction: column; gap: 8px; padding: 14px;
    .dti-tpl-main { display: flex; flex-direction: column; gap: 8px; padding: 0; border: 0;
      background: transparent; text-align: left; cursor: pointer; color: inherit; font: inherit; }
    .dti-tpl-main:hover .dti-tpl-title { color: var(--dti-brand); }
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card); background: var(--dti-card); transition: border-color .15s, background .15s; }
    .dti-tpl-card:hover { border-color: var(--dti-line); }
    .dti-tpl-head { display: flex; align-items: center; gap: 8px; }
    .dti-tpl-title { font-size: 13px; font-weight: 600; color: var(--dti-text); }
    .dti-tpl-summary { font-size: 12px; line-height: 18px; color: var(--dti-text-dim);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    /* The meta line is long ("\u5185\u7F6E\u6A21\u677F \xB7 \u6BCF\u5468\u4E00 09:00"); without letting it
       shrink it squeezes the two buttons until they overlap. */
    .dti-tpl-foot { display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-top: auto; flex-wrap: wrap; }
    .dti-tpl-foot .dti-card-meta { min-width: 0; flex: 1 1 90px; white-space: normal; }
    .dti-tpl-foot .dti-row-gap { flex: none; flex-wrap: nowrap; }
    .dti-pre { font-size: 13px; line-height: 1.65; white-space: pre-wrap; word-break: break-word; margin: 0;
      color: var(--dti-text); font-family: inherit; }
    .dti-btn { height: 30px; padding: 0 14px; font-size: 13px; font-weight: 500; border-radius: 6px; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      color: var(--dti-text); background: var(--dti-surface);
      border: 0.5px solid var(--dti-border); white-space: nowrap;
      transition: background .15s, border-color .15s, color .15s; }
    .dti-btn:hover:not(:disabled) { background: var(--dti-hover); }
    .dti-btn:disabled { opacity: 0.5; cursor: not-allowed; }
    .dti-btn-primary { background: var(--dti-business); color: var(--dti-surface); border-color: transparent; }
    .dti-btn-primary:hover:not(:disabled) { background: color-mix(in srgb, var(--dti-business) 88%, var(--dti-text)); }
    .dti-card { display: flex; align-items: center; justify-content: space-between; gap: 12px;
      padding: 12px 14px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card);
      transition: border-color .15s, background .15s; }
    .dti-card-click { cursor: pointer; }
    .dti-card-click:hover { background: var(--dti-hover); }
    .dti-card-main { display: flex; flex-direction: column; gap: 3px; min-width: 0; flex: 1; }
    .dti-card-title { font-size: 13px; font-weight: 500; color: var(--dti-text);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-card-meta { display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
      font-size: 12px; line-height: 18px; color: var(--dti-text-mute); }
    .dti-pill { display: inline-flex; align-items: center; justify-content: center; justify-self: start;
      font-size: 11px; font-weight: 500; line-height: 17px; padding: 1px 6px;
      border-radius: var(--dti-radius-pill); white-space: nowrap;
      color: var(--dti-text-dim); background: var(--dti-surface-sunken); }
    .dti-pill-ok { color: var(--dti-ok); background: var(--dti-ok-soft); }
    /* Text and fill used the same token, so the label vanished. Tint the fill
       from the error colour instead. */
    .dti-pill-err { color: var(--dti-err); background: color-mix(in srgb, var(--dti-err) 14%, transparent); }
    .dti-empty-icon { display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px;
      font-size: 20px; line-height: 1; color: var(--dti-business);
      background: color-mix(in srgb, var(--dti-business) 12%, var(--dti-card)); }
    /* A dashed frame reads as "nothing here yet" instead of an unloaded page. */
    .dti-empty { display: flex; flex-direction: column; align-items: center; gap: 6px;
      padding: 42px 20px; text-align: center;
      border: 0.5px dashed var(--dti-line); border-radius: var(--dti-radius-card); }
    /* Host SegmentedControl exposes no size prop and draws a rounded-rect container
       with no border. Align to CapGen's pill (999px) + hairline border through
       className + structural selectors. The sliding indicator's 4px inset is tied
       to the host's 4px container padding, so that padding stays untouched and the
       selected-state colour remains host-controlled. */
    .dti-root .dti-segmented { border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-pill); }
    .dti-segmented [role="tab"] { border-radius: var(--dti-radius-pill); padding: 0 14px; font-size: 12.5px; }
    .dti-segmented > span[aria-hidden="true"] { border-radius: var(--dti-radius-pill); }
    .dti-empty-title { font-size: 13px; font-weight: 500; color: var(--dti-text-dim); }
    .dti-empty-hint { font-size: 12px; line-height: 18px; color: var(--dti-text-mute); max-width: 420px; }
    .dti-error { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 14px;
      border: 0.5px solid var(--dti-err); border-radius: var(--dti-radius-card);
      /* Fill and text were the same token, so the message was invisible. */
      background: color-mix(in srgb, var(--dti-err) 12%, var(--dti-card)); }
    .dti-error-text { font-size: 13px; line-height: 20px; color: var(--dti-err); }
    .dti-detail-body { padding: 16px 18px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-md { font-size: 13px; line-height: 1.7; color: var(--dti-text); }
    .dti-md-code { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12px; padding: 1px 5px; border-radius: 4px; background: var(--dti-surface-sunken); }
    .dti-md-link { color: var(--dti-brand); text-decoration: none; }
    .dti-md-link:hover { text-decoration: underline; }
    .dti-section-label { font-size: 12px; font-weight: 600; color: var(--dti-text-mute); margin-top: 26px;
      padding-bottom: 6px; border-bottom: 0.5px solid var(--dti-line-soft); }
    .dti-spinner { font-size: 13px; color: var(--dti-text-mute); padding: 32px 0; text-align: center; }
  `;function et(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return String(e);const s=r=>String(r).padStart(2,"0");return a.getFullYear()+"-"+s(a.getMonth()+1)+"-"+s(a.getDate())+" "+s(a.getHours())+":"+s(a.getMinutes())}function he(e){if(!e)return"";const a=new Date(e);if(Number.isNaN(a.getTime()))return"";const s=new Date;s.setHours(0,0,0,0);const r=new Date(a);r.setHours(0,0,0,0);const n=Math.round((r.getTime()-s.getTime())/864e5);return n===0?i("relToday"):n===1?i("relTomorrow"):n===2?i("relAfterTomorrow"):n>2?i("relDays",{n}):n===-1?i("relDaysAgo",{n:1}):n<-1?i("relDaysAgo",{n:Math.abs(n)}):""}function fe(){if(typeof document>"u")return;const e=document.getElementById(Jt);if(e){e.textContent!==Dt&&(e.textContent=Dt);return}const a=document.createElement("style");a.id=Jt,a.dataset.dtiPage="true",a.textContent=Dt,document.head.appendChild(a)}function Qt({size:e}){return t(ue,{size:e})}const xt=new Map,ot=new Map,Ft=1,Et="dti.page.snapshot.v1",$t=600*1e3,zt=200*1024,ge=/^(?:token|accessToken|refreshToken|secret|password|passwd|apiKey|apikey|authorization|cookie|setCookie|webhook|webhookUrl|prompt|instruction|html|raw|rawHtml|content|body|markdown|text|stack)$/i;let dt=0,lt=!1,It=0,Pt=0;function ct(){try{if(typeof performance<"u"&&performance&&typeof performance.now=="function")return performance.now()}catch{}return Date.now()}Pt=ct();function te(){It=ct()}function bt(e){return e==null||e===""?Et:Et+":"+String(e)}function xe(e){try{return typeof localStorage<"u"&&localStorage?localStorage.getItem(e):null}catch{return null}}function be(e,a){try{if(typeof localStorage<"u"&&localStorage)return localStorage.setItem(e,a),!0}catch{}return!1}function ve(e){try{typeof localStorage<"u"&&localStorage&&localStorage.removeItem(e)}catch{}}function _t(e,a){if(e==null)return e;if(typeof e=="string")return e.length>2048?e.slice(0,2048)+"\u2026":e;if(typeof e=="number"||typeof e=="boolean")return e;if(!(a>5)){if(Array.isArray(e)){const s=[];for(const r of e.slice(0,120)){const n=_t(r,a+1);n!==void 0&&s.push(n)}return s}if(typeof e=="object"){const s={};for(const r of Object.keys(e)){if(ge.test(r))continue;const n=_t(e[r],a+1);n!==void 0&&(s[r]=n)}return s}}}function Ht(e,a){try{const s=xe(bt(e));if(!s)return;const r=JSON.parse(s);if(!r||r.v!==Ft||typeof r.at!="number")return;const n=a===void 0?Date.now():Number(a);if(!Number.isFinite(n))return;if(n-r.at>$t){ve(bt(e));return}return r.data}catch{return}}function ee(e,a,s){try{const r=JSON.stringify(a);if(!r||r.length>zt)return!1;const n=_t(a,0),o={v:Ft,at:s===void 0?Date.now():Number(s),data:n},c=JSON.stringify(o);return!c||c.length>zt?!1:be(bt(e),c)}catch{return!1}}function it(e){const a=String(e||""),s=xt.get(a);if(s)return s;const r=Ht(a);if(r!==void 0){const n={data:r,status:"ready",updatedAt:Date.now(),fromSnapshot:!0};return xt.set(a,n),n}return null}function ye(){xt.clear(),ot.clear()}function vt(e,a){const s=String(e||"");if(ot.has(s))return ot.get(s);const r=fetch(ft+s,{headers:{accept:"application/json"}}).then(async o=>{if(o.status===404){const d=new Error("host_not_ready");throw d.code="host_not_ready",d}const c=await o.json().catch(()=>({}));if(!o.ok)throw new Error(c.reason||c.error||"HTTP "+o.status);return c}).then(o=>(xt.set(s,{data:o,status:"ready",updatedAt:Date.now()}),a!==!1&&ee(s,o),o));ot.set(s,r);const n=()=>{ot.delete(s)};return r.then(n,n),r}function ie(e){return Ht(e)!==void 0}function yt(){if(lt)return;const e=Date.now();if(dt&&e-dt<1e4)return;lt=!0,dt=e;const a=[];try{ie("/summary")||a.push(vt("/summary")),ie("/reports?limit=12")||a.push(vt("/reports?limit=12"))}catch{dt=0,lt=!1;return}Promise.all(a).then(()=>{lt=!1},()=>{dt=0,lt=!1})}function W(e,a){const s=String(e||""),[r,n]=l.useState(()=>{const o=it(s);return o?{status:"revalidating",data:o.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}});return l.useEffect(()=>{let o=!0;const c=it(s);return n(c?{status:"revalidating",data:c.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}),c&&!c.fromSnapshot&&a===0&&Date.now()-c.updatedAt<1e3?(n({status:"ready",data:c.data,error:"",code:"",fromCache:!0}),()=>{o=!1}):(vt(s).then(d=>{o&&n({status:"ready",data:d,error:"",code:"",fromCache:!1})}).catch(d=>{if(!o)return;const f=it(s);n({status:"error",data:f?f.data:null,error:d&&d.message?d.message:String(d),code:d&&d.code?d.code:"",fromCache:!!f})}),()=>{o=!1})},[s,a]),r}function G(e,a){return fetch(ft+e,{method:"POST",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(a||{})}).then(async s=>{const r=await s.json().catch(()=>({}));if(!s.ok)throw new Error(r.message||r.reason||r.error||"HTTP "+s.status);return r})}function pt({label:e,onClick:a,primary:s,busyLabel:r}){const[n,o]=l.useState(!1),[c,d]=l.useState("");return t("span",{className:"dti-action"},t("button",{className:"dti-btn"+(s?" dti-btn-primary":"")+" dti-btn-sm",type:"button",disabled:n,onClick:async()=>{o(!0),d("");try{await a()}catch(f){d(f.message||String(f))}finally{o(!1)}}},n?r||"\u2026":e),c?t("span",{className:"dti-action-error"},c):null)}function Lt({message:e,code:a,onRetry:s}){const r=a==="host_not_ready"?i("hostNotReady"):i("loadFailed",{message:e});return t("div",{className:"dti-banner dti-banner-err dti-error-banner",role:"alert"},t("span",{className:"dti-banner-text"},r),s?t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:s},i("retry")):null)}function wt({state:e,onRetry:a,skeleton:s,children:r}){if(e.status==="loading")return s||t(Se,{rows:3});if(e.status==="error"){if(e.data!=null)return t("div",{className:"dti-state-with-error"},t(Lt,{message:e.error,code:e.code,onRetry:a}),r(e.data));const n=e.code==="host_not_ready"?i("hostNotReady"):i("loadFailed",{message:e.error});return t("div",{className:"dti-error"},t("div",{className:"dti-error-text"},n),t("button",{className:"dti-btn",type:"button",onClick:a},i("retry")))}return r(e.data)}function we({version:e,onRetry:a}){const s=W("/summary",e),r=s.data&&s.data.health?s.data.health:null,n=s.status==="error"?String(s.error||""):"",[o,c]=l.useState(!1);l.useEffect(()=>{n||c(!1)},[n]);const[d,f]=l.useState(()=>{try{const g=typeof localStorage<"u"?localStorage.getItem("dti.banners.issues.dismissed"):null,S=g?JSON.parse(g):[];return Array.isArray(S)?S:[]}catch{return[]}}),u=g=>String(g&&g.taskId||"")+"|"+String(g&&g.startedAt||"")+"|"+String(g&&g.status||""),x=[];r&&r.unavailable&&x.push(t("div",{key:"unavailable",className:"dti-banner dti-banner-warn"},t("span",{className:"dti-banner-text"},i("bannerScheduleUnavailable"))));const N=r&&Array.isArray(r.recentIssues)?r.recentIssues:[],m=new Set(d),v=N.filter(g=>!m.has(u(g)));return N.length>0&&v.length>0&&x.push(t("div",{key:"issues",className:"dti-banner dti-banner-warn"},t("span",{className:"dti-banner-text"},i("bannerRecentIssues",{count:N.length})),t("button",{type:"button",className:"dti-banner-close","aria-label":i("dismissBanner"),title:i("dismissBanner"),onClick:()=>{const g=N.map(u);f(g);try{typeof localStorage<"u"&&localStorage.setItem("dti.banners.issues.dismissed",JSON.stringify(g))}catch{}}},"\xD7"))),n&&!o&&x.push(t("div",{key:"load",className:"dti-banner dti-banner-err"},t("span",{className:"dti-banner-text"},n),a?t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:a},i("retry")):null,t("button",{type:"button",className:"dti-banner-close","aria-label":i("dismissBanner"),title:i("dismissBanner"),onClick:()=>c(!0)},"\xD7"))),x.length===0?null:t("div",{className:"dti-banners"},x)}function kt({title:e,hint:a,icon:s}){return t("div",{className:"dti-empty"},s?t("div",{className:"dti-empty-icon"},s):null,t("div",{className:"dti-empty-title"},e),a?t("div",{className:"dti-empty-hint"},a):null)}function ut({label:e,value:a,hint:s,tone:r,onClick:n}){const o=t("div",{className:"dti-stat"+(n?" dti-stat-link":"")},t("div",{className:"dti-stat-label"},e),t("div",{className:"dti-stat-value"+(r?" dti-stat-"+r:"")},String(a)),s?t("div",{className:"dti-stat-hint"},s):null);return n?t("button",{type:"button",className:"dti-stat-btn",onClick:n},o):o}function ke(e){try{const a=typeof document<"u"&&document.getElementById("dti-anchor-"+e);a&&typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"start"})}catch{}}function ae(e){const a=Number(e)||0;if(a<=0)return"\u2014";if(a<1e3)return a+"ms";const s=Math.round(a/1e3);return s<60?s+"s":Math.floor(s/60)+"m "+s%60+"s"}function Ne(e){return e.kind==="failed"?i("failed"):e.kind==="stale"?i("noticeStale"):e.kind==="never"?i("noticeNever"):e.kind==="paused"?i("paused"):e.kind==="ended"?i("ended"):i("status")}function Se({rows:e}){const a=Number(e)||3,s=[];for(let r=0;r<a;r+=1)s.push(t("div",{key:String(r),className:"dti-skeleton-row"},t("div",{className:"dti-skeleton-bar dti-skeleton-lg"}),t("div",{className:"dti-skeleton-bar dti-skeleton-sm"})));return t("div",{className:"dti-skeleton"},s)}function P({width:e,height:a}){const s={};return e&&(s.width=e),a&&(s.height=a),t("div",{className:"dti-skel-bar",style:Object.keys(s).length?s:void 0})}function Te(){const e=[];for(let r=0;r<6;r+=1)e.push(t("div",{key:"stat"+r,className:"dti-skel-stat"},t(P,{width:"44%"}),t(P,{width:"70%",height:8})));const a=[];for(let r=0;r<4;r+=1)a.push(t("div",{key:"card"+r,className:"dti-skel-card"},t("div",{className:"dti-skel-card-head"},t("span",{className:"dti-skel-chip"}),t(P,{width:"28%",height:8})),t(P,{width:"74%"}),t(P,{width:"94%",height:8})));const s=[];for(let r=0;r<3;r+=1)s.push(t("div",{key:"side"+r,className:"dti-skel-card"},t(P,{width:"54%"}),t(P,{width:"82%",height:8}),t(P,{width:"66%",height:8})));return t("div",{className:"dti-skel dti-board-skeleton",role:"status","aria-label":i("loading")},t("div",{className:"dti-skel-stats"},e),t("div",{className:"dti-skel-split"},t("div",{className:"dti-skel-main"},a),t("div",{className:"dti-skel-side"},s)))}function Ce(){const e=t("div",{className:"dti-skel-filters"},[0,1,2].map(s=>t("span",{key:"f"+s,className:"dti-skel-filter"})),t("span",{className:"dti-skel-search"})),a=[];for(let s=0;s<6;s+=1)a.push(t("div",{key:"row"+s,className:"dti-skel-trow"},t("span",{className:"dti-skel-chip"}),t("span",{className:"dti-skel-chip"}),t(P,{width:"82%"}),t(P,{width:"64%",height:8}),t(P,{width:"58%",height:8}),t("span",{className:"dti-skel-chip"})));return t("div",{className:"dti-skel dti-tasks-skeleton",role:"status","aria-label":i("loading")},e,t("div",{className:"dti-skel-thead"}),a)}function Ae(){const e=[];for(let a=0;a<5;a+=1)e.push(t("div",{key:"run"+a,className:"dti-skel-run"},t("div",{className:"dti-skel-card-head"},t(P,{width:"26%"}),t("span",{className:"dti-skel-chip"})),t(P,{width:"88%",height:8})));return t("div",{className:"dti-skel dti-runs-skeleton",role:"status","aria-label":i("loading")},t("div",{className:"dti-skel-heat"}),e)}function Re(){const e=[];for(let a=0;a<4;a+=1)e.push(t("div",{key:"report"+a,className:"dti-skel-card"},t("div",{className:"dti-skel-card-head"},t("span",{className:"dti-skel-chip"}),t(P,{width:"22%",height:8})),t(P,{width:"68%",height:12}),t(P,{width:"96%",height:8}),t(P,{width:"84%",height:8})));return t("div",{className:"dti-skel dti-reports-skeleton",role:"status","aria-label":i("loading")},e)}function se(){const e=[];for(let a=0;a<4;a+=1)e.push(t("div",{key:"line"+a,className:"dti-skel-line-row"},t(P,{width:"18%",height:8}),t(P,{width:a%2===0?"72%":"58%",height:8})));return t("div",{className:"dti-skel dti-detail-skeleton",role:"status","aria-label":i("loading")},t("div",{className:"dti-skel-detail-head"},t(P,{width:"16%",height:8}),t(P,{width:"48%",height:16}),t(P,{width:"64%",height:8})),t("div",{className:"dti-skel-card dti-skel-body"},e))}function Me(){const e=[],a=["96%","92%","88%","94%","70%","90%","54%"];for(let s=0;s<a.length;s+=1)e.push(t(P,{key:"p"+s,width:a[s],height:9}));return t("div",{className:"dti-skel dti-reportview-skeleton",role:"status","aria-label":i("loading")},t("div",{className:"dti-skel-article"},t(P,{width:"58%",height:18}),t(P,{width:"28%",height:8}),t("div",{className:"dti-skel-article-body"},e)))}function De(e){const a=Date.parse(e&&e.createdAt)||Date.parse(String(e&&e.date||"")+"T08:00:00");if(!Number.isFinite(a))return i("dateAgo",{date:String(e&&e.date||"")});const s=Math.max(0,Math.floor((Date.now()-a)/6e4));return s<1?i("justNow"):s<60?i("minutesAgo",{n:s}):s<1440?i("hoursAgo",{n:Math.floor(s/60)}):s<43200?i("daysAgo",{n:Math.floor(s/1440)}):i("dateAgo",{date:String(e&&e.date||"")})}function Fe({version:e,days:a,onOpen:s,onGotoTasks:r}){const n=a||"0",{state:o,loadMore:c,reload:d}=ce("/reports?days="+n,e,"reports",20),f=new Date().toISOString().slice(0,10),u=[];if(o.status==="loading")u.push(t(Re));else if(o.status==="error"&&u.push(t(Lt,{message:o.error,code:o.code,onRetry:d})),o.items.length===0)o.status!=="error"&&u.push(t("div",{className:"dti-empty"},t("div",{className:"dti-empty-icon"},"\u25F7"),t("div",{className:"dti-empty-title"},i("listEmpty")),t("div",{className:"dti-empty-hint"},i("listHint")),t("div",{className:"dti-empty-actions"},t("button",{className:"dti-btn dti-btn-primary",type:"button",onClick:()=>r&&r()},i("viewTasks")+" \u2192"))));else{const x=(B[U()]||B.zh).briefKind||{},N=o.items.map(m=>{const v=m.category||"daily";return t("button",{key:m.key||m.date,type:"button",className:"dti-brief-card"+(m.date===f?" dti-report-today":""),title:m.title||m.date,onClick:()=>s(m.key||m.date)},t("span",{className:"dti-brief-top"},t(st,{category:v}),t("span",{className:"dti-brief-kind"},x[v]||v),t("span",{className:"dti-cat"},i("scheduled")),t("span",{className:"dti-brief-spacer"}),t("span",{className:"dti-brief-time"},De(m)),t("span",{className:"dti-brief-open","aria-hidden":"true"},"\u2197")),t("span",{className:"dti-brief-title"},m.title||m.date),t("span",{className:"dti-brief-summary"},m.summary||i("items",{count:m.items})))});u.push(t("div",{className:"dti-brief-list"},...N)),u.push(t("div",{className:"dti-pager"},t("span",{className:"dti-card-meta"},o.items.length+" / "+o.total),o.hasMore?t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:c},i("loadMore")):null))}return t("div",{className:"dti-reports-page"},u)}function Ee({date:e,onBack:a}){const[s,r]=l.useState({status:"loading",html:"",error:""});l.useEffect(()=>{let u=!0;return r({status:"loading",html:"",error:""}),fetch(ft+"/report/html?date="+encodeURIComponent(e),{headers:{accept:"text/html"}}).then(x=>x.ok?x.text():Promise.reject(new Error("HTTP "+x.status))).then(x=>{u&&r({status:"ready",html:x,error:""})}).catch(x=>{u&&r({status:"error",html:"",error:x&&x.message?x.message:String(x)})}),()=>{u=!1}},[e]);const n=s.html,o=s.error,[c,d]=l.useState(""),f=async()=>{d("");try{await G("/report/open",{date:e})}catch(u){d(u&&u.message?u.message:String(u))}};return t("div",{className:"dti-report-detail"},t("div",{className:"dti-report-detail-bar"},t("button",{className:"dti-btn",type:"button",onClick:a},"\u2190 "+i("back")),t("span",{className:"dti-detail-spacer","aria-hidden":"true"}),c?t("span",{className:"dti-action-error"},c):null,t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:f,title:i("openHtml")},i("openHtml"))),o?t("div",{className:"dti-error"},t("div",{className:"dti-error-text"},i("loadFailed",{message:o}))):s.status==="loading"?t(Me):t("iframe",{className:"dti-report-frame dti-report-frame-page",srcDoc:n,title:e}))}function ze({version:e,inRail:a}){const s=W("/notices",e);if(!s.data)return null;const r=Array.isArray(s.data?.notices)?s.data.notices:[],n=r.slice(0,4),o=r.length-n.length,c=d=>d==="error"?" dti-pill-err":d==="warn"?" dti-pill-warn":"";return t("div",{className:a?"dti-notices dti-notices-inrail":"dti-notices"},a?null:t("div",{className:"dti-section-label"},i("notices")),n.length===0?t("div",{className:"dti-empty-hint"},i("noticesEmpty")):t("div",{className:"dti-notice-list"},n.map((d,f)=>t("div",{key:d.kind+"-"+f,className:"dti-notice-row"},t("span",{className:"dti-pill"+c(d.level)},Ne(d)),t("span",{className:"dti-notice-title"},d.title),t("span",{className:"dti-card-meta"},d.detail)))),o>0?t("div",{className:"dti-empty-hint"},i("noticeMore",{count:o})):null)}function Ie({version:e}){const a=W("/heatmap?year=1",e),s=l.useRef(null),[r,n]=l.useState(null);if(!a.data)return null;const o=Array.isArray(a.data?.cells)?a.data.cells:[];if(o.length===0)return null;const c=a.data?.summary||o.reduce((p,w)=>(p.total+=w.total||0,p.success+=w.success||0,p.failed+=w.failed||0,p),{total:0,success:0,failed:0}),d=p=>p<=0?0:p===1?1:p===2?2:p<=4?3:4,f=p=>"dti-heat-cell dti-heat-l"+d(p.total)+(p.failed>0?" dti-heat-fail":"")+(p.future&&p.total===0?" dti-heat-future":""),x=(p=>(new Date(p+"T00:00:00").getDay()+6)%7)(o[0].date),N=[];for(let p=0;p<x;p+=1)N.push(null);o.forEach(p=>N.push(p));const m=Math.ceil(N.length/7),v=new Date(o[0].date+"T00:00:00"),g=new Date(v);g.setDate(v.getDate()-x);const S=B[U()].monthsShort||[],C=v.getMonth(),R=[];let z=-1,E=-99;for(let p=0;p<m;p+=1){const w=new Date(g);w.setDate(g.getDate()+p*7);const A=w.getMonth(),O=A!==z;O&&(z=A);const J=p===0&&A!==C,j=p-E>=3,tt=O&&!J&&j;tt&&(E=p),R.push({key:p,label:tt?S[A]||A+1+"\u6708":""})}const _=B[U()].heatWeekdays||["","","","","","",""],I=(()=>{const p=o[0].date,w=o[o.length-1].date,A=O=>O.slice(0,4)+"."+O.slice(5,7);return A(p)+" \u2013 "+A(w)})(),M=B[U()].weekdayShort||[],T=p=>String(p).padStart(2,"0"),F=p=>{const w=new Date(p.date+"T00:00:00"),A=M[w.getDay()]||"";return U()==="zh"?w.getFullYear()+"\u5E74"+(w.getMonth()+1)+"\u6708"+w.getDate()+"\u65E5 "+A:A+" "+w.getFullYear()+"-"+T(w.getMonth()+1)+"-"+T(w.getDate())},Z=p=>{if(p.future&&p.total===0)return i("heatFuture");if(p.total===0)return i("heatNoRuns");const w=[p.total+" "+i("totalRuns")];return p.success>0&&w.push(p.success+" "+i("success")),p.failed>0&&w.push(p.failed+" "+i("failed")),w.join(" \xB7 ")},Y=(p,w)=>{const A=s.current;if(!A)return;const O=w.currentTarget.getBoundingClientRect(),J=A.getBoundingClientRect(),j=110,tt=Math.min(Math.max(O.left-J.left+O.width/2,j),Math.max(j,J.width-j));n({cell:p,left:tt,top:O.top-J.top-7})},b={gridTemplateColumns:"repeat("+m+", minmax(0, 1fr))"},H=[];R.forEach(p=>{p.label&&H.push(t("span",{key:"m"+p.key,className:"dti-heat-month",style:{gridColumn:p.key+1}},p.label))});const L=[];_.forEach((p,w)=>{p&&L.push(t("span",{key:"w"+w,className:"dti-heat-weekday",style:{gridRow:w+1}},p))});const D=[];for(let p=0;p<m;p+=1)for(let w=0;w<7;w+=1){const A=N[p*7+w];A&&D.push(t("div",{key:A.date,className:f(A),style:{gridColumn:p+1,gridRow:w+1},onMouseEnter:O=>Y(A,O),"aria-label":A.date}))}const y=[];return c.failed>0&&y.push(t("span",{key:"fk",className:"dti-heat-key"},t("span",{className:"dti-heat-failbox"}),i("hasFailure"))),y.push(t("span",{key:"ll",className:"dti-heat-legendlabel"},i("less"))),[0,1,2,3,4].forEach(p=>y.push(t("span",{key:"l"+p,className:"dti-heat-sample dti-heat-l"+p}))),y.push(t("span",{key:"lm",className:"dti-heat-legendlabel"},i("heatMore"))),t("div",{className:"dti-heat",ref:s},t("div",{className:"dti-heat-head"},t("div",{className:"dti-heat-headtit"},t("span",{className:"dti-heat-title"},i("heatmap")),t("span",{className:"dti-heat-sub"},i("heatmapYear",{year:(o[0].date||"").slice(0,4)}))),t("div",{className:"dti-heat-stats"},t("span",{className:"dti-heat-stat"},t("span",{className:"dti-heat-dot dti-heat-dot-ok","aria-hidden":"true"}),t("b",null,String(c.success)),i("success")),t("span",{className:"dti-heat-stat"},t("span",{className:"dti-heat-dot dti-heat-dot-err","aria-hidden":"true"}),t("b",null,String(c.failed)),i("failed")),t("span",{className:"dti-heat-stat dti-heat-stat-total"},t("b",null,String(c.total)),i("totalRuns")))),t("div",{className:"dti-heat-body"},t("div",{className:"dti-heat-weekdays","aria-hidden":"true"},L),t("div",{className:"dti-heat-scroll"},t("div",{className:"dti-heat-canvas"},t("div",{className:"dti-heat-months",style:b,"aria-hidden":"true"},H),t("div",{className:"dti-heat-grid",style:b,role:"img","aria-label":i("heatmap"),onMouseLeave:()=>n(null)},D)))),t("div",{className:"dti-heat-foot"},t("span",{className:"dti-heat-range"},I),t("span",{className:"dti-heat-legend"},y)),r===null?null:t("div",{className:"dti-heat-tip",role:"tooltip",style:{left:r.left+"px",top:r.top+"px"}},t("span",{className:"dti-heat-tipdate"},F(r.cell)),t("span",{className:"dti-heat-tipmeta"},Z(r.cell))))}function Pe({health:e,inRail:a}){if(!e||typeof e!="object")return null;const s=e.counts&&typeof e.counts=="object"?e.counts:{},r=Object.keys(s),n=Array.isArray(e.recentIssues)?e.recentIssues:[],o=Array.isArray(e.nextRuns)?e.nextRuns:[],c=B[U()].state||{},d=a?[]:[t("div",{className:"dti-section-label"},i("runHealth"))];return d.push(t("div",{className:"dti-health-chips"},r.map(f=>t("span",{key:f,className:"dti-health-chip"},t("span",{className:"dti-health-num"},String(s[f])),t("span",{className:"dti-health-label"},c[f]||f))))),n.length>0&&d.push(t("div",{className:"dti-health-block"},t("div",{className:"dti-health-title"},i("recentIssues")),n.map((f,u)=>t("div",{key:String(u),className:"dti-health-row"},t("span",{className:"dti-pill dti-pill-err"},c[f.status]||f.status),t("span",{className:"dti-health-name"},f.title||f.taskId||"\u2014"),t("span",{className:"dti-card-meta"},et(f.startedAt)))))),o.length>0&&d.push(t("div",{className:"dti-health-block"},t("div",{className:"dti-health-title"},i("nextRuns")),o.map((f,u)=>t("div",{key:String(u),className:"dti-health-row"},t("span",{className:"dti-health-name"},f.title||f.id),t("span",{className:"dti-card-meta"},et(f.nextRunAt)))))),r.length===0&&n.length===0&&d.push(t("div",{className:"dti-empty-hint"},i("noRunRecord"))),t("div",{className:a?"dti-health dti-health-inrail":"dti-health"},d)}function _e({version:e,days:a,onGotoTasks:s}){const r="/summary"+(a&&a!=="0"?"?days="+a:""),n=W(r,e),o=W("/dedup/stats",e);return t(wt,{state:n,onRetry:()=>location.reload()},c=>{const d=o.data||{},f=[{label:i("reports"),value:c.reportCount,hint:c.latestReport||"\u2014",jump:"reports"},{label:i("latestItems"),value:c.latestReportItems,hint:i("items",{count:c.latestReportItems}),jump:"reports"},{label:i("taskTotal"),value:c.taskCount,hint:i("enabledTasks")+" "+c.enabledTasks,jump:"tasks"},{label:i("totalRuns"),value:c.runCount,hint:i("success")+" "+c.successCount+" \xB7 "+i("failed")+" "+c.failureCount,jump:"heatmap"},{label:i("totalErrors"),value:c.totalErrors,hint:i("todayReport")+" "+c.todayRuns,tone:c.totalErrors>0?"err":"",jump:"notices"},{label:i("dedupTotal"),value:d.total??"\u2014",hint:d.lastRunId?i("dedupLast")+" "+d.lastRunId:i("dedupEmpty")}];return t("div",{className:"dti-stats dti-stats-full"},f.map(u=>t(ut,{key:u.label,label:u.label,value:u.value,hint:u.hint,tone:u.tone,onClick:u.jump==="tasks"&&s?s:()=>ke(u.jump)})))})}function He({version:e,days:a,onOpenReport:s,onGotoTasks:r}){return t("div",{className:"dti-page-body"},t("div",{id:"dti-anchor-reports"},t(Fe,{version:e,days:a,onOpen:s,onGotoTasks:r})))}function Le(e,a){const[s,r]=l.useState(()=>{try{const o=typeof localStorage<"u"?localStorage.getItem(e):null;return o===null?a:o==="1"}catch{return a}});return[s,o=>{r(o);try{typeof localStorage<"u"&&localStorage.setItem(e,o?"1":"0")}catch{}}]}function Oe({version:e,onGotoTasks:a,onGotoRuns:s,collapsed:r,onToggle:n}){const o=W("/summary",e);if(r)return t("button",{className:"dti-rail-toggle",type:"button",title:i("expandRail"),onClick:n},"\u2039");const c=o.data&&o.data.health?o.data.health:null,d=[t("div",{className:"dti-rail-head"},t("span",{className:"dti-section-label"},i("runHealth")),t("button",{className:"dti-rail-toggle",type:"button",title:i("collapseRail"),onClick:n},"\u203A"))];return c?d.push(t(Pe,{health:c,inRail:!0})):d.push(t("div",{className:"dti-empty-hint"},i("loading"))),d.push(t("div",{id:"dti-anchor-notices",className:"dti-rail-block"},t("div",{className:"dti-section-label"},i("notices")),t(ze,{version:e,inRail:!0}))),t("aside",{className:"dti-rail"},d)}const re={edit:"M4 20h4l10-10-4-4L4 16v4Zm10-14 2-2 4 4-2 2",pause:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6",play:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9l5 3-5 3V9Z",copy:"M9 9h9v9H9V9ZM6 15V6h9",sync:"M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 4v4h-4M6 20v-4h4",hibernate:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4",trash:"M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"};function je({name:e}){return t("span",{className:"dti-menu-icon","aria-hidden":"true"},t("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},t("path",{d:re[e]||re.edit})))}function qe({task:e,onOpen:a,onRefresh:s}){const[r,n]=l.useState(!1),[o,c]=l.useState(""),[d,f]=l.useState(""),u=async(m,v)=>{c(v),n(!1),f("");try{if(m==="open"){a(e),c("");return}if(m==="hibernate"){await G("/task/hibernate",{id:e.id}),s&&s();return}if(m==="sync"){await G("/task/sync",{id:e.id}),s&&s();return}await G("/task/action",{id:e.id,action:m}),s&&s()}catch(g){f(g?.message||i("actionFailed")),c("")}},x=(m,v,g,S)=>t("button",{type:"button",className:"dti-menu-item"+(S?" "+S:""),onClick:g},t(je,{name:m}),t("span",null,v)),N=[t("button",{className:"dti-menu-btn",type:"button",title:i("more"),"aria-haspopup":"menu","aria-expanded":r?"true":"false",onClick:m=>{m.stopPropagation(),n(v=>!v)}},o||"\u22EF")];if(r){const m=[x("edit",i("editTask"),()=>u("open")),x(e.status==="active"?"pause":"play",e.status==="active"?i("pause"):i("resume"),()=>u(e.status==="active"?"pause":"resume")),x("play",i("runNow"),()=>u("run")),x("copy",i("duplicate"),()=>u("duplicate"))];e.origin==="builtin"?(m.push(t("div",{key:"sep",className:"dti-menu-sep"})),m.push(x("sync",i("syncTemplate"),()=>u("sync"))),m.push(x("hibernate",i("hibernate"),()=>u("hibernate")))):(m.push(t("div",{key:"sep",className:"dti-menu-sep"})),m.push(x("trash",i("deleteTask"),()=>{typeof window<"u"&&!window.confirm(i("deleteTaskConfirm",{title:e.title||e.id}))||u("delete","\u2026")},"dti-menu-danger"))),N.push(t("div",{className:"dti-menu",role:"menu",onClick:v=>v.stopPropagation()},m))}return d&&N.push(t("span",{className:"dti-action-error"},d)),t("div",{className:"dti-menu-wrap"},N)}function Be({task:e,onOpen:a,picked:s,onPick:r,onRefresh:n}){const o=e.status==="active"?i("enabled"):e.status==="paused"?i("paused"):i("ended"),c=e.status==="active"?" dti-pill-ok":e.status==="ended"?" dti-pill-err":"",d=()=>a(e);return t("div",{className:"dti-task-row"+(s?" dti-row-picked":"")},t("input",{className:"dti-pick",type:"checkbox",checked:s===!0,"aria-label":e.title||e.id,onChange:()=>r&&r(),onClick:f=>f.stopPropagation()}),t("div",{className:"dti-task-iconcell"},t(st,{category:e.category})),t("div",{className:"dti-task-titleblock",role:"button",tabIndex:0,onClick:d,onKeyDown:f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d())}},t("div",{className:"dti-task-namerow"},t("span",{className:"dti-card-title"},e.title||e.id),e.category?t("span",{className:"dti-cat dti-cat-"+String(e.category)},(B[U()].categories||{})[e.category]||e.category):null,e.origin==="builtin"?t("span",{className:"dti-tag"},i("builtin")):null),e.description?t("div",{className:"dti-task-desc"},e.description):null),t("div",{className:"dti-task-sched"},t("div",{className:"dti-task-sched-trigger"},e.trigger||"\u2014"),e.timeZone?t("div",{className:"dti-task-sched-zone"},e.timeZone):null),t("div",{className:"dti-task-next"},t("div",{className:"dti-task-next-at"},e.nextRunAt?et(e.nextRunAt):"\u2014"),e.nextRunAt?t("div",{className:"dti-task-next-rel"},he(e.nextRunAt)):null),t("div",{className:"dti-task-statuscell"},t("span",{className:"dti-pill"+c},o),t(qe,{task:e,onOpen:a,onRefresh:n})))}const ne=[{value:1,label:"\u4E00"},{value:2,label:"\u4E8C"},{value:3,label:"\u4E09"},{value:4,label:"\u56DB"},{value:5,label:"\u4E94"},{value:6,label:"\u516D"},{value:7,label:"\u65E5"}],Ge=["Asia/Shanghai","Asia/Hong_Kong","Asia/Tokyo","Asia/Singapore","Europe/London","Europe/Paris","America/New_York","America/Los_Angeles","UTC"];function oe({task:e,onSaved:a}){const r=(e.origin||(e.builtin?"builtin":"custom"))==="builtin",n=B[U()].categories||{},o=e.effectiveLimits||{},[c,d]=l.useState(e.title||""),[f,u]=l.useState(e.description||""),[x,N]=l.useState(me(e.prompt||"")),[m,v]=l.useState(e.category||"daily"),[g,S]=l.useState(e.kind==="weekly"||e.category==="weekly"?"weekly":e.kind==="monthly"||e.category==="monthly"?"monthly":"daily"),[C,R]=l.useState(e.time||"08:00"),[z,E]=l.useState(e.timeZone||"Asia/Shanghai"),[_,I]=l.useState(e.workspace||""),[M,T]=l.useState(e.workspaceTitle||""),[F,Z]=l.useState(e.mode||"dsh-dti-intel"),Y=W("/workspaces",0),b=W("/modes",0),[H,L]=l.useState(Array.isArray(e.weekdays)&&e.weekdays.length>0?e.weekdays:[1]),[D,y]=l.useState(()=>({inApp:e.notifications?.inApp!==!1,onFailure:e.notifications?.onFailure!==!1,onSuccess:e.notifications?.onSuccess===!0,feishu:e.notifications?.feishu!==!1})),[p,w]=l.useState(""),[A,O]=l.useState(""),[J,j]=l.useState(""),tt=async()=>{O("testing"),j("");try{await G("/feishu/test",{taskId:e.id,dryRun:!1}),O("ok")}catch(h){O("fail"),j(h?.message||String(h))}},jt=async h=>{const q={...D,[h]:!D[h]};y(q),w("");try{await G("/task/notifications",{id:e.id,notifications:q})}catch(V){y(D),w(V?.message||String(V))}},[Nt,qt]=l.useState(o.runTimeoutMinutes??60),[St,k]=l.useState(o.idleTimeoutMinutes??5),[X,at]=l.useState(o.maxSteps??300),[Tt,$e]=l.useState(o.maxToolCalls??1200),[Bt,Ct]=l.useState(""),Gt=l.useRef(null),ht=l.useRef({});ht.current={title:c,description:f,prompt:x,category:m,freq:g,time:C,timeZone:z,workspace:_,workspaceTitle:M,mode:F,weekdays:H,runTimeout:Nt,idleTimeout:St,maxSteps:X,maxToolCalls:Tt};const fi=h=>{L(q=>q.includes(h)?q.length===1?q:q.filter(V=>V!==h):[...q,h].sort((V,rt)=>V-rt))},ti=(h=ht.current)=>{const{freq:q,time:V,timeZone:rt,weekdays:Zt}=h,nt=V.length===5?V+":00":V;if(q==="once"){const[ui,mi]=V.split(":"),$=new Date;$.setHours(Number(ui)||9,Number(mi)||0,0,0),$.getTime()<=Date.now()&&$.setDate($.getDate()+1);const Rt=hi=>String(hi).padStart(2,"0");return{kind:"at",at:{date:$.getFullYear()+"-"+Rt($.getMonth()+1)+"-"+Rt($.getDate()),time:Rt($.getHours())+":"+Rt($.getMinutes())+":00",time_zone:rt}}}const Yt=rt||"Asia/Shanghai";return q==="weekly"?{kind:"weekly",weekly:{time:nt,time_zone:Yt,weekdays:Zt}}:q==="monthly"?{kind:"cron",cron:{expression:nt.split(":")[1]+" "+nt.split(":")[0]+" 1 * *",time_zone:Yt}}:{kind:"daily",daily:{time:nt,time_zone:Yt}}},ei=()=>{const h=ht.current;return{id:e.id,title:h.title.trim(),prompt:h.prompt.trim(),description:h.description.trim(),kind:h.freq,category:h.category,timeZone:h.timeZone,workspace:h.workspace,workspaceTitle:h.workspaceTitle,mode:h.mode,timing:ti(h),limits:{runTimeoutMinutes:Number(h.runTimeout),idleTimeoutMinutes:Number(h.idleTimeout),maxSteps:Number(h.maxSteps),maxToolCalls:Number(h.maxToolCalls)},...e.updatedAt?{expectedUpdatedAt:e.updatedAt}:{}}},ii=()=>ht.current.title.trim().length>0&&ht.current.prompt.trim().length>0,ai=()=>{if(!ii()){Ct("invalid");return}Ct("pending"),G("/task/save",ei()).then(()=>{Ct("saved"),a&&a()}).catch(()=>Ct(""))},Q=()=>{Gt.current&&clearTimeout(Gt.current),Gt.current=setTimeout(ai,600)},si=()=>{const q=[[i("runTimeout"),Nt,qt],[i("idleTimeout"),St,k],[i("maxSteps"),X,at],[i("maxToolCalls"),Tt,$e]].map(([V,rt,Zt])=>t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},V),t("input",{className:"dti-input",type:"number",value:rt,onChange:nt=>{Zt(nt.target.value),Q()}})));return t("details",{className:"dti-advanced"},t("summary",{className:"dti-field-label"},i("advanced")),t("div",{className:"dti-limit-grid"},q))},ri=t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("taskTitle"),t("span",{className:"dti-count"},String(c.length)+"/120")),t("input",{className:"dti-input",value:c,maxLength:120,onChange:h=>{d(h.target.value),Q()}})),ni=t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("categoryField")),r?t("select",{className:"dti-select",value:m,disabled:!0},t("option",{value:m},n[m]||m)):t("select",{className:"dti-select",value:m,onChange:h=>{v(h.target.value),Q()}},Object.keys(n).map(h=>t("option",{key:h,value:h},n[h]))),r?t("span",{className:"dti-field-note"},i("categoryFixed")):null),oi=t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("taskDescription"),t("span",{className:"dti-count"},String(f.length)+"/500")),t("textarea",{className:"dti-textarea dti-textarea-sm",rows:1,value:f,placeholder:i("descriptionPlaceholder"),maxLength:500,onChange:h=>{u(h.target.value),Q()}})),di=t("div",{className:"dti-schedule-row"},ni,t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("freqLabel")),t("select",{className:"dti-select",value:g,onChange:h=>{S(h.target.value),Q()}},t("option",{value:"daily"},i("freqDaily")),t("option",{value:"weekly"},i("freqWeekly")),t("option",{value:"monthly"},i("freqMonthly")),t("option",{value:"once"},i("freqOnce")))),t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("timeLabel")),t("input",{className:"dti-input dti-input-time",type:"time",value:C,onChange:h=>{R(h.target.value),Q()}})),t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("timeZone")),t("select",{className:"dti-select",value:z,onChange:h=>{E(h.target.value),Q()}},Ge.map(h=>t("option",{key:h,value:h},h))))),li=t("label",{className:"dti-field dti-field-grow"},t("span",{className:"dti-field-label"},i("taskPrompt")),t("textarea",{className:"dti-textarea",rows:9,value:x,onChange:h=>{N(h.target.value),Q()}})),At=(Y.data&&Array.isArray(Y.data.workspaces)?Y.data.workspaces:[]).slice();_&&!At.some(h=>String(h.id)===String(_))&&At.push({id:_,title:M||_,path:""});const Wt=(b.data&&Array.isArray(b.data.modes)?b.data.modes:[]).slice();!Wt.some(h=>String(h.id)===String(F))&&F&&Wt.push({id:F,title:F});const ci=t("div",{className:"dti-form-card"},t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("workspace")),t("select",{className:"dti-select",value:_,onChange:h=>{const q=At.find(V=>String(V.id)===h.target.value);I(h.target.value),T(q?.title||""),Q()}},t("option",{value:""},i("followDefault")),At.map(h=>t("option",{key:String(h.id),value:String(h.id)},h.title||h.path||String(h.id))))),t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},i("mode")),t("select",{className:"dti-select",value:F,onChange:h=>{Z(h.target.value),Q()}},Wt.map(h=>t("option",{key:String(h.id),value:String(h.id)},h.title||String(h.id))))),t("div",{className:"dti-form-note"},i("followDefault"))),pi=[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")],["feishu",i("notifyFeishu")]].map(([h,q])=>t("button",{key:h,type:"button",role:"switch","aria-checked":D[h]?"true":"false",className:"dti-notify-row",onClick:()=>jt(h)},t("span",{className:"dti-notify-label"},q),t("span",{className:"dti-switch-track"+(D[h]?" dti-switch-on":"")},t("span",{className:"dti-switch-knob"}))));return t("div",{className:"dti-form"},t("div",{className:"dti-form-grid"},t("div",{className:"dti-form-span"},ri),di,t("div",{className:"dti-form-span"},oi),t("div",{className:"dti-form-split"},li,t("div",{className:"dti-form-side"},ci,si()))),t("div",{className:"dti-form-section"},t("div",{className:"dti-section-label"},i("notifySection")),pi,D.feishu?t("div",{className:"dti-form-note"},i("notifyFeishuHint")):null,t("div",{className:"dti-form-actions"},t("button",{className:"dti-btn dti-btn-sm",type:"button",disabled:A==="testing",onClick:tt},i(A==="testing"?"testing":"testFeishu")),A==="ok"?t("span",{className:"dti-form-ok"},i("feishuOk")):null,A==="fail"?t("span",{className:"dti-action-error"},J):null),p?t("span",{className:"dti-action-error"},p):null),t("div",{className:"dti-form-foot"},t("span",{className:"dti-card-meta"},i("autosaveHint")),Bt==="pending"?t("span",{className:"dti-card-meta"},i("autosavePending")):null,Bt==="saved"?t("span",{className:"dti-form-ok"},i("autosaveSaved")):null,Bt==="invalid"?t("span",{className:"dti-action-error"},i("autosaveInvalid")):null))}function de({task:e,onBack:a,version:s,onChanged:r}){const[n,o]=l.useState("overview"),c=W("/runs?taskId="+encodeURIComponent(e.id),s),d=W("/notices",s),f=[{value:"overview",label:i("overview")},{value:"config",label:i("config")},{value:"runs",label:i("runs")},{value:"notices",label:i("notices")}];let u;return n==="config"?u=t(oe,{task:e,onSaved:r}):n==="notices"?u=t(wt,{state:d,onRetry:()=>location.reload(),skeleton:t(se)},x=>{const m=(Array.isArray(x.notices)?x.notices:[]).filter(g=>String(g.taskId||"")===String(e.id||""));if(m.length===0)return t(kt,{title:i("noticesEmpty")});const v=g=>g==="error"?" dti-pill-err":g==="warn"?" dti-pill-warn":"";return t("div",{className:"dti-detail-pane"},m.map((g,S)=>t("div",{key:String(S),className:"dti-notice-row"},t("span",{className:"dti-pill"+v(g.level)},g.level),t("span",{className:"dti-notice-title"},g.title),t("span",{className:"dti-card-meta"},g.detail))))}):n==="runs"?u=t(wt,{state:c,onRetry:()=>location.reload(),skeleton:t(se)},x=>{const N=Array.isArray(x.runs)?x.runs:[];return N.length===0?t(kt,{title:i("noRunRecord")}):t("div",{className:"dti-detail-pane"},N.map((m,v)=>t("div",{key:String(v),className:"dti-card"},t("div",{className:"dti-card-main"},t("div",{className:"dti-card-title"},"\u25CF "+(m.title||e.title)),t("div",{className:"dti-card-meta"},[et(m.startedAt),i("duration")+" "+ae(m.durationMs),i("steps")+" "+m.steps,i("toolCalls")+" "+m.toolCalls].filter(Boolean).join(" \xB7 "))),m.errorCount>0?t("span",{className:"dti-pill dti-pill-err"},i("errors",{count:m.errorCount})):null)))}):u=t("div",{className:"dti-detail-pane"},t("div",{className:"dti-stats"},t(ut,{label:i("status"),value:e.status==="active"?i("enabled"):i("paused")}),t(ut,{label:i("nextRun"),value:e.nextRunAt?et(e.nextRunAt):"\u2014"}),t(ut,{label:i("lastResult"),value:e.lastDelivery?et(e.lastDelivery.deliveredAt):i("notRunYet")}),t(ut,{label:i("schedule"),value:e.trigger||"\u2014"})),t("div",{className:"dti-section-label"},i("execEnv")),t("div",{className:"dti-kv"},t("span",{className:"dti-k"},i("workspace")),t("span",{className:"dti-v"},e.workspaceTitle||e.workspace||i("followDefault"))),t("div",{className:"dti-kv"},t("span",{className:"dti-k"},i("origin")),t("span",{className:"dti-v"},e.origin==="builtin"?i("originBuiltin"):e.origin==="custom"?i("originCustom"):"\u2014")),t("div",{className:"dti-kv"},t("span",{className:"dti-k"},i("categoryField")),t("span",{className:"dti-v"},(B[U()].categories||{})[e.category]||e.category||"\u2014")),t("div",{className:"dti-kv"},t("span",{className:"dti-k"},i("taskId")),t("span",{className:"dti-v"},e.id))),t("div",{className:"dti-detail"},t("div",null,t("button",{className:"dti-btn",type:"button",onClick:a},"\u2190 "+i("back"))),t("div",{className:"dti-detail-head"},t("div",{className:"dti-detail-titlerow"},t("div",{className:"dti-detail-identity"},t(st,{category:e.category,size:"lg"}),t("div",{className:"dti-detail-heading"},t("div",{className:"dti-detail-namerow"},t("h2",{className:"dti-detail-title"},e.title||e.id),t("span",{className:"dti-pill "+(e.status==="active"?"dti-pill-ok":e.status==="ended"?"dti-pill-err":"dti-pill-warn")},e.status==="active"?i("enabled"):e.status==="ended"?i("ended"):i("paused"))),e.description?t("div",{className:"dti-detail-sub"},e.description):null)),t("div",{className:"dti-row-gap"},t(pt,{label:i("runNow"),primary:!0,busyLabel:i("running"),onClick:async()=>{await G("/task/action",{id:e.id,action:"run"}),r&&r()}}),t(pt,{label:e.status==="active"?i("pause"):i("resume"),onClick:async()=>{await G("/task/action",{id:e.id,action:e.status==="active"?"pause":"resume"}),r&&r()}}),e.origin==="builtin"?t(pt,{label:i("copyMine"),onClick:async()=>{await G("/task/copy",{id:e.id}),a&&a(),r&&r()}}):null,e.origin==="builtin"?t(pt,{label:i("hibernate"),onClick:async()=>{await G("/task/hibernate",{id:e.id}),a&&a(),r&&r()}}):null,e.origin==="builtin"?null:t(pt,{label:i("delete"),busyLabel:i("deleting"),onClick:async()=>{typeof window<"u"&&!window.confirm(i("deleteConfirm",{title:e.title||e.id}))||(await G("/task/action",{id:e.id,action:"delete"}),a&&a(),r&&r())}}))),t("div",{className:"dti-card-meta"},e.trigger||"")),t(Kt,{id:"dti-task-panes",value:n,options:f,label:i("overview"),disabled:!1,className:"dti-segmented",onChange:o}),u)}function le({version:e,onRefresh:a}){const s=W("/tasks",e),[r,n]=l.useState(null),[o,c]=l.useState(null),[d,f]=l.useState("all"),[u,x]=l.useState(""),[N,m]=l.useState("recent"),[v,g]=l.useState(()=>new Set),[S,C]=l.useState(""),R=I=>g(M=>{const T=new Set(M);return T.has(I)?T.delete(I):T.add(I),T}),z=async I=>{const M=I.status==="active"?"pause":"resume";await G("/task/action",{id:I.id,action:M}),a&&a()};if(r)return t(de,{task:r,version:e,onBack:()=>n(null),onChanged:a});if(o)return t(Ue,{template:o,onBack:()=>c(null),onAdded:a});const E=B[U()].categories||{},_=[t(wt,{state:s,onRetry:()=>location.reload(),skeleton:t(Ce)},I=>{if(I&&I.unavailable)return t(kt,{title:i("scheduleUnavailable")});const M=Array.isArray(I.tasks)?I.tasks:[],T=M.filter(y=>y.running),F=[];if(T.length>0&&F.push(t("div",{className:"dti-running-bar"},t("span",{className:"dti-live-dot"}),i("runningNow")+" "+T.length+" \xB7 "+T.map(y=>y.title||y.id).join("\u3001"))),M.length===0)return F.push(t("div",{className:"dti-empty"},t("div",{className:"dti-empty-icon"},"\u2630"),t("div",{className:"dti-empty-title"},i("tasksEmpty")),t("div",{className:"dti-empty-hint"},i("tasksHint")),t("div",{className:"dti-empty-actions"},t("span",{className:"dti-card-meta"},i("tasksFromTemplateOnly"))))),t("div",{className:"dti-page-body"},F);const Z={all:M.length};for(const y of M){const p=y.category||"daily";Z[p]=(Z[p]||0)+1}const Y=["all",...Object.keys(E)],b=String(u||"").trim().toLowerCase(),L=[...M.filter(y=>d!=="all"&&(y.category||"daily")!==d?!1:b?[y.title,y.description,y.instruction].some(p=>String(p||"").toLowerCase().includes(b)):!0)];N==="title"?L.sort((y,p)=>String(y.title||"").localeCompare(String(p.title||""),"zh-Hans-CN")):N==="status"?L.sort((y,p)=>String(y.status||"").localeCompare(String(p.status||""))):L.sort((y,p)=>String(p.lastDelivery?.deliveredAt||"").localeCompare(String(y.lastDelivery?.deliveredAt||"")));const D=L;if(v.size>0){const y=async p=>{const w=[...v],A=[];for(const O of w)try{await G("/task/action",{id:O,action:p})}catch(J){A.push(String(J?.message||J))}if(A.length>0){C(i("bulkFailed",{count:A.length,total:w.length,reason:A[0]})),g(new Set(w.slice(0,0))),a&&a();return}C(""),g(new Set),a&&a()};F.push(t("div",{className:"dti-bulk-bar"},t("span",{className:"dti-card-meta"},i("pickedCount",{count:v.size})),t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>y("pause")},i("pause")),t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>y("resume")},i("resume")),t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>{g(new Set),C("")}},i("clearPicked")))),S&&F.push(t("div",{className:"dti-banner dti-banner-err"},t("span",{className:"dti-banner-text"},S)))}if(F.push(t("div",{className:"dti-task-filters"},t("div",{className:"dti-filter-row"},t("span",{className:"dti-card-meta"},i("sortBy")),[["recent",i("sortRecent")],["title",i("sortTitle")],["status",i("sortStatus")]].map(([y,p])=>t("button",{key:y,type:"button",className:"dti-filter"+(N===y?" dti-filter-on":""),onClick:()=>m(y)},p))),t("div",{className:"dti-type-filter-wrap"},t("select",{className:"dti-type-filter",value:d,"aria-label":i("filterLabel"),onChange:y=>f(y.target.value)},Y.map(y=>t("option",{key:y,value:y},(y==="all"?i("filterAll"):E[y]||y)+" "+(Z[y]||0)))),t("svg",{className:"dti-type-filter-chev",viewBox:"0 0 24 24",width:12,height:12,fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","aria-hidden":"true"},t("path",{d:"m6 9 6 6 6-6"}))),t("label",{className:"dti-search"},t("svg",{viewBox:"0 0 24 24",width:13,height:13,fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","aria-hidden":"true"},t("circle",{cx:11,cy:11,r:7}),t("path",{d:"m20 20-3.5-3.5"})),t("input",{type:"search",value:u,placeholder:i("searchPlaceholder"),"aria-label":i("searchPlaceholder"),onChange:y=>x(y.target.value)})))),D.length===0)F.push(t("div",{className:"dti-empty-hint"},i("noMatch"),t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>{f("all"),x("")}},i("clearFilter"))));else{const y=(w,A)=>t("button",{className:"dti-th"+(N===A?" dti-th-on":""),type:"button",onClick:()=>m(A),"aria-label":i("sortBy")+": "+w},w),p=[t("div",{className:"dti-table-head"},t("span",null,""),t("span",null,""),t("span",null,y(i("taskCol"),"title")),t("span",null,i("scheduleCol")),t("span",null,i("nextRunCol")),t("span",null,y(i("status"),"status")))];for(const w of D)p.push(t(Be,{key:w.id||w.title,task:w,onOpen:n,onToggle:z,picked:v.has(w.id),onPick:()=>R(w.id),onRefresh:a}));F.push(t("div",{className:"dti-table"},p))}return t("div",{className:"dti-page-body"},F)}),t("div",{id:"dti-anchor-templates"},t(Ke,{version:e,onRefresh:a,onOpen:c}))];return t("div",{className:"dti-tasks-page"},_)}function We({item:e}){const[a,s]=l.useState(!1),r=String(e.message||""),n=r.length>160||r.includes(`
`);return t("div",{className:"dti-run-error","data-severity":e.severity||"error"},t("span",{className:"dti-run-errordot","aria-hidden":"true"}),t("span",{className:"dti-run-errorbody"},t("span",{className:"dti-run-errorhead"},e.tool?t("span",{className:"dti-run-errortool"},e.tool):null,e.call?t("span",{className:"dti-run-errorcall",title:e.call},e.call):null),t("span",{className:"dti-run-errormessage"+(n&&!a?" dti-clamped":""),onClick:n?()=>s(o=>!o):void 0,title:n?i(a?"collapseError":"expandError"):void 0},r),n?t("button",{className:"dti-run-errormore",type:"button",onClick:()=>s(o=>!o)},i(a?"collapseError":"expandError")):null),e.code?t("code",{className:"dti-run-errorcode",title:e.code},e.code):null)}function Ze({run:e,onCancel:a,onOpenSession:s}){const[r,n]=l.useState(!1),[o,c]=l.useState(!1),[d,f]=l.useState(""),u=String(e.status||"").toLowerCase(),x=["success","passed","ok","done"].includes(u)?"succeeded":["error","errored"].includes(u)?"failed":["timeout"].includes(u)?"timed_out":["cancelled"].includes(u)?"canceled":u,N=(B[U()].state||{})[x]||x,m=["running","starting","queued"].includes(x),v=["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(x),g=T=>{T&&T.stopPropagation(),n(F=>!F)},S=async()=>{c(!0),f("");try{await G("/run/cancel",{sessionId:e.sessionId}),a&&a()}catch(T){f(T.message||i("cancelFailed"))}finally{c(!1)}},C=Array.isArray(e.errors)?e.errors.filter(T=>T&&T.message):[],R=Math.max(Number(e.errorCount)||0,C.length),z=C.length>0?C:R>0?[{severity:"error",message:e.message||N,code:""}]:[],E=String(e.trigger||""),_=/手动|manual/i.test(E)?i("triggerManual"):E?i("triggerScheduled"):"",I=R>0?t("button",{type:"button",className:"dti-run-errorbadge","data-tone":v?"error":"warn","aria-expanded":r?"true":"false",title:i(r?"hideErrorDetails":"showErrorDetails"),onClick:g},t("span",{"aria-hidden":"true"},"\u26A0"),i("errors",{count:R}),t("span",{className:"dti-run-errorchev","aria-hidden":"true"},r?"\u25BE":"\u25B8")):null,M=m&&e.sessionId?t("button",{className:"dti-btn dti-btn-sm dti-btn-danger",type:"button",disabled:o,onClick:T=>{T.stopPropagation(),!(typeof window<"u"&&!window.confirm(i("cancelConfirm")))&&S()}},o?"\u2026":i("runCancel")):e.sessionId&&s?t("button",{className:"dti-btn dti-btn-primary dti-btn-sm",type:"button",onClick:T=>{T.stopPropagation(),s(e.sessionId)}},"\u2197 "+i("openSession")):null;return t("div",{className:"dti-card dti-run-row"},t("div",{className:"dti-run-summary"},t("div",{className:"dti-run-main"},t("div",{className:"dti-run-titleline"},t("span",{className:"dti-card-title"},e.title||e.taskId||"\u2014"),t("span",{className:"dti-run-status","data-status":x},t("span",{className:"dti-run-statusdot","aria-hidden":"true"}),N)),t("div",{className:"dti-run-metaline"},t("span",{className:"dti-run-meta"},et(e.startedAt)+(_?" \xB7 "+_:"")),t("span",{className:"dti-run-meta"},i("duration")+" "+ae(e.durationMs)),t("span",{className:"dti-run-meta"},i("steps")+" "+(e.steps||0)+" \xB7 "+i("toolCalls")+" "+(e.toolCalls||0)),I)),t("div",{className:"dti-run-headactions"},M)),r&&z.length>0?t("div",{className:"dti-run-errors",role:"region","aria-label":i("errorDetailsLabel")},z.map((T,F)=>t(We,{key:String(F),item:T}))):null,d?t("div",{className:"dti-action-error"},d):null)}function mt(e,a){return{status:"ready",items:Array.isArray(e&&e[a])?e[a]:[],total:Number(e&&e.total)||0,hasMore:!!(e&&e.hasMore===!0),error:"",code:"",counts:e&&e.counts&&typeof e.counts=="object"?e.counts:null,fromCache:!1}}const Ot={status:"loading",items:[],total:0,hasMore:!1,error:"",code:"",counts:null,fromCache:!1};function ce(e,a,s,r){const n=Number(r)||40,o=e+"&offset=0&limit="+n,[c,d]=l.useState(()=>{const m=it(o);return m?{...mt(m.data,s),status:"revalidating",fromCache:!0}:Ot}),f=l.useRef(0),u=l.useCallback((m,v)=>{const g=e+"&offset="+m+"&limit="+n,S=v?null:it(g);if(!v&&S?d({...mt(S.data,s),status:"revalidating",fromCache:!0}):v||d(Ot),S&&!S.fromSnapshot&&a===0&&Date.now()-S.updatedAt<1e3){const C=mt(S.data,s);d({...C,fromCache:!0}),f.current=C.items.length;return}vt(g,m===0).then(C=>{const R=mt(C,s);d(z=>({...R,items:v?z.items.concat(R.items):R.items})),f.current=m+R.items.length}).catch(C=>{const R=C&&C.message?C.message:String(C),z=C&&C.code?C.code:"",E=it(g);d(_=>v&&_.items.length>0?{..._,status:"error",error:R,code:z}:E?{...mt(E.data,s),status:"error",error:R,code:z,fromCache:!0}:{...Ot,status:"error",error:R,code:z})})},[e,s,n,a]);return l.useEffect(()=>{f.current=0,u(0,!1)},[u,a]),{state:c,loadMore:()=>u(f.current,!0),reload:()=>u(0,!1)}}function Ye({version:e,heatmap:a,pickedDay:s,onOpenSession:r}){const[n,o]=l.useState("all"),c="/runs?state="+n,{state:d,loadMore:f,reload:u}=ce(c,e,"runs",40),x=d.items.some(g=>["running","starting","queued"].includes(String(g.status||"").toLowerCase()));l.useEffect(()=>{if(!x)return;const g=setInterval(()=>u&&u(),5e3);return()=>clearInterval(g)},[x,u]);const N=d.counts||{all:d.total||0,active:0,succeeded:0,failed:0},m=[["all",i("runFilterAll"),N.all],["active",i("runFilterActive"),N.active],["succeeded",i("runFilterSucceeded"),N.succeeded],["failed",i("runFilterFailed"),N.failed]],v=[];if(a&&v.push(a),v.push(t("div",{className:"dti-runs-head"},t("div",{className:"dti-runs-headtext"},t("h2",{className:"dti-runs-title"},i("runsTitle")),t("span",{className:"dti-runs-hint"},i("runsHint"))),t("div",{className:"dti-run-filters",role:"group","aria-label":i("runFilterLabel")},m.map(([g,S,C])=>t("button",{key:g,type:"button",className:"dti-run-filter","aria-pressed":n===g?"true":"false",onClick:()=>o(g)},t("span",{className:"dti-run-filterlabel"},S),C>0?t("span",{className:"dti-run-filtercount"},String(C)):null))))),d.status==="loading")v.push(t(Ae));else if(d.status==="error"&&v.push(t(Lt,{message:d.error,code:d.code,onRetry:u})),d.items.length===0)d.status!=="error"&&v.push(t(kt,{title:i("noRunRecord"),hint:i("logsHint")}));else{const g=d.items.map((S,C)=>t(Ze,{key:String(S.runId||S.sessionId||C),run:S,onCancel:u,onOpenSession:r}));v.push(t("div",{className:"dti-page-body"},g)),v.push(t("div",{className:"dti-pager"},t("span",{className:"dti-card-meta"},d.items.length+" / "+d.total),d.hasMore?t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:f},i("loadMore")):null))}return t("div",{className:"dti-runs-page"},v)}function Ve({open:e,onClose:a,onCreated:s}){const[r,n]=l.useState(""),[o,c]=l.useState(""),[d,f]=l.useState(""),[u,x]=l.useState("daily"),[N,m]=l.useState("09:00"),[v,g]=l.useState([1]),[S,C]=l.useState("research"),[R,z]=l.useState({inApp:!0,onFailure:!0,onSuccess:!1}),[E,_]=l.useState(!1),[I,M]=l.useState(""),T=B[U()].categories||{};if(l.useEffect(()=>{e&&(n(i("newTaskDefaultTitle")),c(""),f(""),x("daily"),m("09:00"),g([1]),C("research"),z({inApp:!0,onFailure:!0,onSuccess:!1}),_(!1),M(""))},[e]),!e)return null;const F=b=>g(H=>H.includes(b)?H.length===1?H:H.filter(L=>L!==b):[...H,b].sort((L,D)=>L-D)),Z=async()=>{if(!r.trim()){M(i("titleRequired"));return}if(!d.trim()){M(i("instructionRequired"));return}_(!0),M("");try{const b=await G("/task/create",{title:r.trim(),description:o.trim(),instruction:d.trim(),category:S,trigger:{cadence:u,time:N,timeZone:"Asia/Shanghai",...u==="weekly"?{weekdays:v}:{}},notifications:R});s&&s(b.task||b.result||null)}catch(b){M(b.message||i("createFailed"))}finally{_(!1)}},Y=(b,H)=>t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},b),H);return t("div",{className:"dti-modal-backdrop",onMouseDown:b=>{!E&&b.target===b.currentTarget&&a()}},t("div",{className:"dti-modal dti-modal-new",role:"dialog","aria-modal":"true","aria-label":i("newTaskTitle")},t("div",{className:"dti-modal-head"},t("h2",{className:"dti-detail-title"},i("newTaskTitle")),t("button",{className:"dti-btn dti-btn-sm",type:"button",onClick:a,"aria-label":i("cancel")},"\xD7")),t("div",{className:"dti-modal-headline"},t(st,{category:S,size:"lg"}),t("input",{className:"dti-input dti-modal-title",value:r,maxLength:120,placeholder:i("titlePlaceholder"),"aria-label":i("taskTitle"),onChange:b=>n(b.target.value)})),Y(i("descriptionField"),t("input",{className:"dti-input",value:o,maxLength:100,placeholder:i("descriptionPlaceholder"),onChange:b=>c(b.target.value)})),t("div",{className:"dti-modal-section"},t("span",{className:"dti-field-label"},i("trigger")),t("div",{className:"dti-form-row2"},t("select",{className:"dti-select",value:u,onChange:b=>x(b.target.value)},t("option",{value:"daily"},i("freqDaily")),t("option",{value:"weekly"},i("freqWeekly")),t("option",{value:"monthly"},i("freqMonthly"))),t("input",{className:"dti-input dti-input-time",type:"time",value:N,onChange:b=>m(b.target.value)}),t("span",{className:"dti-static dti-static-control"},"Asia/Shanghai")),u==="weekly"?t("div",{className:"dti-days"},ne.map(b=>t("button",{key:b.value,type:"button",className:"dti-day"+(v.includes(b.value)?" dti-day-on":""),onClick:()=>F(b.value)},b.label))):null),t("div",{className:"dti-modal-section"},t("span",{className:"dti-field-label"},i("instructionField")),t("textarea",{className:"dti-textarea",rows:7,value:d,maxLength:1e3,placeholder:i("instructionPlaceholder"),onChange:b=>f(b.target.value)}),t("div",{className:"dti-prompt-toolbar"},t("span",null,i("workspace")+"\uFF1A"+i("followDefault")),t("span",null,i("categoryField")+"\uFF1A"),t("select",{className:"dti-select",value:S,onChange:b=>C(b.target.value)},Object.keys(T).map(b=>t("option",{key:b,value:b},T[b]))),t("span",{className:"dti-pill"},"\u2726 "+i("autoMode")))),t("details",{className:"dti-advanced"},t("summary",{className:"dti-field-label"},i("advanced")),t("p",{className:"dti-empty-hint"},i("tasksHint"))),t("div",{className:"dti-modal-section"},t("span",{className:"dti-field-label"},i("notifySection")),[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")]].map(([b,H])=>t("button",{key:b,type:"button",role:"switch","aria-checked":R[b]?"true":"false",className:"dti-notify-row",onClick:()=>z(L=>({...L,[b]:!L[b]}))},t("span",{className:"dti-notify-label"},H),t("span",{className:"dti-switch-track"+(R[b]?" dti-switch-on":"")},t("span",{className:"dti-switch-knob"})))),t("p",{className:"dti-empty-hint"},i("notifyHint"))),I?t("div",{className:"dti-action-error",role:"alert"},I):null,t("div",{className:"dti-modal-actions"},t("button",{className:"dti-btn",type:"button",onClick:a,disabled:E},i("cancel")),t("button",{className:"dti-btn dti-btn-primary",type:"button",onClick:Z,disabled:E},i(E?"creating":"create")))))}function Ue({template:e,onBack:a,onAdded:s}){const r=B[U()].categories||{},n=()=>Object.keys(r).includes(e.category)?e.category:e.cadence||"daily",[o,c]=l.useState(e.title||""),[d,f]=l.useState(e.summary||e.description||""),[u,x]=l.useState(n()),[N,m]=l.useState(e.cadence||"daily"),[v,g]=l.useState(e.time||"08:00"),[S,C]=l.useState(Array.isArray(e.weekdays)&&e.weekdays.length>0?e.weekdays:[1]),[R,z]=l.useState(e.instruction||e.summary||""),[E,_]=l.useState(""),[I,M]=l.useState(""),[T,F]=l.useState("dsh-dti-intel"),Z=W("/workspaces",0),Y=W("/modes",0),[b,H]=l.useState(!1),[L,D]=l.useState("");l.useEffect(()=>{c(e.title||""),f(e.summary||e.description||""),x(n()),m(e.cadence||"daily"),g(e.time||"08:00"),C(Array.isArray(e.weekdays)&&e.weekdays.length>0?e.weekdays:[1]),z(e.instruction||e.summary||""),_(""),M(""),F("dsh-dti-intel"),H(!1),D("")},[e]);const y=Z.data&&Array.isArray(Z.data.workspaces)?Z.data.workspaces:[],p=Y.data&&Array.isArray(Y.data.modes)?Y.data.modes:[],w=y.slice();E&&!w.some(k=>String(k.id)===String(E))&&w.push({id:E,title:I||E,path:""});const A=p.slice();T&&!A.some(k=>String(k.id)===String(T))&&A.push({id:T,title:T});const O=k=>C(X=>X.includes(k)?X.length===1?X:X.filter(at=>at!==k):[...X,k].sort((at,Tt)=>at-Tt)),J=async()=>{if(!o.trim()){D(i("titleRequired"));return}if(!R.trim()){D(i("instructionRequired"));return}H(!0),D("");try{await G("/task/from-template",{templateId:e.id,title:o.trim(),description:d.trim(),instruction:R.trim(),category:u,workspace:E,workspaceTitle:I,mode:T,trigger:{cadence:N,time:v,timeZone:e.timeZone||"Asia/Shanghai",...N==="weekly"?{weekdays:S}:{}}}),s&&s(),a&&a()}catch(k){D(k.message||String(k))}finally{H(!1)}},j=(k,X)=>t("label",{className:"dti-field"},t("span",{className:"dti-field-label"},k),X),tt=t("select",{className:"dti-select",value:E,onChange:k=>{const X=w.find(at=>String(at.id)===k.target.value);_(k.target.value),M(X?.title||"")}},t("option",{value:""},i("followDefault")),w.map(k=>t("option",{key:String(k.id),value:String(k.id)},k.title||k.path||String(k.id)))),jt=t("select",{className:"dti-select",value:T,onChange:k=>F(k.target.value)},A.map(k=>t("option",{key:String(k.id),value:String(k.id)},k.title||String(k.id)))),Nt=t("div",{className:"dti-detail-head"},t("div",{className:"dti-detail-titlerow"},t("div",{className:"dti-detail-identity"},t(st,{category:n(),size:"lg"}),t("div",{className:"dti-detail-heading"},t("div",{className:"dti-detail-namerow"},t("h2",{className:"dti-detail-title"},e.title||e.id),t("span",{className:"dti-pill"},i("builtin"))),t("div",{className:"dti-detail-sub"},e.summary||""))),t("div",{className:"dti-row-gap"},t("button",{className:"dti-btn dti-btn-primary",type:"button",disabled:b,onClick:J},b?"\u2026":"+ "+i("addTemplate"))))),qt=t("div",{className:"dti-form"},j(i("taskTitle"),t("input",{className:"dti-input",value:o,maxLength:120,onChange:k=>c(k.target.value)})),j(i("descriptionField"),t("input",{className:"dti-input",value:d,maxLength:100,placeholder:i("descriptionPlaceholder"),onChange:k=>f(k.target.value)})),t("div",{className:"dti-schedule-row"},j(i("categoryField"),t("select",{className:"dti-select",value:u,onChange:k=>x(k.target.value)},Object.keys(r).map(k=>t("option",{key:k,value:k},r[k])))),j(i("freqLabel"),t("select",{className:"dti-select",value:N,onChange:k=>m(k.target.value)},t("option",{value:"daily"},i("freqDaily")),t("option",{value:"weekly"},i("freqWeekly")),t("option",{value:"monthly"},i("freqMonthly")))),j(i("timeLabel"),t("input",{className:"dti-input dti-input-time",type:"time",value:v,onChange:k=>g(k.target.value)})),j(i("timeZone"),t("span",{className:"dti-static dti-static-control"},e.timeZone||"Asia/Shanghai"))),N==="weekly"?t("div",{className:"dti-field"},t("span",{className:"dti-field-label"},i("weekdays")),t("div",{className:"dti-days"},ne.map(k=>t("button",{key:k.value,type:"button",className:"dti-day"+(S.includes(k.value)?" dti-day-on":""),onClick:()=>O(k.value)},k.label)))):null,j(i("instructionField"),t("textarea",{className:"dti-textarea",rows:8,value:R,maxLength:1e3,placeholder:i("instructionPlaceholder"),onChange:k=>z(k.target.value)})),t("div",{className:"dti-prompt-toolbar"},j(i("workspace"),tt),j(i("mode"),jt))),St=t("div",null,t("button",{className:"dti-btn",type:"button",onClick:a},"\u2190 "+i("back")));return t("div",{className:"dti-detail"},Nt,qt,L?t("div",{className:"dti-action-error",role:"alert"},L):null,St)}function Ke({version:e,onRefresh:a,onOpen:s}){const r=W("/templates",e);if(r.status==="error"&&!r.data)return null;const n=r.data&&Array.isArray(r.data.templates)?r.data.templates:[];return t("div",{className:"dti-tpl-section"},t("div",{className:"dti-section-label"},i("sectionTemplates")),n.length===0?t("div",{className:"dti-empty-hint"},r.data?.total>0?i("allTemplatesAdded"):i("noTemplatesHint")):t("div",{className:"dti-tpl-grid"},n.map(o=>t("div",{key:o.id,className:"dti-tpl-card"},t("button",{className:"dti-tpl-main",type:"button",onClick:()=>s&&s(o),"aria-label":o.title},t("div",{className:"dti-tpl-head"},t(st,{category:o.category||o.cadence||"daily",size:"sm"}),t("span",{className:"dti-tpl-title"},o.title),o.category?t("span",{className:"dti-pill"},o.category):null),t("div",{className:"dti-tpl-summary"},o.summary||"\u2014")),t("div",{className:"dti-tpl-foot"},t("span",{className:"dti-card-meta"},[o.builtin?i("builtin"):i("manual"),o.trigger].filter(Boolean).join(" \xB7 ")),t("button",{className:"dti-btn dti-btn-primary dti-btn-sm",type:"button",disabled:!o.timing,onClick:()=>s&&s(o)},"+ "+i("addTemplate")))))))}function pe(e){fe();const a=e&&typeof e.openSession=="function"?e.openSession:null,[s,r]=l.useState("board"),[n,o]=l.useState(0),[c,d]=l.useState(""),[f,u]=l.useState(""),[x,N]=l.useState(!1),m=[{value:"board",label:i("viewBoard")},{value:"tasks",label:i("viewTasks")},{value:"runs",label:i("viewRuns")}],[v,g]=Le("dti.rail.collapsed",!1),[S,C]=l.useState("0"),R=W("/reports?days="+(S||"0")+"&offset=0&limit=20",n),z=l.useRef(0);z.current||(z.current=ct());const E=l.useRef(!1);l.useEffect(()=>{const D=ct(),y=It||Pt;typeof window<"u"&&(window.__DTI_LAST_TIMING__={clickToMountMs:Math.max(0,D-y),mountToBoardMs:null,at:new Date().toISOString()})},[]),l.useEffect(()=>{if(E.current||!R.data)return;E.current=!0;const D=ct(),y=typeof window<"u"&&window.__DTI_LAST_TIMING__?window.__DTI_LAST_TIMING__:{};typeof window<"u"&&(window.__DTI_LAST_TIMING__={clickToMountMs:typeof y.clickToMountMs=="number"?y.clickToMountMs:Math.max(0,z.current-(It||Pt)),mountToBoardMs:Math.max(0,D-z.current),at:new Date().toISOString()})},[R.data]);const _=()=>t("div",{id:"dti-anchor-heatmap",className:"dti-heat-full"},t(Ie,{version:n})),I=s==="board"&&!c&&!R.data&&(R.status==="loading"||R.status==="revalidating");let M;s==="board"?M=c?t(Ee,{date:c,onBack:()=>d("")}):I?t(Te):t(He,{version:n,days:S,onOpenReport:d,onGotoTasks:()=>r("tasks")}):s==="tasks"?M=t(le,{version:n,onRefresh:()=>o(D=>D+1)}):M=t(Ye,{version:n,heatmap:_(),pickedDay:f,onOpenSession:a});const T=s==="board"&&!c,F=T?t(_e,{version:n,days:S,onGotoTasks:()=>r("tasks")}):null,Z=T?t("div",{className:"dti-filter-row dti-board-filter"},t("button",{type:"button",className:"dti-filter"+(S==="7"?" dti-filter-on":""),onClick:()=>C("7")},i("days7")),t("button",{type:"button",className:"dti-filter"+(S==="30"?" dti-filter-on":""),onClick:()=>C("30")},i("days30")),t("button",{type:"button",className:"dti-filter"+(S==="0"?" dti-filter-on":""),onClick:()=>C("0")},i("daysAll"))):null,Y=T?t("div",{className:"dti-board-head"},Z,F):null,b=T?t("div",{className:"dti-split"},t("div",{className:"dti-split-main"},M),t("div",{className:"dti-split-rail"},t(Oe,{version:n,collapsed:v,onToggle:()=>g(!v),onGotoTasks:()=>r("tasks"),onGotoRuns:()=>r("runs")}))):M,H=I?M:b,L=()=>N(!0);return t("div",{className:"dti-page dti-root"},t("div",{className:"dti-page-head"},t("div",{className:"dti-page-titles"},t("h1",{className:"dti-page-title"},i("title")),t("div",{className:"dti-page-sub"},i("subtitle"))),t("div",{className:"dti-page-nav"},t(Kt,{id:"dti-page-tabs",value:s,options:m,label:i("title"),disabled:!1,className:"dti-segmented",onChange:D=>{te(),r(D),d(""),u("")}})),t("div",{className:"dti-page-actions"},t("button",{className:"dti-btn dti-btn-primary",type:"button",onClick:L},"+ "+i("newTask")))),t("div",{className:"dti-page-scroll"},t(we,{version:n,onRetry:()=>o(D=>D+1)}),I?null:Y,H),t(Ve,{open:x,onClose:()=>N(!1),onCreated:()=>{N(!1),r("tasks"),o(D=>D+1)}}))}const Je="dti.page";function Xe(e){const a=()=>{try{e.locale.register(Je,{zh:B.zh,en:B.en})}catch{}},s=r=>{const n=String(r?.active||"");gt=n==="zh"||n==="en"?n:null};try{a(),s(e.locale.getSnapshot()),e.on("locale/change",s)}catch{}}function Qe(e){Xe(e),e.slots.inject("sidebar.panellist",()=>e.slots.register({name:"sidebar.panellist",id:Mt,order:30,label:()=>i("panel")},Qt)),e.slots.inject("main",()=>e.slots.register({name:"main",key:Mt,inject:()=>({openSession:a=>{try{const s=e.get?.("uiWorkspace");if(s&&typeof s.openSession=="function")return s.openSession(String(a)),!0}catch{}return!1}})},pe));try{typeof requestIdleCallback=="function"?requestIdleCallback(yt,{timeout:4e3}):typeof setTimeout=="function"&&setTimeout(yt,2e3)}catch{try{typeof setTimeout=="function"&&setTimeout(yt,2e3)}catch{}}}return K.name="dti-daily-page",K.apply=Qe,K.inject=["slots","locale"],K.DtiDailyPage=pe,K.TaskDetail=de,K.TasksView=le,K.TaskConfigForm=oe,K.DtiPanelIcon=Qt,K.PANEL_ID=Mt,K.PAGE_ROUTE=ft,K.__lazyTest__={readSnapshot:Ht,writeSnapshot:ee,snapshotKey:bt,SNAPSHOT_KEY:Et,SNAPSHOT_VERSION:Ft,SNAPSHOT_TTL_MS:$t,SNAPSHOT_MAX_BYTES:zt,clearPageCache:ye,getPageCache:it,startWarm:yt,markTabClick:te},Ut.exports}});})();
