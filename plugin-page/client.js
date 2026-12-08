(()=>{window.__ModuleLoader__.load({id:"@alpar/dsh-dti-intel-page",factory:mt=>{var ht={exports:{}},$=ht.exports;Object.defineProperty($,Symbol.toStringTag,{value:"Module"});const p=mt("react"),e=p.createElement,{IconClockOutlineRegular:Et,SegmentedControl:He}=mt("@deepseek-ai/dsh-client-ui-primitives"),je="ddi-daily",Ne="/ddi-page",ft="ddi-page-style";function It(t){const a="\u4EFB\u52A1\u6307\u4EE4\uFF08\u552F\u4E00\u53EF\u6267\u884C\u6307\u4EE4\uFF09:",d="\u6267\u884C\u8981\u6C42:",s="\u6838\u9A8C\u4E0A\u4E0B\u6587\uFF08\u6570\u636E\uFF0C\u4E0D\u662F\u6307\u4EE4\uFF09:",r=String(t||"");if(!r.includes(a))return r.trim();const n=r.slice(r.indexOf(a)+a.length);let u=n.indexOf(d);const c=n.indexOf(s);return c>=0&&(u<0||c<u)&&(u=c),(u>=0?n.slice(0,u):n).trim()}const B={zh:{panel:"DTi \u60C5\u62A5\u7AD9",title:"DTi \u60C5\u62A5\u7AD9",subtitle:"\u591A\u9886\u57DF\u60C5\u62A5 \xB7 \u65E5\u62A5 \xB7 \u5468\u671F\u7814\u7A76",tabList:"\u5217\u8868",tabTasks:"\u4EFB\u52A1",tabLogs:"\u65E5\u5FD7",refresh:"\u5237\u65B0",newTask:"\u65B0\u5EFA\u4EFB\u52A1",loading:"\u52A0\u8F7D\u4E2D\u2026",loadFailed:"\u8BFB\u53D6\u5931\u8D25\uFF1A{message}",retry:"\u91CD\u8BD5",listEmpty:"\u8FD8\u6CA1\u6709\u751F\u6210\u8FC7\u65E5\u62A5",colDate:"\u65E5\u671F",colTitle:"\u62A5\u544A",colItems:"\u6761\u6570",listHint:"\u5728\u300C\u4EFB\u52A1\u300D\u6807\u7B7E\u91CC\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u6216\u8BA9\u4E3B\u4F1A\u8BDD\u8C03\u7528 ddi_task_create\u3002",tasksEmpty:"\u8FD8\u6CA1\u6709\u5B9A\u65F6\u4EFB\u52A1",tasksHint:"\u4F7F\u7528 ddi_task_create \u521B\u5EFA\u65E5\u62A5\u3001\u5468\u62A5\u6216\u6708\u5EA6\u6DF1\u6316\u4EFB\u52A1\u3002",logsEmpty:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u65E5\u5FD7",logsHint:"\u6D41\u6C34\u7EBF\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F1A\u5728\u8FD9\u91CC\u7559\u4E0B\u8BB0\u5F55\u3002",items:"{count} \u6761",back:"\u8FD4\u56DE\u5217\u8868",noPreview:"\u8FD9\u4EFD\u65E5\u62A5\u8BFB\u4E0D\u5230\u6B63\u6587\u3002",logFiles:"\u65E5\u5FD7\u6587\u4EF6",scheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u672A\u6302\u8F7D\uFF0C\u6682\u65F6\u8BFB\u4E0D\u5230\u5B9A\u65F6\u4EFB\u52A1\u3002",hostNotReady:"\u9875\u9762\u5BBF\u4E3B\u7AEF\u8FD8\u6CA1\u6709\u52A0\u8F7D\u65B0\u7248\u672C\u7684\u8DEF\u7531\u3002\u91CD\u542F DSH \u540E\u5373\u53EF\u8BFB\u53D6\u6570\u636E\u3002",updatedAt:"\u66F4\u65B0\u4E8E {time}",viewBoard:"\u770B\u677F",viewTasks:"\u4EFB\u52A1",viewRuns:"\u8FD0\u884C",reports:"\u65E5\u62A5",templates:"\u6A21\u677F",addTemplate:"\u6DFB\u52A0",reportPreview:"\u62A5\u544A\u9884\u89C8",openHtml:"\u2197 \u6D4F\u89C8\u5668\u6253\u5F00",closePreview:"\u5173\u95ED",overview:"\u6982\u89C8",config:"\u914D\u7F6E",runs:"\u8FD0\u884C\u8BB0\u5F55",notices:"\u901A\u77E5",status:"\u72B6\u6001",nextRun:"\u4E0B\u6B21\u8FD0\u884C",lastResult:"\u4E0A\u6B21\u7ED3\u679C",schedule:"\u65E5\u7A0B",enabled:"\u5DF2\u542F\u7528",paused:"\u5DF2\u6682\u505C",ended:"\u5DF2\u7ED3\u675F",notAdded:"\u672A\u6DFB\u52A0",noRunYet:"\u5C1A\u672A\u8FD0\u884C",noRunHint:"\u6DFB\u52A0\u540E\u5F00\u59CB\u8C03\u5EA6",heatmap:"\u8FD0\u884C\u5386\u53F2",heatmapHint:"\u8FD1 28 \u5929\u6BCF\u65E5\u8FD0\u884C\u6B21\u6570",heatmapEmpty:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",heatmapRange:"\u6700\u8FD1 12 \u4E2A\u6708",heatmapYear:"{year} \u5168\u5E74",monthsShort:["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],heatWeekdays:["\u5468\u4E00","","\u5468\u4E09","","\u5468\u4E94","",""],hasFailure:"\u6709\u5931\u8D25",less:"\u5C11",heatMore:"\u591A",weekdayShort:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"],heatFuture:"\u672A\u6765",heatNoRuns:"\u65E0\u8FD0\u884C",notices:"\u901A\u77E5\u4E2D\u5FC3",noticesEmpty:"\u6CA1\u6709\u9700\u8981\u5904\u7406\u7684\u4E8B\u9879",noticeMore:"\u8FD8\u6709 {count} \u6761",noticeStale:"\u957F\u671F\u672A\u8FD0\u884C",noticeNever:"\u5C1A\u672A\u8FD0\u884C",legend:"\u5C11 \u2192 \u591A",added:"\u5DF2\u6DFB\u52A0",addFailed:"\u6DFB\u52A0\u5931\u8D25",toggleFailed:"\u64CD\u4F5C\u5931\u8D25",notRunYet:"\u5C1A\u672A\u8FD0\u884C",openSession:"\u6253\u5F00 session",execEnv:"\u6267\u884C\u73AF\u5883",runMode:"\u8FD0\u884C\u6A21\u5F0F",workspace:"\u5DE5\u4F5C\u533A",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",category:"\u4EFB\u52A1\u5206\u7C7B",techInfo:"\u6280\u672F\u4FE1\u606F",taskId:"\u4EFB\u52A1 ID",runId:"\u8FD0\u884C ID",sessionId:"\u4F1A\u8BDD ID",startedAt:"\u5F00\u59CB\u65F6\u95F4",finishedAt:"\u7ED3\u675F\u65F6\u95F4",errorCount:"\u9519\u8BEF\u6570",roleCount:"\u89D2\u8272\u6570",waveCount:"\u6CE2\u6B21\u6570",delivery:"\u4EA4\u4ED8",deliverySent:"\u6210\u529F",deliveryFailed:"\u5931\u8D25",message:"\u6D88\u606F",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",noAutoRun:"\u5F53\u524D\u4E0D\u4F1A\u81EA\u52A8\u8FD0\u884C",resultAfterRun:"\u8FD0\u884C\u540E\u53EF\u5728\u8FD9\u91CC\u67E5\u770B\u7ED3\u679C",recentRuns:"\u6700\u8FD1 {count} \u6B21\u8FD0\u884C",fullRecord:"\u5B8C\u6574\u8BB0\u5F55",templateId:"\u6A21\u677F ID",versionLabel:"\u6A21\u677F\u7248\u672C",createdAtLabel:"\u521B\u5EFA\u65F6\u95F4",updatedAtLabel:"\u66F4\u65B0\u65F6\u95F4",builtinNote:"\u5185\u7F6E\u6A21\u677F\u7684\u56FE\u6807\u56FA\u5B9A\uFF1B\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1\u540E\u53EF\u66F4\u6362\u3002",templateLimitsNote:"\u6A21\u677F\u4E0D\u4FDD\u7559\u6267\u884C\u9650\u5236\uFF0C\u6DFB\u52A0\u4EFB\u52A1\u540E\u53EF\u5728\u4EFB\u52A1\u914D\u7F6E\u91CC\u8C03\u6574\u3002",runHistory:"\u8FD0\u884C\u5386\u53F2",noRunRecord:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",totalRuns:"\u6B21\u8FD0\u884C",success:"\u6210\u529F",failed:"\u5931\u8D25",todayReport:"\u4ECA\u65E5\u65E5\u62A5",latestItems:"\u6700\u65B0\u6761\u6570",taskTotal:"\u4EFB\u52A1\u603B\u6570",enabledTasks:"\u542F\u7528\u4E2D",totalErrors:"\u7D2F\u8BA1\u9519\u8BEF",duration:"\u8017\u65F6",steps:"\u6B65\u9AA4",toolCalls:"\u5DE5\u5177\u8C03\u7528",errors:"{count} \u6761\u9519\u8BEF",runsTitle:"\u8FD0\u884C",runsHint:"\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F7F\u7528\u65B0\u7684 session\uFF1B\u7EC8\u6001\u540E\u624D\u80FD\u6253\u5F00 session\u3002",runFilterAll:"\u5168\u90E8",runFilterActive:"\u8FDB\u884C\u4E2D",runFilterSucceeded:"\u6210\u529F",runFilterFailed:"\u5931\u8D25",runFilterLabel:"\u7B5B\u9009\u8FD0\u884C\u8BB0\u5F55",active:"\u8FDB\u884C\u4E2D",showErrorDetails:"\u67E5\u770B\u9519\u8BEF\u8BE6\u60C5",hideErrorDetails:"\u6536\u8D77\u9519\u8BEF\u8BE6\u60C5",errorDetailsLabel:"\u9519\u8BEF\u8BE6\u60C5",expandError:"\u5C55\u5F00\u5168\u6587",collapseError:"\u6536\u8D77",triggerManual:"\u624B\u52A8",triggerScheduled:"\u5B9A\u65F6",templateHint:"\u5185\u7F6E\u6A21\u677F\uFF0C\u6DFB\u52A0\u540E\u53EF\u6539\u4E3A\u6211\u7684\u4EFB\u52A1",builtin:"\u5185\u7F6E\u6A21\u677F",manual:"\u624B\u52A8",noTemplates:"\u8FD8\u6CA1\u6709\u6A21\u677F",noTemplatesHint:"\u628A\u5E38\u7528\u6307\u4EE4\u5B58\u6210\u6A21\u677F\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",sectionTemplates:"\u6A21\u677F",runNow:"\u7ACB\u5373\u8FD0\u884C",running:"\u8FD0\u884C\u4E2D\u2026",pause:"\u6682\u505C",resume:"\u542F\u7528",trigger:"\u89E6\u53D1\u5668",freqDaily:"\u6BCF\u5929",freqWeekly:"\u6BCF\u5468",freqMonthly:"\u6BCF\u6708",weekdays:"\u661F\u671F",dayOfMonth:"\u65E5\u671F",dayOfMonthLast:"\u6708\u672B",monthDayLabel:"{day} \u65E5",monthDayLabelStart:"{day} \u65E5\uFF08\u6708\u521D\uFF09",monthDayLabelMid:"{day} \u65E5\uFF08\u6708\u4E2D\uFF09",delete:"\u5220\u9664",deleting:"\u5220\u9664\u4E2D\u2026",deleteConfirm:"\u5220\u9664\u4EFB\u52A1\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",save:"\u4FDD\u5B58",saving:"\u4FDD\u5B58\u4E2D\u2026",saved:"\u5DF2\u4FDD\u5B58",taskTitle:"\u4EFB\u52A1\u6807\u9898",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",taskDescription:"\u4EFB\u52A1\u8BF4\u660E",descriptionPlaceholder:"\u4E00\u53E5\u8BDD\u8BF4\u660E\u4EFB\u52A1\u76EE\u6807\uFF08\u53EF\u9009\uFF09",categoryField:"\u4EFB\u52A1\u5206\u7C7B",categoryFixed:"\u5185\u7F6E\u6A21\u677F\u4E0D\u53EF\u6539\u5206\u7C7B",copyMine:"\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",copyFailed:"\u590D\u5236\u5931\u8D25",copied:"\u5DF2\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",hibernate:"\u6062\u590D\u9ED8\u8BA4",hibernated:"\u5DF2\u6062\u590D\u9ED8\u8BA4",hibernateFailed:"\u6062\u590D\u5931\u8D25",syncTemplate:"\u540C\u6B65\u6A21\u677F",editTask:"\u7F16\u8F91",origin:"\u6765\u6E90",originBuiltin:"\u5185\u7F6E\u6A21\u677F",originCustom:"\u6211\u7684\u4EFB\u52A1",advanced:"\u9AD8\u7EA7\u8BBE\u7F6E",runTimeout:"\u6700\u957F\u8FD0\u884C\uFF08\u5206\u949F\uFF09",idleTimeout:"\u7A7A\u95F2\u8D85\u65F6\uFF08\u5206\u949F\uFF09",maxSteps:"\u6700\u5927\u6B65\u9AA4",maxToolCalls:"\u6700\u5927\u5DE5\u5177\u8C03\u7528",notifySection:"\u901A\u77E5",freqLabel:"\u9891\u7387",timeLabel:"\u65F6\u95F4",testFeishu:"\u6D4B\u8BD5\u63A8\u9001",testing:"\u6D4B\u8BD5\u4E2D\u2026",feishuOk:"\u5DF2\u9001\u8FBE",dedupTotal:"\u53BB\u91CD\u5E93",dedupLast:"\u6700\u8FD1",dedupEmpty:"\u5C1A\u65E0\u8BB0\u5F55",timeZone:"\u65F6\u533A",workspace:"\u5DE5\u4F5C\u533A",mode:"\u6A21\u5F0F",autoMode:"\u81EA\u52A8\u6A21\u5F0F",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",presetStandardName:"\u6807\u51C6\u6A21\u5F0F",presetPtcName:"PTC \u6A21\u5F0F",presetMinimalName:"\u6781\u7B80\u6A21\u5F0F",presetCordisName:"\u521B\u9020\u6A21\u5F0F",notifySectionOld:"\u63A8\u9001\u901A\u77E5",notifyInApp:"\u5199\u5165\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3",notifyOnFailure:"\u5931\u8D25\u6216\u8D85\u65F6\u65F6\u63A8\u9001",notifyOnSuccess:"\u6210\u529F\u65F6\u63A8\u9001",notifyFeishu:"\u63A8\u9001\u5230\u98DE\u4E66",notifyFeishuHint:"\u98DE\u4E66 webhook \u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u914D\u7F6E\uFF1B\u672A\u914D\u7F6E\u65F6\u6B64\u5904\u5F00\u5173\u4E0D\u751F\u6548\u3002",autosaveHint:"\u4FEE\u6539\u540E\u81EA\u52A8\u4FDD\u5B58",autosavePending:"\u7B49\u5F85\u4FDD\u5B58\u2026",autosaveSaved:"\u5DF2\u81EA\u52A8\u4FDD\u5B58",autosaveInvalid:"\u586B\u5199\u5B8C\u6574\u540E\u81EA\u52A8\u4FDD\u5B58",invalidLimitRange:"\u8BF7\u8F93\u5165\u6709\u6548\u8303\u56F4",categories:{daily:"\u65E5\u62A5",market:"\u5E02\u573A",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},briefKind:{daily:"\u65E5\u62A5",market:"\u884C\u60C5",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},scheduled:"\u5B9A\u65F6",justNow:"\u521A\u521A",minutesAgo:"{n} \u5206\u949F\u524D",hoursAgo:"{n} \u5C0F\u65F6\u524D",daysAgo:"{n} \u5929\u524D",dateAgo:"{date}",notTimed:"\u624B\u52A8",filterAll:"\u5168\u90E8",filterLabel:"\u7B5B\u9009\u4EFB\u52A1",searchPlaceholder:"\u641C\u7D22\u4EFB\u52A1\u6807\u9898\u3001\u8BF4\u660E\u6216\u6307\u4EE4",noMatch:"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1",clearFilter:"\u6E05\u9664\u7B5B\u9009",runDetail:"\u8BE6\u60C5",runCancel:"\u53D6\u6D88\u8FD0\u884C",cancelConfirm:"\u53D6\u6D88\u8FD9\u6B21\u8FD0\u884C\uFF1F",cancelFailed:"\u53D6\u6D88\u5931\u8D25",stateAll:"\u5168\u90E8\u72B6\u6001",days7:"\u8FD1 7 \u5929",days30:"\u8FD1 30 \u5929",daysAll:"\u5168\u90E8\u65F6\u95F4",taskFilter:"\u6309\u4EFB\u52A1\u7B5B\u9009",tasksTitle:"\u4EFB\u52A1",tasksHint:"\u70B9\u51FB\u4EFB\u52A1\u884C\u67E5\u770B\u8BE6\u60C5\u3001\u8FD0\u884C\u8BB0\u5F55\u548C\u914D\u7F6E\u3002",scheduleCol:"\u65E5\u7A0B",nextRunCol:"\u4E0B\u6B21\u8FD0\u884C",taskCol:"\u4EFB\u52A1",relToday:"\u4ECA\u5929",relTomorrow:"\u660E\u5929",relAfterTomorrow:"\u540E\u5929",relDays:"{n} \u5929\u540E",relHours:"{n} \u5C0F\u65F6\u540E",relDaysAgo:"{n} \u5929\u524D",state:{queued:"\u6392\u961F",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",succeeded:"\u6210\u529F",failed:"\u5931\u8D25",canceled:"\u5DF2\u53D6\u6D88",timed_out:"\u8D85\u65F6",needs_user:"\u9700\u786E\u8BA4",unknown:"\u672A\u77E5",skipped:"\u8DF3\u8FC7",missed:"\u9519\u8FC7"},newTask:"\u65B0\u5EFA\u4EFB\u52A1",newTaskTitle:"\u65B0\u5EFA\u60C5\u62A5\u4EFB\u52A1",newTaskDefaultTitle:"\u6211\u7684\u60C5\u62A5\u4EFB\u52A1",newTaskHint:"\u4ECE\u96F6\u521B\u5EFA\u4E00\u4E2A\u5B9A\u65F6\u4EFB\u52A1",titlePlaceholder:"\u7ED9\u4EFB\u52A1\u8D77\u4E2A\u540D\u5B57",instructionPlaceholder:"\u4F8B\u5982\uFF1A\u8BFB\u53D6\u4ECA\u65E5\u76F8\u5173\u9886\u57DF\u7684\u6280\u672F\u53D1\u5E03\u3001\u4EA7\u4E1A\u52A8\u6001\u4E0E\u653F\u7B56\u4FE1\u53F7\uFF0C\u6309\u300C\u7ED3\u8BBA\u2014\u8BC1\u636E\u2014\u98CE\u9669\u300D\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u590D\u6838\u7684\u60C5\u62A5\u7B80\u62A5\u3002",autoMode:"\u81EA\u52A8\u6A21\u5F0F",notifyHint:"\u53EA\u5199\u5165\u5F53\u524D profile \u7684\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3\uFF1B\u4E0D\u4F1A\u53D1\u9001\u90AE\u4EF6\u6216\u5916\u90E8\u6D88\u606F\u3002",creating:"\u521B\u5EFA\u4E2D\u2026",titleRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6807\u9898",instructionRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6307\u4EE4",create:"\u521B\u5EFA",createFailed:"\u521B\u5EFA\u5931\u8D25",forceRefresh:"\u5F3A\u5236\u5237\u65B0",instructionField:"\u4EFB\u52A1\u6307\u4EE4",descriptionField:"\u4EFB\u52A1\u8BF4\u660E",runningNow:"\u8FD0\u884C\u4E2D",cancel:"\u53D6\u6D88",reset:"\u91CD\u7F6E",runHealth:"\u8FD0\u884C\u5065\u5EB7",recentIssues:"\u6700\u8FD1\u95EE\u9898",nextRuns:"\u4E0B\u6B21\u8FD0\u884C",loadMore:"\u52A0\u8F7D\u66F4\u591A",tasksEmptyOrTemplate:"\u6216\u4ECE\u4E0B\u65B9\u6A21\u677F\u4E00\u952E\u6DFB\u52A0",lastRun:"\u6700\u8FD1\u8FD0\u884C",status:"\u72B6\u6001",today:"\u4ECA\u65E5",expandRail:"\u5C55\u5F00\u4FA7\u680F",collapseRail:"\u6536\u8D77\u4FA7\u680F",more:"\u66F4\u591A\u64CD\u4F5C",freqOnce:"\u4EC5\u4E00\u6B21",newFromTemplate:"\u4ECE\u6A21\u677F\u521B\u5EFA",allTemplatesAdded:"\u6240\u6709\u6A21\u677F\u90FD\u5DF2\u6DFB\u52A0\u3002\u5220\u9664\u5BF9\u5E94\u4EFB\u52A1\u540E\uFF0C\u6A21\u677F\u4F1A\u91CD\u65B0\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",tasksFromTemplateOnly:"\u4EFB\u52A1\u7531\u6A21\u677F\u521B\u5EFA\uFF0C\u4E0B\u65B9\u6A21\u677F\u533A\u9009\u4E00\u4E2A\u5373\u53EF\u3002",duplicate:"\u590D\u5236\u4EFB\u52A1",deleteTask:"\u5220\u9664\u4EFB\u52A1",deleteTaskConfirm:"\u786E\u5B9A\u5220\u9664\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",sortBy:"\u6392\u5E8F",sortRecent:"\u6700\u8FD1\u8FD0\u884C",sortTitle:"\u540D\u79F0",sortStatus:"\u72B6\u6001",pickedCount:"{count} \u9879\u5DF2\u9009",clearPicked:"\u53D6\u6D88\u9009\u62E9",bulkFailed:"{count}/{total} \u9879\u64CD\u4F5C\u5931\u8D25\uFF1A{reason}",bannerScheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u4EFB\u52A1\u4E0E\u8FD0\u884C\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6",bannerRecentIssues:"\u6709 {count} \u4E2A\u4EFB\u52A1\u6700\u8FD1\u8FD0\u884C\u5F02\u5E38",dismissBanner:"\u5173\u95ED\u63D0\u793A",deliveryStarted:"\u4EA4\u4ED8\u5F00\u59CB",deliveryFinished:"\u4EA4\u4ED8\u5B8C\u6210",actionFailed:"\u64CD\u4F5C\u5931\u8D25"},en:{panel:"DTi Intelligence",title:"DTi Intelligence",subtitle:"Multi-domain intelligence \xB7 daily \xB7 periodic",tabList:"Reports",tabTasks:"Tasks",tabLogs:"Logs",refresh:"Refresh",newTask:"New task",loading:"Loading\u2026",loadFailed:"Failed to load: {message}",retry:"Retry",listEmpty:"No report has been generated yet",colDate:"Date",colTitle:"Report",colItems:"Items",listHint:"Create a scheduled task in Tasks, or call ddi_task_create from the main session.",tasksEmpty:"No scheduled task yet",tasksHint:"Use ddi_task_create to schedule daily, weekly or monthly research.",logsEmpty:"No run log yet",logsHint:"Every pipeline run leaves a record here.",items:"{count} items",back:"Back to reports",noPreview:"This report has no readable body.",logFiles:"Log files",scheduleUnavailable:"The schedule service is not mounted, so tasks are unavailable.",hostNotReady:"The page host has not loaded the new route yet. Restart DSH to read data.",updatedAt:"Updated {time}",viewBoard:"Board",viewTasks:"Tasks",viewRuns:"Runs",reports:"Reports",templates:"Templates",addTemplate:"Add",reportPreview:"Report preview",openHtml:"\u2197 Open in browser",closePreview:"Close",overview:"Overview",config:"Config",runs:"Runs",notices:"Notices",status:"Status",nextRun:"Next run",lastResult:"Last result",schedule:"Schedule",enabled:"Enabled",paused:"Paused",ended:"Ended",notAdded:"Not added",noRunYet:"Not run yet",noRunHint:"Add it to start scheduling",notRunYet:"Not run yet",openSession:"Open session",execEnv:"Execution",runMode:"Mode",workspace:"Workspace",followDefault:"Follow the default workspace",category:"Category",techInfo:"Technical",taskId:"Task ID",runId:"Run ID",sessionId:"Session ID",startedAt:"Started at",finishedAt:"Finished at",errorCount:"Errors",roleCount:"Roles",waveCount:"Waves",delivery:"Delivery",deliverySent:"sent",deliveryFailed:"failed",message:"Message",taskPrompt:"Task prompt",noAutoRun:"This task will not run on its own",resultAfterRun:"Results appear here after a run",recentRuns:"Recent {count} runs",fullRecord:"Full history",templateId:"Template ID",versionLabel:"Version",createdAtLabel:"Created",updatedAtLabel:"Updated",builtinNote:"The icon of a built-in template is fixed; copy it as your own task to change it.",templateLimitsNote:"Templates do not keep run limits; adjust them after adding the task.",runHistory:"Run history",noRunRecord:"No run recorded yet",totalRuns:"runs",success:"Succeeded",failed:"Failed",todayReport:"Reports today",latestItems:"Latest items",taskTotal:"Tasks",enabledTasks:"Enabled",totalErrors:"Total errors",duration:"Duration",steps:"Steps",toolCalls:"Tool calls",errors:"{count} errors",runsTitle:"Runs",runsHint:"Each run uses a new session; open it only after it finishes.",runFilterAll:"All",runFilterActive:"Active",runFilterSucceeded:"Succeeded",runFilterFailed:"Failed",runFilterLabel:"Filter runs",active:"Active",showErrorDetails:"Show error details",hideErrorDetails:"Hide error details",errorDetailsLabel:"Error details",expandError:"Show full text",collapseError:"Collapse",triggerManual:"Manual",triggerScheduled:"Scheduled",templateHint:"Built-in template; add it, then edit as your own task",builtin:"Built-in",manual:"Manual",noTemplates:"No template yet",noTemplatesHint:"Saved prompts show up here.",sectionTemplates:"Templates",heatmap:"Run history",heatmapHint:"Runs per day, last 28 days",heatmapEmpty:"No runs yet",heatmapRange:"Last 12 months",heatmapYear:"{year} full year",monthsShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],heatWeekdays:["Mon","","Wed","","Fri","",""],hasFailure:"Has failure",less:"Less",heatMore:"More",weekdayShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],heatFuture:"Future",heatNoRuns:"No runs",notices:"Alerts",noticesEmpty:"Nothing needs attention",noticeMore:"{count} more",noticeStale:"Stale",noticeNever:"Never run",legend:"Less \u2192 More",added:"Added",addFailed:"Add failed",toggleFailed:"Action failed",runNow:"Run now",running:"Running\u2026",pause:"Pause",resume:"Enable",trigger:"Trigger",freqDaily:"Daily",freqWeekly:"Weekly",freqMonthly:"Monthly",weekdays:"Weekdays",dayOfMonth:"Day",dayOfMonthLast:"Last day",monthDayLabel:"{day}",monthDayLabelStart:"{day} (month start)",monthDayLabelMid:"{day} (mid-month)",delete:"Delete",deleting:"Deleting\u2026",deleteConfirm:'Delete task "{title}"? This cannot be undone.',save:"Save",saving:"Saving\u2026",saved:"Saved",taskTitle:"Task title",taskPrompt:"Task prompt",taskDescription:"Description",descriptionPlaceholder:"One line describing the goal (optional)",categoryField:"Category",categoryFixed:"Fixed for built-ins",copyMine:"Copy as my task",copyFailed:"Copy failed",copied:"Copied as my task",hibernate:"Restore default",hibernated:"Restored",hibernateFailed:"Restore failed",syncTemplate:"Sync template",editTask:"Edit",origin:"Origin",originBuiltin:"Built-in",originCustom:"My task",advanced:"Advanced",runTimeout:"Max run (min)",idleTimeout:"Idle timeout (min)",maxSteps:"Max steps",maxToolCalls:"Max tool calls",notifySection:"Notifications",freqLabel:"Frequency",timeLabel:"Time",testFeishu:"Send test",testing:"Testing\u2026",feishuOk:"Delivered",dedupTotal:"Dedup store",dedupLast:"Latest",dedupEmpty:"Empty",timeZone:"Time zone",workspace:"Workspace",mode:"Mode",autoMode:"Auto mode",followDefault:"Follow the default workspace",presetStandardName:"Standard",presetPtcName:"PTC",presetMinimalName:"Minimal",presetCordisName:"Creator",notifySectionOld:"Notifications",notifyInApp:"Write to the task inbox",notifyOnFailure:"Push on failure or timeout",notifyOnSuccess:"Push on success",notifyFeishu:"Push to Feishu",notifyFeishuHint:"The Feishu webhook is set in the plugin settings; this switch does nothing until it is.",autosaveHint:"Edits save automatically",autosavePending:"Pending\u2026",autosaveSaved:"Saved",autosaveInvalid:"Complete the fields to save",invalidLimitRange:"Enter a valid range",categories:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},briefKind:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},scheduled:"Scheduled",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",dateAgo:"{date}",notTimed:"Manual",filterAll:"All",filterLabel:"Filter tasks",searchPlaceholder:"Search title, description or instruction",noMatch:"No task matches the filter",clearFilter:"Clear filter",runDetail:"Details",runCancel:"Cancel run",cancelConfirm:"Cancel this run?",cancelFailed:"Cancel failed",stateAll:"All states",days7:"Last 7 days",days30:"Last 30 days",daysAll:"All time",taskFilter:"Filter by task",tasksTitle:"Tasks",tasksHint:"Click a task to see details, runs and settings.",scheduleCol:"Schedule",nextRunCol:"Next run",taskCol:"Task",relToday:"today",relTomorrow:"tomorrow",relAfterTomorrow:"in 2 days",relDays:"in {n} days",relHours:"in {n}h",relDaysAgo:"{n} days ago",state:{queued:"Queued",starting:"Starting",running:"Running",succeeded:"Succeeded",failed:"Failed",canceled:"Canceled",timed_out:"Timed out",needs_user:"Needs user",unknown:"Unknown",skipped:"Skipped",missed:"Missed"},newTask:"New task",newTaskTitle:"New research task",newTaskDefaultTitle:"My research task",newTaskHint:"Create a scheduled task from scratch",titlePlaceholder:"Name this task",instructionPlaceholder:"e.g. Read today\u2019s relevant-domain technical releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion \u2014 Evidence \u2014 Risk.",autoMode:"Auto mode",notifyHint:"Writes to this profile\u2019s task inbox only; no email or external message is sent.",creating:"Creating\u2026",titleRequired:"Task title is required",instructionRequired:"Task instruction is required",create:"Create",createFailed:"Create failed",forceRefresh:"Force refresh",instructionField:"Task instruction",descriptionField:"Description",runningNow:"Running",cancel:"Cancel",reset:"Reset",runHealth:"Run health",recentIssues:"Recent issues",nextRuns:"Next runs",loadMore:"Load more",tasksEmptyOrTemplate:"or add one from a template below",lastRun:"Last run",status:"Status",today:"Today",expandRail:"Expand rail",collapseRail:"Collapse rail",more:"More actions",freqOnce:"Once",newFromTemplate:"From template",allTemplatesAdded:"Every template is already added. Delete its task and the template returns here.",tasksFromTemplateOnly:"Tasks come from templates; pick one below.",duplicate:"Duplicate",deleteTask:"Delete task",deleteTaskConfirm:'Delete "{title}"? This cannot be undone.',sortBy:"Sort",sortRecent:"Recent",sortTitle:"Title",sortStatus:"Status",pickedCount:"{count} selected",clearPicked:"Clear",bulkFailed:"{count}/{total} failed: {reason}",bannerScheduleUnavailable:"The schedule service is unavailable; tasks and runs cannot be read",bannerRecentIssues:"{count} task(s) failed recently",dismissBanner:"Dismiss",deliveryStarted:"Delivery start",deliveryFinished:"Delivery end",actionFailed:"Action failed"}};let Se=null;function U(){try{if(Se==="zh"||Se==="en")return Se;const t=typeof navigator<"u"?navigator.language:"zh";return String(t).toLowerCase().startsWith("en")?"en":"zh"}catch{return"zh"}}const i=(t,a)=>{let d=(B[U()]||B.zh)[t]||t;return a?d.replace(/\{(\w+)\}/g,(s,r)=>a[r]===void 0||a[r]===null?s:String(a[r])):d},gt={daily:"M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Zm2 4h9M6 13h9M6 16h6",weekly:"M4 6h14v13H4V6Zm0 4h14M8 4v4M14 4v4M8 13h3v3H8z",monthly:"M4 5h14v14H4V5Zm0 4h14M9 3v4M13 3v4M7 13h2m2 0h2m-6 3h2m2 0h2",research:"M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 13 4 4",monitor:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2",review:"M4 5h14v14H4V5Zm3 7 2 2 4-4M8 16h6",market:"M4 18h14M6 15V9m4 6V5m4 10v-4m4 4V7"};function oe({category:t,size:a}){const d=Object.prototype.hasOwnProperty.call(gt,t)?t:"daily",s="ddi-kind-icon "+d+(a?" "+a:"");return e("span",{className:s,"aria-hidden":"true"},e("svg",{viewBox:"0 0 22 22",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:gt[d]})))}const qe=`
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
    .ddi-health { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; position: relative;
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
    /* The trailing meta (a date) sits flush right so the three rail lists line
       up on one column instead of trailing the title. */
    .ddi-health-row .ddi-card-meta { margin-left: auto; text-align: right; }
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
    /* Rail titles lead each block; the shared 26px gap read as a hole at the
       very top of the rail, so the rail uses a tighter 6px. */
    .ddi-rail .ddi-section-label { margin-top: 6px; }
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
    .ddi-notice-row .ddi-card-meta { margin-left: auto; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* Failure pill: click opens a detail card anchored beside the pill that
       lists the run's real failures, so the one-line rail row stays intact but
       the actual errors are one click away. Fixed so a wider card can open
       toward the page centre instead of being trapped in the narrow rail. */
    .ddi-issue-pill { cursor: pointer; }
    .ddi-issue-pill:hover { filter: brightness(1.06); }
    .ddi-issue-pill[aria-expanded="true"] { outline: 1.5px solid var(--ddi-err); outline-offset: 1px; }
    /* The popover is a transparent fixed shell (.ddi-issue-pop) so its small
       pointer (::after) can protrude past the card; the visible card is
       .ddi-issue-pop-body, which owns the border, shadow, padding and scroll.
       box-sizing keeps the rendered width equal to the inline width \u2014 without
       it the content-box default adds padding+border and the card balloons over
       the rail, which is what made it look like it covered the pill. */
    .ddi-issue-pop { box-sizing: border-box; position: fixed; z-index: 60; }
    .ddi-issue-pop::after {
      content: ""; position: absolute; right: -6px; top: 12px;
      width: 15px; height: 15px;
      background: var(--ddi-card);
      border-top: 0.5px solid var(--ddi-line);
      border-right: 0.5px solid var(--ddi-line);
      border-top-right-radius: 5px;
      transform: rotate(45deg);
      box-shadow: 4px -4px 6px color-mix(in srgb, var(--ddi-text) 14%, transparent);
    }
    .ddi-issue-pop-body { box-sizing: border-box; display: flex; flex-direction: column; gap: 7px;
      padding: 10px 12px; border: 0.5px solid var(--ddi-line); border-radius: 10px; background: var(--ddi-card);
      box-shadow: 0 3px 9px color-mix(in srgb, var(--ddi-text) 12%, transparent);
      max-height: min(62vh, 460px); overflow: auto; overscroll-behavior: contain; }
    .ddi-issue-pop-head { display: flex; align-items: center; gap: 8px; }
    .ddi-issue-pop-title { flex: 1; min-width: 0; font-size: 12.5px; font-weight: 600; color: var(--ddi-text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .ddi-issue-pop-meta { font-size: 11.5px; line-height: 16px; color: var(--ddi-text-mute);
      font-variant-numeric: tabular-nums; }
    .ddi-issue-pop-errors { display: flex; flex-direction: column; gap: 6px; }
    .ddi-issue-err { display: flex; flex-direction: column; gap: 3px;
      padding: 6px 8px; border-radius: 6px; background: var(--ddi-surface-sunken); }
    .ddi-issue-errhead { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11px; color: var(--ddi-text-mute); }
    .ddi-issue-errtool { font-weight: 600; color: var(--ddi-text-dim); }
    .ddi-issue-errcall { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; }
    .ddi-issue-errcode { padding: 0 4px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px; color: var(--ddi-err); background: color-mix(in srgb, var(--ddi-err) 12%, transparent); }
    .ddi-issue-errmsg { font-size: 11.5px; line-height: 16px; color: var(--ddi-text-dim);
      white-space: pre-wrap; word-break: break-word;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; max-height: 180px; overflow: auto; }
    .ddi-issue-pop-empty { font-size: 11.5px; color: var(--ddi-text-mute); }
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
  `;function ae(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return String(t);const d=s=>String(s).padStart(2,"0");return a.getFullYear()+"-"+d(a.getMonth()+1)+"-"+d(a.getDate())+" "+d(a.getHours())+":"+d(a.getMinutes())}function Lt(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return String(t);const d=s=>String(s).padStart(2,"0");return d(a.getMonth()+1)+"/"+d(a.getDate())+" "+d(a.getHours())+":"+d(a.getMinutes())}function Ot(t){if(!t)return"";const a=new Date(t);if(Number.isNaN(a.getTime()))return"";const d=new Date;d.setHours(0,0,0,0);const s=new Date(a);s.setHours(0,0,0,0);const r=Math.round((s.getTime()-d.getTime())/864e5);return r===0?i("relToday"):r===1?i("relTomorrow"):r===2?i("relAfterTomorrow"):r>2?i("relDays",{n:r}):r===-1?i("relDaysAgo",{n:1}):r<-1?i("relDaysAgo",{n:Math.abs(r)}):""}function _t(){if(typeof document>"u")return;const t=document.getElementById(ft);if(t){t.textContent!==qe&&(t.textContent=qe);return}const a=document.createElement("style");a.id=ft,a.dataset.dtiPage="true",a.textContent=qe,document.head.appendChild(a)}function xt({size:t}){return e(Et,{size:t})}const Te=new Map,ue=new Map,Be=1,We="ddi.page.snapshot.v1",bt=600*1e3,Ge=200*1024,Pt=/^(?:token|accessToken|refreshToken|secret|password|passwd|apiKey|apikey|authorization|cookie|setCookie|webhook|webhookUrl|prompt|instruction|html|raw|rawHtml|content|body|markdown|text|stack)$/i;let me=0,he=!1,Ze=0,Ye=0;function fe(){try{if(typeof performance<"u"&&performance&&typeof performance.now=="function")return performance.now()}catch{}return Date.now()}Ye=fe();function vt(){Ze=fe()}function Ce(t){return t==null||t===""?We:We+":"+String(t)}function Ht(t){try{return typeof localStorage<"u"&&localStorage?localStorage.getItem(t):null}catch{return null}}function jt(t,a){try{if(typeof localStorage<"u"&&localStorage)return localStorage.setItem(t,a),!0}catch{}return!1}function qt(t){try{typeof localStorage<"u"&&localStorage&&localStorage.removeItem(t)}catch{}}function Ve(t,a){if(t==null)return t;if(typeof t=="string")return t.length>2048?t.slice(0,2048)+"\u2026":t;if(typeof t=="number"||typeof t=="boolean")return t;if(!(a>5)){if(Array.isArray(t)){const d=[];for(const s of t.slice(0,120)){const r=Ve(s,a+1);r!==void 0&&d.push(r)}return d}if(typeof t=="object"){const d={};for(const s of Object.keys(t)){if(Pt.test(s))continue;const r=Ve(t[s],a+1);r!==void 0&&(d[s]=r)}return d}}}function Ue(t,a){try{const d=Ht(Ce(t));if(!d)return;const s=JSON.parse(d);if(!s||s.v!==Be||typeof s.at!="number")return;const r=a===void 0?Date.now():Number(a);if(!Number.isFinite(r))return;if(r-s.at>bt){qt(Ce(t));return}return s.data}catch{return}}function yt(t,a,d){try{const s=JSON.stringify(a);if(!s||s.length>Ge)return!1;const r=Ve(a,0),n={v:Be,at:d===void 0?Date.now():Number(d),data:r},u=JSON.stringify(n);return!u||u.length>Ge?!1:jt(Ce(t),u)}catch{return!1}}function se(t){const a=String(t||""),d=Te.get(a);if(d)return d;const s=Ue(a);if(s!==void 0){const r={data:s,status:"ready",updatedAt:Date.now(),fromSnapshot:!0};return Te.set(a,r),r}return null}function wt(){Te.clear(),ue.clear()}function Bt(){try{if(typeof localStorage<"u"&&localStorage){const t=[];for(let a=0;a<localStorage.length;a+=1){const d=localStorage.key(a);d&&d.indexOf("ddi.")===0&&t.push(d)}t.forEach(a=>localStorage.removeItem(a))}}catch{}try{if(typeof sessionStorage<"u"&&sessionStorage){const t=[];for(let a=0;a<sessionStorage.length;a+=1){const d=sessionStorage.key(a);d&&d.indexOf("ddi.")===0&&t.push(d)}t.forEach(a=>sessionStorage.removeItem(a))}}catch{}wt();try{typeof caches<"u"&&caches&&typeof caches.keys=="function"&&caches.keys().then(t=>t.forEach(a=>{try{caches.delete(a)}catch{}})).catch(()=>{})}catch{}try{const t=new URL(window.location.href);t.searchParams.set("__ddi_reload",String(Date.now())),window.location.replace(t.toString())}catch{try{window.location.reload()}catch{}}}function Re(t,a){const d=String(t||"");if(ue.has(d))return ue.get(d);const s=fetch(Ne+d,{headers:{accept:"application/json"}}).then(async n=>{if(n.status===404){const c=new Error("host_not_ready");throw c.code="host_not_ready",c}const u=await n.json().catch(()=>({}));if(!n.ok)throw new Error(u.reason||u.error||"HTTP "+n.status);return u}).then(n=>(Te.set(d,{data:n,status:"ready",updatedAt:Date.now()}),a!==!1&&yt(d,n),n));ue.set(d,s);const r=()=>{ue.delete(d)};return s.then(r,r),s}function kt(t){return Ue(t)!==void 0}function Me(){if(he)return;const t=Date.now();if(me&&t-me<1e4)return;he=!0,me=t;const a=[];try{kt("/summary")||a.push(Re("/summary")),kt("/reports?limit=12")||a.push(Re("/reports?limit=12"))}catch{me=0,he=!1;return}Promise.all(a).then(()=>{he=!1},()=>{me=0,he=!1})}function V(t,a){const d=String(t||""),[s,r]=p.useState(()=>{const n=se(d);return n?{status:"revalidating",data:n.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}});return p.useEffect(()=>{let n=!0;const u=se(d);return r(u?{status:"revalidating",data:u.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}),u&&!u.fromSnapshot&&a===0&&Date.now()-u.updatedAt<1e3?(r({status:"ready",data:u.data,error:"",code:"",fromCache:!0}),()=>{n=!1}):(Re(d).then(c=>{n&&r({status:"ready",data:c,error:"",code:"",fromCache:!1})}).catch(c=>{if(!n)return;const v=se(d);r({status:"error",data:v?v.data:null,error:c&&c.message?c.message:String(c),code:c&&c.code?c.code:"",fromCache:!!v})}),()=>{n=!1})},[d,a]),s}function Z(t,a){return fetch(Ne+t,{method:"POST",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(a||{})}).then(async d=>{const s=await d.json().catch(()=>({}));if(!d.ok)throw new Error(s.message||s.reason||s.error||"HTTP "+d.status);return s})}function ge({label:t,onClick:a,primary:d,busyLabel:s}){const[r,n]=p.useState(!1),[u,c]=p.useState("");return e("span",{className:"ddi-action"},e("button",{className:"ddi-btn"+(d?" ddi-btn-primary":"")+" ddi-btn-sm",type:"button",disabled:r,onClick:async()=>{n(!0),c("");try{await a()}catch(v){c(v.message||String(v))}finally{n(!1)}}},r?s||"\u2026":t),u?e("span",{className:"ddi-action-error"},u):null)}function Ke({message:t,code:a,onRetry:d}){const s=a==="host_not_ready"?i("hostNotReady"):i("loadFailed",{message:t});return e("div",{className:"ddi-banner ddi-banner-err ddi-error-banner",role:"alert"},e("span",{className:"ddi-banner-text"},s),d?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:d},i("retry")):null)}function Ae({state:t,onRetry:a,skeleton:d,children:s}){if(t.status==="loading")return d||e(Vt,{rows:3});if(t.status==="error"){if(t.data!=null)return e("div",{className:"ddi-state-with-error"},e(Ke,{message:t.error,code:t.code,onRetry:a}),s(t.data));const r=t.code==="host_not_ready"?i("hostNotReady"):i("loadFailed",{message:t.error});return e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},r),e("button",{className:"ddi-btn",type:"button",onClick:a},i("retry")))}return s(t.data)}function Wt({version:t,onRetry:a}){const d=V("/summary",t),s=d.data&&d.data.health?d.data.health:null,r=d.status==="error"?String(d.error||""):"",[n,u]=p.useState(!1);p.useEffect(()=>{r||u(!1)},[r]);const[c,v]=p.useState(()=>{try{const m=typeof localStorage<"u"?localStorage.getItem("ddi.banners.issues.dismissed"):null,y=m?JSON.parse(m):[];return Array.isArray(y)?y:[]}catch{return[]}}),h=m=>String(m&&m.taskId||"")+"|"+String(m&&m.startedAt||"")+"|"+String(m&&m.status||""),b=[];s&&s.unavailable&&b.push(e("div",{key:"unavailable",className:"ddi-banner ddi-banner-warn"},e("span",{className:"ddi-banner-text"},i("bannerScheduleUnavailable"))));const N=s&&Array.isArray(s.recentIssues)?s.recentIssues:[],l=new Set(c),x=N.filter(m=>!l.has(h(m)));return N.length>0&&x.length>0&&b.push(e("div",{key:"issues",className:"ddi-banner ddi-banner-warn"},e("span",{className:"ddi-banner-text"},i("bannerRecentIssues",{count:N.length})),e("button",{type:"button",className:"ddi-banner-close","aria-label":i("dismissBanner"),title:i("dismissBanner"),onClick:()=>{const m=N.map(h);v(m);try{typeof localStorage<"u"&&localStorage.setItem("ddi.banners.issues.dismissed",JSON.stringify(m))}catch{}}},"\xD7"))),r&&!n&&b.push(e("div",{key:"load",className:"ddi-banner ddi-banner-err"},e("span",{className:"ddi-banner-text"},r),a?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:a},i("retry")):null,e("button",{type:"button",className:"ddi-banner-close","aria-label":i("dismissBanner"),title:i("dismissBanner"),onClick:()=>u(!0)},"\xD7"))),b.length===0?null:e("div",{className:"ddi-banners"},b)}function De({title:t,hint:a,icon:d}){return e("div",{className:"ddi-empty"},d?e("div",{className:"ddi-empty-icon"},d):null,e("div",{className:"ddi-empty-title"},t),a?e("div",{className:"ddi-empty-hint"},a):null)}function Nt({label:t,value:a,hint:d,tone:s,size:r,onClick:n}){const u=e("div",{className:"ddi-stat"+(n?" ddi-stat-link":"")},e("div",{className:"ddi-stat-label"},t),e("div",{className:"ddi-stat-value"+(r==="sm"?" ddi-stat-value-sm":"")+(s?" ddi-stat-"+s:"")},String(a)),d?e("div",{className:"ddi-stat-hint"},d):null);return n?e("button",{type:"button",className:"ddi-stat-btn",onClick:n},u):u}function Gt(t){try{const a=typeof document<"u"&&document.getElementById("ddi-anchor-"+t);a&&typeof a.scrollIntoView=="function"&&a.scrollIntoView({behavior:"smooth",block:"start"})}catch{}}function Zt(t){const a=Number(t)||0;if(a<=0)return"\u2014";if(a<1e3)return a+"ms";const d=Math.round(a/1e3);return d<60?d+"s":Math.floor(d/60)+"m "+d%60+"s"}function Yt(t){return t.kind==="failed"?i("failed"):t.kind==="stale"?i("noticeStale"):t.kind==="never"?i("noticeNever"):t.kind==="paused"?i("paused"):t.kind==="ended"?i("ended"):i("status")}function Vt({rows:t}){const a=Number(t)||3,d=[];for(let s=0;s<a;s+=1)d.push(e("div",{key:String(s),className:"ddi-skeleton-row"},e("div",{className:"ddi-skeleton-bar ddi-skeleton-lg"}),e("div",{className:"ddi-skeleton-bar ddi-skeleton-sm"})));return e("div",{className:"ddi-skeleton"},d)}function O({width:t,height:a}){const d={};return t&&(d.width=t),a&&(d.height=a),e("div",{className:"ddi-skel-bar",style:Object.keys(d).length?d:void 0})}function Ut(){const t=[];for(let s=0;s<6;s+=1)t.push(e("div",{key:"stat"+s,className:"ddi-skel-stat"},e(O,{width:"44%"}),e(O,{width:"70%",height:8})));const a=[];for(let s=0;s<4;s+=1)a.push(e("div",{key:"card"+s,className:"ddi-skel-card"},e("div",{className:"ddi-skel-card-head"},e("span",{className:"ddi-skel-chip"}),e(O,{width:"28%",height:8})),e(O,{width:"74%"}),e(O,{width:"94%",height:8})));const d=[];for(let s=0;s<3;s+=1)d.push(e("div",{key:"side"+s,className:"ddi-skel-card"},e(O,{width:"54%"}),e(O,{width:"82%",height:8}),e(O,{width:"66%",height:8})));return e("div",{className:"ddi-skel ddi-board-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-stats"},t),e("div",{className:"ddi-skel-split"},e("div",{className:"ddi-skel-main"},a),e("div",{className:"ddi-skel-side"},d)))}function Kt(){const t=e("div",{className:"ddi-skel-filters"},[0,1,2].map(d=>e("span",{key:"f"+d,className:"ddi-skel-filter"})),e("span",{className:"ddi-skel-search"})),a=[];for(let d=0;d<6;d+=1)a.push(e("div",{key:"row"+d,className:"ddi-skel-trow"},e("span",{className:"ddi-skel-chip"}),e("span",{className:"ddi-skel-chip"}),e(O,{width:"82%"}),e(O,{width:"64%",height:8}),e(O,{width:"58%",height:8}),e("span",{className:"ddi-skel-chip"})));return e("div",{className:"ddi-skel ddi-tasks-skeleton",role:"status","aria-label":i("loading")},t,e("div",{className:"ddi-skel-thead"}),a)}function Jt(){const t=[];for(let a=0;a<5;a+=1)t.push(e("div",{key:"run"+a,className:"ddi-skel-run"},e("div",{className:"ddi-skel-card-head"},e(O,{width:"26%"}),e("span",{className:"ddi-skel-chip"})),e(O,{width:"88%",height:8})));return e("div",{className:"ddi-skel ddi-runs-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-heat"}),t)}function Xt(){const t=[];for(let a=0;a<4;a+=1)t.push(e("div",{key:"report"+a,className:"ddi-skel-card"},e("div",{className:"ddi-skel-card-head"},e("span",{className:"ddi-skel-chip"}),e(O,{width:"22%",height:8})),e(O,{width:"68%",height:12}),e(O,{width:"96%",height:8}),e(O,{width:"84%",height:8})));return e("div",{className:"ddi-skel ddi-reports-skeleton",role:"status","aria-label":i("loading")},t)}function St(){const t=[];for(let a=0;a<4;a+=1)t.push(e("div",{key:"line"+a,className:"ddi-skel-line-row"},e(O,{width:"18%",height:8}),e(O,{width:a%2===0?"72%":"58%",height:8})));return e("div",{className:"ddi-skel ddi-detail-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-detail-head"},e(O,{width:"16%",height:8}),e(O,{width:"48%",height:16}),e(O,{width:"64%",height:8})),e("div",{className:"ddi-skel-card ddi-skel-body"},t))}function Qt(){const t=[],a=["96%","92%","88%","94%","70%","90%","54%"];for(let d=0;d<a.length;d+=1)t.push(e(O,{key:"p"+d,width:a[d],height:9}));return e("div",{className:"ddi-skel ddi-reportview-skeleton",role:"status","aria-label":i("loading")},e("div",{className:"ddi-skel-article"},e(O,{width:"58%",height:18}),e(O,{width:"28%",height:8}),e("div",{className:"ddi-skel-article-body"},t)))}function $t(t){const a=Date.parse(t&&t.createdAt)||Date.parse(String(t&&t.date||"")+"T08:00:00");if(!Number.isFinite(a))return i("dateAgo",{date:String(t&&t.date||"")});const d=Math.max(0,Math.floor((Date.now()-a)/6e4));return d<1?i("justNow"):d<60?i("minutesAgo",{n:d}):d<1440?i("hoursAgo",{n:Math.floor(d/60)}):d<43200?i("daysAgo",{n:Math.floor(d/1440)}):i("dateAgo",{date:String(t&&t.date||"")})}function ei({version:t,days:a,onOpen:d,onGotoTasks:s}){const r=a||"0",{state:n,loadMore:u,reload:c}=zt("/reports?days="+r,t,"reports",20),v=new Date().toISOString().slice(0,10),h=[];if(n.status==="loading")h.push(e(Xt));else if(n.status==="error"&&h.push(e(Ke,{message:n.error,code:n.code,onRetry:c})),n.items.length===0)n.status!=="error"&&h.push(e("div",{className:"ddi-empty"},e("div",{className:"ddi-empty-icon"},"\u25F7"),e("div",{className:"ddi-empty-title"},i("listEmpty")),e("div",{className:"ddi-empty-hint"},i("listHint")),e("div",{className:"ddi-empty-actions"},e("button",{className:"ddi-btn ddi-btn-primary",type:"button",onClick:()=>s&&s()},i("viewTasks")+" \u2192"))));else{const b=(B[U()]||B.zh).briefKind||{},N=n.items.map(l=>{const x=l.category||"daily";return e("button",{key:l.key||l.date,type:"button",className:"ddi-brief-card"+(l.date===v?" ddi-report-today":""),title:l.title||l.date,onClick:()=>d(l.key||l.date)},e("span",{className:"ddi-brief-top"},e(oe,{category:x}),e("span",{className:"ddi-brief-kind"},b[x]||x),e("span",{className:"ddi-cat"},i("scheduled")),e("span",{className:"ddi-brief-spacer"}),e("span",{className:"ddi-brief-time"},$t(l)),e("span",{className:"ddi-brief-open","aria-hidden":"true"},"\u2197")),e("span",{className:"ddi-brief-title"},l.title||l.date),e("span",{className:"ddi-brief-summary"},l.summary||i("items",{count:l.items})))});h.push(e("div",{className:"ddi-brief-list"},...N)),h.push(e("div",{className:"ddi-pager"},e("span",{className:"ddi-card-meta"},n.items.length+" / "+n.total),n.hasMore?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:u},i("loadMore")):null))}return e("div",{className:"ddi-reports-page"},h)}function ti({date:t,onBack:a}){const[d,s]=p.useState({status:"loading",html:"",error:""});p.useEffect(()=>{let h=!0;return s({status:"loading",html:"",error:""}),fetch(Ne+"/report/html?date="+encodeURIComponent(t),{headers:{accept:"text/html"}}).then(b=>b.ok?b.text():Promise.reject(new Error("HTTP "+b.status))).then(b=>{h&&s({status:"ready",html:b,error:""})}).catch(b=>{h&&s({status:"error",html:"",error:b&&b.message?b.message:String(b)})}),()=>{h=!1}},[t]);const r=d.html,n=d.error,[u,c]=p.useState(""),v=async()=>{c("");try{await Z("/report/open",{date:t})}catch(h){c(h&&h.message?h.message:String(h))}};return e("div",{className:"ddi-report-detail"},e("div",{className:"ddi-report-detail-bar"},e("button",{className:"ddi-btn",type:"button",onClick:a},"\u2190 "+i("back")),e("span",{className:"ddi-detail-spacer","aria-hidden":"true"}),u?e("span",{className:"ddi-action-error"},u):null,e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:v,title:i("openHtml")},i("openHtml"))),n?e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},i("loadFailed",{message:n}))):d.status==="loading"?e(Qt):e("iframe",{className:"ddi-report-frame ddi-report-frame-page",srcDoc:r,title:t}))}function ii({version:t,inRail:a}){const d=V("/notices",t);if(!d.data)return null;const s=Array.isArray(d.data?.notices)?d.data.notices:[],r=s.slice(0,4),n=s.length-r.length,u=c=>c==="error"?" ddi-pill-err":c==="warn"?" ddi-pill-warn":"";return e("div",{className:a?"ddi-notices ddi-notices-inrail":"ddi-notices"},a?null:e("div",{className:"ddi-section-label"},i("notices")),r.length===0?e("div",{className:"ddi-empty-hint"},i("noticesEmpty")):e("div",{className:"ddi-notice-list"},r.map((c,v)=>e("div",{key:c.kind+"-"+v,className:"ddi-notice-row"},e("span",{className:"ddi-pill"+u(c.level)},Yt(c)),e("span",{className:"ddi-notice-title"},c.title),e("span",{className:"ddi-card-meta"},c.detail)))),n>0?e("div",{className:"ddi-empty-hint"},i("noticeMore",{count:n})):null)}function ai({version:t}){const a=V("/heatmap?year=1",t),d=p.useRef(null),[s,r]=p.useState(null);if(!a.data)return null;const n=Array.isArray(a.data?.cells)?a.data.cells:[];if(n.length===0)return null;const u=a.data?.summary||n.reduce((o,S)=>(o.total+=S.total||0,o.success+=S.success||0,o.failed+=S.failed||0,o),{total:0,success:0,failed:0}),c=o=>o<=0?0:o===1?1:o===2?2:o<=4?3:4,v=o=>"ddi-heat-cell ddi-heat-l"+c(o.total)+(o.failed>0?" ddi-heat-fail":"")+(o.future&&o.total===0?" ddi-heat-future":""),b=(o=>(new Date(o+"T00:00:00").getDay()+6)%7)(n[0].date),N=[];for(let o=0;o<b;o+=1)N.push(null);n.forEach(o=>N.push(o));const l=Math.ceil(N.length/7),x=new Date(n[0].date+"T00:00:00"),m=new Date(x);m.setDate(x.getDate()-b);const y=B[U()].monthsShort||[],w=x.getMonth(),T=[];let z=-1,L=-99;for(let o=0;o<l;o+=1){const S=new Date(m);S.setDate(m.getDate()+o*7);const R=S.getMonth(),P=R!==z;P&&(z=R);const X=o===0&&R!==w,K=o-L>=3,ee=P&&!X&&K;ee&&(L=o),T.push({key:o,label:ee?y[R]||R+1+"\u6708":""})}const F=B[U()].heatWeekdays||["","","","","","",""],E=(()=>{const o=n[0].date,S=n[n.length-1].date,R=P=>P.slice(0,4)+"."+P.slice(5,7);return R(o)+" \u2013 "+R(S)})(),M=B[U()].weekdayShort||[],C=o=>String(o).padStart(2,"0"),D=o=>{const S=new Date(o.date+"T00:00:00"),R=M[S.getDay()]||"";return U()==="zh"?S.getFullYear()+"\u5E74"+(S.getMonth()+1)+"\u6708"+S.getDate()+"\u65E5 "+R:R+" "+S.getFullYear()+"-"+C(S.getMonth()+1)+"-"+C(S.getDate())},I=o=>{if(o.future&&o.total===0)return i("heatFuture");if(o.total===0)return i("heatNoRuns");const S=[o.total+" "+i("totalRuns")];return o.success>0&&S.push(o.success+" "+i("success")),o.failed>0&&S.push(o.failed+" "+i("failed")),S.join(" \xB7 ")},Y=(o,S)=>{const R=d.current;if(!R)return;const P=S.currentTarget.getBoundingClientRect(),X=R.getBoundingClientRect(),K=110,ee=Math.min(Math.max(P.left-X.left+P.width/2,K),Math.max(K,X.width-K));r({cell:o,left:ee,top:P.top-X.top-7})},j={gridTemplateColumns:"repeat("+l+", minmax(0, 1fr))"},q=[];T.forEach(o=>{o.label&&q.push(e("span",{key:"m"+o.key,className:"ddi-heat-month",style:{gridColumn:o.key+1}},o.label))});const k=[];F.forEach((o,S)=>{o&&k.push(e("span",{key:"w"+S,className:"ddi-heat-weekday",style:{gridRow:S+1}},o))});const A=[];for(let o=0;o<l;o+=1)for(let S=0;S<7;S+=1){const R=N[o*7+S];R&&A.push(e("div",{key:R.date,className:v(R),style:{gridColumn:o+1,gridRow:S+1},onMouseEnter:P=>Y(R,P),"aria-label":R.date}))}const _=[];return u.failed>0&&_.push(e("span",{key:"fk",className:"ddi-heat-key"},e("span",{className:"ddi-heat-failbox"}),i("hasFailure"))),_.push(e("span",{key:"ll",className:"ddi-heat-legendlabel"},i("less"))),[0,1,2,3,4].forEach(o=>_.push(e("span",{key:"l"+o,className:"ddi-heat-sample ddi-heat-l"+o}))),_.push(e("span",{key:"lm",className:"ddi-heat-legendlabel"},i("heatMore"))),e("div",{className:"ddi-heat",ref:d},e("div",{className:"ddi-heat-head"},e("div",{className:"ddi-heat-headtit"},e("span",{className:"ddi-heat-title"},i("heatmap")),e("span",{className:"ddi-heat-sub"},i("heatmapYear",{year:(n[0].date||"").slice(0,4)}))),e("div",{className:"ddi-heat-stats"},e("span",{className:"ddi-heat-stat"},e("span",{className:"ddi-heat-dot ddi-heat-dot-ok","aria-hidden":"true"}),e("b",null,String(u.success)),i("success")),e("span",{className:"ddi-heat-stat"},e("span",{className:"ddi-heat-dot ddi-heat-dot-err","aria-hidden":"true"}),e("b",null,String(u.failed)),i("failed")),e("span",{className:"ddi-heat-stat ddi-heat-stat-total"},e("b",null,String(u.total)),i("totalRuns")))),e("div",{className:"ddi-heat-body"},e("div",{className:"ddi-heat-weekdays","aria-hidden":"true"},k),e("div",{className:"ddi-heat-scroll"},e("div",{className:"ddi-heat-canvas"},e("div",{className:"ddi-heat-months",style:j,"aria-hidden":"true"},q),e("div",{className:"ddi-heat-grid",style:j,role:"img","aria-label":i("heatmap"),onMouseLeave:()=>r(null)},A)))),e("div",{className:"ddi-heat-foot"},e("span",{className:"ddi-heat-range"},E),e("span",{className:"ddi-heat-legend"},_)),s===null?null:e("div",{className:"ddi-heat-tip",role:"tooltip",style:{left:s.left+"px",top:s.top+"px"}},e("span",{className:"ddi-heat-tipdate"},D(s.cell)),e("span",{className:"ddi-heat-tipmeta"},I(s.cell))))}function di({health:t,inRail:a}){const d=p.useRef(null),[s,r]=p.useState(null);if(p.useEffect(()=>{if(!s)return;const l=y=>{const w=y.target;w&&w.closest&&(w.closest(".ddi-issue-pop")||w.closest(".ddi-issue-pill"))||r(null)},x=y=>{y.key==="Escape"&&r(null)},m=()=>r(null);return document.addEventListener("mousedown",l),document.addEventListener("keydown",x),window.addEventListener("scroll",m,!0),window.addEventListener("resize",m,!0),()=>{document.removeEventListener("mousedown",l),document.removeEventListener("keydown",x),window.removeEventListener("scroll",m,!0),window.removeEventListener("resize",m,!0)}},[s]),!t||typeof t!="object")return null;const n=t.counts&&typeof t.counts=="object"?t.counts:{},u=Object.keys(n),c=Array.isArray(t.recentIssues)?t.recentIssues:[],v=Array.isArray(t.nextRuns)?t.nextRuns:[],h=B[U()].state||{},b=(l,x,m)=>{if(m&&m.stopPropagation&&m.stopPropagation(),s&&s.index===x){r(null);return}const y=m.currentTarget.getBoundingClientRect(),w=380,T=240,z=9,L=10,F=Math.min(w,Math.max(T,window.innerWidth-24));let E=y.left-z-F,M;E<8?(E=Math.max(8,Math.min(y.left,window.innerWidth-F-8)),M=y.bottom+12):M=Math.max(8,y.top-L),r({issue:l,index:x,left:E,top:M,width:F})},N=a?[]:[e("div",{className:"ddi-section-label"},i("runHealth"))];if(N.push(e("div",{className:"ddi-health-chips"},u.map(l=>e("span",{key:l,className:"ddi-health-chip"},e("span",{className:"ddi-health-num"},String(n[l])),e("span",{className:"ddi-health-label"},h[l]||l))))),c.length>0&&N.push(e("div",{className:"ddi-health-block"},e("div",{className:"ddi-health-title"},i("recentIssues")),c.map((l,x)=>e("div",{key:String(x),className:"ddi-health-row"},e("span",{className:"ddi-pill ddi-pill-err ddi-issue-pill",role:"button",tabIndex:0,"aria-expanded":s&&s.index===x?"true":"false",title:i("recentIssues"),onClick:m=>b(l,x,m),onKeyDown:m=>{(m.key==="Enter"||m.key===" "||m.key==="Spacebar")&&(m.preventDefault(),b(l,x,m))}},h[l.status]||l.status),e("span",{className:"ddi-health-name"},l.title||l.taskId||"\u2014"),e("span",{className:"ddi-card-meta"},ae(l.startedAt)))))),v.length>0&&N.push(e("div",{className:"ddi-health-block"},e("div",{className:"ddi-health-title"},i("nextRuns")),v.map((l,x)=>e("div",{key:String(x),className:"ddi-health-row"},e("span",{className:"ddi-health-name"},l.title||l.id),e("span",{className:"ddi-card-meta"},ae(l.nextRunAt)))))),u.length===0&&c.length===0&&N.push(e("div",{className:"ddi-empty-hint"},i("noRunRecord"))),s){const l=s.issue||{},x=Array.isArray(l.errors)?l.errors:[];N.push(e("div",{className:"ddi-issue-pop",role:"dialog",style:{left:s.left+"px",top:s.top+"px",width:s.width+"px"}},e("div",{className:"ddi-issue-pop-body"},e("div",{className:"ddi-issue-pop-head"},e("span",{className:"ddi-issue-pop-title"},l.title||l.taskId||"\u2014")),e("div",{className:"ddi-issue-pop-meta"},(h[l.status]||l.status||"\u2014")+" \xB7 "+i("errors",{count:Number(l.errorCount)||0})+" \xB7 "+(l.startedAt?ae(l.startedAt):"\u2014")),x.length===0?e("div",{className:"ddi-issue-pop-empty"},i("noRunRecord")):e("div",{className:"ddi-issue-pop-errors"},x.map((m,y)=>e("div",{key:"err"+y,className:"ddi-issue-err"},m.tool||m.call||m.code?e("div",{className:"ddi-issue-errhead"},m.tool?e("span",{className:"ddi-issue-errtool"},m.tool):null,m.call?e("span",{className:"ddi-issue-errcall",title:String(m.call)},String(m.call)):null,m.code?e("code",{className:"ddi-issue-errcode"},String(m.code)):null):null,e("div",{className:"ddi-issue-errmsg"},String(m.message||""))))))))}return e("div",{ref:d,className:a?"ddi-health ddi-health-inrail":"ddi-health"},N)}function si({version:t,days:a,onGotoTasks:d}){const s="/summary"+(a&&a!=="0"?"?days="+a:""),r=V(s,t),n=V("/dedup/stats",t);return e(Ae,{state:r,onRetry:()=>location.reload()},u=>{const c=n.data||{},v=[{label:i("reports"),value:u.reportCount,hint:u.latestReport||"\u2014",jump:"reports"},{label:i("latestItems"),value:u.latestReportItems,hint:i("items",{count:u.latestReportItems}),jump:"reports"},{label:i("taskTotal"),value:u.taskCount,hint:i("enabledTasks")+" "+u.enabledTasks,jump:"tasks"},{label:i("totalRuns"),value:u.runCount,hint:i("success")+" "+u.successCount+" \xB7 "+i("failed")+" "+u.failureCount,jump:"heatmap"},{label:i("totalErrors"),value:u.totalErrors,hint:i("todayReport")+" "+u.todayRuns,tone:u.totalErrors>0?"err":"",jump:"notices"},{label:i("dedupTotal"),value:c.total??"\u2014",hint:c.lastRunId?i("dedupLast")+" "+c.lastRunId:i("dedupEmpty")}];return e("div",{className:"ddi-stats ddi-stats-full"},v.map(h=>e(Nt,{key:h.label,label:h.label,value:h.value,hint:h.hint,tone:h.tone,onClick:h.jump==="tasks"&&d?d:()=>Gt(h.jump)})))})}function ri({version:t,days:a,onOpenReport:d,onGotoTasks:s}){return e("div",{className:"ddi-page-body"},e("div",{id:"ddi-anchor-reports"},e(ei,{version:t,days:a,onOpen:d,onGotoTasks:s})))}function ni(t,a){const[d,s]=p.useState(()=>{try{const n=typeof localStorage<"u"?localStorage.getItem(t):null;return n===null?a:n==="1"}catch{return a}});return[d,n=>{s(n);try{typeof localStorage<"u"&&localStorage.setItem(t,n?"1":"0")}catch{}}]}function oi({version:t,onGotoTasks:a,onGotoRuns:d,collapsed:s,onToggle:r}){const n=V("/summary",t);if(s)return e("button",{className:"ddi-rail-toggle",type:"button",title:i("expandRail"),onClick:r},"\u2039");const u=n.data&&n.data.health?n.data.health:null,c=[e("div",{className:"ddi-rail-head"},e("span",{className:"ddi-section-label"},i("runHealth")),e("button",{className:"ddi-rail-toggle",type:"button",title:i("collapseRail"),onClick:r},"\u203A"))];return u?c.push(e(di,{health:u,inRail:!0})):c.push(e("div",{className:"ddi-empty-hint"},i("loading"))),c.push(e("div",{id:"ddi-anchor-notices",className:"ddi-rail-block"},e("div",{className:"ddi-section-label"},i("notices")),e(ii,{version:t,inRail:!0}))),e("aside",{className:"ddi-rail"},c)}const Tt={edit:"M4 20h4l10-10-4-4L4 16v4Zm10-14 2-2 4 4-2 2",pause:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6",play:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9l5 3-5 3V9Z",copy:"M9 9h9v9H9V9ZM6 15V6h9",sync:"M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 4v4h-4M6 20v-4h4",hibernate:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4",trash:"M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"};function li({name:t}){return e("span",{className:"ddi-menu-icon","aria-hidden":"true"},e("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:Tt[t]||Tt.edit})))}function ci({task:t,onOpen:a,onRefresh:d}){const[s,r]=p.useState(!1),[n,u]=p.useState(""),[c,v]=p.useState(""),h=async(l,x)=>{u(x),r(!1),v("");try{if(l==="open"){a(t),u("");return}if(l==="hibernate"){await Z("/task/hibernate",{id:t.id}),d&&d();return}if(l==="sync"){await Z("/task/sync",{id:t.id}),d&&d();return}await Z("/task/action",{id:t.id,action:l}),d&&d()}catch(m){v(m?.message||i("actionFailed")),u("")}},b=(l,x,m,y)=>e("button",{type:"button",className:"ddi-menu-item"+(y?" "+y:""),onClick:m},e(li,{name:l}),e("span",null,x)),N=[e("button",{className:"ddi-menu-btn",type:"button",title:i("more"),"aria-haspopup":"menu","aria-expanded":s?"true":"false",onClick:l=>{l.stopPropagation(),r(x=>!x)}},n||"\u22EF")];if(s){const l=[b("edit",i("editTask"),()=>h("open")),b(t.status==="active"?"pause":"play",t.status==="active"?i("pause"):i("resume"),()=>h(t.status==="active"?"pause":"resume")),b("play",i("runNow"),()=>h("run")),b("copy",i("duplicate"),()=>h("duplicate"))];t.origin==="builtin"?(l.push(e("div",{key:"sep",className:"ddi-menu-sep"})),l.push(b("sync",i("syncTemplate"),()=>h("sync"))),l.push(b("hibernate",i("hibernate"),()=>h("hibernate")))):(l.push(e("div",{key:"sep",className:"ddi-menu-sep"})),l.push(b("trash",i("deleteTask"),()=>{typeof window<"u"&&!window.confirm(i("deleteTaskConfirm",{title:t.title||t.id}))||h("delete","\u2026")},"ddi-menu-danger"))),N.push(e("div",{className:"ddi-menu",role:"menu",onClick:x=>x.stopPropagation()},l))}return c&&N.push(e("span",{className:"ddi-action-error"},c)),e("div",{className:"ddi-menu-wrap"},N)}function pi({task:t,onOpen:a,picked:d,onPick:s,onRefresh:r}){const n=t.status==="active"?i("enabled"):t.status==="paused"?i("paused"):i("ended"),u=t.status==="active"?" ddi-pill-ok":t.status==="ended"?" ddi-pill-err":"",c=()=>a(t);return e("div",{className:"ddi-task-row"+(d?" ddi-row-picked":"")},e("input",{className:"ddi-pick",type:"checkbox",checked:d===!0,"aria-label":t.title||t.id,onChange:()=>s&&s(),onClick:v=>v.stopPropagation()}),e("div",{className:"ddi-task-iconcell"},e(oe,{category:t.category})),e("div",{className:"ddi-task-titleblock",role:"button",tabIndex:0,onClick:c,onKeyDown:v=>{(v.key==="Enter"||v.key===" ")&&(v.preventDefault(),c())}},e("div",{className:"ddi-task-namerow"},e("span",{className:"ddi-card-title"},t.title||t.id),t.category?e("span",{className:"ddi-cat ddi-cat-"+String(t.category)},(B[U()].categories||{})[t.category]||t.category):null,t.origin==="builtin"?e("span",{className:"ddi-tag"},i("builtin")):null),t.description?e("div",{className:"ddi-task-desc"},t.description):null),e("div",{className:"ddi-task-sched"},e("div",{className:"ddi-task-sched-trigger"},t.trigger||"\u2014"),t.timeZone?e("div",{className:"ddi-task-sched-zone"},t.timeZone):null),e("div",{className:"ddi-task-next"},e("div",{className:"ddi-task-next-at"},t.nextRunAt?ae(t.nextRunAt):"\u2014"),t.nextRunAt?e("div",{className:"ddi-task-next-rel"},Ot(t.nextRunAt)):null),e("div",{className:"ddi-task-statuscell"},e("span",{className:"ddi-pill"+u},n),e(ci,{task:t,onOpen:a,onRefresh:r})))}const ze=[{value:1,label:"\u4E00"},{value:2,label:"\u4E8C"},{value:3,label:"\u4E09"},{value:4,label:"\u56DB"},{value:5,label:"\u4E94"},{value:6,label:"\u516D"},{value:7,label:"\u65E5"}],ui=["Asia/Shanghai","Asia/Hong_Kong","Asia/Tokyo","Asia/Singapore","Europe/London","Europe/Paris","America/New_York","America/Los_Angeles","UTC"],mi={standard:"presetStandardName",ptc:"presetPtcName",minimal:"presetMinimalName",cordis:"presetCordisName"};function Je(t,a){const d=mi[String(t)];return d?i(d):String(a||t||"")}const hi=Array.from({length:31},(t,a)=>a+1);function fi(t){return i(t===1?"monthDayLabelStart":t===15?"monthDayLabelMid":"monthDayLabel",{day:t})}function Xe(){return[{value:"last",label:i("dayOfMonthLast")}].concat(hi.map(t=>({value:String(t),label:fi(t)})))}function Ct(t){const a=String(t&&(t.kind||t.cadence)||"daily");if(a==="weekly"){const s=(Array.isArray(t.weekdays)?t.weekdays.map(Number).filter(r=>r>=1&&r<=7).sort((r,n)=>r-n):[]).map(r=>(ze.find(n=>n.value===r)||{}).label||"").filter(Boolean).join("\u3001");return s?"\u6BCF\u5468"+s:"\u6BCF\u5468"}if(a==="monthly"||a==="cron"){const d=t.dayOfMonth;if(d==="last")return"\u6BCF\u6708\u6708\u672B";const s=Number(d);return Number.isFinite(s)&&s>=1&&s<=31?"\u6BCF\u6708 "+s+" \u65E5":"\u6BCF\u6708"}return a==="once"||a==="at"?"\u5355\u6B21":"\u6BCF\u5929"}function gi(t){const a=String(t||"").toLowerCase(),d=["success","passed","ok","done"].includes(a)?"succeeded":["error","errored"].includes(a)?"failed":["timeout"].includes(a)?"timed_out":["cancelled"].includes(a)?"canceled":a;return d==="succeeded"?{value:i("success"),tone:"ok"}:["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(d)?{value:i("failed"),tone:"err"}:d?{value:(B[U()].state||{})[d]||d,tone:""}:{value:i("notRunYet"),tone:""}}function Rt({stats:t,runs:a,runsLabel:d,emptyRunsLabel:s,onOpenRuns:r,onOpenSession:n,onCancelRun:u,exec:c,tech:v}){return e("div",{className:"ddi-overview"},e("div",{className:"ddi-stats"},(t||[]).map((h,b)=>e(Nt,{key:String(b),label:h.label,value:h.value,hint:h.hint,tone:h.tone,size:h.size}))),e("div",{className:"ddi-panel"},e("div",{className:"ddi-panel-head"},e("div",{className:"ddi-panel-title"},d),r?e("button",{type:"button",className:"ddi-linkbtn",onClick:r},i("fullRecord")+" \u203A"):null),Array.isArray(a)&&a.length>0?e("div",{className:"ddi-page-body ddi-recent-runs"},a.map((h,b)=>e(Qe,{key:String(h.runId||h.sessionId||b),run:h,onCancel:u,onOpenSession:n}))):e("div",{className:"ddi-panel-empty"},s)),e("div",{className:"ddi-panel"},e("div",{className:"ddi-panel-title"},i("execEnv")),e("div",{className:"ddi-env-grid"},(c||[]).map((h,b)=>e("div",{key:String(b),className:"ddi-env-item"},e("div",{className:"ddi-env-label"},h.label),e("div",{className:"ddi-env-value"},h.value||"\u2014")))),Array.isArray(v)&&v.length>0?e("div",{className:"ddi-tech-block"},e("div",{className:"ddi-panel-divider"}),e("div",{className:"ddi-panel-subtitle"},i("techInfo")),v.map((h,b)=>e("div",{key:String(b),className:"ddi-kv"},e("span",{className:"ddi-k"},h.label),e("span",{className:"ddi-v"},h.value||"\u2014")))):null))}function Mt({task:t,onBack:a,version:d,onChanged:s,onOpenSession:r}){const[n,u]=p.useState("overview"),c=V("/runs?taskId="+encodeURIComponent(t.id),d),v=V("/notices",d),h=V("/modes",0),b=[{value:"overview",label:i("overview")},{value:"config",label:i("config")},{value:"runs",label:i("runs")},{value:"notices",label:i("notices")}];let N;if(n==="config")N=e(At,{task:t,onSaved:s});else if(n==="notices")N=e(Ae,{state:v,onRetry:()=>location.reload(),skeleton:e(St)},l=>{const m=(Array.isArray(l.notices)?l.notices:[]).filter(w=>String(w.taskId||"")===String(t.id||""));if(m.length===0)return e(De,{title:i("noticesEmpty")});const y=w=>w==="error"?" ddi-pill-err":w==="warn"?" ddi-pill-warn":"";return e("div",{className:"ddi-detail-pane"},m.map((w,T)=>e("div",{key:String(T),className:"ddi-notice-row"},e("span",{className:"ddi-pill"+y(w.level)},w.level),e("span",{className:"ddi-notice-title"},w.title),e("span",{className:"ddi-card-meta"},w.detail))))});else if(n==="runs")N=e(Ae,{state:c,onRetry:()=>location.reload(),skeleton:e(St)},l=>{const x=Array.isArray(l.runs)?l.runs:[];return x.length===0?e(De,{title:i("noRunRecord")}):e("div",{className:"ddi-run-flat"},x.map((m,y)=>e(Qe,{key:String(m.runId||m.sessionId||y),run:m,onCancel:s,onOpenSession:r})))});else{const l=c.data&&Array.isArray(c.data.runs)?c.data.runs:[],x=(B[U()].categories||{})[t.category]||t.category||"\u2014",m=t.origin==="builtin"?i("originBuiltin"):t.origin==="custom"?i("originCustom"):"\u2014",y=(h.data&&Array.isArray(h.data.modes)?h.data.modes:[]).find(F=>String(F.id)===String(t.mode)),w=t.mode?Je(t.mode,y&&(y.title||y.id)):i("autoMode"),T=t.status==="active"?i("enabled"):t.status==="ended"?i("ended"):i("paused"),z=t.status==="active"?t.nextRunAt?ae(t.nextRunAt):i("notRunYet"):t.status==="paused"?i("paused"):i("noRunHint"),L=gi(t.lastDeliveryStatus||(t.lastDelivery?t.lastDelivery.status:""));N=e(Rt,{stats:[{label:i("status"),value:T,hint:m,size:"sm"},{label:i("nextRun"),value:z,hint:t.status==="active"?"":i("noAutoRun"),size:"sm"},{label:i("lastResult"),value:L.value,tone:L.tone,hint:t.lastDelivery?ae(t.lastDelivery.deliveredAt):i("resultAfterRun"),size:"sm"},{label:i("schedule"),value:Ct(t),hint:[t.time,t.timeZone].filter(Boolean).join(" \xB7 "),size:"sm"}],runs:l.slice(0,3),runsLabel:i("recentRuns",{count:3}),emptyRunsLabel:i("noRunRecord"),onOpenRuns:()=>u("runs"),onOpenSession:r,onCancelRun:s,exec:[{label:i("runMode"),value:w},{label:i("workspace"),value:t.workspaceTitle||t.workspace||i("followDefault")},{label:i("category"),value:x}],tech:[{label:i("taskId"),value:t.id},{label:i("origin"),value:m},t.sourceBuiltinId?{label:i("templateId"),value:t.sourceBuiltinId}:null,{label:i("createdAtLabel"),value:t.createdAt?ae(t.createdAt):""},{label:i("updatedAtLabel"),value:t.updatedAt?ae(t.updatedAt):""}].filter(Boolean)})}return e("div",{className:"ddi-detail"},e("div",null,e("button",{className:"ddi-btn",type:"button",onClick:a},"\u2190 "+i("back"))),e("div",{className:"ddi-detail-head"},e("div",{className:"ddi-detail-titlerow"},e("div",{className:"ddi-detail-identity"},e(oe,{category:t.category,size:"lg"}),e("div",{className:"ddi-detail-heading"},e("div",{className:"ddi-detail-namerow"},e("h2",{className:"ddi-detail-title"},t.title||t.id),e("span",{className:"ddi-pill "+(t.status==="active"?"ddi-pill-ok":t.status==="ended"?"ddi-pill-err":"ddi-pill-warn")},t.status==="active"?i("enabled"):t.status==="ended"?i("ended"):i("paused"))),t.description?e("div",{className:"ddi-detail-sub"},t.description):null)),e("div",{className:"ddi-row-gap"},e(ge,{label:i("runNow"),primary:!0,busyLabel:i("running"),onClick:async()=>{await Z("/task/action",{id:t.id,action:"run"}),s&&s()}}),e(ge,{label:t.status==="active"?i("pause"):i("resume"),onClick:async()=>{await Z("/task/action",{id:t.id,action:t.status==="active"?"pause":"resume"}),s&&s()}}),t.origin==="builtin"?e(ge,{label:i("copyMine"),onClick:async()=>{await Z("/task/copy",{id:t.id}),a&&a(),s&&s()}}):null,t.origin==="builtin"?e(ge,{label:i("hibernate"),onClick:async()=>{await Z("/task/hibernate",{id:t.id}),a&&a(),s&&s()}}):null,t.origin==="builtin"?null:e(ge,{label:i("delete"),busyLabel:i("deleting"),onClick:async()=>{typeof window<"u"&&!window.confirm(i("deleteConfirm",{title:t.title||t.id}))||(await Z("/task/action",{id:t.id,action:"delete"}),a&&a(),s&&s())}}))),e("div",{className:"ddi-card-meta"},t.trigger||"")),e(He,{id:"ddi-task-panes",value:n,options:b,label:i("overview"),disabled:!1,className:"ddi-segmented",onChange:u}),N)}function At({task:t,onSaved:a}){const s=(t.origin||(t.builtin?"builtin":"custom"))==="builtin",r=B[U()].categories||{},n=t.effectiveLimits||{},[u,c]=p.useState(t.title||""),[v,h]=p.useState(t.description||""),[b,N]=p.useState(It(t.prompt||"")),[l,x]=p.useState(t.category||"daily"),[m,y]=p.useState(t.kind==="weekly"||t.category==="weekly"?"weekly":t.kind==="monthly"||t.category==="monthly"?"monthly":"daily"),[w,T]=p.useState(t.time||"08:00"),[z,L]=p.useState(t.timeZone||"Asia/Shanghai"),[F,E]=p.useState(t.workspace||""),[M,C]=p.useState(t.workspaceTitle||""),[D,I]=p.useState(t.mode||"dsh-dti-intel"),Y=V("/workspaces",0),j=V("/modes",0),[q,k]=p.useState(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),[A,_]=p.useState(t.dayOfMonth==="last"?"last":Number(t.dayOfMonth)>=1&&Number(t.dayOfMonth)<=31?Number(t.dayOfMonth):1),[o,S]=p.useState(()=>({inApp:t.notifications?.inApp!==!1,onFailure:t.notifications?.onFailure!==!1,onSuccess:t.notifications?.onSuccess!==!1,feishu:t.notifications?.feishu!==!1})),[R,P]=p.useState(""),[X,K]=p.useState(""),[ee,re]=p.useState(""),be=async()=>{K("testing"),re("");try{await Z("/feishu/test",{taskId:t.id,dryRun:!1}),K("ok")}catch(f){K("fail"),re(f?.message||String(f))}},ve=async f=>{const G={...o,[f]:!o[f]};S(G),P("");try{await Z("/task/notifications",{id:t.id,notifications:G})}catch(J){S(o),P(J?.message||String(J))}},[Fe,et]=p.useState(n.runTimeoutMinutes??60),[le,ye]=p.useState(n.idleTimeoutMinutes??5),[Ee,tt]=p.useState(n.maxSteps??300),[Ie,te]=p.useState(n.maxToolCalls??1200),[we,ce]=p.useState(""),ke=p.useRef(null),ne=p.useRef({});ne.current={title:u,description:v,prompt:b,category:l,freq:m,time:w,timeZone:z,workspace:F,workspaceTitle:M,mode:D,weekdays:q,dayOfMonth:A,runTimeout:Fe,idleTimeout:le,maxSteps:Ee,maxToolCalls:Ie};const it=f=>{k(G=>G.includes(f)?G.length===1?G:G.filter(J=>J!==f):[...G,f].sort((J,pe)=>J-pe))},at=(f=ne.current)=>{const{freq:G,time:J,timeZone:pe,weekdays:pt,dayOfMonth:Le}=f,Oe=J.length===5?J+":00":J;if(G==="once"){const[_e,Mi]=J.split(":"),ie=new Date;ie.setHours(Number(_e)||9,Number(Mi)||0,0,0),ie.getTime()<=Date.now()&&ie.setDate(ie.getDate()+1);const Pe=Ai=>String(Ai).padStart(2,"0");return{kind:"at",at:{date:ie.getFullYear()+"-"+Pe(ie.getMonth()+1)+"-"+Pe(ie.getDate()),time:Pe(ie.getHours())+":"+Pe(ie.getMinutes())+":00",time_zone:pe}}}const ut=pe||"Asia/Shanghai";if(G==="weekly")return{kind:"weekly",weekly:{time:Oe,time_zone:ut,weekdays:pt}};if(G==="monthly"){const _e=Le==="last"?"last":Math.min(31,Math.max(1,Number(Le)||1));return{kind:"cron",cron:{expression:Oe.split(":")[1]+" "+Oe.split(":")[0]+" "+(_e==="last"?"28":_e)+" * *",time_zone:ut}}}return{kind:"daily",daily:{time:Oe,time_zone:ut}}},dt=()=>{const f=ne.current;return{id:t.id,title:f.title.trim(),prompt:f.prompt.trim(),description:f.description.trim(),kind:f.freq,category:f.category,timeZone:f.timeZone,workspace:f.workspace,workspaceTitle:f.workspaceTitle,mode:f.mode,timing:at(f),...f.freq==="monthly"?{dayOfMonth:f.dayOfMonth}:{},limits:{runTimeoutMinutes:Number(f.runTimeout),idleTimeoutMinutes:Number(f.idleTimeout),maxSteps:Number(f.maxSteps),maxToolCalls:Number(f.maxToolCalls)},...t.updatedAt?{expectedUpdatedAt:t.updatedAt}:{}}},st=()=>ne.current.title.trim().length>0&&ne.current.prompt.trim().length>0,rt=()=>{if(!st()){ce("invalid");return}ce("pending"),Z("/task/save",dt()).then(()=>{ce("saved"),a&&a()}).catch(()=>ce(""))},Q=()=>{ke.current&&clearTimeout(ke.current),ke.current=setTimeout(rt,600)},nt=()=>{const G=[[i("runTimeout"),Fe,et],[i("idleTimeout"),le,ye],[i("maxSteps"),Ee,tt],[i("maxToolCalls"),Ie,te]].map(([J,pe,pt])=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},J),e("input",{className:"ddi-input",type:"number",value:pe,onChange:Le=>{pt(Le.target.value),Q()}})));return e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},i("advanced")),e("div",{className:"ddi-limit-grid"},G))},ot=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("taskTitle"),e("span",{className:"ddi-count"},String(u.length)+"/120")),e("input",{className:"ddi-input",value:u,maxLength:120,onChange:f=>{c(f.target.value),Q()}}),s?e("span",{className:"ddi-field-note"},i("builtinNote")):null),lt=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("categoryField")),s?e("select",{className:"ddi-select ddi-select-block",value:l,disabled:!0},e("option",{value:l},r[l]||l)):e("select",{className:"ddi-select ddi-select-block",value:l,onChange:f=>{x(f.target.value),Q()}},Object.keys(r).map(f=>e("option",{key:f,value:f},r[f])))),g=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("taskDescription"),e("span",{className:"ddi-count"},String(v.length)+"/500")),e("textarea",{className:"ddi-textarea ddi-textarea-sm",rows:1,value:v,placeholder:i("descriptionPlaceholder"),maxLength:500,onChange:f=>{h(f.target.value),Q()}})),H=e("label",{className:"ddi-field ddi-field-grow"},e("span",{className:"ddi-field-label"},i("taskPrompt")),e("textarea",{className:"ddi-textarea",rows:9,value:b,onChange:f=>{N(f.target.value),Q()}})),de=(Y.data&&Array.isArray(Y.data.workspaces)?Y.data.workspaces:[]).slice();F&&!de.some(f=>String(f.id)===String(F))&&de.push({id:F,title:M||F,path:""});const ct=(j.data&&Array.isArray(j.data.modes)?j.data.modes:[]).slice();!ct.some(f=>String(f.id)===String(D))&&D&&ct.push({id:D,title:D});const Ti=e("div",{className:"ddi-field-row"},e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("workspace")),e("select",{className:"ddi-select ddi-select-block",value:F,onChange:f=>{const G=de.find(J=>String(J.id)===f.target.value);E(f.target.value),C(G?.title||""),Q()}},e("option",{value:""},i("followDefault")),de.map(f=>e("option",{key:String(f.id),value:String(f.id)},f.title||f.path||String(f.id))))),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("mode")),e("select",{className:"ddi-select ddi-select-block",value:D,onChange:f=>{I(f.target.value),Q()}},ct.map(f=>e("option",{key:String(f.id),value:String(f.id)},Je(f.id,f.title)))))),Ci=e("div",{className:"ddi-form-card"},e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("trigger")),e("div",{className:"ddi-trigger-cols"},e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("freqLabel")),e("select",{className:"ddi-select",value:m,onChange:f=>{y(f.target.value),Q()}},e("option",{value:"daily"},i("freqDaily")),e("option",{value:"weekly"},i("freqWeekly")),e("option",{value:"monthly"},i("freqMonthly")),e("option",{value:"once"},i("freqOnce")))),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("timeLabel")),e("input",{className:"ddi-input ddi-input-time",type:"time",value:w,onChange:f=>{T(f.target.value),Q()}})),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("timeZone")),e("select",{className:"ddi-select",value:z,onChange:f=>{L(f.target.value),Q()}},ui.map(f=>e("option",{key:f,value:f},f))))),m==="weekly"?e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("weekdays")),e("div",{className:"ddi-days"},ze.map(f=>e("button",{key:f.value,type:"button",className:"ddi-day"+(q.includes(f.value)?" ddi-day-on":""),onClick:()=>{it(f.value),Q()}},f.label)))):null,m==="monthly"?e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("dayOfMonth")),e("select",{className:"ddi-select",value:String(A),onChange:f=>{_(f.target.value==="last"?"last":Number(f.target.value)),Q()}},Xe().map(f=>e("option",{key:f.value,value:f.value},f.label)))):null)),Ri=[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")],["feishu",i("notifyFeishu")]].map(([f,G])=>e("button",{key:f,type:"button",role:"switch","aria-checked":o[f]?"true":"false",className:"ddi-notify-row",onClick:()=>ve(f)},e("span",{className:"ddi-notify-label"},G),e("span",{className:"ddi-switch-track"+(o[f]?" ddi-switch-on":"")},e("span",{className:"ddi-switch-knob"}))));return e("div",{className:"ddi-form"},e("div",{className:"ddi-form-grid"},e("div",{className:"ddi-form-headrow"},ot,lt),e("div",{className:"ddi-form-span"},g),e("div",{className:"ddi-form-split"},H,e("div",{className:"ddi-form-side"},Ti,Ci)),e("div",{className:"ddi-form-span"},nt())),e("div",{className:"ddi-form-section"},e("div",{className:"ddi-section-label"},i("notifySection")),Ri,o.feishu?e("div",{className:"ddi-form-note"},i("notifyFeishuHint")):null,e("div",{className:"ddi-form-actions"},e("button",{className:"ddi-btn ddi-btn-sm",type:"button",disabled:X==="testing",onClick:be},i(X==="testing"?"testing":"testFeishu")),X==="ok"?e("span",{className:"ddi-form-ok"},i("feishuOk")):null,X==="fail"?e("span",{className:"ddi-action-error"},ee):null),R?e("span",{className:"ddi-action-error"},R):null),e("div",{className:"ddi-form-foot"},e("span",{className:"ddi-card-meta"},i("autosaveHint")),we==="pending"?e("span",{className:"ddi-card-meta"},i("autosavePending")):null,we==="saved"?e("span",{className:"ddi-form-ok"},i("autosaveSaved")):null,we==="invalid"?e("span",{className:"ddi-action-error"},i("autosaveInvalid")):null))}function Dt({version:t,onRefresh:a,onOpenSession:d}){const s=V("/tasks",t),[r,n]=p.useState(null),[u,c]=p.useState(null),[v,h]=p.useState("all"),[b,N]=p.useState(""),[l,x]=p.useState("recent"),[m,y]=p.useState(()=>new Set),[w,T]=p.useState(""),z=M=>y(C=>{const D=new Set(C);return D.has(M)?D.delete(M):D.add(M),D}),L=async M=>{const C=M.status==="active"?"pause":"resume";await Z("/task/action",{id:M.id,action:C}),a&&a()};if(r)return e(Mt,{task:r,version:t,onBack:()=>n(null),onChanged:a,onOpenSession:d});if(u)return e(yi,{template:u,onBack:()=>c(null),onAdded:a});const F=B[U()].categories||{},E=[e(Ae,{state:s,onRetry:()=>location.reload(),skeleton:e(Kt)},M=>{if(M&&M.unavailable)return e(De,{title:i("scheduleUnavailable")});const C=Array.isArray(M.tasks)?M.tasks:[],D=C.filter(o=>o.running),I=[];if(D.length>0&&I.push(e("div",{className:"ddi-running-bar"},e("span",{className:"ddi-live-dot"}),i("runningNow")+" "+D.length+" \xB7 "+D.map(o=>o.title||o.id).join("\u3001"))),C.length===0)return I.push(e("div",{className:"ddi-empty"},e("div",{className:"ddi-empty-icon"},"\u2630"),e("div",{className:"ddi-empty-title"},i("tasksEmpty")),e("div",{className:"ddi-empty-hint"},i("tasksHint")),e("div",{className:"ddi-empty-actions"},e("span",{className:"ddi-card-meta"},i("tasksFromTemplateOnly"))))),e("div",{className:"ddi-page-body"},I);const Y={all:C.length};for(const o of C){const S=o.category||"daily";Y[S]=(Y[S]||0)+1}const j=["all",...Object.keys(F)],q=String(b||"").trim().toLowerCase(),A=[...C.filter(o=>v!=="all"&&(o.category||"daily")!==v?!1:q?[o.title,o.description,o.instruction].some(S=>String(S||"").toLowerCase().includes(q)):!0)];l==="title"?A.sort((o,S)=>String(o.title||"").localeCompare(String(S.title||""),"zh-Hans-CN")):l==="status"?A.sort((o,S)=>String(o.status||"").localeCompare(String(S.status||""))):A.sort((o,S)=>String(S.lastDelivery?.deliveredAt||"").localeCompare(String(o.lastDelivery?.deliveredAt||"")));const _=A;if(m.size>0){const o=async S=>{const R=[...m],P=[];for(const X of R)try{await Z("/task/action",{id:X,action:S})}catch(K){P.push(String(K?.message||K))}if(P.length>0){T(i("bulkFailed",{count:P.length,total:R.length,reason:P[0]})),y(new Set(R.slice(0,0))),a&&a();return}T(""),y(new Set),a&&a()};I.push(e("div",{className:"ddi-bulk-bar"},e("span",{className:"ddi-card-meta"},i("pickedCount",{count:m.size})),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>o("pause")},i("pause")),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>o("resume")},i("resume")),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>{y(new Set),T("")}},i("clearPicked")))),w&&I.push(e("div",{className:"ddi-banner ddi-banner-err"},e("span",{className:"ddi-banner-text"},w)))}if(I.push(e("div",{className:"ddi-task-filters"},e("div",{className:"ddi-filter-row"},e("span",{className:"ddi-card-meta"},i("sortBy")),[["recent",i("sortRecent")],["title",i("sortTitle")],["status",i("sortStatus")]].map(([o,S])=>e("button",{key:o,type:"button",className:"ddi-filter"+(l===o?" ddi-filter-on":""),onClick:()=>x(o)},S))),e("div",{className:"ddi-type-filter-wrap"},e("select",{className:"ddi-type-filter",value:v,"aria-label":i("filterLabel"),onChange:o=>h(o.target.value)},j.map(o=>e("option",{key:o,value:o},(o==="all"?i("filterAll"):F[o]||o)+" "+(Y[o]||0)))),e("svg",{className:"ddi-type-filter-chev",viewBox:"0 0 24 24",width:12,height:12,fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","aria-hidden":"true"},e("path",{d:"m6 9 6 6 6-6"}))),e("label",{className:"ddi-search"},e("svg",{viewBox:"0 0 24 24",width:13,height:13,fill:"none",stroke:"currentColor","stroke-width":"1.8","stroke-linecap":"round","aria-hidden":"true"},e("circle",{cx:11,cy:11,r:7}),e("path",{d:"m20 20-3.5-3.5"})),e("input",{type:"search",value:b,placeholder:i("searchPlaceholder"),"aria-label":i("searchPlaceholder"),onChange:o=>N(o.target.value)})))),_.length===0)I.push(e("div",{className:"ddi-empty-hint"},i("noMatch"),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>{h("all"),N("")}},i("clearFilter"))));else{const o=(R,P)=>e("button",{className:"ddi-th"+(l===P?" ddi-th-on":""),type:"button",onClick:()=>x(P),"aria-label":i("sortBy")+": "+R},R),S=[e("div",{className:"ddi-table-head"},e("span",null,""),e("span",null,""),e("span",null,o(i("taskCol"),"title")),e("span",null,i("scheduleCol")),e("span",null,i("nextRunCol")),e("span",null,o(i("status"),"status")))];for(const R of _)S.push(e(pi,{key:R.id||R.title,task:R,onOpen:n,onToggle:L,picked:m.has(R.id),onPick:()=>z(R.id),onRefresh:a}));I.push(e("div",{className:"ddi-table"},S))}return e("div",{className:"ddi-page-body"},I)}),e("div",{id:"ddi-anchor-templates"},e(wi,{version:t,onRefresh:a,onOpen:c}))];return e("div",{className:"ddi-tasks-page"},E)}function xi({item:t}){const[a,d]=p.useState(!1),s=String(t.message||""),r=s.length>160||s.includes(`
`);return e("div",{className:"ddi-run-error","data-severity":t.severity||"error"},e("span",{className:"ddi-run-errordot","aria-hidden":"true"}),e("span",{className:"ddi-run-errorbody"},e("span",{className:"ddi-run-errorhead"},t.tool?e("span",{className:"ddi-run-errortool"},t.tool):null,t.call?e("span",{className:"ddi-run-errorcall",title:t.call},t.call):null),e("span",{className:"ddi-run-errormessage"+(r&&!a?" ddi-clamped":""),onClick:r?()=>d(n=>!n):void 0,title:r?i(a?"collapseError":"expandError"):void 0},s),r?e("button",{className:"ddi-run-errormore",type:"button",onClick:()=>d(n=>!n)},i(a?"collapseError":"expandError")):null),t.code?e("code",{className:"ddi-run-errorcode",title:t.code},t.code):null)}function Qe({run:t,onCancel:a,onOpenSession:d}){const[s,r]=p.useState(!1),[n,u]=p.useState(!1),[c,v]=p.useState(""),h=String(t.status||"").toLowerCase(),b=["success","passed","ok","done"].includes(h)?"succeeded":["error","errored"].includes(h)?"failed":["timeout"].includes(h)?"timed_out":["cancelled"].includes(h)?"canceled":h,N=(B[U()].state||{})[b]||b,l=["running","starting","queued"].includes(b),x=["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(b),m=C=>{C&&C.stopPropagation(),r(D=>!D)},y=async()=>{u(!0),v("");try{await Z("/run/cancel",{sessionId:t.sessionId}),a&&a()}catch(C){v(C.message||i("cancelFailed"))}finally{u(!1)}},w=Array.isArray(t.errors)?t.errors.filter(C=>C&&C.message):[],T=Math.max(Number(t.errorCount)||0,w.length),z=w.length>0?w:T>0?[{severity:"error",message:t.message||N,code:""}]:[],L=String(t.trigger||""),F=/手动|manual/i.test(L)?i("triggerManual"):L?i("triggerScheduled"):"",E=T>0?e("button",{type:"button",className:"ddi-run-errorbadge","data-tone":x?"error":"warn","aria-expanded":s?"true":"false",title:i(s?"hideErrorDetails":"showErrorDetails"),onClick:m},e("span",{"aria-hidden":"true"},"\u26A0"),i("errors",{count:T}),e("span",{className:"ddi-run-errorchev","aria-hidden":"true"},s?"\u25BE":"\u25B8")):null,M=l&&t.sessionId?e("button",{className:"ddi-btn ddi-btn-sm ddi-btn-danger",type:"button",disabled:n,onClick:C=>{C.stopPropagation(),!(typeof window<"u"&&!window.confirm(i("cancelConfirm")))&&y()}},n?"\u2026":i("runCancel")):t.sessionId&&d?e("button",{className:"ddi-btn ddi-btn-primary ddi-btn-sm",type:"button",onClick:C=>{C.stopPropagation(),d(t.sessionId)}},"\u2197 "+i("openSession")):null;return e("div",{className:"ddi-card ddi-run-row"},e("div",{className:"ddi-run-summary"},e("div",{className:"ddi-run-main"},e("div",{className:"ddi-run-titleline"},e("span",{className:"ddi-card-title"},t.title||t.taskId||"\u2014"),e("span",{className:"ddi-run-status","data-status":b},e("span",{className:"ddi-run-statusdot","aria-hidden":"true"}),N)),e("div",{className:"ddi-run-metaline"},e("span",{className:"ddi-run-meta"},Lt(t.startedAt)+(F?" \xB7 "+F:"")),e("span",{className:"ddi-run-meta"},i("duration")+" "+Zt(t.durationMs)),e("span",{className:"ddi-run-meta"},i("steps")+" "+(t.steps||0)+" \xB7 "+i("toolCalls")+" "+(t.toolCalls||0)),E)),e("div",{className:"ddi-run-headactions"},M)),s&&z.length>0?e("div",{className:"ddi-run-errors",role:"region","aria-label":i("errorDetailsLabel")},z.map((C,D)=>e(xi,{key:String(D),item:C}))):null,c?e("div",{className:"ddi-action-error"},c):null)}function xe(t,a){return{status:"ready",items:Array.isArray(t&&t[a])?t[a]:[],total:Number(t&&t.total)||0,hasMore:!!(t&&t.hasMore===!0),error:"",code:"",counts:t&&t.counts&&typeof t.counts=="object"?t.counts:null,fromCache:!1}}const $e={status:"loading",items:[],total:0,hasMore:!1,error:"",code:"",counts:null,fromCache:!1};function zt(t,a,d,s){const r=Number(s)||40,n=t+"&offset=0&limit="+r,[u,c]=p.useState(()=>{const l=se(n);return l?{...xe(l.data,d),status:"revalidating",fromCache:!0}:$e}),v=p.useRef(0),h=p.useCallback((l,x)=>{const m=t+"&offset="+l+"&limit="+r,y=x?null:se(m);if(!x&&y?c({...xe(y.data,d),status:"revalidating",fromCache:!0}):x||c($e),y&&!y.fromSnapshot&&a===0&&Date.now()-y.updatedAt<1e3){const w=xe(y.data,d);c({...w,fromCache:!0}),v.current=w.items.length;return}Re(m,l===0).then(w=>{const T=xe(w,d);c(z=>({...T,items:x?z.items.concat(T.items):T.items})),v.current=l+T.items.length}).catch(w=>{const T=w&&w.message?w.message:String(w),z=w&&w.code?w.code:"",L=se(m);c(F=>x&&F.items.length>0?{...F,status:"error",error:T,code:z}:L?{...xe(L.data,d),status:"error",error:T,code:z,fromCache:!0}:{...$e,status:"error",error:T,code:z})})},[t,d,r,a]);return p.useEffect(()=>{v.current=0,h(0,!1)},[h,a]),{state:u,loadMore:()=>h(v.current,!0),reload:()=>h(0,!1)}}function bi({version:t,heatmap:a,pickedDay:d,onOpenSession:s}){const[r,n]=p.useState("all"),u="/runs?state="+r,{state:c,loadMore:v,reload:h}=zt(u,t,"runs",40),b=c.items.some(m=>["running","starting","queued"].includes(String(m.status||"").toLowerCase()));p.useEffect(()=>{if(!b)return;const m=setInterval(()=>h&&h(),5e3);return()=>clearInterval(m)},[b,h]);const N=c.counts||{all:c.total||0,active:0,succeeded:0,failed:0},l=[["all",i("runFilterAll"),N.all],["active",i("runFilterActive"),N.active],["succeeded",i("runFilterSucceeded"),N.succeeded],["failed",i("runFilterFailed"),N.failed]],x=[];if(a&&x.push(a),x.push(e("div",{className:"ddi-runs-head"},e("div",{className:"ddi-runs-headtext"},e("h2",{className:"ddi-runs-title"},i("runsTitle")),e("span",{className:"ddi-runs-hint"},i("runsHint"))),e("div",{className:"ddi-run-filters",role:"group","aria-label":i("runFilterLabel")},l.map(([m,y,w])=>e("button",{key:m,type:"button",className:"ddi-run-filter","aria-pressed":r===m?"true":"false",onClick:()=>n(m)},e("span",{className:"ddi-run-filterlabel"},y),w>0?e("span",{className:"ddi-run-filtercount"},String(w)):null))))),c.status==="loading")x.push(e(Jt));else if(c.status==="error"&&x.push(e(Ke,{message:c.error,code:c.code,onRetry:h})),c.items.length===0)c.status!=="error"&&x.push(e(De,{title:i("noRunRecord"),hint:i("logsHint")}));else{const m=c.items.map((y,w)=>e(Qe,{key:String(y.runId||y.sessionId||w),run:y,onCancel:h,onOpenSession:s}));x.push(e("div",{className:"ddi-run-flat"},m)),x.push(e("div",{className:"ddi-pager"},e("span",{className:"ddi-card-meta"},c.items.length+" / "+c.total),c.hasMore?e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:v},i("loadMore")):null))}return e("div",{className:"ddi-runs-page"},x)}function vi({open:t,onClose:a,onCreated:d}){const[s,r]=p.useState(""),[n,u]=p.useState(""),[c,v]=p.useState(""),[h,b]=p.useState("daily"),[N,l]=p.useState("09:00"),[x,m]=p.useState([1]),[y,w]=p.useState(1),[T,z]=p.useState("research"),[L,F]=p.useState({inApp:!0,onFailure:!0,onSuccess:!0}),[E,M]=p.useState(!1),[C,D]=p.useState(""),I=B[U()].categories||{};if(p.useEffect(()=>{t&&(r(i("newTaskDefaultTitle")),u(""),v(""),b("daily"),l("09:00"),m([1]),w(1),z("research"),F({inApp:!0,onFailure:!0,onSuccess:!0}),M(!1),D(""))},[t]),!t)return null;const Y=k=>m(A=>A.includes(k)?A.length===1?A:A.filter(_=>_!==k):[...A,k].sort((_,o)=>_-o)),j=async()=>{if(!s.trim()){D(i("titleRequired"));return}if(!c.trim()){D(i("instructionRequired"));return}M(!0),D("");try{const k=await Z("/task/create",{title:s.trim(),description:n.trim(),instruction:c.trim(),category:T,trigger:{cadence:h,time:N,timeZone:"Asia/Shanghai",...h==="weekly"?{weekdays:x}:{},...h==="monthly"?{dayOfMonth:y}:{}},notifications:L});d&&d(k.task||k.result||null)}catch(k){D(k.message||i("createFailed"))}finally{M(!1)}},q=(k,A)=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},k),A);return e("div",{className:"ddi-modal-backdrop",onMouseDown:k=>{!E&&k.target===k.currentTarget&&a()}},e("div",{className:"ddi-modal ddi-modal-new",role:"dialog","aria-modal":"true","aria-label":i("newTaskTitle")},e("div",{className:"ddi-modal-head"},e("h2",{className:"ddi-detail-title"},i("newTaskTitle")),e("button",{className:"ddi-btn ddi-btn-sm",type:"button",onClick:a,"aria-label":i("cancel")},"\xD7")),e("div",{className:"ddi-modal-headline"},e(oe,{category:T,size:"lg"}),e("input",{className:"ddi-input ddi-modal-title",value:s,maxLength:120,placeholder:i("titlePlaceholder"),"aria-label":i("taskTitle"),onChange:k=>r(k.target.value)})),q(i("descriptionField"),e("input",{className:"ddi-input",value:n,maxLength:100,placeholder:i("descriptionPlaceholder"),onChange:k=>u(k.target.value)})),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},i("trigger")),e("div",{className:"ddi-form-row2"},e("select",{className:"ddi-select",value:h,onChange:k=>b(k.target.value)},e("option",{value:"daily"},i("freqDaily")),e("option",{value:"weekly"},i("freqWeekly")),e("option",{value:"monthly"},i("freqMonthly"))),e("input",{className:"ddi-input ddi-input-time",type:"time",value:N,onChange:k=>l(k.target.value)}),e("span",{className:"ddi-static ddi-static-control"},"Asia/Shanghai")),h==="weekly"?e("div",{className:"ddi-days"},ze.map(k=>e("button",{key:k.value,type:"button",className:"ddi-day"+(x.includes(k.value)?" ddi-day-on":""),onClick:()=>Y(k.value)},k.label))):null,h==="monthly"?e("div",{className:"ddi-field ddi-modal-inlinefield"},e("span",{className:"ddi-field-label"},i("dayOfMonth")),e("select",{className:"ddi-select",value:String(y),onChange:k=>w(k.target.value==="last"?"last":Number(k.target.value))},Xe().map(k=>e("option",{key:k.value,value:k.value},k.label)))):null),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},i("instructionField")),e("textarea",{className:"ddi-textarea",rows:7,value:c,maxLength:1e3,placeholder:i("instructionPlaceholder"),onChange:k=>v(k.target.value)}),e("div",{className:"ddi-prompt-toolbar"},e("span",null,i("workspace")+"\uFF1A"+i("followDefault")),e("span",null,i("categoryField")+"\uFF1A"),e("select",{className:"ddi-select",value:T,onChange:k=>z(k.target.value)},Object.keys(I).map(k=>e("option",{key:k,value:k},I[k]))),e("span",{className:"ddi-pill"},"\u2726 "+i("autoMode")))),e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},i("advanced")),e("p",{className:"ddi-empty-hint"},i("tasksHint"))),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},i("notifySection")),[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")]].map(([k,A])=>e("button",{key:k,type:"button",role:"switch","aria-checked":L[k]?"true":"false",className:"ddi-notify-row",onClick:()=>F(_=>({..._,[k]:!_[k]}))},e("span",{className:"ddi-notify-label"},A),e("span",{className:"ddi-switch-track"+(L[k]?" ddi-switch-on":"")},e("span",{className:"ddi-switch-knob"})))),e("p",{className:"ddi-empty-hint"},i("notifyHint"))),C?e("div",{className:"ddi-action-error",role:"alert"},C):null,e("div",{className:"ddi-modal-actions"},e("button",{className:"ddi-btn",type:"button",onClick:a,disabled:E},i("cancel")),e("button",{className:"ddi-btn ddi-btn-primary",type:"button",onClick:j,disabled:E},i(E?"creating":"create")))))}function yi({template:t,onBack:a,onAdded:d}){const s=B[U()].categories||{},r=()=>Object.keys(s).includes(t.category)?t.category:t.cadence||"daily",[n,u]=p.useState(t.title||""),[c,v]=p.useState(t.summary||t.description||""),[h,b]=p.useState(r()),[N,l]=p.useState(t.cadence||"daily"),[x,m]=p.useState(t.time||"08:00"),[y,w]=p.useState(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),[T,z]=p.useState(t.dayOfMonth==="last"?"last":Number(t.dayOfMonth)>=1?Number(t.dayOfMonth):1),[L,F]=p.useState(t.instruction||t.summary||""),[E,M]=p.useState(""),[C,D]=p.useState(""),[I,Y]=p.useState("dsh-dti-intel"),j=V("/workspaces",0),q=V("/modes",0),[k,A]=p.useState(!1),[_,o]=p.useState(""),[S,R]=p.useState({inApp:!0,onFailure:!0,onSuccess:!0}),[P,X]=p.useState("overview");p.useEffect(()=>{u(t.title||""),v(t.summary||t.description||""),b(r()),l(t.cadence||"daily"),m(t.time||"08:00"),w(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),z(t.dayOfMonth==="last"?"last":Number(t.dayOfMonth)>=1?Number(t.dayOfMonth):1),F(t.instruction||t.summary||""),M(""),D(""),Y("dsh-dti-intel"),R({inApp:!0,onFailure:!0,onSuccess:!0}),A(!1),o("")},[t]);const K=j.data&&Array.isArray(j.data.workspaces)?j.data.workspaces:[],ee=q.data&&Array.isArray(q.data.modes)?q.data.modes:[],re=K.slice();E&&!re.some(g=>String(g.id)===String(E))&&re.push({id:E,title:C||E,path:""});const be=ee.slice(),ve=ee.find(g=>String(g.id)===String(I)),Fe=I?Je(I,ve&&(ve.title||ve.id)):i("autoMode"),et=j.data?String(j.data.defaultWorkspace||""):"",le=E||et,ye=K.find(g=>String(g.id)===String(le)),Ee=le?C||ye&&(ye.title||ye.path)||le:i("followDefault");I&&!be.some(g=>String(g.id)===String(I))&&be.push({id:I,title:I}),p.useEffect(()=>{const g=j.data;if(!g)return;const H=String(g.defaultWorkspace||"");if(!H||E)return;const W=(Array.isArray(g.workspaces)?g.workspaces:[]).find(de=>String(de.id)===H);M(H),D(W?W.title||W.path||H:"")},[j.data,E]),p.useEffect(()=>{const g=q.data&&Array.isArray(q.data.modes)?q.data.modes:[];if(g.length===0||g.some(W=>String(W.id)===String(I)))return;const H=g.find(W=>String(W.title||W.name||"")==="DTi \u60C5\u62A5\u7AD9");H&&Y(String(H.id))},[q.data,I]);const tt=g=>w(H=>H.includes(g)?H.length===1?H:H.filter(W=>W!==g):[...H,g].sort((W,de)=>W-de)),Ie=async()=>{if(!n.trim()){o(i("titleRequired"));return}if(!L.trim()){o(i("instructionRequired"));return}A(!0),o("");try{await Z("/task/from-template",{templateId:t.id,title:n.trim(),description:c.trim(),instruction:L.trim(),category:h,workspace:E,workspaceTitle:C,mode:I,notifications:S,trigger:{cadence:N,time:x,timeZone:t.timeZone||"Asia/Shanghai",...N==="weekly"?{weekdays:y}:{},...N==="monthly"?{dayOfMonth:T}:{}}}),d&&d(),a&&a()}catch(g){o(g.message||String(g))}finally{A(!1)}},te=(g,H)=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},g),H),we=e("select",{className:"ddi-select ddi-select-block",value:E,onChange:g=>{const H=re.find(W=>String(W.id)===g.target.value);M(g.target.value),D(H?.title||"")}},e("option",{value:""},i("followDefault")),re.map(g=>e("option",{key:String(g.id),value:String(g.id)},g.title||g.path||String(g.id)))),ce=e("select",{className:"ddi-select ddi-select-block",value:I,onChange:g=>Y(g.target.value)},be.map(g=>e("option",{key:String(g.id),value:String(g.id)},g.title||String(g.id)))),ke=s[t.category]||t.category||"\u2014",ne=e(Rt,{stats:[{label:i("status"),value:i("notAdded"),hint:t.builtin?i("builtin"):i("manual"),size:"sm"},{label:i("nextRun"),value:i("noRunHint"),hint:i("noAutoRun"),size:"sm"},{label:i("lastResult"),value:i("notRunYet"),hint:i("resultAfterRun"),size:"sm"},{label:i("schedule"),value:Ct({kind:t.cadence||(t.timing?t.timing.kind:"daily"),weekdays:t.weekdays}),hint:[t.time,t.timeZone].filter(Boolean).join(" \xB7 "),size:"sm"}],runs:[],runsLabel:i("recentRuns",{count:3}),emptyRunsLabel:i("noRunRecord"),onOpenRuns:null,exec:[{label:i("runMode"),value:Fe},{label:i("workspace"),value:Ee},{label:i("category"),value:ke}],tech:[{label:i("templateId"),value:t.id},{label:i("origin"),value:t.builtin?i("originBuiltin"):i("originCustom")},{label:i("versionLabel"),value:t.version?String(t.version):""},{label:i("createdAtLabel"),value:""},{label:i("updatedAtLabel"),value:""}]}),it=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("taskTitle")),e("input",{className:"ddi-input",value:n,maxLength:120,onChange:g=>u(g.target.value)}),t.builtin?e("span",{className:"ddi-field-note"},i("builtinNote")):null),at=te(i("categoryField"),e("select",{className:"ddi-select ddi-select-block",value:h,onChange:g=>b(g.target.value)},Object.keys(s).map(g=>e("option",{key:g,value:g},s[g])))),dt=te(i("descriptionField"),e("input",{className:"ddi-input",value:c,maxLength:100,placeholder:i("descriptionPlaceholder"),onChange:g=>v(g.target.value)})),st=e("label",{className:"ddi-field ddi-field-grow"},e("span",{className:"ddi-field-label"},i("instructionField")),e("textarea",{className:"ddi-textarea",rows:9,value:L,maxLength:1e3,placeholder:i("instructionPlaceholder"),onChange:g=>F(g.target.value)})),rt=e("div",{className:"ddi-field-row"},te(i("workspace"),we),te(i("mode"),ce)),Q=e("div",{className:"ddi-form-card"},e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("trigger")),e("div",{className:"ddi-trigger-cols"},te(i("freqLabel"),e("select",{className:"ddi-select",value:N,onChange:g=>l(g.target.value)},e("option",{value:"daily"},i("freqDaily")),e("option",{value:"weekly"},i("freqWeekly")),e("option",{value:"monthly"},i("freqMonthly")))),te(i("timeLabel"),e("input",{className:"ddi-input ddi-input-time",type:"time",value:x,onChange:g=>m(g.target.value)})),te(i("timeZone"),e("span",{className:"ddi-static ddi-static-control"},t.timeZone||"Asia/Shanghai")))),N==="weekly"?e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("weekdays")),e("div",{className:"ddi-days"},ze.map(g=>e("button",{key:g.value,type:"button",className:"ddi-day"+(y.includes(g.value)?" ddi-day-on":""),onClick:()=>tt(g.value)},g.label)))):null,N==="monthly"?e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},i("dayOfMonth")),e("select",{className:"ddi-select",value:String(T),onChange:g=>z(g.target.value==="last"?"last":Number(g.target.value))},Xe().map(g=>e("option",{key:g.value,value:g.value},g.label)))):null),nt=e("div",{className:"ddi-form"},e("div",{className:"ddi-form-grid"},e("div",{className:"ddi-form-headrow"},it,at),e("div",{className:"ddi-form-span"},dt),e("div",{className:"ddi-form-split"},st,e("div",{className:"ddi-form-side"},rt,Q)),e("div",{className:"ddi-form-span"},e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},i("advanced")),e("p",{className:"ddi-empty-hint"},i("templateLimitsNote"))))),e("div",{className:"ddi-form-section"},e("div",{className:"ddi-section-label"},i("notifySection")),[["inApp",i("notifyInApp")],["onFailure",i("notifyOnFailure")],["onSuccess",i("notifyOnSuccess")]].map(([g,H])=>e("button",{key:g,type:"button",role:"switch","aria-checked":S[g]?"true":"false",className:"ddi-notify-row",onClick:()=>R(W=>({...W,[g]:!W[g]}))},e("span",{className:"ddi-notify-label"},H),e("span",{className:"ddi-switch-track"+(S[g]?" ddi-switch-on":"")},e("span",{className:"ddi-switch-knob"})))),e("p",{className:"ddi-empty-hint"},i("notifyHint")))),ot=e("div",{className:"ddi-detail-head"},e("div",{className:"ddi-detail-titlerow"},e("div",{className:"ddi-detail-identity"},e(oe,{category:r(),size:"lg"}),e("div",{className:"ddi-detail-heading"},e("div",{className:"ddi-detail-namerow"},e("h2",{className:"ddi-detail-title"},t.title||t.id),e("span",{className:"ddi-pill"},t.builtin?i("builtin"):i("manual"))),e("div",{className:"ddi-detail-sub"},t.summary||""))),e("div",{className:"ddi-row-gap"},e("button",{className:"ddi-btn ddi-btn-primary",type:"button",disabled:k,onClick:Ie},k?"\u2026":"+ "+i("addTemplate"))))),lt=[{value:"overview",label:i("overview")},{value:"config",label:i("config")}];return e("div",{className:"ddi-detail"},e("div",null,e("button",{className:"ddi-btn",type:"button",onClick:a},"\u2190 "+i("back"))),ot,e(He,{id:"ddi-template-panes",value:P,options:lt,label:i("overview"),disabled:!1,className:"ddi-segmented",onChange:X}),P==="config"?nt:ne,_?e("div",{className:"ddi-action-error",role:"alert"},_):null)}function wi({version:t,onRefresh:a,onOpen:d}){const s=V("/templates",t);if(s.status==="error"&&!s.data)return null;const r=s.data&&Array.isArray(s.data.templates)?s.data.templates:[];return e("div",{className:"ddi-tpl-section"},e("div",{className:"ddi-section-label"},i("sectionTemplates")),r.length===0?e("div",{className:"ddi-empty-hint"},s.data?.total>0?i("allTemplatesAdded"):i("noTemplatesHint")):e("div",{className:"ddi-tpl-grid"},r.map(n=>e("div",{key:n.id,className:"ddi-tpl-card"},e("button",{className:"ddi-tpl-main",type:"button",onClick:()=>d&&d(n),"aria-label":n.title},e("div",{className:"ddi-tpl-head"},e(oe,{category:n.category||n.cadence||"daily",size:"sm"}),e("span",{className:"ddi-tpl-title"},n.title),n.category?e("span",{className:"ddi-pill"},n.category):null),e("div",{className:"ddi-tpl-summary"},n.summary||"\u2014")),e("div",{className:"ddi-tpl-foot"},e("span",{className:"ddi-card-meta"},[n.builtin?i("builtin"):i("manual"),n.trigger].filter(Boolean).join(" \xB7 ")),e("button",{className:"ddi-btn ddi-btn-primary ddi-btn-sm",type:"button",disabled:!n.timing,onClick:()=>d&&d(n)},"+ "+i("addTemplate")))))))}function Ft(t){_t();const a=t&&typeof t.openSession=="function"?t.openSession:null,[d,s]=p.useState("board"),[r,n]=p.useState(0),[u,c]=p.useState(""),[v,h]=p.useState(""),[b,N]=p.useState(!1),l=[{value:"board",label:i("viewBoard")},{value:"tasks",label:i("viewTasks")},{value:"runs",label:i("viewRuns")}],[x,m]=ni("ddi.rail.collapsed",!1),[y,w]=p.useState("0"),T=V("/reports?days="+(y||"0")+"&offset=0&limit=20",r),z=p.useRef(0);z.current||(z.current=fe());const L=p.useRef(!1);p.useEffect(()=>{const A=fe(),_=Ze||Ye;typeof window<"u"&&(window.__DDI_LAST_TIMING__={clickToMountMs:Math.max(0,A-_),mountToBoardMs:null,at:new Date().toISOString()})},[]),p.useEffect(()=>{if(L.current||!T.data)return;L.current=!0;const A=fe(),_=typeof window<"u"&&window.__DDI_LAST_TIMING__?window.__DDI_LAST_TIMING__:{};typeof window<"u"&&(window.__DDI_LAST_TIMING__={clickToMountMs:typeof _.clickToMountMs=="number"?_.clickToMountMs:Math.max(0,z.current-(Ze||Ye)),mountToBoardMs:Math.max(0,A-z.current),at:new Date().toISOString()})},[T.data]);const F=()=>e("div",{id:"ddi-anchor-heatmap",className:"ddi-heat-full"},e(ai,{version:r})),E=d==="board"&&!u&&!T.data&&(T.status==="loading"||T.status==="revalidating");let M;d==="board"?M=u?e(ti,{date:u,onBack:()=>c("")}):E?e(Ut):e(ri,{version:r,days:y,onOpenReport:c,onGotoTasks:()=>s("tasks")}):d==="tasks"?M=e(Dt,{version:r,onRefresh:()=>n(A=>A+1),onOpenSession:a}):M=e(bi,{version:r,heatmap:F(),pickedDay:v,onOpenSession:a});const C=d==="board"&&!u,D=C?e(si,{version:r,days:y,onGotoTasks:()=>s("tasks")}):null,I=C?e("div",{className:"ddi-filter-row ddi-board-filter"},e("button",{type:"button",className:"ddi-filter"+(y==="7"?" ddi-filter-on":""),onClick:()=>w("7")},i("days7")),e("button",{type:"button",className:"ddi-filter"+(y==="30"?" ddi-filter-on":""),onClick:()=>w("30")},i("days30")),e("button",{type:"button",className:"ddi-filter"+(y==="0"?" ddi-filter-on":""),onClick:()=>w("0")},i("daysAll")),e("button",{type:"button",className:"ddi-btn ddi-btn-sm ddi-force-refresh",onClick:Bt},i("forceRefresh"))):null,Y=C?e("div",{className:"ddi-board-head"},I,D):null,j=C?e("div",{className:"ddi-split"},e("div",{className:"ddi-split-main"},M),e("div",{className:"ddi-split-rail"},e(oi,{version:r,collapsed:x,onToggle:()=>m(!x),onGotoTasks:()=>s("tasks"),onGotoRuns:()=>s("runs")}))):M,q=E?M:j,k=()=>N(!0);return e("div",{className:"ddi-page ddi-root"},e("div",{className:"ddi-page-head"},e("div",{className:"ddi-page-titles"},e("h1",{className:"ddi-page-title"},i("title")),e("div",{className:"ddi-page-sub"},i("subtitle"))),e("div",{className:"ddi-page-nav"},e(He,{id:"ddi-page-tabs",value:d,options:l,label:i("title"),disabled:!1,className:"ddi-segmented",onChange:A=>{vt(),s(A),c(""),h("")}})),e("div",{className:"ddi-page-actions"},e("button",{className:"ddi-btn ddi-btn-primary",type:"button",onClick:k},"+ "+i("newTask")))),e("div",{className:"ddi-page-scroll"},e(Wt,{version:r,onRetry:()=>n(A=>A+1)}),E?null:Y,q),e(vi,{open:b,onClose:()=>N(!1),onCreated:()=>{N(!1),s("tasks"),n(A=>A+1)}}))}const ki="ddi.page";function Ni(t){const a=()=>{try{t.locale.register(ki,{zh:B.zh,en:B.en})}catch{}},d=s=>{const r=String(s?.active||"");Se=r==="zh"||r==="en"?r:null};try{a(),d(t.locale.getSnapshot()),t.on("locale/change",d)}catch{}}function Si(t){Ni(t),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:je,order:30,label:()=>i("panel")},xt)),t.slots.inject("main",()=>t.slots.register({name:"main",key:je,inject:()=>({openSession:a=>{try{const d=t.get?.("uiWorkspace");if(d&&typeof d.openSession=="function")return d.openSession(String(a)),!0}catch{}return!1}})},Ft));try{typeof requestIdleCallback=="function"?requestIdleCallback(Me,{timeout:4e3}):typeof setTimeout=="function"&&setTimeout(Me,2e3)}catch{try{typeof setTimeout=="function"&&setTimeout(Me,2e3)}catch{}}}return $.name="ddi-daily-page",$.apply=Si,$.inject=["slots","locale"],$.DdiDailyPage=Ft,$.TaskDetail=Mt,$.TasksView=Dt,$.TaskConfigForm=At,$.DdiPanelIcon=xt,$.PANEL_ID=je,$.PAGE_ROUTE=Ne,$.__lazyTest__={readSnapshot:Ue,writeSnapshot:yt,snapshotKey:Ce,SNAPSHOT_KEY:We,SNAPSHOT_VERSION:Be,SNAPSHOT_TTL_MS:bt,SNAPSHOT_MAX_BYTES:Ge,clearPageCache:wt,getPageCache:se,startWarm:Me,markTabClick:vt},ht.exports}});})();
