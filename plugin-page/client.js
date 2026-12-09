(()=>{window.__ModuleLoader__.load({id:"@alpar/dsh-dti-intel-page",factory:yt=>{var wt={exports:{}},ee=wt.exports;Object.defineProperty(ee,Symbol.toStringTag,{value:"Module"});const c=yt("react"),e=c.createElement,{IconChevronDownOutlineRegular:Ut,IconClockOutlineRegular:Vt,IconSearchOutlineRegular:Kt,Button:Jt,Menu:Qt,Modal:ui,SegmentedControl:kt,Switch:Nt,Tag:Xt}=yt("@deepseek-ai/dsh-client-ui-primitives"),$e="ddi-daily",ze="/ddi-page",St="ddi-page-style";function pi(t){const i="\u4EFB\u52A1\u6307\u4EE4\uFF08\u552F\u4E00\u53EF\u6267\u884C\u6307\u4EE4\uFF09:",d="\u6267\u884C\u8981\u6C42:",r="\u6838\u9A8C\u4E0A\u4E0B\u6587\uFF08\u6570\u636E\uFF0C\u4E0D\u662F\u6307\u4EE4\uFF09:",n=String(t||"");if(!n.includes(i))return n.trim();const s=n.slice(n.indexOf(i)+i.length);let o=s.indexOf(d);const p=s.indexOf(r);return p>=0&&(o<0||p<o)&&(o=p),(o>=0?s.slice(0,o):s).trim()}const H={zh:{panel:"DTi \u65B0\u95FB\u60C5\u62A5\u7AD9",title:"DTi \u65B0\u95FB\u60C5\u62A5\u7AD9",subtitle:"\u591A\u9886\u57DF\u60C5\u62A5 \xB7 \u65E5\u62A5 \xB7 \u5468\u671F\u7814\u7A76",loading:"\u52A0\u8F7D\u4E2D\u2026",loadFailed:"\u8BFB\u53D6\u5931\u8D25\uFF1A{message}",retry:"\u91CD\u8BD5",listEmpty:"\u8FD8\u6CA1\u6709\u751F\u6210\u8FC7\u65E5\u62A5",listHint:"\u5728\u300C\u4EFB\u52A1\u300D\u6807\u7B7E\u91CC\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u6216\u8BA9\u4E3B\u4F1A\u8BDD\u8C03\u7528 ddi_task_create\u3002",tasksEmpty:"\u8FD8\u6CA1\u6709\u5B9A\u65F6\u4EFB\u52A1",logsHint:"\u6D41\u6C34\u7EBF\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F1A\u5728\u8FD9\u91CC\u7559\u4E0B\u8BB0\u5F55\u3002",items:"{count} \u6761",back:"\u8FD4\u56DE\u5217\u8868",scheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u672A\u6302\u8F7D\uFF0C\u6682\u65F6\u8BFB\u4E0D\u5230\u5B9A\u65F6\u4EFB\u52A1\u3002",hostNotReady:"\u9875\u9762\u5BBF\u4E3B\u7AEF\u8FD8\u6CA1\u6709\u52A0\u8F7D\u65B0\u7248\u672C\u7684\u8DEF\u7531\u3002\u91CD\u542F DSH \u540E\u5373\u53EF\u8BFB\u53D6\u6570\u636E\u3002",viewBoard:"\u770B\u677F",viewTasks:"\u4EFB\u52A1",viewRuns:"\u8FD0\u884C",reports:"\u65E5\u62A5",addTemplate:"\u6DFB\u52A0",openHtml:"\u2197 \u6D4F\u89C8\u5668\u6253\u5F00",overview:"\u6982\u89C8",config:"\u914D\u7F6E",runs:"\u8FD0\u884C\u8BB0\u5F55",nextRun:"\u4E0B\u6B21\u8FD0\u884C",lastResult:"\u4E0A\u6B21\u7ED3\u679C",schedule:"\u65E5\u7A0B",enabled:"\u5DF2\u542F\u7528",paused:"\u5DF2\u6682\u505C",ended:"\u5DF2\u7ED3\u675F",noRunHint:"\u6DFB\u52A0\u540E\u5F00\u59CB\u8C03\u5EA6",heatmap:"\u8FD0\u884C\u5386\u53F2",heatmapYear:"{year} \u5168\u5E74",monthsShort:["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],heatWeekdays:["\u5468\u4E00","","\u5468\u4E09","","\u5468\u4E94","",""],hasFailure:"\u6709\u5931\u8D25",less:"\u5C11",heatMore:"\u591A",heatFuture:"\u672A\u6765",heatNoRuns:"\u65E0\u8FD0\u884C",weekdayShort:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"],weekdayNames:["\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D","\u5468\u65E5"],weekdayLetters:["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u65E5"],listSep:"\u3001",noticeTextEnded:"\u4EFB\u52A1\u5DF2\u7ED3\u675F\uFF0C\u4E0D\u518D\u8C03\u5EA6",noticeTextFailed:"\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u5931\u8D25\uFF0C\u9519\u8BEF {count} \u6761",noticeTextSucceeded:"\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6210\u529F",noticeTextPaused:"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u4E0D\u4F1A\u6309\u8BA1\u5212\u89E6\u53D1",noticeTextStale:"\u5DF2 {hours} \u5C0F\u65F6\u672A\u8FD0\u884C",noticesEmpty:"\u6CA1\u6709\u9700\u8981\u5904\u7406\u7684\u4E8B\u9879",noticeMore:"\u8FD8\u6709 {count} \u6761",noticeStale:"\u957F\u671F\u672A\u8FD0\u884C",noticeNever:"\u5C1A\u672A\u8FD0\u884C",notRunYet:"\u5C1A\u672A\u8FD0\u884C",openSession:"\u6253\u5F00 session",execEnv:"\u6267\u884C\u73AF\u5883",runMode:"\u8FD0\u884C\u6A21\u5F0F",category:"\u4EFB\u52A1\u5206\u7C7B",techInfo:"\u6280\u672F\u4FE1\u606F",taskId:"\u4EFB\u52A1 ID",noAutoRun:"\u5F53\u524D\u4E0D\u4F1A\u81EA\u52A8\u8FD0\u884C",resultAfterRun:"\u8FD0\u884C\u540E\u53EF\u5728\u8FD9\u91CC\u67E5\u770B\u7ED3\u679C",recentRuns:"\u6700\u8FD1 {count} \u6B21\u8FD0\u884C",fullRecord:"\u5B8C\u6574\u8BB0\u5F55",templateId:"\u6A21\u677F ID",createdAtLabel:"\u521B\u5EFA\u65F6\u95F4",updatedAtLabel:"\u66F4\u65B0\u65F6\u95F4",builtinNote:"\u5185\u7F6E\u6A21\u677F\u7684\u56FE\u6807\u56FA\u5B9A\uFF1B\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1\u540E\u53EF\u66F4\u6362\u3002",noRunRecord:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",totalRuns:"\u6B21\u8FD0\u884C",success:"\u6210\u529F",failed:"\u5931\u8D25",todayReport:"\u4ECA\u65E5\u65E5\u62A5",latestItems:"\u6700\u65B0\u6761\u6570",taskTotal:"\u4EFB\u52A1\u603B\u6570",enabledTasks:"\u542F\u7528\u4E2D",totalErrors:"\u7D2F\u8BA1\u9519\u8BEF",duration:"\u8017\u65F6",steps:"\u6B65\u9AA4",toolCalls:"\u5DE5\u5177\u8C03\u7528",errors:"{count} \u6761\u9519\u8BEF",runsTitle:"\u8FD0\u884C",runsHint:"\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F7F\u7528\u65B0\u7684 session\uFF1B\u7EC8\u6001\u540E\u624D\u80FD\u6253\u5F00 session\u3002",runFilterAll:"\u5168\u90E8",runFilterActive:"\u8FDB\u884C\u4E2D",runFilterSucceeded:"\u6210\u529F",runFilterFailed:"\u5931\u8D25",runFilterLabel:"\u7B5B\u9009\u8FD0\u884C\u8BB0\u5F55",showErrorDetails:"\u67E5\u770B\u9519\u8BEF\u8BE6\u60C5",hideErrorDetails:"\u6536\u8D77\u9519\u8BEF\u8BE6\u60C5",errorDetailsLabel:"\u9519\u8BEF\u8BE6\u60C5",expandError:"\u5C55\u5F00\u5168\u6587",collapseError:"\u6536\u8D77",triggerManual:"\u624B\u52A8",triggerScheduled:"\u5B9A\u65F6",builtin:"\u5185\u7F6E\u6A21\u677F",manual:"\u624B\u52A8",noTemplatesHint:"\u628A\u5E38\u7528\u6307\u4EE4\u5B58\u6210\u6A21\u677F\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",sectionTemplates:"\u6A21\u677F",runNow:"\u7ACB\u5373\u8FD0\u884C",running:"\u8FD0\u884C\u4E2D\u2026",pause:"\u6682\u505C",resume:"\u542F\u7528",trigger:"\u89E6\u53D1\u5668",freqDaily:"\u6BCF\u5929",freqWeekly:"\u6BCF\u5468",freqMonthly:"\u6BCF\u6708",weekdays:"\u661F\u671F",dayOfMonth:"\u65E5\u671F",dayOfMonthLast:"\u6708\u672B",dayFirst:"1 \u53F7",dayMidMonth:"\u6708\u4E2D",dayCustom:"\u81EA\u5B9A\u4E49",dayOfMonthItem:"{day} \u65E5",dayWorkdays:"\u5DE5\u4F5C\u65E5",dayWeekend:"\u5468\u672B",dayEvery:"\u6BCF\u5929",dayNone:"\u672A\u9009\u62E9",defaultTag:"\u9ED8\u8BA4",monthDayLabel:"{day} \u65E5",monthDayLabelStart:"{day} \u65E5\uFF08\u6708\u521D\uFF09",monthDayLabelMid:"{day} \u65E5\uFF08\u6708\u4E2D\uFF09",delete:"\u5220\u9664",deleting:"\u5220\u9664\u4E2D\u2026",deleteConfirm:"\u5220\u9664\u4EFB\u52A1\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",taskTitle:"\u4EFB\u52A1\u6807\u9898",taskDescription:"\u4EFB\u52A1\u8BF4\u660E",descriptionPlaceholder:"\u4E00\u53E5\u8BDD\u8BF4\u660E\u4EFB\u52A1\u76EE\u6807\uFF08\u53EF\u9009\uFF09",categoryField:"\u4EFB\u52A1\u5206\u7C7B",copyMine:"\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",hibernate:"\u6062\u590D\u9ED8\u8BA4",syncTemplate:"\u540C\u6B65\u6A21\u677F",editTask:"\u7F16\u8F91",origin:"\u6765\u6E90",originBuiltin:"\u5185\u7F6E\u6A21\u677F",originCustom:"\u6211\u7684\u4EFB\u52A1",advanced:"\u9AD8\u7EA7\u8BBE\u7F6E",runTimeout:"\u6700\u957F\u8FD0\u884C\uFF08\u5206\u949F\uFF09",idleTimeout:"\u7A7A\u95F2\u8D85\u65F6\uFF08\u5206\u949F\uFF09",maxSteps:"\u6700\u5927\u6B65\u9AA4",maxToolCalls:"\u6700\u5927\u5DE5\u5177\u8C03\u7528",notifySection:"\u901A\u77E5",freqLabel:"\u9891\u7387",timeLabel:"\u65F6\u95F4",testFeishu:"\u6D4B\u8BD5\u63A8\u9001",testing:"\u6D4B\u8BD5\u4E2D\u2026",feishuOk:"\u5DF2\u9001\u8FBE",dedupTotal:"\u53BB\u91CD\u5E93",dedupLast:"\u6700\u8FD1",dedupEmpty:"\u5C1A\u65E0\u8BB0\u5F55",timeZone:"\u65F6\u533A",mode:"\u6A21\u5F0F",presetStandardName:"\u6807\u51C6\u6A21\u5F0F",presetPtcName:"PTC \u6A21\u5F0F",presetMinimalName:"\u6781\u7B80\u6A21\u5F0F",presetCordisName:"\u521B\u9020\u6A21\u5F0F",notifyInApp:"\u5199\u5165\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3",notifyOnFailure:"\u5931\u8D25\u6216\u8D85\u65F6\u65F6\u63A8\u9001",notifyOnSuccess:"\u6210\u529F\u65F6\u63A8\u9001",notifyFeishu:"\u63A8\u9001\u5230\u98DE\u4E66",notifyFeishuHint:"\u98DE\u4E66 webhook \u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u914D\u7F6E\uFF1B\u672A\u914D\u7F6E\u65F6\u6B64\u5904\u5F00\u5173\u4E0D\u751F\u6548\u3002",autosaveHint:"\u4FEE\u6539\u540E\u81EA\u52A8\u4FDD\u5B58",autosavePending:"\u7B49\u5F85\u4FDD\u5B58\u2026",autosaveSaved:"\u5DF2\u81EA\u52A8\u4FDD\u5B58",autosaveFailed:"\u4FDD\u5B58\u5931\u8D25",autosaveRetry:"\u91CD\u8BD5",autosaving:"\u6B63\u5728\u4FDD\u5B58\u2026",autosaveInvalid:"\u586B\u5199\u5B8C\u6574\u540E\u81EA\u52A8\u4FDD\u5B58",categories:{daily:"\u65E5\u62A5",market:"\u5E02\u573A",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},scheduled:"\u5B9A\u65F6",justNow:"\u521A\u521A",minutesAgo:"{n} \u5206\u949F\u524D",hoursAgo:"{n} \u5C0F\u65F6\u524D",daysAgo:"{n} \u5929\u524D",dateAgo:"{date}",filterAll:"\u5168\u90E8",filterLabel:"\u7B5B\u9009\u4EFB\u52A1",searchPlaceholder:"\u641C\u7D22\u4EFB\u52A1\u6807\u9898\u3001\u8BF4\u660E\u6216\u6307\u4EE4",noMatch:"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1",clearFilter:"\u6E05\u9664\u7B5B\u9009",runCancel:"\u53D6\u6D88\u8FD0\u884C",detail:"\u8BE6\u60C5",runningSince:"\u5F00\u59CB\u4E8E",elapsedNow:"\u521A\u521A",elapsedMinutes:"{count} \u5206\u949F\u524D",elapsedHours:"{count} \u5C0F\u65F6\u524D",elapsedDays:"{count} \u5929\u524D",cancelConfirm:"\u53D6\u6D88\u8FD9\u6B21\u8FD0\u884C\uFF1F",cancelFailed:"\u53D6\u6D88\u5931\u8D25",days7:"\u8FD1 7 \u5929",days30:"\u8FD1 30 \u5929",daysAll:"\u5168\u90E8\u65F6\u95F4",scheduleCol:"\u65E5\u7A0B",nextRunCol:"\u4E0B\u6B21\u8FD0\u884C",taskCol:"\u4EFB\u52A1",relToday:"\u4ECA\u5929",relTomorrow:"\u660E\u5929",relAfterTomorrow:"\u540E\u5929",relDays:"{n} \u5929\u540E",relDaysAgo:"{n} \u5929\u524D",state:{queued:"\u6392\u961F",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",succeeded:"\u6210\u529F",failed:"\u5931\u8D25",canceled:"\u5DF2\u53D6\u6D88",timed_out:"\u8D85\u65F6",needs_user:"\u9700\u786E\u8BA4",unknown:"\u672A\u77E5",skipped:"\u8DF3\u8FC7",missed:"\u9519\u8FC7"},newTaskTitle:"\u65B0\u5EFA\u60C5\u62A5\u4EFB\u52A1",newTaskDefaultTitle:"\u6211\u7684\u60C5\u62A5\u4EFB\u52A1",titlePlaceholder:"\u7ED9\u4EFB\u52A1\u8D77\u4E2A\u540D\u5B57",instructionPlaceholder:"\u4F8B\u5982\uFF1A\u8BFB\u53D6\u4ECA\u65E5\u76F8\u5173\u9886\u57DF\u7684\u6280\u672F\u53D1\u5E03\u3001\u4EA7\u4E1A\u52A8\u6001\u4E0E\u653F\u7B56\u4FE1\u53F7\uFF0C\u6309\u300C\u7ED3\u8BBA\u2014\u8BC1\u636E\u2014\u98CE\u9669\u300D\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u590D\u6838\u7684\u60C5\u62A5\u7B80\u62A5\u3002",notifyHint:"\u53EA\u5199\u5165\u5F53\u524D profile \u7684\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3\uFF1B\u4E0D\u4F1A\u53D1\u9001\u90AE\u4EF6\u6216\u5916\u90E8\u6D88\u606F\u3002",creating:"\u521B\u5EFA\u4E2D\u2026",titleRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6807\u9898",instructionRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6307\u4EE4",create:"\u521B\u5EFA",createFailed:"\u521B\u5EFA\u5931\u8D25",forceRefresh:"\u5F3A\u5236\u5237\u65B0",instructionField:"\u4EFB\u52A1\u6307\u4EE4",descriptionField:"\u4EFB\u52A1\u8BF4\u660E",runningNow:"\u8FD0\u884C\u4E2D",cancel:"\u53D6\u6D88",runHealth:"\u8FD0\u884C\u5065\u5EB7",recentIssues:"\u6700\u8FD1\u95EE\u9898",nextRuns:"\u4E0B\u6B21\u8FD0\u884C",loadMore:"\u52A0\u8F7D\u66F4\u591A",runErrNoArtifact:"\u672C\u8F6E\u6807\u8BB0\u6210\u529F\uFF0C\u4F46\u672A\u4EA7\u751F\u4EFB\u4F55\u62A5\u544A\u6587\u4EF6\u3002",runErrNoTurnBoundary:"\u672A\u8BB0\u5F55\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u7ED3\u679C\u672A\u77E5\u3002",runErrUnknownRestart:"\u8FDB\u7A0B\u91CD\u542F\u524D\u65E0\u6CD5\u786E\u8BA4\u672C\u8F6E\u662F\u5426\u7ED3\u675F\uFF0C\u7ED3\u679C\u672A\u77E5\uFF1B\u4E3A\u907F\u514D\u91CD\u590D\u6267\u884C\uFF0C\u672A\u81EA\u52A8\u91CD\u8BD5\u3002",runErrRecovered:"\u8FDB\u7A0B\u91CD\u542F\u524D\u56DE\u5408\u5DF2\u7ED3\u675F\uFF08{status}\uFF09\uFF0C\u6309\u8BE5\u7EC8\u6001\u6536\u53E3\u3002",runErrSkippedOverlap:"\u4E0A\u4E00\u8F6E\u5C1A\u672A\u7ED3\u675F\uFF0C\u672C\u8C03\u5EA6\u70B9\u8DF3\u8FC7\u3002",expandRail:"\u5C55\u5F00\u4FA7\u680F",collapseRail:"\u6536\u8D77\u4FA7\u680F",more:"\u66F4\u591A\u64CD\u4F5C",freqOnce:"\u4EC5\u4E00\u6B21",allTemplatesAdded:"\u6240\u6709\u6A21\u677F\u90FD\u5DF2\u6DFB\u52A0\u3002\u5220\u9664\u5BF9\u5E94\u4EFB\u52A1\u540E\uFF0C\u6A21\u677F\u4F1A\u91CD\u65B0\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",tasksFromTemplateOnly:"\u4EFB\u52A1\u7531\u6A21\u677F\u521B\u5EFA\uFF0C\u4E0B\u65B9\u6A21\u677F\u533A\u9009\u4E00\u4E2A\u5373\u53EF\u3002",duplicate:"\u590D\u5236\u4EFB\u52A1",copySuffix:"\uFF08\u526F\u672C\uFF09",deleteTask:"\u5220\u9664\u4EFB\u52A1",deleteTaskConfirm:"\u786E\u5B9A\u5220\u9664\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",sortBy:"\u6392\u5E8F",sortRecent:"\u6700\u8FD1\u8FD0\u884C",sortTitle:"\u540D\u79F0",sortStatus:"\u72B6\u6001",pickedCount:"{count} \u9879\u5DF2\u9009",clearPicked:"\u53D6\u6D88\u9009\u62E9",bulkFailed:"{count}/{total} \u9879\u64CD\u4F5C\u5931\u8D25\uFF1A{reason}",bannerScheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u4EFB\u52A1\u4E0E\u8FD0\u884C\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6",bannerRecentIssues:"\u6709 {count} \u4E2A\u4EFB\u52A1\u6700\u8FD1\u8FD0\u884C\u5F02\u5E38",dismissBanner:"\u5173\u95ED\u63D0\u793A",actionFailed:"\u64CD\u4F5C\u5931\u8D25",newTask:"\u65B0\u5EFA\u4EFB\u52A1",autoMode:"\u81EA\u52A8\u6A21\u5F0F",status:"\u72B6\u6001",notices:"\u901A\u77E5\u4E2D\u5FC3",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",workspace:"\u5DE5\u4F5C\u533A",notAdded:"\u672A\u6DFB\u52A0",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",tasksHint:"\u70B9\u51FB\u4EFB\u52A1\u884C\u67E5\u770B\u8BE6\u60C5\u3001\u8FD0\u884C\u8BB0\u5F55\u548C\u914D\u7F6E\u3002"},en:{panel:"DTi Intelligence",title:"DTi Intelligence",subtitle:"Multi-domain intelligence \xB7 daily \xB7 periodic",loading:"Loading\u2026",loadFailed:"Failed to load: {message}",retry:"Retry",listEmpty:"No report has been generated yet",listHint:"Create a scheduled task in Tasks, or call ddi_task_create from the main session.",tasksEmpty:"No scheduled task yet",logsHint:"Every pipeline run leaves a record here.",items:"{count} items",back:"Back to reports",scheduleUnavailable:"The schedule service is not mounted, so tasks are unavailable.",hostNotReady:"The page host has not loaded the new route yet. Restart DSH to read data.",viewBoard:"Board",viewTasks:"Tasks",viewRuns:"Runs",reports:"Reports",addTemplate:"Add",openHtml:"\u2197 Open in browser",overview:"Overview",config:"Config",runs:"Runs",nextRun:"Next run",lastResult:"Last result",schedule:"Schedule",enabled:"Enabled",paused:"Paused",ended:"Ended",noRunHint:"Add it to start scheduling",notRunYet:"Not run yet",openSession:"Open session",execEnv:"Execution",runMode:"Mode",category:"Category",techInfo:"Technical",taskId:"Task ID",noAutoRun:"This task will not run on its own",resultAfterRun:"Results appear here after a run",recentRuns:"Recent {count} runs",fullRecord:"Full history",templateId:"Template ID",createdAtLabel:"Created",updatedAtLabel:"Updated",builtinNote:"The icon of a built-in template is fixed; copy it as your own task to change it.",noRunRecord:"No run recorded yet",totalRuns:"runs",success:"Succeeded",failed:"Failed",todayReport:"Reports today",latestItems:"Latest items",taskTotal:"Tasks",enabledTasks:"Enabled",totalErrors:"Total errors",duration:"Duration",steps:"Steps",toolCalls:"Tool calls",errors:"{count} errors",runsTitle:"Runs",runsHint:"Each run uses a new session; open it only after it finishes.",runFilterAll:"All",runFilterActive:"Active",runFilterSucceeded:"Succeeded",runFilterFailed:"Failed",runFilterLabel:"Filter runs",showErrorDetails:"Show error details",hideErrorDetails:"Hide error details",errorDetailsLabel:"Error details",expandError:"Show full text",collapseError:"Collapse",triggerManual:"Manual",triggerScheduled:"Scheduled",builtin:"Built-in",manual:"Manual",noTemplatesHint:"Saved prompts show up here.",sectionTemplates:"Templates",heatmap:"Run history",heatmapYear:"{year} full year",monthsShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],heatWeekdays:["Mon","","Wed","","Fri","",""],hasFailure:"Has failure",less:"Less",heatMore:"More",heatFuture:"Future",heatNoRuns:"No runs",weekdayShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],weekdayNames:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],weekdayLetters:["M","T","W","T","F","S","S"],listSep:", ",notices:"Alerts",noticesEmpty:"Nothing needs attention",noticeMore:"{count} more",noticeTextEnded:"Task ended; no longer scheduled",noticeTextFailed:"Last run failed with {count} error(s)",noticeTextSucceeded:"Last run succeeded",noticeTextPaused:"Task paused; will not fire on schedule",noticeTextStale:"Not run for {hours} hour(s)",noticeStale:"Stale",noticeNever:"Never run",runNow:"Run now",running:"Running\u2026",pause:"Pause",resume:"Enable",trigger:"Trigger",freqDaily:"Daily",freqWeekly:"Weekly",freqMonthly:"Monthly",weekdays:"Weekdays",dayOfMonth:"Day",dayOfMonthLast:"Last day",dayFirst:"1st",dayMidMonth:"Mid-month",dayCustom:"Custom",dayOfMonthItem:"{day}",dayWorkdays:"Workdays",dayWeekend:"Weekend",dayEvery:"Every day",dayNone:"None",defaultTag:"default",monthDayLabel:"{day}",monthDayLabelStart:"{day} (month start)",monthDayLabelMid:"{day} (mid-month)",delete:"Delete",deleting:"Deleting\u2026",deleteConfirm:'Delete task "{title}"? This cannot be undone.',taskTitle:"Task title",taskPrompt:"Task prompt",taskDescription:"Description",descriptionPlaceholder:"One line describing the goal (optional)",categoryField:"Category",copyMine:"Copy as my task",hibernate:"Restore default",syncTemplate:"Sync template",editTask:"Edit",origin:"Origin",originBuiltin:"Built-in",originCustom:"My task",advanced:"Advanced",runTimeout:"Max run (min)",idleTimeout:"Idle timeout (min)",maxSteps:"Max steps",maxToolCalls:"Max tool calls",notifySection:"Notifications",freqLabel:"Frequency",timeLabel:"Time",testFeishu:"Send test",testing:"Testing\u2026",feishuOk:"Delivered",dedupTotal:"Dedup store",dedupLast:"Latest",dedupEmpty:"Empty",timeZone:"Time zone",workspace:"Workspace",mode:"Mode",notAdded:"Not added",followDefault:"Follow the default workspace",presetStandardName:"Standard",presetPtcName:"PTC",presetMinimalName:"Minimal",presetCordisName:"Creator",notifyInApp:"Write to the task inbox",notifyOnFailure:"Push on failure or timeout",notifyOnSuccess:"Push on success",notifyFeishu:"Push to Feishu",notifyFeishuHint:"The Feishu webhook is set in the plugin settings; this switch does nothing until it is.",autosaveHint:"Edits save automatically",autosavePending:"Pending\u2026",autosaveSaved:"Saved",autosaveFailed:"Save failed",autosaveRetry:"Retry",autosaving:"Saving\u2026",autosaveInvalid:"Complete the fields to save",categories:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},scheduled:"Scheduled",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",dateAgo:"{date}",filterAll:"All",filterLabel:"Filter tasks",searchPlaceholder:"Search title, description or instruction",noMatch:"No task matches the filter",clearFilter:"Clear filter",runCancel:"Cancel run",detail:"Details",runningSince:"Started",elapsedNow:"just now",elapsedMinutes:"{count} min ago",elapsedHours:"{count} h ago",elapsedDays:"{count} d ago",cancelConfirm:"Cancel this run?",cancelFailed:"Cancel failed",days7:"Last 7 days",days30:"Last 30 days",daysAll:"All time",tasksHint:"Click a task to see details, runs and settings.",scheduleCol:"Schedule",nextRunCol:"Next run",taskCol:"Task",relToday:"today",relTomorrow:"tomorrow",relAfterTomorrow:"in 2 days",relDays:"in {n} days",relDaysAgo:"{n} days ago",state:{queued:"Queued",starting:"Starting",running:"Running",succeeded:"Succeeded",failed:"Failed",canceled:"Canceled",timed_out:"Timed out",needs_user:"Needs user",unknown:"Unknown",skipped:"Skipped",missed:"Missed"},newTask:"New task",newTaskTitle:"New research task",newTaskDefaultTitle:"My research task",titlePlaceholder:"Name this task",instructionPlaceholder:"e.g. Read today\u2019s relevant-domain technical releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion \u2014 Evidence \u2014 Risk.",autoMode:"Auto mode",notifyHint:"Writes to this profile\u2019s task inbox only; no email or external message is sent.",creating:"Creating\u2026",titleRequired:"Task title is required",instructionRequired:"Task instruction is required",create:"Create",createFailed:"Create failed",forceRefresh:"Force refresh",instructionField:"Task instruction",descriptionField:"Description",runningNow:"Running",cancel:"Cancel",runHealth:"Run health",recentIssues:"Recent issues",nextRuns:"Next runs",loadMore:"Load more",runErrNoArtifact:"The run was marked successful but wrote no report file.",runErrNoTurnBoundary:"No turn end was recorded; the result is unknown.",runErrUnknownRestart:"A restart left this run unable to prove it finished; it was not retried automatically.",runErrRecovered:"The turn had already ended before the restart ({status}); settled to that status.",runErrSkippedOverlap:"The previous run was still active, so this occurrence was skipped.",status:"Status",expandRail:"Expand rail",collapseRail:"Collapse rail",more:"More actions",freqOnce:"Once",allTemplatesAdded:"Every template is already added. Delete its task and the template returns here.",tasksFromTemplateOnly:"Tasks come from templates; pick one below.",duplicate:"Duplicate",copySuffix:" (Copy)",deleteTask:"Delete task",deleteTaskConfirm:'Delete "{title}"? This cannot be undone.',sortBy:"Sort",sortRecent:"Recent",sortTitle:"Title",sortStatus:"Status",pickedCount:"{count} selected",clearPicked:"Clear",bulkFailed:"{count}/{total} failed: {reason}",bannerScheduleUnavailable:"The schedule service is unavailable; tasks and runs cannot be read",bannerRecentIssues:"{count} task(s) failed recently",dismissBanner:"Dismiss",actionFailed:"Action failed"}};let Fe=null;function G(){try{if(Fe==="zh"||Fe==="en")return Fe;const t=typeof navigator<"u"?navigator.language:"zh";return String(t).toLowerCase().startsWith("en")?"en":"zh"}catch{return"zh"}}const a=(t,i)=>{let d=(H[G()]||H.zh)[t]||t;return i?d.replace(/\{(\w+)\}/g,(r,n)=>i[n]===void 0||i[n]===null?r:String(i[n])):d},et={daily:"M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Zm2 4h9M6 13h9M6 16h6",weekly:"M4 6h14v13H4V6Zm0 4h14M8 4v4M14 4v4M8 13h3v3H8z",monthly:"M4 5h14v14H4V5Zm0 4h14M9 3v4M13 3v4M7 13h2m2 0h2m-6 3h2m2 0h2",research:"M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 13 4 4",monitor:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2",review:"M4 5h14v14H4V5Zm3 7 2 2 4-4M8 16h6",market:"M4 18h14M6 15V9m4 6V5m4 10v-4m4 4V7"};function ve({category:t,size:i}){const d=Object.prototype.hasOwnProperty.call(et,t)?t:"daily",r="ddi-kind-icon "+d+(i?" "+i:"");return e("span",{className:r,"aria-hidden":"true"},e("svg",{viewBox:"0 0 22 22",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:et[d]})))}const tt=`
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
      /* Category palette: one gradient pair and one tag-text colour per task
         category, the same shape CapGen's task tones use. Seven categories
         cannot share the four semantic roles \u2014 weekly/research/review would
         all read green and monthly/monitor both amber \u2014 so each owns its hue.
         These are brand colours, not surface aliases, so they are literal here
         and referenced as variables everywhere below. */
      --ddi-cat-daily-a: #5b9dff;    --ddi-cat-daily-b: #2563eb;    --ddi-cat-daily-text: #2f6fd0;
      --ddi-cat-weekly-a: #39d7a8;   --ddi-cat-weekly-b: #0d9488;   --ddi-cat-weekly-text: #0f766e;
      --ddi-cat-monthly-a: #ffbd4a;  --ddi-cat-monthly-b: #f97316;  --ddi-cat-monthly-text: #a85a08;
      --ddi-cat-research-a: #84cc16; --ddi-cat-research-b: #4d7c0f; --ddi-cat-research-text: #4d7c0f;
      --ddi-cat-monitor-a: #06b6d4;  --ddi-cat-monitor-b: #0e7490;  --ddi-cat-monitor-text: #0e7490;
      --ddi-cat-review-a: #b18cff;   --ddi-cat-review-b: #7c3aed;   --ddi-cat-review-text: #6d4ac4;
      --ddi-cat-market-a: #f472b6;   --ddi-cat-market-b: #db2777;   --ddi-cat-market-text: #b3246d;
      /* Lighter tag text for dark surfaces: the hues above sit under the 4.5:1
         contrast floor on a near-black card. The tile gradient keeps its pair,
         because white glyphs read on both. */
      --ddi-cat-daily-text-dark: #6ba6ff;    --ddi-cat-weekly-text-dark: #56d9b4;
      --ddi-cat-monthly-text-dark: #ffb45c;  --ddi-cat-research-text-dark: #a3e635;
      --ddi-cat-monitor-text-dark: #22d3ee;  --ddi-cat-review-text-dark: #b79aff;
      --ddi-cat-market-text-dark: #f79bc3;
      /* Glyph colour on a category tile: white reads on every gradient stop. */
      --ddi-on-cat: #fff;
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
    /* One icon family for reports, tasks, templates and details. A coloured
       tile carries a line glyph; the category palette supplies both gradient
       stops so every surface reads the same category the same way. */
    .ddi-kind-icon { display: inline-grid; place-items: center; flex: none;
      width: 30px; height: 30px; border-radius: 9px; color: var(--ddi-on-cat);
      background: linear-gradient(135deg, var(--cat-a, var(--ddi-cat-daily-a)), var(--cat-b, var(--ddi-cat-daily-b)));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(0 0 0 / .08); }
    .ddi-kind-icon svg { width: 16px; height: 16px; display: block; }
    .ddi-kind-icon.sm { width: 22px; height: 22px; border-radius: 7px; }
    .ddi-kind-icon.sm svg { width: 13px; height: 13px; }
    .ddi-kind-icon.lg { width: 40px; height: 40px; border-radius: 12px; }
    .ddi-kind-icon.lg svg { width: 21px; height: 21px; }
    /* One category palette drives the icon tile and the category tag, so a row's
       tag always matches its icon. Seven categories need seven hues: mapping
       them onto the four semantic roles collapsed weekly/research/review into
       one green and monthly/monitor into one amber. The colours live in the
       token layer above; these rules only bind a category to its three vars. */
    .ddi-kind-icon.daily,    .ddi-cat-daily    { --cat-a: var(--ddi-cat-daily-a);    --cat-b: var(--ddi-cat-daily-b);    --cat-text: var(--ddi-cat-daily-text); }
    .ddi-kind-icon.weekly,   .ddi-cat-weekly   { --cat-a: var(--ddi-cat-weekly-a);   --cat-b: var(--ddi-cat-weekly-b);   --cat-text: var(--ddi-cat-weekly-text); }
    .ddi-kind-icon.monthly,  .ddi-cat-monthly  { --cat-a: var(--ddi-cat-monthly-a);  --cat-b: var(--ddi-cat-monthly-b);  --cat-text: var(--ddi-cat-monthly-text); }
    .ddi-kind-icon.research, .ddi-cat-research { --cat-a: var(--ddi-cat-research-a); --cat-b: var(--ddi-cat-research-b); --cat-text: var(--ddi-cat-research-text); }
    .ddi-kind-icon.monitor,  .ddi-cat-monitor  { --cat-a: var(--ddi-cat-monitor-a);  --cat-b: var(--ddi-cat-monitor-b);  --cat-text: var(--ddi-cat-monitor-text); }
    .ddi-kind-icon.review,   .ddi-cat-review   { --cat-a: var(--ddi-cat-review-a);   --cat-b: var(--ddi-cat-review-b);   --cat-text: var(--ddi-cat-review-text); }
    .ddi-kind-icon.market,   .ddi-cat-market   { --cat-a: var(--ddi-cat-market-a);   --cat-b: var(--ddi-cat-market-b);   --cat-text: var(--ddi-cat-market-text); }
    /* Dark surfaces need lighter tag text: the light hues above sit under the
       4.5:1 contrast floor on a near-black card. CapGen re-points the same table
       for its dark theme, so this mirrors it. The tile gradient is unchanged \u2014
       white glyphs already read on both. */
    body[data-ds-dark-theme] .ddi-cat-daily    { --cat-text: var(--ddi-cat-daily-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-weekly   { --cat-text: var(--ddi-cat-weekly-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-monthly  { --cat-text: var(--ddi-cat-monthly-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-research { --cat-text: var(--ddi-cat-research-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-monitor  { --cat-text: var(--ddi-cat-monitor-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-review   { --cat-text: var(--ddi-cat-review-text-dark); }
    body[data-ds-dark-theme] .ddi-cat-market   { --cat-text: var(--ddi-cat-market-text-dark); }
    @media (prefers-color-scheme: dark) {
      .ddi-cat-daily    { --cat-text: var(--ddi-cat-daily-text-dark); }
      .ddi-cat-weekly   { --cat-text: var(--ddi-cat-weekly-text-dark); }
      .ddi-cat-monthly  { --cat-text: var(--ddi-cat-monthly-text-dark); }
      .ddi-cat-research { --cat-text: var(--ddi-cat-research-text-dark); }
      .ddi-cat-monitor  { --cat-text: var(--ddi-cat-monitor-text-dark); }
      .ddi-cat-review   { --cat-text: var(--ddi-cat-review-text-dark); }
      .ddi-cat-market   { --cat-text: var(--ddi-cat-market-text-dark); }
    }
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
      background: color-mix(in srgb, var(--cat-text, var(--ddi-cat-daily-text)) 12%, var(--ddi-card));
      color: var(--cat-text, var(--ddi-cat-daily-text)); }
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
    /* The live strip: one soft panel, one row per running task. The tint is a
       wash of the accent rather than a warning border \u2014 a run in progress is a
       normal state, not a problem to flag. */
    .ddi-running-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 10px;
      padding: 12px 14px; border: 0.5px solid color-mix(in srgb, var(--ddi-business) 30%, var(--ddi-line-soft));
      border-radius: 14px; background: color-mix(in srgb, var(--ddi-business) 7%, var(--ddi-card)); }
    .ddi-running-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
      width: 100%; min-width: 0; }
    .ddi-running-live { display: inline-flex; align-items: center; gap: 6px; flex: none;
      color: var(--ddi-business); font-size: 12px; line-height: 16px; }
    .ddi-live-dot { width: 7px; height: 7px; border-radius: 50%; flex: none;
      background: currentColor; animation: ddi-pulse 1.6s ease-in-out infinite; }
    .ddi-running-title { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; padding: 0; border: 0; background: transparent; color: var(--ddi-text);
      font: inherit; font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; }
    .ddi-running-title:hover { color: var(--ddi-business); }
    .ddi-running-title:focus-visible { outline: 2px solid var(--ddi-business); outline-offset: 2px; border-radius: 4px; }
    .ddi-running-meta { color: var(--ddi-caption); font-size: 12px; white-space: nowrap; }
    .ddi-running-actions { display: flex; flex: none; align-items: center; gap: 8px; margin-left: auto; }
    @media (prefers-reduced-motion: reduce) { .ddi-live-dot { animation: none; } }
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
    .ddi-modal-content, .ddi-modal-form { display: flex; flex-direction: column; gap: 12px; }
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
    /* Field-level validation: the message sits under its own control, and the
       control takes a red ring so the eye lands on the right field. */
    .ddi-field-error { font-size: 11.5px; line-height: 17px; color: var(--ddi-err); }
    .ddi-input[aria-invalid="true"], .ddi-textarea[aria-invalid="true"] { border-color: var(--ddi-err); }
    .ddi-modal-headline[data-invalid="true"] .ddi-input { border-color: var(--ddi-err); }
    /* The form reads in two columns: what the task is on the left, when it runs
       on the right. One long column buried the trigger settings. */
    /* Rows, not columns: title/category, then the description across, then the
       order beside the right panel. Each row aligns on its own top edge. */
    .ddi-form-grid { display: flex; flex-direction: column; gap: 14px; }
    .ddi-form-row2 { display: grid; grid-template-columns: minmax(0,1.6fr) minmax(140px,.75fr);
      gap: 12px; align-items: start; }
    /* The four schedule controls read as one band: category, cadence, clock, zone. */
    .ddi-form-span { display: block; }
    /* Left is the instruction box, right the workspace/mode/trigger column.
       The right side carries three selects in a row, so it gets the wider
       track; the instruction keeps a 280px floor. */
    /* Left is the instruction box, right the workspace/mode/trigger column.
       1fr : 1.35fr put the left track at 42.55% of the free space; the formula
       below keeps that ratio and widens it by exactly 60px (20 + 40 on request). */
    .ddi-form-split { display: grid;
      grid-template-columns: minmax(280px, calc((100% - 18px) * 0.4255 + 60px)) minmax(0, 1fr);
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
    .ddi-field-note { font-size: 11px; line-height: 16px; color: var(--ddi-caption); }
    .ddi-row-between { justify-content: space-between; width: 100%; }
    /* One row per notification: label left, switch right, like a settings list. */
    .ddi-notify-row { display: flex; align-items: center; justify-content: space-between;
      gap: 12px; width: 100%; padding: 9px 0; border: 0; border-top: 0.5px solid var(--ddi-line-soft);
      background: transparent; font: inherit; text-align: left; }
    .ddi-notify-row:first-of-type { border-top: 0; }
    .ddi-notify-label { font-size: 12.5px; color: var(--ddi-text); }
    .ddi-textarea-sm { min-height: 34px; padding-top: 7px; padding-bottom: 7px; }
    @media (max-width: 900px) { .ddi-form-split, .ddi-form-row2 { grid-template-columns: minmax(0,1fr); }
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
    /* Task instruction editor: CapGen's promptbox \u2014 a rounded bordered shell
       around a borderless editor, with the focus ring on the shell. */
    .ddi-promptbox { overflow: hidden; box-sizing: border-box; border: 0.5px solid var(--ddi-line);
      border-radius: 16px; background: var(--ddi-surface-sunken); transition: border-color .15s; }
    .ddi-promptbox:hover { border-color: var(--ddi-text-mute); }
    .ddi-promptbox:focus-within { border-color: var(--ddi-brand);
      outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent); outline-offset: 0; }
    .ddi-promptbox[data-invalid="true"] { border-color: var(--ddi-err); }
    .ddi-prompt-editor { box-sizing: border-box; width: 100%; min-height: 195px; padding: 13px 14px;
      border: 0; border-radius: 0; background: transparent; color: var(--ddi-text);
      font: inherit; font-size: 13px; line-height: 21px; white-space: pre-wrap;
      overflow-wrap: anywhere; overflow-y: auto; outline: 0; }
    .ddi-prompt-editor:empty:before { content: attr(data-placeholder); color: var(--ddi-caption); pointer-events: none; }
    .ddi-prompt-editor[contenteditable="false"] { color: var(--ddi-text-mute); opacity: .8; cursor: not-allowed; }
    /* Keyboard focus was invisible on the card and button surfaces. */
    .ddi-card-click:focus-visible, .ddi-task-main:focus-visible, .ddi-stat-btn:focus-visible,
    .ddi-filter:focus-visible,
    .ddi-rail-link:focus-visible, .ddi-rail-toggle:focus-visible, .ddi-menu-btn:focus-visible,
    .ddi-menu-item:focus-visible, .ddi-heat-cell:focus-visible {
      outline: 2px solid var(--ddi-focus); outline-offset: -2px; }
    .ddi-input-time { width: 120px; }
    .ddi-select { width: 120px; }
    /* Card selects read full-width: workspace and mode titles are long and the
       fixed 120px above clipped them inside the side card. */
    .ddi-select-block { width: 100%; min-width: 0; }
    /* A switch reads as state at a glance; a checkbox next to a label does not. */
    .ddi-notify { display: flex; flex-direction: column; gap: 6px; }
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
    /* Trigger card: two rows, each label inline with its control, a hairline
       between the rows. The first two controls share one fixed-width group so
       they stay aligned whatever the cadence is. */
    .ddi-trig-card { display: flex; flex-direction: column; gap: 10px;
      padding: 10px 12px; border-radius: 12px;
      background: var(--ddi-surface); border: 0.5px solid var(--ddi-border); }
    .ddi-trig-row { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .ddi-trig-row + .ddi-trig-row { border-top: 0.5px solid var(--ddi-line-soft); padding-top: 10px; }
    .ddi-trig-pair { display: flex; align-items: center; gap: 10px; width: 270px; flex: none; min-width: 0; }
    .ddi-trig-clock { margin-left: auto; }
    .ddi-trig-field { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .ddi-trig-label { color: var(--ddi-text-mute); font-size: 12px; white-space: nowrap; flex: none; }
    .ddi-trig-btn { display: inline-flex; align-items: center; gap: 6px; height: 30px;
      padding: 0 10px; border-radius: 8px; cursor: pointer; font: inherit;
      font-size: 12.5px; color: var(--ddi-text);
      background: var(--ddi-card); border: 0.5px solid var(--ddi-border); }
    .ddi-trig-btn:hover { border-color: var(--ddi-brand); }
    .ddi-trig-btn:focus-visible { outline: 2px solid color-mix(in srgb, var(--ddi-brand) 22%, transparent);
      outline-offset: 0; border-color: var(--ddi-brand); }
    .ddi-trig-value { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ddi-trig-caret { color: var(--ddi-text-mute); font-size: 11px; flex: none; }
    .ddi-trig-time { width: 118px; }
    @media (max-width: 900px) {
      .ddi-form-headrow, .ddi-field-row, .ddi-env-grid { grid-template-columns: minmax(0, 1fr); }
      .ddi-trig-row { flex-wrap: wrap; }
      .ddi-trig-pair { width: 100%; }
      .ddi-trig-clock { margin-left: 0; }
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
    .ddi-notice-row:has([data-tone=warning]) { border-left-color: var(--ddi-warn);
      background: color-mix(in srgb, var(--ddi-warn) 14%, transparent); }
    .ddi-notice-row:has([data-tone=danger]) { border-left-color: var(--ddi-err);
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
    /* The template card carries the same category chip as a task row, so the
       tile colour and the label always agree; only the type scale is smaller. */
    .ddi-tpl-head .ddi-cat { font-size: 10.5px; height: 17px; }
    .ddi-tpl-title { font-size: 13px; font-weight: 600; color: var(--ddi-text); }
    .ddi-tpl-summary { font-size: 12px; line-height: 18px; color: var(--ddi-text-dim);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    /* The meta line is long ("\u5185\u7F6E\u6A21\u677F \xB7 \u6BCF\u5468\u4E00 09:00"); without letting it
       shrink it squeezes the two buttons until they overlap. */
    .ddi-tpl-foot { display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-top: auto; flex-wrap: wrap; }
    .ddi-tpl-foot .ddi-card-meta { min-width: 0; flex: 1 1 90px; white-space: normal; }
    .ddi-tpl-foot .ddi-row-gap { flex: none; flex-wrap: nowrap; }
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
    .ddi-section-label { font-size: 12px; font-weight: 600; color: var(--ddi-text-mute); margin-top: 26px;
      padding-bottom: 6px; border-bottom: 0.5px solid var(--ddi-line-soft); }
  `;function de(t){if(!t)return"";const i=new Date(t);if(Number.isNaN(i.getTime()))return String(t);const d=r=>String(r).padStart(2,"0");return i.getFullYear()+"-"+d(i.getMonth()+1)+"-"+d(i.getDate())+" "+d(i.getHours())+":"+d(i.getMinutes())}function $t(t){if(!t)return"";const i=new Date(t);if(Number.isNaN(i.getTime()))return String(t);const d=r=>String(r).padStart(2,"0");return d(i.getMonth()+1)+"/"+d(i.getDate())+" "+d(i.getHours())+":"+d(i.getMinutes())}function Tt(t){const i=[1,2,3,4,5,6,7],d=[...new Set((Array.isArray(t)?t:[]).map(Number).filter(n=>i.includes(n)))].sort((n,s)=>n-s);if(d.length===0)return"";if(d.length===7)return a("dayEvery");if(d.length===5&&[1,2,3,4,5].every(n=>d.includes(n)))return a("dayWorkdays");if(d.length===2&&[6,7].every(n=>d.includes(n)))return a("dayWeekend");const r=H[G()].weekdayNames||[];return d.map(n=>r[n-1]||"").filter(Boolean).join(H[G()].listSep||"\u3001")}function ea(t){if(!t)return"";const i=Date.parse(String(t));if(!Number.isFinite(i))return"";const d=Math.max(0,Math.floor((Date.now()-i)/6e4));if(d<1)return a("elapsedNow");if(d<60)return a("elapsedMinutes",{count:d});const r=Math.floor(d/60);return r<24?a("elapsedHours",{count:r}):a("elapsedDays",{count:Math.floor(r/24)})}function ta(t){if(!t)return"";const i=new Date(t);if(Number.isNaN(i.getTime()))return"";const d=new Date;d.setHours(0,0,0,0);const r=new Date(i);r.setHours(0,0,0,0);const n=Math.round((r.getTime()-d.getTime())/864e5);return n===0?a("relToday"):n===1?a("relTomorrow"):n===2?a("relAfterTomorrow"):n>2?a("relDays",{n}):n===-1?a("relDaysAgo",{n:1}):n<-1?a("relDaysAgo",{n:Math.abs(n)}):""}function aa(){if(typeof document>"u")return;const t=document.getElementById(St);if(t){t.textContent!==tt&&(t.textContent=tt);return}const i=document.createElement("style");i.id=St,i.dataset.dtiPage="true",i.textContent=tt,document.head.appendChild(i)}function Mt({size:t}){return e(Vt,{size:t})}const Ie=new Map,ye=new Map,at=1,it="ddi.page.snapshot.v1",Ct=600*1e3,dt=200*1024,ia=/^(?:token|accessToken|refreshToken|secret|password|passwd|apiKey|apikey|authorization|cookie|setCookie|webhook|webhookUrl|prompt|instruction|html|raw|rawHtml|content|body|markdown|text|stack)$/i;let we=0,ke=!1,rt=0,nt=0;function Ne(){try{if(typeof performance<"u"&&performance&&typeof performance.now=="function")return performance.now()}catch{}return Date.now()}nt=Ne();function Rt(){rt=Ne()}function Le(t){return t==null||t===""?it:it+":"+String(t)}function da(t){try{return typeof localStorage<"u"&&localStorage?localStorage.getItem(t):null}catch{return null}}function ra(t,i){try{if(typeof localStorage<"u"&&localStorage)return localStorage.setItem(t,i),!0}catch{}return!1}function na(t){try{typeof localStorage<"u"&&localStorage&&localStorage.removeItem(t)}catch{}}function st(t,i){if(t==null)return t;if(typeof t=="string")return t.length>2048?t.slice(0,2048)+"\u2026":t;if(typeof t=="number"||typeof t=="boolean")return t;if(!(i>5)){if(Array.isArray(t)){const d=[];for(const r of t.slice(0,120)){const n=st(r,i+1);n!==void 0&&d.push(n)}return d}if(typeof t=="object"){const d={};for(const r of Object.keys(t)){if(ia.test(r))continue;const n=st(t[r],i+1);n!==void 0&&(d[r]=n)}return d}}}function ot(t,i){try{const d=da(Le(t));if(!d)return;const r=JSON.parse(d);if(!r||r.v!==at||typeof r.at!="number")return;const n=i===void 0?Date.now():Number(i);if(!Number.isFinite(n))return;if(n-r.at>Ct){na(Le(t));return}return r.data}catch{return}}function At(t,i,d){try{const r=JSON.stringify(i);if(!r||r.length>dt)return!1;const n=st(i,0),s={v:at,at:d===void 0?Date.now():Number(d),data:n},o=JSON.stringify(s);return!o||o.length>dt?!1:ra(Le(t),o)}catch{return!1}}function le(t){const i=String(t||""),d=Ie.get(i);if(d)return d;const r=ot(i);if(r!==void 0){const n={data:r,status:"ready",updatedAt:Date.now(),fromSnapshot:!0};return Ie.set(i,n),n}return null}function Dt(){Ie.clear(),ye.clear()}function sa(){try{if(typeof localStorage<"u"&&localStorage){const t=[];for(let i=0;i<localStorage.length;i+=1){const d=localStorage.key(i);d&&d.indexOf("ddi.")===0&&t.push(d)}t.forEach(i=>localStorage.removeItem(i))}}catch{}try{if(typeof sessionStorage<"u"&&sessionStorage){const t=[];for(let i=0;i<sessionStorage.length;i+=1){const d=sessionStorage.key(i);d&&d.indexOf("ddi.")===0&&t.push(d)}t.forEach(i=>sessionStorage.removeItem(i))}}catch{}Dt();try{typeof caches<"u"&&caches&&typeof caches.keys=="function"&&caches.keys().then(t=>t.forEach(i=>{try{caches.delete(i)}catch{}})).catch(()=>{})}catch{}try{const t=new URL(window.location.href);t.searchParams.set("__ddi_reload",String(Date.now())),window.location.replace(t.toString())}catch{try{window.location.reload()}catch{}}}function Oe(t,i){const d=String(t||"");if(ye.has(d))return ye.get(d);const r=fetch(ze+d,{headers:{accept:"application/json"}}).then(async s=>{if(s.status===404){const p=new Error("host_not_ready");throw p.code="host_not_ready",p}const o=await s.json().catch(()=>({}));if(!s.ok)throw new Error(o.reason||o.error||"HTTP "+s.status);return o}).then(s=>(Ie.set(d,{data:s,status:"ready",updatedAt:Date.now()}),i!==!1&&At(d,s),s));ye.set(d,r);const n=()=>{ye.delete(d)};return r.then(n,n),r}function Et(t){return ot(t)!==void 0}function _e(){if(ke)return;const t=Date.now();if(we&&t-we<1e4)return;ke=!0,we=t;const i=[];try{Et("/summary")||i.push(Oe("/summary")),Et("/reports?days=0&limit=20")||i.push(Oe("/reports?days=0&limit=20"))}catch{we=0,ke=!1;return}Promise.all(i).then(()=>{ke=!1},()=>{we=0,ke=!1})}function V(t,i){const d=String(t||""),[r,n]=c.useState(()=>{const s=le(d);return s?{status:"revalidating",data:s.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}});return c.useEffect(()=>{let s=!0;const o=le(d);return n(o?{status:"revalidating",data:o.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}),o&&!o.fromSnapshot&&i===0&&Date.now()-o.updatedAt<1e3?(n({status:"ready",data:o.data,error:"",code:"",fromCache:!0}),()=>{s=!1}):(Oe(d).then(p=>{s&&n({status:"ready",data:p,error:"",code:"",fromCache:!1})}).catch(p=>{if(!s)return;const w=le(d);n({status:"error",data:w?w.data:null,error:p&&p.message?p.message:String(p),code:p&&p.code?p.code:"",fromCache:!!w})}),()=>{s=!1})},[d,i]),r}function Z(t,i){return fetch(ze+t,{method:"POST",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(i||{})}).then(async d=>{const r=await d.json().catch(()=>({}));if(!d.ok)throw new Error(r.message||r.reason||r.error||"HTTP "+d.status);return r})}function Pe(t){const i=String(t.className||""),d=i.includes("ddi-pill-ok")?"success":i.includes("ddi-pill-warn")?"warning":i.includes("ddi-pill-err")?"danger":"neutral",r={...t};return delete r.className,e(Xt,{tone:d,...r})}function O(t){const i=String(t.className||""),d=i.includes("ddi-btn-primary")?"primary":i.includes("ddi-btn-ghost")?"ghost":"outline",r=i.includes("ddi-btn-sm")?"sm":void 0,n={...t};delete n.className;const s=i.split(/\s+/).filter(o=>o&&!o.startsWith("ddi-btn")).concat(i.includes("ddi-btn-danger")?["ddi-btn-danger"]:[]).join(" ");return e(Jt,{variant:d,...r===void 0?{}:{size:r},...n,...s?{className:s}:{}})}function me({label:t,onClick:i,primary:d,busyLabel:r}){const[n,s]=c.useState(!1),[o,p]=c.useState("");return e("span",{className:"ddi-action"},e(O,{className:"ddi-btn"+(d?" ddi-btn-primary":"")+" ddi-btn-sm",type:"button",disabled:n,onClick:async()=>{s(!0),p("");try{await i()}catch(w){p(w.message||String(w))}finally{s(!1)}}},n?r||"\u2026":t),o?e("span",{className:"ddi-action-error"},o):null)}function He({message:t,code:i,onRetry:d}){const r=i==="host_not_ready"?a("hostNotReady"):a("loadFailed",{message:t});return e("div",{className:"ddi-banner ddi-banner-err ddi-error-banner",role:"alert"},e("span",{className:"ddi-banner-text"},r),d?e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:d},a("retry")):null)}function oa(t){const i=String(t&&t.kind||"");return i==="ended"?a("noticeTextEnded"):i==="failed"?a("noticeTextFailed",{count:Number(t.errorCount)||0}):i==="succeeded"?a("noticeTextSucceeded"):i==="paused"?a("noticeTextPaused"):i==="stale"?a("noticeTextStale",{hours:Number(t.hours)||0}):String(t&&t.detail||"")}function je({shown:t,total:i,hasMore:d,onMore:r,busy:n}){return e("div",{className:"ddi-pager"},e("span",{className:"ddi-card-meta"},t+" / "+i),d?e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:r,disabled:n===!0},a(n===!0?"loading":"loadMore")):null)}function lt({state:t,onRetry:i,skeleton:d,children:r}){if(t.status==="loading")return d||e(ma,{rows:3});if(t.status==="error"){if(t.data!=null)return e("div",{className:"ddi-state-with-error"},e(He,{message:t.error,code:t.code,onRetry:i}),r(t.data));const n=t.code==="host_not_ready"?a("hostNotReady"):a("loadFailed",{message:t.error});return e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},n),e(O,{className:"ddi-btn",type:"button",onClick:i},a("retry")))}return r(t.data)}function la({version:t,onRetry:i}){const d=V("/summary",t),r=d.data&&d.data.health?d.data.health:null,n=d.status==="error"?String(d.error||""):"",[s,o]=c.useState(!1);c.useEffect(()=>{n||o(!1)},[n]);const[p,w]=c.useState(()=>{try{const l=typeof localStorage<"u"?localStorage.getItem("ddi.banners.issues.dismissed"):null,f=l?JSON.parse(l):[];return Array.isArray(f)?f:[]}catch{return[]}}),h=l=>String(l&&l.taskId||"")+"|"+String(l&&l.startedAt||"")+"|"+String(l&&l.status||""),m=[];r&&r.unavailable&&m.push(e("div",{key:"unavailable",className:"ddi-banner ddi-banner-warn"},e("span",{className:"ddi-banner-text"},a("bannerScheduleUnavailable"))));const S=r&&Array.isArray(r.recentIssues)?r.recentIssues:[],u=new Set(p),x=S.filter(l=>!u.has(h(l)));return S.length>0&&x.length>0&&m.push(e("div",{key:"issues",className:"ddi-banner ddi-banner-warn"},e("span",{className:"ddi-banner-text"},a("bannerRecentIssues",{count:S.length})),e("button",{type:"button",className:"ddi-banner-close","aria-label":a("dismissBanner"),title:a("dismissBanner"),onClick:()=>{const l=S.map(h);w(l);try{typeof localStorage<"u"&&localStorage.setItem("ddi.banners.issues.dismissed",JSON.stringify(l))}catch{}}},"\xD7"))),n&&!s&&m.push(e("div",{key:"load",className:"ddi-banner ddi-banner-err"},e("span",{className:"ddi-banner-text"},n),i?e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:i},a("retry")):null,e("button",{type:"button",className:"ddi-banner-close","aria-label":a("dismissBanner"),title:a("dismissBanner"),onClick:()=>o(!0)},"\xD7"))),m.length===0?null:e("div",{className:"ddi-banners"},m)}function Be({title:t,hint:i,icon:d}){return e("div",{className:"ddi-empty"},d?e("div",{className:"ddi-empty-icon"},d):null,e("div",{className:"ddi-empty-title"},t),i?e("div",{className:"ddi-empty-hint"},i):null)}function zt({label:t,value:i,hint:d,tone:r,size:n,onClick:s}){const o=e("div",{className:"ddi-stat"+(s?" ddi-stat-link":"")},e("div",{className:"ddi-stat-label"},t),e("div",{className:"ddi-stat-value"+(n==="sm"?" ddi-stat-value-sm":"")+(r?" ddi-stat-"+r:"")},String(i)),d?e("div",{className:"ddi-stat-hint"},d):null);return s?e("button",{type:"button",className:"ddi-stat-btn",onClick:s},o):o}function ca(t){try{const i=typeof document<"u"&&document.getElementById("ddi-anchor-"+t);i&&typeof i.scrollIntoView=="function"&&i.scrollIntoView({behavior:"smooth",block:"start"})}catch{}}function ua(t){const i=Number(t)||0;if(i<=0)return"\u2014";if(i<1e3)return i+"ms";const d=Math.round(i/1e3);return d<60?d+"s":Math.floor(d/60)+"m "+d%60+"s"}function pa(t){return t.kind==="failed"?a("failed"):t.kind==="stale"?a("noticeStale"):t.kind==="never"?a("noticeNever"):t.kind==="paused"?a("paused"):t.kind==="ended"?a("ended"):a("status")}function ma({rows:t}){const i=Number(t)||3,d=[];for(let r=0;r<i;r+=1)d.push(e("div",{key:String(r),className:"ddi-skeleton-row"},e("div",{className:"ddi-skeleton-bar ddi-skeleton-lg"}),e("div",{className:"ddi-skeleton-bar ddi-skeleton-sm"})));return e("div",{className:"ddi-skeleton"},d)}function P({width:t,height:i}){const d={};return t&&(d.width=t),i&&(d.height=i),e("div",{className:"ddi-skel-bar",style:Object.keys(d).length?d:void 0})}function fa(){const t=[];for(let r=0;r<6;r+=1)t.push(e("div",{key:"stat"+r,className:"ddi-skel-stat"},e(P,{width:"44%"}),e(P,{width:"70%",height:8})));const i=[];for(let r=0;r<4;r+=1)i.push(e("div",{key:"card"+r,className:"ddi-skel-card"},e("div",{className:"ddi-skel-card-head"},e("span",{className:"ddi-skel-chip"}),e(P,{width:"28%",height:8})),e(P,{width:"74%"}),e(P,{width:"94%",height:8})));const d=[];for(let r=0;r<3;r+=1)d.push(e("div",{key:"side"+r,className:"ddi-skel-card"},e(P,{width:"54%"}),e(P,{width:"82%",height:8}),e(P,{width:"66%",height:8})));return e("div",{className:"ddi-skel ddi-board-skeleton",role:"status","aria-label":a("loading")},e("div",{className:"ddi-skel-stats"},t),e("div",{className:"ddi-skel-split"},e("div",{className:"ddi-skel-main"},i),e("div",{className:"ddi-skel-side"},d)))}function ha(){const t=e("div",{className:"ddi-skel-filters"},[0,1,2].map(d=>e("span",{key:"f"+d,className:"ddi-skel-filter"})),e("span",{className:"ddi-skel-search"})),i=[];for(let d=0;d<6;d+=1)i.push(e("div",{key:"row"+d,className:"ddi-skel-trow"},e("span",{className:"ddi-skel-chip"}),e("span",{className:"ddi-skel-chip"}),e(P,{width:"82%"}),e(P,{width:"64%",height:8}),e(P,{width:"58%",height:8}),e("span",{className:"ddi-skel-chip"})));return e("div",{className:"ddi-skel ddi-tasks-skeleton",role:"status","aria-label":a("loading")},t,e("div",{className:"ddi-skel-thead"}),i)}function ga(){const t=[];for(let i=0;i<5;i+=1)t.push(e("div",{key:"run"+i,className:"ddi-skel-run"},e("div",{className:"ddi-skel-card-head"},e(P,{width:"26%"}),e("span",{className:"ddi-skel-chip"})),e(P,{width:"88%",height:8})));return e("div",{className:"ddi-skel ddi-runs-skeleton",role:"status","aria-label":a("loading")},e("div",{className:"ddi-skel-heat"}),t)}function xa(){const t=[];for(let i=0;i<4;i+=1)t.push(e("div",{key:"report"+i,className:"ddi-skel-card"},e("div",{className:"ddi-skel-card-head"},e("span",{className:"ddi-skel-chip"}),e(P,{width:"22%",height:8})),e(P,{width:"68%",height:12}),e(P,{width:"96%",height:8}),e(P,{width:"84%",height:8})));return e("div",{className:"ddi-skel ddi-reports-skeleton",role:"status","aria-label":a("loading")},t)}function Ft(){const t=[];for(let i=0;i<4;i+=1)t.push(e("div",{key:"line"+i,className:"ddi-skel-line-row"},e(P,{width:"18%",height:8}),e(P,{width:i%2===0?"72%":"58%",height:8})));return e("div",{className:"ddi-skel ddi-detail-skeleton",role:"status","aria-label":a("loading")},e("div",{className:"ddi-skel-detail-head"},e(P,{width:"16%",height:8}),e(P,{width:"48%",height:16}),e(P,{width:"64%",height:8})),e("div",{className:"ddi-skel-card ddi-skel-body"},t))}function ba(){const t=[],i=["96%","92%","88%","94%","70%","90%","54%"];for(let d=0;d<i.length;d+=1)t.push(e(P,{key:"p"+d,width:i[d],height:9}));return e("div",{className:"ddi-skel ddi-reportview-skeleton",role:"status","aria-label":a("loading")},e("div",{className:"ddi-skel-article"},e(P,{width:"58%",height:18}),e(P,{width:"28%",height:8}),e("div",{className:"ddi-skel-article-body"},t)))}function va(t){const{value:i,onChange:d,onBlur:r,placeholder:n,disabled:s,ariaLabel:o,invalid:p,className:w,maxLength:h}=t,m=c.useRef(null),S=typeof h=="number"?h:void 0;c.useEffect(()=>{const l=m.current;if(l==null)return;const f=i??"";document.activeElement!==l&&l.innerText!==f&&(l.innerText=f)},[i]);const u=l=>(l.innerText??"").replace(/\r\n?/g,`
`),x=l=>{let f=u(l);if(S!==void 0&&Array.from(f).length>S){f=Array.from(f).slice(0,S).join(""),l.innerText=f;const k=document.createRange();k.selectNodeContents(l),k.collapse(!1);const N=window.getSelection();N&&(N.removeAllRanges(),N.addRange(k))}f.length===0&&l.innerHTML!==""&&(l.innerHTML=""),d(f)};return e("div",{ref:m,className:w,contentEditable:s===!0?"false":"true",role:"textbox","aria-multiline":"true","aria-label":o,"aria-invalid":p?"true":void 0,"data-placeholder":n,spellCheck:!1,suppressContentEditableWarning:!0,onInput:l=>x(l.currentTarget),onBlur:l=>{x(l.currentTarget),typeof r=="function"&&r()},onPaste:l=>{const f=l.clipboardData?l.clipboardData.getData("text/plain"):void 0;if(typeof f!="string")return;l.preventDefault();const k=window.getSelection();if(k===null||k.rangeCount===0)return;k.deleteFromDocument();const N=k.getRangeAt(0),R=document.createTextNode(f);N.insertNode(R),N.setStartAfter(R),N.collapse(!0),k.removeAllRanges(),k.addRange(N),x(l.currentTarget)}})}function ya(t){const i=Date.parse(t&&t.createdAt)||Date.parse(String(t&&t.date||"")+"T08:00:00");if(!Number.isFinite(i))return a("dateAgo",{date:String(t&&t.date||"")});const d=Math.max(0,Math.floor((Date.now()-i)/6e4));return d<1?a("justNow"):d<60?a("minutesAgo",{n:d}):d<1440?a("hoursAgo",{n:Math.floor(d/60)}):d<43200?a("daysAgo",{n:Math.floor(d/1440)}):a("dateAgo",{date:String(t&&t.date||"")})}function wa({version:t,days:i,onOpen:d,onGotoTasks:r}){const n=i||"0",{state:s,loadMore:o,reload:p,loadingMore:w}=ft("/reports?days="+n,t,"reports",20),h=new Date().toISOString().slice(0,10),m=[];if(s.status==="loading")m.push(e(xa));else if(s.status==="error"&&m.push(e(He,{message:s.error,code:s.code,onRetry:p})),s.items.length===0)s.status!=="error"&&m.push(e("div",{className:"ddi-empty"},e("div",{className:"ddi-empty-icon"},"\u25F7"),e("div",{className:"ddi-empty-title"},a("listEmpty")),e("div",{className:"ddi-empty-hint"},a("listHint")),e("div",{className:"ddi-empty-actions"},e(O,{className:"ddi-btn ddi-btn-primary",type:"button",onClick:()=>r&&r()},a("viewTasks")+" \u2192"))));else{const S=(H[G()]||H.zh).categories||{},u=s.items.map(x=>{const l=x.category||"daily";return e("button",{key:x.key||x.date,type:"button",className:"ddi-brief-card"+(x.date===h?" ddi-report-today":""),title:x.title||x.date,onClick:()=>d(x.key||x.date)},e("span",{className:"ddi-brief-top"},e(ve,{category:l}),e("span",{className:"ddi-brief-kind"},S[l]||l),e("span",{className:"ddi-cat"},a("scheduled")),e("span",{className:"ddi-brief-spacer"}),e("span",{className:"ddi-brief-time"},ya(x)),e("span",{className:"ddi-brief-open","aria-hidden":"true"},"\u2197")),e("span",{className:"ddi-brief-title"},x.title||x.date),e("span",{className:"ddi-brief-summary"},x.summary||a("items",{count:x.items})))});m.push(e("div",{className:"ddi-brief-list"},...u)),m.push(e(je,{shown:s.items.length,total:s.total,hasMore:s.hasMore,onMore:o,busy:w}))}return e("div",{className:"ddi-reports-page"},m)}function ka({date:t,onBack:i}){const[d,r]=c.useState({status:"loading",html:"",error:""});c.useEffect(()=>{let h=!0;return r({status:"loading",html:"",error:""}),fetch(ze+"/report/html?date="+encodeURIComponent(t),{headers:{accept:"text/html"}}).then(m=>m.ok?m.text():Promise.reject(new Error("HTTP "+m.status))).then(m=>{h&&r({status:"ready",html:m,error:""})}).catch(m=>{h&&r({status:"error",html:"",error:m&&m.message?m.message:String(m)})}),()=>{h=!1}},[t]);const n=d.html,s=d.error,[o,p]=c.useState(""),w=async()=>{p("");try{await Z("/report/open",{date:t})}catch(h){p(h&&h.message?h.message:String(h))}};return e("div",{className:"ddi-report-detail"},e("div",{className:"ddi-report-detail-bar"},e(O,{className:"ddi-btn",type:"button",onClick:i},"\u2190 "+a("back")),e("span",{className:"ddi-detail-spacer","aria-hidden":"true"}),o?e("span",{className:"ddi-action-error"},o):null,e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:w,title:a("openHtml")},a("openHtml"))),s?e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},a("loadFailed",{message:s}))):d.status==="loading"?e(ba):e("iframe",{className:"ddi-report-frame ddi-report-frame-page",srcDoc:n,title:t}))}function Na({version:t,inRail:i}){const d=V("/notices",t);if(!d.data)return null;const r=Array.isArray(d.data?.notices)?d.data.notices:[],n=r.slice(0,4),s=r.length-n.length,o=p=>p==="error"?" ddi-pill-err":p==="warn"?" ddi-pill-warn":"";return e("div",{className:i?"ddi-notices ddi-notices-inrail":"ddi-notices"},i?null:e("div",{className:"ddi-section-label"},a("notices")),n.length===0?e("div",{className:"ddi-empty-hint"},a("noticesEmpty")):e("div",{className:"ddi-notice-list"},n.map((p,w)=>e("div",{key:p.kind+"-"+w,className:"ddi-notice-row"},e(Pe,{className:"ddi-pill"+o(p.level)},pa(p)),e("span",{className:"ddi-notice-title"},p.title),e("span",{className:"ddi-card-meta"},oa(p))))),s>0?e("div",{className:"ddi-empty-hint"},a("noticeMore",{count:s})):null)}function Sa({version:t}){const i=V("/heatmap?year=1",t),d=c.useRef(null),[r,n]=c.useState(null);if(!i.data)return null;const s=Array.isArray(i.data?.cells)?i.data.cells:[];if(s.length===0)return null;const o=i.data?.summary||s.reduce((y,v)=>(y.total+=v.total||0,y.success+=v.success||0,y.failed+=v.failed||0,y),{total:0,success:0,failed:0}),p=y=>y<=0?0:y===1?1:y===2?2:y<=4?3:4,w=y=>"ddi-heat-cell ddi-heat-l"+p(y.total)+(y.failed>0?" ddi-heat-fail":"")+(y.future&&y.total===0?" ddi-heat-future":""),m=(y=>(new Date(y+"T00:00:00").getDay()+6)%7)(s[0].date),S=[];for(let y=0;y<m;y+=1)S.push(null);s.forEach(y=>S.push(y));const u=Math.ceil(S.length/7),x=new Date(s[0].date+"T00:00:00"),l=new Date(x);l.setDate(x.getDate()-m);const f=H[G()].monthsShort||[],k=x.getMonth(),N=[];let R=-1,I=-99;for(let y=0;y<u;y+=1){const v=new Date(l);v.setDate(l.getDate()+y*7);const M=v.getMonth(),z=M!==R;z&&(R=M);const q=y===0&&M!==k,X=y-I>=3,Q=z&&!q&&X;Q&&(I=y),N.push({key:y,label:Q?f[M]||String(M+1):""})}const C=H[G()].heatWeekdays||["","","","","","",""],E=(()=>{const y=s[0].date,v=s[s.length-1].date,M=z=>z.slice(0,4)+"."+z.slice(5,7);return M(y)+" \u2013 "+M(v)})(),A=H[G()].weekdayShort||[],T=y=>String(y).padStart(2,"0"),D=y=>{const v=new Date(y.date+"T00:00:00"),M=A[v.getDay()]||"";return G()==="zh"?v.getFullYear()+"\u5E74"+(v.getMonth()+1)+"\u6708"+v.getDate()+"\u65E5 "+M:M+" "+v.getFullYear()+"-"+T(v.getMonth()+1)+"-"+T(v.getDate())},j=y=>{if(y.future&&y.total===0)return a("heatFuture");if(y.total===0)return a("heatNoRuns");const v=[y.total+" "+a("totalRuns")];return y.success>0&&v.push(y.success+" "+a("success")),y.failed>0&&v.push(y.failed+" "+a("failed")),v.join(" \xB7 ")},F=(y,v)=>{const M=d.current;if(!M)return;const z=v.currentTarget.getBoundingClientRect(),q=M.getBoundingClientRect(),X=110,Q=Math.min(Math.max(z.left-q.left+z.width/2,X),Math.max(X,q.width-X));n({cell:y,left:Q,top:z.top-q.top-7})},Y={gridTemplateColumns:"repeat("+u+", minmax(0, 1fr))"},K=[];N.forEach(y=>{y.label&&K.push(e("span",{key:"m"+y.key,className:"ddi-heat-month",style:{gridColumn:y.key+1}},y.label))});const $=[];C.forEach((y,v)=>{y&&$.push(e("span",{key:"w"+v,className:"ddi-heat-weekday",style:{gridRow:v+1}},y))});const B=[];for(let y=0;y<u;y+=1)for(let v=0;v<7;v+=1){const M=S[y*7+v];M&&B.push(e("div",{key:M.date,className:w(M),style:{gridColumn:y+1,gridRow:v+1},onMouseEnter:z=>F(M,z),"aria-label":M.date}))}const W=[];return o.failed>0&&W.push(e("span",{key:"fk",className:"ddi-heat-key"},e("span",{className:"ddi-heat-failbox"}),a("hasFailure"))),W.push(e("span",{key:"ll",className:"ddi-heat-legendlabel"},a("less"))),[0,1,2,3,4].forEach(y=>W.push(e("span",{key:"l"+y,className:"ddi-heat-sample ddi-heat-l"+y}))),W.push(e("span",{key:"lm",className:"ddi-heat-legendlabel"},a("heatMore"))),e("div",{className:"ddi-heat",ref:d},e("div",{className:"ddi-heat-head"},e("div",{className:"ddi-heat-headtit"},e("span",{className:"ddi-heat-title"},a("heatmap")),e("span",{className:"ddi-heat-sub"},a("heatmapYear",{year:(s[0].date||"").slice(0,4)}))),e("div",{className:"ddi-heat-stats"},e("span",{className:"ddi-heat-stat"},e("span",{className:"ddi-heat-dot ddi-heat-dot-ok","aria-hidden":"true"}),e("b",null,String(o.success)),a("success")),e("span",{className:"ddi-heat-stat"},e("span",{className:"ddi-heat-dot ddi-heat-dot-err","aria-hidden":"true"}),e("b",null,String(o.failed)),a("failed")),e("span",{className:"ddi-heat-stat ddi-heat-stat-total"},e("b",null,String(o.total)),a("totalRuns")))),e("div",{className:"ddi-heat-body"},e("div",{className:"ddi-heat-weekdays","aria-hidden":"true"},$),e("div",{className:"ddi-heat-scroll"},e("div",{className:"ddi-heat-canvas"},e("div",{className:"ddi-heat-months",style:Y,"aria-hidden":"true"},K),e("div",{className:"ddi-heat-grid",style:Y,role:"img","aria-label":a("heatmap"),onMouseLeave:()=>n(null)},B)))),e("div",{className:"ddi-heat-foot"},e("span",{className:"ddi-heat-range"},E),e("span",{className:"ddi-heat-legend"},W)),r===null?null:e("div",{className:"ddi-heat-tip",role:"tooltip",style:{left:r.left+"px",top:r.top+"px"}},e("span",{className:"ddi-heat-tipdate"},D(r.cell)),e("span",{className:"ddi-heat-tipmeta"},j(r.cell))))}function Ta({health:t,inRail:i}){const d=c.useRef(null),[r,n]=c.useState(null);if(c.useEffect(()=>{if(!r)return;const u=f=>{const k=f.target;k&&k.closest&&(k.closest(".ddi-issue-pop")||k.closest(".ddi-issue-pill"))||n(null)},x=f=>{f.key==="Escape"&&n(null)},l=()=>n(null);return document.addEventListener("mousedown",u),document.addEventListener("keydown",x),window.addEventListener("scroll",l,!0),window.addEventListener("resize",l,!0),()=>{document.removeEventListener("mousedown",u),document.removeEventListener("keydown",x),window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l,!0)}},[r]),!t||typeof t!="object")return null;const s=t.counts&&typeof t.counts=="object"?t.counts:{},o=Object.keys(s),p=Array.isArray(t.recentIssues)?t.recentIssues:[],w=Array.isArray(t.nextRuns)?t.nextRuns:[],h=H[G()].state||{},m=(u,x,l)=>{if(l&&l.stopPropagation&&l.stopPropagation(),r&&r.index===x){n(null);return}const f=l.currentTarget.getBoundingClientRect(),k=380,N=240,R=9,I=10,C=Math.min(k,Math.max(N,window.innerWidth-24));let E=f.left-R-C,A;E<8?(E=Math.max(8,Math.min(f.left,window.innerWidth-C-8)),A=f.bottom+12):A=Math.max(8,f.top-I),n({issue:u,index:x,left:E,top:A,width:C})},S=i?[]:[e("div",{className:"ddi-section-label"},a("runHealth"))];if(S.push(e("div",{className:"ddi-health-chips"},o.map(u=>e("span",{key:u,className:"ddi-health-chip"},e("span",{className:"ddi-health-num"},String(s[u])),e("span",{className:"ddi-health-label"},h[u]||u))))),p.length>0&&S.push(e("div",{className:"ddi-health-block"},e("div",{className:"ddi-health-title"},a("recentIssues")),p.map((u,x)=>e("div",{key:String(x),className:"ddi-health-row"},e("span",{className:"ddi-pill ddi-pill-err ddi-issue-pill",role:"button",tabIndex:0,"aria-expanded":r&&r.index===x?"true":"false",title:a("recentIssues"),onClick:l=>m(u,x,l),onKeyDown:l=>{(l.key==="Enter"||l.key===" "||l.key==="Spacebar")&&(l.preventDefault(),m(u,x,l))}},h[u.status]||u.status),e("span",{className:"ddi-health-name"},u.title||u.taskId||"\u2014"),e("span",{className:"ddi-card-meta"},de(u.startedAt)))))),w.length>0&&S.push(e("div",{className:"ddi-health-block"},e("div",{className:"ddi-health-title"},a("nextRuns")),w.map((u,x)=>e("div",{key:String(x),className:"ddi-health-row"},e("span",{className:"ddi-health-name"},u.title||u.id),e("span",{className:"ddi-card-meta"},de(u.nextRunAt)))))),o.length===0&&p.length===0&&S.push(e("div",{className:"ddi-empty-hint"},a("noRunRecord"))),r){const u=r.issue||{},x=Array.isArray(u.errors)?u.errors:[];S.push(e("div",{className:"ddi-issue-pop",role:"dialog",style:{left:r.left+"px",top:r.top+"px",width:r.width+"px"}},e("div",{className:"ddi-issue-pop-body"},e("div",{className:"ddi-issue-pop-head"},e("span",{className:"ddi-issue-pop-title"},u.title||u.taskId||"\u2014")),e("div",{className:"ddi-issue-pop-meta"},(h[u.status]||u.status||"\u2014")+" \xB7 "+a("errors",{count:Number(u.errorCount)||0})+" \xB7 "+(u.startedAt?de(u.startedAt):"\u2014")),x.length===0?e("div",{className:"ddi-issue-pop-empty"},a("noRunRecord")):e("div",{className:"ddi-issue-pop-errors"},x.map((l,f)=>e("div",{key:"err"+f,className:"ddi-issue-err"},l.tool||l.call||l.code?e("div",{className:"ddi-issue-errhead"},l.tool?e("span",{className:"ddi-issue-errtool"},l.tool):null,l.call?e("span",{className:"ddi-issue-errcall",title:String(l.call)},String(l.call)):null,l.code?e("code",{className:"ddi-issue-errcode"},String(l.code)):null):null,e("div",{className:"ddi-issue-errmsg"},String(l.message||""))))))))}return e("div",{ref:d,className:i?"ddi-health ddi-health-inrail":"ddi-health"},S)}function Ma({version:t,days:i,onGotoTasks:d}){const r="/summary"+(i&&i!=="0"?"?days="+i:""),n=V(r,t),s=V("/dedup/stats",t);return e(lt,{state:n,onRetry:()=>location.reload()},o=>{const p=s.data||{},w=[{label:a("reports"),value:o.reportCount,hint:o.latestReport||"\u2014",jump:"reports"},{label:a("latestItems"),value:o.latestReportItems,hint:a("items",{count:o.latestReportItems}),jump:"reports"},{label:a("taskTotal"),value:o.taskCount,hint:a("enabledTasks")+" "+o.enabledTasks,jump:"tasks"},{label:a("totalRuns"),value:o.runCount,hint:a("success")+" "+o.successCount+" \xB7 "+a("failed")+" "+o.failureCount,jump:"heatmap"},{label:a("totalErrors"),value:o.totalErrors,hint:a("todayReport")+" "+o.todayRuns,tone:o.totalErrors>0?"err":"",jump:"notices"},{label:a("dedupTotal"),value:p.total??"\u2014",hint:p.lastRunId?a("dedupLast")+" "+p.lastRunId:a("dedupEmpty")}];return e("div",{className:"ddi-stats ddi-stats-full"},w.map(h=>e(zt,{key:h.label,label:h.label,value:h.value,hint:h.hint,tone:h.tone,onClick:h.jump==="tasks"&&d?d:()=>ca(h.jump)})))})}function Ca({version:t,days:i,onOpenReport:d,onGotoTasks:r}){return e("div",{className:"ddi-page-body"},e("div",{id:"ddi-anchor-reports"},e(wa,{version:t,days:i,onOpen:d,onGotoTasks:r})))}function Ra(t,i){const[d,r]=c.useState(()=>{try{const s=typeof localStorage<"u"?localStorage.getItem(t):null;return s===null?i:s==="1"}catch{return i}});return[d,s=>{r(s);try{typeof localStorage<"u"&&localStorage.setItem(t,s?"1":"0")}catch{}}]}function Aa({version:t,onGotoTasks:i,onGotoRuns:d,collapsed:r,onToggle:n}){const s=V("/summary",t);if(r)return e("button",{className:"ddi-rail-toggle",type:"button",title:a("expandRail"),onClick:n},"\u2039");const o=s.data&&s.data.health?s.data.health:null,p=[e("div",{className:"ddi-rail-head"},e("span",{className:"ddi-section-label"},a("runHealth")),e("button",{className:"ddi-rail-toggle",type:"button",title:a("collapseRail"),onClick:n},"\u203A"))];return o?p.push(e(Ta,{health:o,inRail:!0})):p.push(e("div",{className:"ddi-empty-hint"},a("loading"))),p.push(e("div",{id:"ddi-anchor-notices",className:"ddi-rail-block"},e("div",{className:"ddi-section-label"},a("notices")),e(Na,{version:t,inRail:!0}))),e("aside",{className:"ddi-rail"},p)}function qe({label:t,display:i,options:d,multiple:r,onPick:n}){const[s,o]=c.useState(!1),p=d.map(m=>m.separator===!0?{type:"separator",id:String(m.value)}:{id:String(m.value),label:m.label,...Array.isArray(m.sub)?{submenu:m.sub.map(S=>({id:String(S.value),label:S.label}))}:{}}),w=d.filter(m=>m.checked===!0).map(m=>String(m.value)),h=r?{selectedIds:w}:{selectedId:w[0]};return e("div",{className:"ddi-trig-field"},e("span",{className:"ddi-trig-label"},t),e(Qt,{open:s,anchor:e("button",{type:"button",className:"ddi-trig-btn","aria-haspopup":"menu","aria-expanded":s===!0?"true":"false","aria-label":t+"\uFF1A"+i,title:i,onClick:()=>o(m=>!m)},e("span",{className:"ddi-trig-value"},i),e("span",{className:"ddi-trig-caret"},"\u25BE")),items:p,...h,onSelect:m=>{n(m),r||o(!1)},onClose:()=>o(!1),align:"start",portal:!0}))}function It({freq:t,time:i,timeZone:d,weekdays:r,dayOfMonth:n,patch:s,disabled:o}){const p=a(t==="daily"?"freqDaily":t==="weekly"?"freqWeekly":t==="monthly"?"freqMonthly":"freqOnce"),w=e(qe,{label:a("freqLabel"),display:p,options:[["daily","freqDaily"],["weekly","freqWeekly"],["monthly","freqMonthly"],["once","freqOnce"]].map(([f,k])=>({value:f,label:a(k),checked:t===f})),onPick:f=>s({freq:f})}),h=(Array.isArray(r)?r:[]).slice().sort((f,k)=>f-k),m=h.length===0?a("dayNone"):Tt(h),S=e(qe,{label:a("weekdays"),display:m,multiple:!0,options:[{value:"__workdays",label:a("dayWorkdays"),checked:h.join(",")==="1,2,3,4,5"},{value:"__weekend",label:a("dayWeekend"),checked:h.join(",")==="6,7"},{value:"__sep",separator:!0}].concat(Ot.map(f=>({value:String(f.value),label:(H[G()].weekdayNames||[])[f.value-1]||f.label,checked:h.includes(f.value)}))),onPick:f=>{if(f==="__workdays"){s({weekdays:[1,2,3,4,5]});return}if(f==="__weekend"){s({weekdays:[6,7]});return}const k=Number(f);if(!Ot.some(R=>R.value===k))return;const N=h.includes(k)?h.filter(R=>R!==k):h.concat(k).sort((R,I)=>R-I);N.length>0&&s({weekdays:N})}}),u=Number(n),x=n==="last"?a("dayOfMonthLast"):u===1?a("dayFirst"):u===15?a("dayMidMonth"):a("dayOfMonthItem",{day:u}),l=e(qe,{label:a("dayOfMonth"),display:x,options:[{value:"1",label:a("dayFirst"),checked:u===1},{value:"15",label:a("dayMidMonth"),checked:u===15},{value:"last",label:a("dayOfMonthLast"),checked:n==="last"},{value:"__custom",label:a("dayCustom"),checked:n!=="last"&&u!==1&&u!==15,sub:_t.map(f=>({value:String(f),label:a("dayOfMonthItem",{day:f}),checked:n!=="last"&&u===f}))}],onPick:f=>{f!=="__custom"&&s({dayOfMonth:f==="last"?"last":Number(f)})}});return e("div",{className:"ddi-trig-card"+(o===!0?" ddi-trig-card-off":"")},e("div",{className:"ddi-trig-row"},e("div",{className:"ddi-trig-pair"},w,t==="weekly"?S:null,t==="monthly"?l:null),e("div",{className:"ddi-trig-clock"},e("div",{className:"ddi-trig-field"},e("span",{className:"ddi-trig-label"},a("timeLabel")),e("input",{className:"ddi-input ddi-input-time ddi-trig-time",type:"time",value:i,disabled:o===!0,onChange:f=>s({time:f.target.value})})))),e("div",{className:"ddi-trig-row"},e(qe,{label:a("timeZone"),display:d,options:Fa.map(f=>({value:f,label:f,checked:f===d})),onPick:f=>s({timeZone:f})})))}const Lt={edit:"M4 20h4l10-10-4-4L4 16v4Zm10-14 2-2 4 4-2 2",pause:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6",play:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9l5 3-5 3V9Z",copy:"M9 9h9v9H9V9ZM6 15V6h9",sync:"M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 4v4h-4M6 20v-4h4",hibernate:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4",trash:"M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"};function Da({name:t}){return e("span",{className:"ddi-menu-icon","aria-hidden":"true"},e("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:Lt[t]||Lt.edit})))}function Ea({task:t,onOpen:i,onRefresh:d}){const[r,n]=c.useState(!1),[s,o]=c.useState(""),[p,w]=c.useState(""),h=async(u,x)=>{o(x),n(!1),w("");try{if(u==="open"){i(t),o("");return}if(u==="hibernate"){await Z("/task/hibernate",{id:t.id}),d&&d();return}if(u==="sync"){await Z("/task/sync",{id:t.id}),d&&d();return}await Z("/task/action",{id:t.id,action:u,copySuffix:u==="duplicate"?a("copySuffix"):void 0}),d&&d()}catch(l){w(l?.message||a("actionFailed")),o("")}},m=(u,x,l,f)=>e("button",{type:"button",className:"ddi-menu-item"+(f?" "+f:""),onClick:l},e(Da,{name:u}),e("span",null,x)),S=[e("button",{className:"ddi-menu-btn",type:"button",title:a("more"),"aria-haspopup":"menu","aria-expanded":r?"true":"false",onClick:u=>{u.stopPropagation(),n(x=>!x)}},s||"\u22EF")];if(r){const u=[m("edit",a("editTask"),()=>h("open")),m(t.status==="active"?"pause":"play",t.status==="active"?a("pause"):a("resume"),()=>h(t.status==="active"?"pause":"resume")),m("play",a("runNow"),()=>h("run")),m("copy",a("duplicate"),()=>h("duplicate"))];t.origin==="builtin"?(u.push(e("div",{key:"sep",className:"ddi-menu-sep"})),u.push(m("sync",a("syncTemplate"),()=>h("sync"))),u.push(m("hibernate",a("hibernate"),()=>h("hibernate")))):(u.push(e("div",{key:"sep",className:"ddi-menu-sep"})),u.push(m("trash",a("deleteTask"),()=>{typeof window<"u"&&!window.confirm(a("deleteTaskConfirm",{title:t.title||t.id}))||h("delete","\u2026")},"ddi-menu-danger"))),S.push(e("div",{className:"ddi-menu",role:"menu",onClick:x=>x.stopPropagation()},u))}return p&&S.push(e("span",{className:"ddi-action-error"},p)),e("div",{className:"ddi-menu-wrap"},S)}function ae(t){const i=String(t&&t.category||"");return Object.prototype.hasOwnProperty.call(et,i)?i:"daily"}function za({task:t,onOpen:i,picked:d,onPick:r,onRefresh:n}){const s=t.status==="active"?a("enabled"):t.status==="paused"?a("paused"):a("ended"),o=t.status==="active"?" ddi-pill-ok":t.status==="ended"?" ddi-pill-err":"",p=()=>i(t);return e("div",{className:"ddi-task-row"+(d?" ddi-row-picked":"")},e("input",{className:"ddi-pick",type:"checkbox",checked:d===!0,"aria-label":t.title||t.id,onChange:()=>r&&r(),onClick:w=>w.stopPropagation()}),e("div",{className:"ddi-task-iconcell"},e(ve,{category:ae(t)})),e("div",{className:"ddi-task-titleblock",role:"button",tabIndex:0,onClick:p,onKeyDown:w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),p())}},e("div",{className:"ddi-task-namerow"},e("span",{className:"ddi-card-title"},t.title||t.id),e("span",{className:"ddi-cat ddi-cat-"+ae(t)},(H[G()].categories||{})[ae(t)]||ae(t)),t.origin==="builtin"?e("span",{className:"ddi-tag"},a("builtin")):null),t.description?e("div",{className:"ddi-task-desc"},t.description):null),e("div",{className:"ddi-task-sched"},e("div",{className:"ddi-task-sched-trigger"},ut(t)||"\u2014"),t.timeZone?e("div",{className:"ddi-task-sched-zone"},t.timeZone):null),e("div",{className:"ddi-task-next"},e("div",{className:"ddi-task-next-at"},t.nextRunAt?de(t.nextRunAt):"\u2014"),t.nextRunAt?e("div",{className:"ddi-task-next-rel"},ta(t.nextRunAt)):null),e("div",{className:"ddi-task-statuscell"},e(Pe,{className:"ddi-pill"+o},s),e(Ea,{task:t,onOpen:i,onRefresh:n})))}const Ot=[1,2,3,4,5,6,7].map(t=>({value:t,get label(){return(H[G()].weekdayLetters||[])[t-1]||String(t)}})),Fa=["Asia/Shanghai","Asia/Hong_Kong","Asia/Tokyo","Asia/Singapore","Europe/London","Europe/Paris","America/New_York","America/Los_Angeles","UTC"],Ia={standard:"presetStandardName",ptc:"presetPtcName",minimal:"presetMinimalName",cordis:"presetCordisName"};function ct(t,i){const d=Ia[String(t)];return d?a(d):String(i||t||"")}const _t=Array.from({length:31},(t,i)=>i+1);function La(t){return a(t===1?"monthDayLabelStart":t===15?"monthDayLabelMid":"monthDayLabel",{day:t})}function mi(){return[{value:"last",label:a("dayOfMonthLast")}].concat(_t.map(t=>({value:String(t),label:La(t)})))}function Pt(t){if(!t||typeof t!="object")return;const i=String(t.kind||t.cadence||""),d=String(t.time||"").length===5?String(t.time)+":00":String(t.time||""),r=String(t.timeZone||"Asia/Shanghai");if(d){if(i==="weekly"){const n=Array.isArray(t.weekdays)?t.weekdays.map(Number).filter(s=>s>=1&&s<=7).sort((s,o)=>s-o):[];return n.length>0?{kind:"weekly",weekly:{time:d,time_zone:r,weekdays:n}}:void 0}if(i==="monthly"||i==="cron"){const n=t.dayOfMonth==="last"?28:Math.min(31,Math.max(1,Number(t.dayOfMonth)||1)),[s,o]=d.split(":");return{kind:"cron",cron:{expression:o+" "+s+" "+n+" * *",time_zone:r}}}if(i==="daily")return{kind:"daily",daily:{time:d,time_zone:r}}}}function Ht(t){const i=String(t&&(t.kind||t.cadence)||"daily");if(i==="weekly"){const d=Array.isArray(t.weekdays)?t.weekdays.map(Number).filter(n=>n>=1&&n<=7).sort((n,s)=>n-s):[],r=Tt(d);return r?a("freqWeekly")+r:a("freqWeekly")}if(i==="monthly"||i==="cron"){const d=t.dayOfMonth;if(d==="last")return a("freqMonthly")+a("dayOfMonthLast");const r=Number(d);return Number.isFinite(r)&&r>=1&&r<=31?a("freqMonthly")+" "+a("dayOfMonthItem",{day:r}):a("freqMonthly")}return a(i==="once"||i==="at"?"freqOnce":"freqDaily")}function ut(t){const i=Ht(t),d=String(t&&t.time||"").slice(0,5);return d?i+" "+d:i}function Oa(t){const i=String(t||"").toLowerCase(),d=["success","passed","ok","done"].includes(i)?"succeeded":["error","errored"].includes(i)?"failed":["timeout"].includes(i)?"timed_out":["cancelled"].includes(i)?"canceled":i;return d==="succeeded"?{value:a("success"),tone:"ok"}:["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(d)?{value:a("failed"),tone:"err"}:d?{value:(H[G()].state||{})[d]||d,tone:""}:{value:a("notRunYet"),tone:""}}function _a({stats:t,runs:i,runsLabel:d,emptyRunsLabel:r,onOpenRuns:n,onOpenSession:s,onCancelRun:o,exec:p,tech:w}){return e("div",{className:"ddi-overview"},e("div",{className:"ddi-stats"},(t||[]).map((h,m)=>e(zt,{key:String(m),label:h.label,value:h.value,hint:h.hint,tone:h.tone,size:h.size}))),e("div",{className:"ddi-panel"},e("div",{className:"ddi-panel-head"},e("div",{className:"ddi-panel-title"},d),n?e("button",{type:"button",className:"ddi-linkbtn",onClick:n},a("fullRecord")+" \u203A"):null),Array.isArray(i)&&i.length>0?e("div",{className:"ddi-page-body ddi-recent-runs"},i.map((h,m)=>e(pt,{key:String(h.runId||h.sessionId||m),run:h,onCancel:o,onOpenSession:s}))):e("div",{className:"ddi-panel-empty"},r)),e("div",{className:"ddi-panel"},e("div",{className:"ddi-panel-title"},a("execEnv")),e("div",{className:"ddi-env-grid"},(p||[]).map((h,m)=>e("div",{key:String(m),className:"ddi-env-item"},e("div",{className:"ddi-env-label"},h.label),e("div",{className:"ddi-env-value"},h.value||"\u2014")))),Array.isArray(w)&&w.length>0?e("div",{className:"ddi-tech-block"},e("div",{className:"ddi-panel-divider"}),e("div",{className:"ddi-panel-subtitle"},a("techInfo")),w.map((h,m)=>e("div",{key:String(m),className:"ddi-kv"},e("span",{className:"ddi-k"},h.label),e("span",{className:"ddi-v"},h.value||"\u2014")))):null))}function jt({task:t,onBack:i,version:d,onChanged:r,onOpenSession:n}){const[s,o]=c.useState("overview"),p=ft("/runs?taskId="+encodeURIComponent(t.id),d,"runs",20),w=V("/notices",d),h=V("/modes",0),m=V("/workspaces",0),S=[{value:"overview",label:a("overview")},{value:"config",label:a("config")},{value:"runs",label:a("runs")},{value:"notices",label:a("notices")}];let u;if(s==="config")u=e(Bt,{task:t,onSaved:r});else if(s==="notices")u=e(lt,{state:w,onRetry:()=>location.reload(),skeleton:e(Ft)},x=>{const f=(Array.isArray(x.notices)?x.notices:[]).filter(N=>String(N.taskId||"")===String(t.id||""));if(f.length===0)return e(Be,{title:a("noticesEmpty")});const k=N=>N==="error"?" ddi-pill-err":N==="warn"?" ddi-pill-warn":"";return e("div",{className:"ddi-detail-pane"},f.map((N,R)=>e("div",{key:String(R),className:"ddi-notice-row"},e(Pe,{className:"ddi-pill"+k(N.level)},N.level),e("span",{className:"ddi-notice-title"},N.title),e("span",{className:"ddi-card-meta"},N.detail))))});else if(s==="runs"){const x=p.state,l=x.items;x.status==="loading"&&l.length===0?u=e(Ft):x.status==="error"&&l.length===0?u=e("div",{className:"ddi-error"},e("div",{className:"ddi-error-text"},a("loadFailed",{message:x.error})),e(O,{className:"ddi-btn",type:"button",onClick:()=>p.reload()},a("retry"))):l.length===0?u=e(Be,{title:a("noRunRecord")}):u=e("div",null,x.status==="error"?e(He,{message:x.error,code:x.code,onRetry:()=>p.reload()}):null,e("div",{className:"ddi-run-flat"},l.map((f,k)=>e(pt,{key:String(f.runId||f.sessionId||k),run:f,onCancel:r,onOpenSession:n}))),e(je,{shown:l.length,total:x.total,hasMore:x.hasMore,onMore:p.loadMore,busy:p.loadingMore}))}else{const x=p.state.items,l=(H[G()].categories||{})[t.category]||t.category||"\u2014",f=t.origin==="builtin"?a("originBuiltin"):t.origin==="custom"?a("originCustom"):"\u2014",k=(h.data&&Array.isArray(h.data.modes)?h.data.modes:[]).find(F=>String(F.id)===String(t.mode)),N=t.mode?ct(t.mode,k&&(k.title||k.id)):a("autoMode"),R=m.data&&Array.isArray(m.data.workspaces)?m.data.workspaces:[],I=m.data&&typeof m.data.defaultWorkspace=="string"?m.data.defaultWorkspace:"",C=I?R.find(F=>String(F.id)===I):void 0,E=t.workspaceTitle||t.workspace||(C?String(C.title||C.path||I)+"\uFF08"+a("defaultTag")+"\uFF09":a("followDefault")),A=t.state==="dormant",T=A?a("notAdded"):t.status==="active"?a("enabled"):t.status==="ended"?a("ended"):a("paused"),D=A?a("noRunHint"):t.status==="active"?t.nextRunAt?de(t.nextRunAt):a("notRunYet"):t.status==="paused"?a("paused"):a("noRunHint"),j=A?{value:a("notRunYet"),tone:""}:Oa(t.lastDeliveryStatus||(t.lastDelivery?t.lastDelivery.status:""));u=e(_a,{stats:[{label:a("status"),value:T,hint:f,size:"sm"},{label:a("nextRun"),value:D,hint:t.status==="active"?"":a("noAutoRun"),size:"sm"},{label:a("lastResult"),value:j.value,tone:j.tone,hint:t.lastDelivery?de(t.lastDelivery.deliveredAt):a("resultAfterRun"),size:"sm"},{label:a("schedule"),value:Ht(t),hint:[t.time,t.timeZone].filter(Boolean).join(" \xB7 "),size:"sm"}],runs:x.slice(0,3),runsLabel:a("recentRuns",{count:3}),emptyRunsLabel:a("noRunRecord"),onOpenRuns:()=>o("runs"),onOpenSession:n,onCancelRun:r,exec:[{label:a("runMode"),value:N},{label:a("workspace"),value:E},{label:a("category"),value:l}],tech:[{label:a("taskId"),value:t.id},{label:a("origin"),value:f},t.sourceBuiltinId?{label:a("templateId"),value:t.sourceBuiltinId}:null,{label:a("createdAtLabel"),value:t.createdAt?de(t.createdAt):""},{label:a("updatedAtLabel"),value:t.updatedAt?de(t.updatedAt):""}].filter(Boolean)})}return e("div",{className:"ddi-detail"},e("div",null,e(O,{className:"ddi-btn",type:"button",onClick:i},"\u2190 "+a("back"))),e("div",{className:"ddi-detail-head"},e("div",{className:"ddi-detail-titlerow"},e("div",{className:"ddi-detail-identity"},e(ve,{category:ae(t),size:"lg"}),e("div",{className:"ddi-detail-heading"},e("div",{className:"ddi-detail-namerow"},e("h2",{className:"ddi-detail-title"},t.title||t.id),e(Pe,{className:"ddi-pill "+(t.state==="dormant"?"ddi-pill-warn":t.status==="active"?"ddi-pill-ok":t.status==="ended"?"ddi-pill-err":"ddi-pill-warn")},t.state==="dormant"?a("notAdded"):t.status==="active"?a("enabled"):t.status==="ended"?a("ended"):a("paused"))),t.description?e("div",{className:"ddi-detail-sub"},t.description):null)),e("div",{className:"ddi-row-gap"},t.state==="dormant"?e(me,{label:a("addTemplate"),primary:!0,busyLabel:"\u2026",onClick:async()=>{await Z("/task/from-template",{templateId:t.sourceBuiltinId||t.id,title:t.title,description:t.description,instruction:t.instruction,category:t.category,...Pt(t)?{timing:Pt(t)}:{}}),i&&i(),r&&r()}}):null,t.state!=="dormant"&&e(me,{label:a("runNow"),primary:!0,busyLabel:a("running"),onClick:async()=>{await Z("/task/action",{id:t.id,action:"run"}),r&&r()}}),t.state!=="dormant"&&e(me,{label:t.status==="active"?a("pause"):a("resume"),onClick:async()=>{await Z("/task/action",{id:t.id,action:t.status==="active"?"pause":"resume"}),r&&r()}}),t.state!=="dormant"&&t.origin==="builtin"?e(me,{label:a("copyMine"),onClick:async()=>{await Z("/task/copy",{id:t.id}),i&&i(),r&&r()}}):null,t.state!=="dormant"&&t.origin==="builtin"?e(me,{label:a("hibernate"),onClick:async()=>{await Z("/task/hibernate",{id:t.id}),i&&i(),r&&r()}}):null,t.state==="dormant"||t.origin==="builtin"?null:e(me,{label:a("delete"),busyLabel:a("deleting"),onClick:async()=>{typeof window<"u"&&!window.confirm(a("deleteConfirm",{title:t.title||t.id}))||(await Z("/task/action",{id:t.id,action:"delete"}),i&&i(),r&&r())}}))),e("div",{className:"ddi-card-meta"},ut(t))),e(kt,{id:"ddi-task-panes",value:s,options:S,label:a("overview"),disabled:!1,className:"ddi-segmented",onChange:o}),u)}function Bt({task:t,onSaved:i}){const r=(t.origin||(t.builtin?"builtin":"custom"))==="builtin",n=H[G()].categories||{},s=t.effectiveLimits||{},[o,p]=c.useState(t.title||""),[w,h]=c.useState(t.description||""),[m,S]=c.useState(String(t.instruction||"")),[u,x]=c.useState(t.category||"daily"),[l,f]=c.useState(t.kind==="weekly"||t.category==="weekly"?"weekly":t.kind==="monthly"||t.category==="monthly"?"monthly":"daily"),[k,N]=c.useState(t.time||"08:00"),[R,I]=c.useState(t.timeZone||"Asia/Shanghai"),[C,E]=c.useState(t.workspace||""),[A,T]=c.useState(t.workspaceTitle||""),[D,j]=c.useState(t.mode||"dsh-dti-intel"),F=V("/workspaces",0),Y=V("/modes",0),K=c.useRef(!1),$=c.useRef(!1);c.useEffect(()=>{if(t.state!=="dormant"||K.current)return;const g=F.data;if(!g||(K.current=!0,C))return;const L=typeof g.defaultWorkspace=="string"?g.defaultWorkspace:"";if(!L)return;const oe=(Array.isArray(g.workspaces)?g.workspaces:[]).find(Ae=>String(Ae.id)===L);E(L),T(oe?String(oe.title||oe.path||L):L)},[t.state,F.data,C]);const[B,W]=c.useState(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),[y,v]=c.useState(t.dayOfMonth==="last"?"last":Number(t.dayOfMonth)>=1&&Number(t.dayOfMonth)<=31?Number(t.dayOfMonth):1),[M,z]=c.useState(()=>({inApp:t.notifications?.inApp!==!1,onFailure:t.notifications?.onFailure!==!1,onSuccess:t.notifications?.onSuccess!==!1,feishu:t.notifications?.feishu!==!1})),[q,X]=c.useState(""),[Q,ce]=c.useState(""),[ht,fe]=c.useState(""),he=async()=>{ce("testing"),fe("");try{await Z("/feishu/test",{taskId:t.id,dryRun:!1}),ce("ok")}catch(g){ce("fail"),fe(g?.message||String(g))}},We=async g=>{const L={...M,[g]:!M[g]};z(L),X("");try{await Z("/task/notifications",{id:t.id,notifications:L})}catch(U){z(M),X(U?.message||String(U))}},[Te,gt]=c.useState(s.runTimeoutMinutes??60),[Ge,Ze]=c.useState(s.idleTimeoutMinutes??5),[Ye,Gt]=c.useState(s.maxSteps??300),[ge,xt]=c.useState(s.maxToolCalls??1200),[re,ne]=c.useState(""),[xe,be]=c.useState({}),[b,_]=c.useState(""),J=c.useRef(null),te=c.useRef(!1),Me=c.useRef(!1),Ce=c.useRef(null),Ue=c.useRef(!1),Re=c.useRef({});Re.current={title:o,description:w,prompt:m,category:u,freq:l,time:k,timeZone:R,workspace:C,workspaceTitle:A,mode:D,weekdays:B,dayOfMonth:y,runTimeout:Te,idleTimeout:Ge,maxSteps:Ye,maxToolCalls:ge};const Ua=(g=Re.current)=>{const{freq:L,time:U,timeZone:oe,weekdays:Ae,dayOfMonth:De}=g,pe=U.length===5?U+":00":U;if(L==="once"){const[Qe,li]=U.split(":"),ie=new Date;ie.setHours(Number(Qe)||9,Number(li)||0,0,0),ie.getTime()<=Date.now()&&ie.setDate(ie.getDate()+1);const Xe=ci=>String(ci).padStart(2,"0");return{kind:"at",at:{date:ie.getFullYear()+"-"+Xe(ie.getMonth()+1)+"-"+Xe(ie.getDate()),time:Xe(ie.getHours())+":"+Xe(ie.getMinutes())+":00",time_zone:oe}}}const Ee=oe||"Asia/Shanghai";if(L==="weekly")return{kind:"weekly",weekly:{time:pe,time_zone:Ee,weekdays:Ae}};if(L==="monthly"){const Qe=De==="last"?"last":Math.min(31,Math.max(1,Number(De)||1));return{kind:"cron",cron:{expression:pe.split(":")[1]+" "+pe.split(":")[0]+" "+(Qe==="last"?"28":Qe)+" * *",time_zone:Ee}}}return{kind:"daily",daily:{time:pe,time_zone:Ee}}},Zt=t.state==="dormant"&&$.current===!1,Va=()=>{const g=Re.current;return{id:t.id,title:g.title.trim(),prompt:g.prompt.trim(),description:g.description.trim(),kind:g.freq,category:g.category,timeZone:g.timeZone,workspace:Zt?String(t.workspace||""):g.workspace,workspaceTitle:Zt?String(t.workspaceTitle||""):g.workspaceTitle,mode:g.mode,timing:Ua(g),...g.freq==="monthly"?{dayOfMonth:g.dayOfMonth}:{},limits:{runTimeoutMinutes:Number(g.runTimeout),idleTimeoutMinutes:Number(g.idleTimeout),maxSteps:Number(g.maxSteps),maxToolCalls:Number(g.maxToolCalls)},...t.updatedAt?{expectedUpdatedAt:t.updatedAt}:{}}},bt={};o.trim().length===0&&(bt.title=a("titleRequired")),m.trim().length===0&&(bt.instruction=a("instructionRequired"));const ue=g=>xe[g]===!0?bt[g]:void 0,Yt=g=>be(L=>L[g]===!0?L:{...L,[g]:!0}),Ka=()=>Re.current.title.trim().length>0&&Re.current.prompt.trim().length>0,Ve=async()=>{if(J.current!==null&&(clearTimeout(J.current),J.current=null),!Ka()){be({title:!0,instruction:!0}),ne("invalid");return}const g=Va(),L=JSON.stringify(g);if(Ce.current!==null&&Ce.current===L){ne("error");return}if(te.current){Me.current=!0;return}te.current=!0,ne("saving"),_("");try{await Z("/task/save",g),Ce.current=null,Ue.current=!1,ne("saved"),i&&i()}catch(U){Ce.current=L,ne("error"),_(U&&U.message?String(U.message):String(U||""))}finally{te.current=!1,Me.current&&(Me.current=!1,Ve())}},Ke=c.useRef(Ve);Ke.current=Ve;const Ja=()=>{Ce.current=null,Ve()},se=()=>{Ue.current=!0,ne(g=>g==="saving"?g:"pending"),J.current&&clearTimeout(J.current),J.current=setTimeout(()=>{Ke.current()},600)};c.useEffect(()=>()=>{Ue.current&&Ke.current()},[]),c.useEffect(()=>{if(typeof document>"u")return;const g=()=>{document.visibilityState==="hidden"&&Ue.current&&Ke.current()};return document.addEventListener("visibilitychange",g),()=>document.removeEventListener("visibilitychange",g)},[]);const Qa=()=>{const L=[[a("runTimeout"),Te,gt,5,120],[a("idleTimeout"),Ge,Ze,1,30],[a("maxSteps"),Ye,Gt,100,2e3],[a("maxToolCalls"),ge,xt,100,5e3]].map(([U,oe,Ae,De,pe])=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},U,e("span",{className:"ddi-count"},De+"\u2013"+pe)),e("input",{className:"ddi-input",type:"number",value:oe,min:De,max:pe,onChange:Ee=>{Ae(Ee.target.value),se()}})));return e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},a("advanced")),e("div",{className:"ddi-limit-grid"},L))},Xa=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},a("taskTitle"),e("span",{className:"ddi-count"},String(o.length)+"/120")),e("input",{className:"ddi-input",value:o,maxLength:120,"aria-invalid":ue("title")?"true":void 0,onChange:g=>{p(g.target.value),se()},onBlur:()=>Yt("title")}),ue("title")?e("span",{className:"ddi-field-error",role:"alert"},ue("title")):null,r?e("span",{className:"ddi-field-note"},a("builtinNote")):null),$a=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},a("categoryField")),r?e("select",{className:"ddi-select ddi-select-block",value:u,disabled:!0},e("option",{value:u},n[u]||u)):e("select",{className:"ddi-select ddi-select-block",value:u,onChange:g=>{x(g.target.value),se()}},Object.keys(n).map(g=>e("option",{key:g,value:g},n[g])))),ei=e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},a("taskDescription"),e("span",{className:"ddi-count"},String(w.length)+"/500")),e("textarea",{className:"ddi-textarea ddi-textarea-sm",rows:1,value:w,placeholder:a("descriptionPlaceholder"),maxLength:500,onChange:g=>{h(g.target.value),se()}})),ti=e("div",{className:"ddi-field ddi-field-grow"},e("span",{className:"ddi-field-label"},a("taskPrompt")),e("div",{className:"ddi-promptbox","data-invalid":ue("instruction")?"true":void 0},e(va,{className:"ddi-prompt-editor",value:m,placeholder:a("instructionPlaceholder"),ariaLabel:a("taskPrompt"),invalid:ue("instruction")?!0:void 0,onChange:g=>{S(g),se()},onBlur:()=>Yt("instruction")})),ue("instruction")?e("span",{className:"ddi-field-error",role:"alert"},ue("instruction")):null),ai=F.data&&Array.isArray(F.data.workspaces)?F.data.workspaces:[],ii=F.data&&typeof F.data.defaultWorkspace=="string"?F.data.defaultWorkspace:"",di=g=>{const L=g.title||g.path||String(g.id);return String(g.id)===ii?L+"\uFF08"+a("defaultTag")+"\uFF09":L},Je=ai.slice();C&&!Je.some(g=>String(g.id)===String(C))&&Je.push({id:C,title:A||C,path:""});const vt=(Y.data&&Array.isArray(Y.data.modes)?Y.data.modes:[]).slice();!vt.some(g=>String(g.id)===String(D))&&D&&vt.push({id:D,title:D});const ri=e("div",{className:"ddi-field-row"},e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},a("workspace")),e("select",{className:"ddi-select ddi-select-block",value:C,onChange:g=>{const L=Je.find(U=>String(U.id)===g.target.value);$.current=!0,E(g.target.value),T(L?.title||""),se()}},e("option",{value:""},a("followDefault")),Je.map(g=>e("option",{key:String(g.id),value:String(g.id)},di(g))))),e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},a("mode")),e("select",{className:"ddi-select ddi-select-block",value:D,onChange:g=>{j(g.target.value),se()}},vt.map(g=>e("option",{key:String(g.id),value:String(g.id)},ct(g.id,g.title)))))),ni=g=>{g.freq!==void 0&&f(g.freq),g.time!==void 0&&N(g.time),g.timeZone!==void 0&&I(g.timeZone),g.weekdays!==void 0&&W(g.weekdays),g.dayOfMonth!==void 0&&v(g.dayOfMonth),se()},si=e("div",{className:"ddi-form-card"},e("div",{className:"ddi-field"},e("span",{className:"ddi-field-label"},a("trigger")),e(It,{freq:l,time:k,timeZone:R,weekdays:B,dayOfMonth:y,patch:ni}))),oi=[["inApp",a("notifyInApp")],["onFailure",a("notifyOnFailure")],["onSuccess",a("notifyOnSuccess")],["feishu",a("notifyFeishu")]].map(([g,L])=>e("div",{key:g,className:"ddi-notify-row"},e("span",{className:"ddi-notify-label"},L),e(Nt,{checked:M[g]===!0,onChange:()=>We(g),label:L})));return e("div",{className:"ddi-form"},e("div",{className:"ddi-form-grid"},e("div",{className:"ddi-form-headrow"},Xa,$a),e("div",{className:"ddi-form-span"},ei),e("div",{className:"ddi-form-split"},ti,e("div",{className:"ddi-form-side"},ri,si)),e("div",{className:"ddi-form-span"},Qa())),e("div",{className:"ddi-form-section"},e("div",{className:"ddi-section-label"},a("notifySection")),oi,M.feishu?e("div",{className:"ddi-form-note"},a("notifyFeishuHint")):null,e("div",{className:"ddi-form-actions"},e(O,{className:"ddi-btn ddi-btn-sm",type:"button",disabled:Q==="testing",onClick:he},a(Q==="testing"?"testing":"testFeishu")),Q==="ok"?e("span",{className:"ddi-form-ok"},a("feishuOk")):null,Q==="fail"?e("span",{className:"ddi-action-error"},ht):null),q?e("span",{className:"ddi-action-error"},q):null),e("div",{className:"ddi-form-foot"},e("span",{className:"ddi-card-meta"},a("autosaveHint")),re==="pending"?e("span",{className:"ddi-card-meta"},a("autosavePending")):null,re==="saving"?e("span",{className:"ddi-card-meta"},a("autosaving")):null,re==="saved"?e("span",{className:"ddi-form-ok"},a("autosaveSaved")):null,re==="invalid"?e("span",{className:"ddi-action-error"},a("autosaveInvalid")):null,re==="error"?e("span",{className:"ddi-action-error",role:"alert",title:b},b?a("autosaveFailed")+"\uFF1A"+b:a("autosaveFailed")):null,re==="error"?e(O,{type:"button",className:"ddi-btn ddi-btn-sm",onClick:Ja},a("autosaveRetry")):null))}function Pa({task:t,onCancel:i,onOpen:d}){const[r,n]=c.useState(!1),[s,o]=c.useState(""),p=String(t.lastDelivery&&t.lastDelivery.targetSessionId||""),w=String(t.lastDelivery&&t.lastDelivery.deliveredAt||""),h=[w?a("runningSince")+" "+ea(w):"",s||""].filter(Boolean).join(" \xB7 "),m=async S=>{if(S&&S.stopPropagation(),!(typeof window<"u"&&!window.confirm(a("cancelConfirm")))){n(!0),o("");try{await Z("/run/cancel",{sessionId:p}),i&&i()}catch(u){o(u&&u.message?u.message:a("cancelFailed"))}finally{n(!1)}}};return e("div",{className:"ddi-running-row"},e("span",{className:"ddi-running-live"},e("span",{className:"ddi-live-dot","aria-hidden":"true"}),a("runningNow")),e("button",{type:"button",className:"ddi-running-title",onClick:()=>{d&&d()}},t.title||t.id),h?e("span",{className:"ddi-running-meta"},h):null,e("div",{className:"ddi-running-actions"},e(O,{className:"ddi-btn ddi-btn-sm ddi-btn-danger",type:"button",disabled:r||p.length===0,onClick:m},r?"\u2026":a("runCancel")),e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:S=>{S&&S.stopPropagation(),d&&d()}},a("detail"))))}function qt({version:t,onRefresh:i,onOpenSession:d}){const r=V("/tasks",t),[n,s]=c.useState(null),[o,p]=c.useState("all"),[w,h]=c.useState(""),[m,S]=c.useState("recent"),[u,x]=c.useState(()=>new Set),[l,f]=c.useState(""),k=20,[N,R]=c.useState(k),I=T=>x(D=>{const j=new Set(D);return j.has(T)?j.delete(T):j.add(T),j}),C=async T=>{const D=T.status==="active"?"pause":"resume";await Z("/task/action",{id:T.id,action:D}),i&&i()};if(c.useEffect(()=>{R(k)},[o,w,m]),n){const D=(Array.isArray(r.data?.tasks)?r.data.tasks:[]).find(j=>String(j.id)===String(n.id));return e(jt,{task:D||n,version:t,onBack:()=>s(null),onChanged:i,onOpenSession:d})}const E=H[G()].categories||{},A=[e(lt,{state:r,onRetry:()=>location.reload(),skeleton:e(ha)},T=>{if(T&&T.unavailable)return e(Be,{title:a("scheduleUnavailable")});const D=Array.isArray(T.tasks)?T.tasks:[],j=D.filter(v=>v.running),F=[];if(j.length>0&&F.push(e("div",{className:"ddi-running-list"},j.map(v=>e(Pa,{key:v.id,task:v,onCancel:()=>{i&&i()},onOpen:()=>s(v)})))),D.length===0)return F.push(e("div",{className:"ddi-empty"},e("div",{className:"ddi-empty-icon"},"\u2630"),e("div",{className:"ddi-empty-title"},a("tasksEmpty")),e("div",{className:"ddi-empty-hint"},a("tasksHint")),e("div",{className:"ddi-empty-actions"},e("span",{className:"ddi-card-meta"},a("tasksFromTemplateOnly"))))),e("div",{className:"ddi-page-body"},F);const Y={all:D.length};for(const v of D){const M=v.category||"daily";Y[M]=(Y[M]||0)+1}const K=["all",...Object.keys(E)],$=String(w||"").trim().toLowerCase(),W=[...D.filter(v=>o!=="all"&&(v.category||"daily")!==o?!1:$?[v.title,v.description,v.instruction].some(M=>String(M||"").toLowerCase().includes($)):!0)];m==="title"?W.sort((v,M)=>String(v.title||"").localeCompare(String(M.title||""),"zh-Hans-CN")):m==="status"?W.sort((v,M)=>String(v.status||"").localeCompare(String(M.status||""))):W.sort((v,M)=>String(M.lastDelivery?.deliveredAt||"").localeCompare(String(v.lastDelivery?.deliveredAt||"")));const y=W;if(u.size>0){const v=async M=>{const z=[...u],q=[];for(const X of z)try{await Z("/task/action",{id:X,action:M})}catch(Q){q.push(String(Q?.message||Q))}if(q.length>0){f(a("bulkFailed",{count:q.length,total:z.length,reason:q[0]})),x(new Set(z.slice(0,0))),i&&i();return}f(""),x(new Set),i&&i()};F.push(e("div",{className:"ddi-bulk-bar"},e("span",{className:"ddi-card-meta"},a("pickedCount",{count:u.size})),e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>v("pause")},a("pause")),e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>v("resume")},a("resume")),e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>{x(new Set),f("")}},a("clearPicked")))),l&&F.push(e("div",{className:"ddi-banner ddi-banner-err"},e("span",{className:"ddi-banner-text"},l)))}if(F.push(e("div",{className:"ddi-task-filters"},e("div",{className:"ddi-filter-row"},e("span",{className:"ddi-card-meta"},a("sortBy")),[["recent",a("sortRecent")],["title",a("sortTitle")],["status",a("sortStatus")]].map(([v,M])=>e("button",{key:v,type:"button",className:"ddi-filter"+(m===v?" ddi-filter-on":""),onClick:()=>S(v)},M))),e("div",{className:"ddi-type-filter-wrap"},e("select",{className:"ddi-type-filter",value:o,"aria-label":a("filterLabel"),onChange:v=>p(v.target.value)},K.map(v=>e("option",{key:v,value:v},(v==="all"?a("filterAll"):E[v]||v)+" "+(Y[v]||0)))),e(Ut,{className:"ddi-type-filter-chev",size:12})),e("label",{className:"ddi-search"},e(Kt,{size:13}),e("input",{type:"search",value:w,placeholder:a("searchPlaceholder"),"aria-label":a("searchPlaceholder"),onChange:v=>h(v.target.value)})))),y.length===0)F.push(e("div",{className:"ddi-empty-hint"},a("noMatch"),e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:()=>{p("all"),h("")}},a("clearFilter"))));else{const v=(z,q)=>e("button",{className:"ddi-th"+(m===q?" ddi-th-on":""),type:"button",onClick:()=>S(q),"aria-label":a("sortBy")+": "+z},z),M=[e("div",{className:"ddi-table-head"},e("span",null,""),e("span",null,""),e("span",null,v(a("taskCol"),"title")),e("span",null,a("scheduleCol")),e("span",null,a("nextRunCol")),e("span",null,v(a("status"),"status")))];for(const z of y.slice(0,N))M.push(e(za,{key:z.id||z.title,task:z,onOpen:s,onToggle:C,picked:u.has(z.id),onPick:()=>I(z.id),onRefresh:i}));F.push(e("div",{className:"ddi-table"},M)),y.length>N&&F.push(e(je,{shown:N,total:y.length,hasMore:!0,onMore:()=>R(z=>z+k)}))}return e("div",{className:"ddi-page-body"},F)}),e("div",{id:"ddi-anchor-templates"},e(Wa,{version:t,onRefresh:i,onOpen:s}))];return e("div",{className:"ddi-tasks-page"},A)}function Ha(t){const i=String(t&&t.code||"");return i==="NO_ARTIFACT"?a("runErrNoArtifact"):i==="NO_TURN_BOUNDARY"?a("runErrNoTurnBoundary"):i==="unknown_after_restart"?a("runErrUnknownRestart"):i==="recovered_after_restart"?a("runErrRecovered",{status:String(t&&t.status||"")}):i==="SKIPPED_OVERLAP"?a("runErrSkippedOverlap"):String(t&&t.message||"")}function ja({item:t}){const[i,d]=c.useState(!1),r=Ha(t),n=r.length>160||r.includes(`
`);return e("div",{className:"ddi-run-error","data-severity":t.severity||"error"},e("span",{className:"ddi-run-errordot","aria-hidden":"true"}),e("span",{className:"ddi-run-errorbody"},e("span",{className:"ddi-run-errorhead"},t.tool?e("span",{className:"ddi-run-errortool"},t.tool):null,t.call?e("span",{className:"ddi-run-errorcall",title:t.call},t.call):null),e("span",{className:"ddi-run-errormessage"+(n&&!i?" ddi-clamped":""),onClick:n?()=>d(s=>!s):void 0,title:n?a(i?"collapseError":"expandError"):void 0},r),n?e("button",{className:"ddi-run-errormore",type:"button",onClick:()=>d(s=>!s)},a(i?"collapseError":"expandError")):null),t.code?e("code",{className:"ddi-run-errorcode",title:t.code},t.code):null)}function pt({run:t,onCancel:i,onOpenSession:d}){const[r,n]=c.useState(!1),[s,o]=c.useState(!1),[p,w]=c.useState(""),h=String(t.status||"").toLowerCase(),m=["success","passed","ok","done"].includes(h)?"succeeded":["error","errored"].includes(h)?"failed":["timeout"].includes(h)?"timed_out":["cancelled"].includes(h)?"canceled":h,S=(H[G()].state||{})[m]||m,u=["running","starting","queued"].includes(m),x=["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(m),l=T=>{T&&T.stopPropagation(),n(D=>!D)},f=async()=>{o(!0),w("");try{await Z("/run/cancel",{sessionId:t.sessionId}),i&&i()}catch(T){w(T.message||a("cancelFailed"))}finally{o(!1)}},k=Array.isArray(t.errors)?t.errors.filter(T=>T&&T.message):[],N=Math.max(Number(t.errorCount)||0,k.length),R=k.length>0?k:N>0?[{severity:"error",message:t.message||S,code:""}]:[],I=String(t.trigger||""),C=/手动|manual/i.test(I)?a("triggerManual"):I?a("triggerScheduled"):"",E=N>0?e("button",{type:"button",className:"ddi-run-errorbadge","data-tone":x?"error":"warn","aria-expanded":r?"true":"false",title:a(r?"hideErrorDetails":"showErrorDetails"),onClick:l},e("span",{"aria-hidden":"true"},"\u26A0"),a("errors",{count:N}),e("span",{className:"ddi-run-errorchev","aria-hidden":"true"},r?"\u25BE":"\u25B8")):null,A=u&&t.sessionId?e(O,{className:"ddi-btn ddi-btn-sm ddi-btn-danger",type:"button",disabled:s,onClick:T=>{T.stopPropagation(),!(typeof window<"u"&&!window.confirm(a("cancelConfirm")))&&f()}},s?"\u2026":a("runCancel")):t.sessionId&&d?e(O,{className:"ddi-btn ddi-btn-primary ddi-btn-sm",type:"button",onClick:T=>{T.stopPropagation(),d(t.sessionId)}},"\u2197 "+a("openSession")):null;return e("div",{className:"ddi-card ddi-run-row"},e("div",{className:"ddi-run-summary"},e("div",{className:"ddi-run-main"},e("div",{className:"ddi-run-titleline"},e("span",{className:"ddi-card-title"},t.title||t.taskId||"\u2014"),e("span",{className:"ddi-run-status","data-status":m},e("span",{className:"ddi-run-statusdot","aria-hidden":"true"}),S)),e("div",{className:"ddi-run-metaline"},e("span",{className:"ddi-run-meta"},$t(t.startedAt)+(C?" \xB7 "+C:"")),e("span",{className:"ddi-run-meta"},a("duration")+" "+ua(t.durationMs)),e("span",{className:"ddi-run-meta"},a("steps")+" "+(t.steps||0)+" \xB7 "+a("toolCalls")+" "+(t.toolCalls||0)),E)),e("div",{className:"ddi-run-headactions"},A)),r&&R.length>0?e("div",{className:"ddi-run-errors",role:"region","aria-label":a("errorDetailsLabel")},R.map((T,D)=>e(ja,{key:String(D),item:T}))):null,p?e("div",{className:"ddi-action-error"},p):null)}function Se(t,i){return{status:"ready",items:Array.isArray(t&&t[i])?t[i]:[],total:Number(t&&t.total)||0,hasMore:!!(t&&t.hasMore===!0),nextBefore:t&&typeof t.nextBefore=="string"?t.nextBefore:null,invalidCursor:!!(t&&t.invalidCursor===!0),error:"",code:"",counts:t&&t.counts&&typeof t.counts=="object"?t.counts:null,fromCache:!1}}const mt={status:"loading",items:[],total:0,hasMore:!1,nextBefore:null,invalidCursor:!1,error:"",code:"",counts:null,fromCache:!1};function ft(t,i,d,r){const n=Number(r)||40,s=k=>t+"&limit="+n+(k?"&before="+encodeURIComponent(k):""),o=s(""),[p,w]=c.useState(()=>{const k=le(o);return k?{...Se(k.data,d),status:"revalidating",fromCache:!0}:mt}),h=c.useRef(""),m=c.useRef(!1),[S,u]=c.useState(!1),x=c.useCallback((k,N)=>{const R=s(k),I=N?null:le(R);if(!N&&I?w({...Se(I.data,d),status:"revalidating",fromCache:!0}):N||w(mt),I&&!I.fromSnapshot&&i===0&&Date.now()-I.updatedAt<1e3){const C=Se(I.data,d);w({...C,fromCache:!0}),h.current=C.nextBefore||"";return}N&&(m.current=!0,u(!0)),Oe(R,k==="").then(C=>{const E=Se(C,d),A=N&&!E.invalidCursor;w(T=>({...E,items:A?T.items.concat(E.items):E.items})),h.current=E.nextBefore||""}).catch(C=>{const E=C&&C.message?C.message:String(C),A=C&&C.code?C.code:"",T=le(R);w(D=>N&&D.items.length>0?{...D,status:"error",error:E,code:A}:T?{...Se(T.data,d),status:"error",error:E,code:A,fromCache:!0}:{...mt,status:"error",error:E,code:A})}).finally(()=>{N&&(m.current=!1,u(!1))})},[t,d,n,i]);return c.useEffect(()=>{h.current="",x("",!1)},[x,i]),{state:p,loadMore:()=>{!h.current||m.current||x(h.current,!0)},reload:()=>x("",!1),loadingMore:S}}function Ba({version:t,heatmap:i,pickedDay:d,onOpenSession:r}){const[n,s]=c.useState("all"),o="/runs?state="+n,{state:p,loadMore:w,reload:h,loadingMore:m}=ft(o,t,"runs",40),S=p.items.some(f=>["running","starting","queued"].includes(String(f.status||"").toLowerCase()));c.useEffect(()=>{if(!S)return;const f=setInterval(()=>h&&h(),5e3);return()=>clearInterval(f)},[S,h]);const u=p.counts||{all:p.total||0,active:0,succeeded:0,failed:0},x=[["all",a("runFilterAll"),u.all],["active",a("runFilterActive"),u.active],["succeeded",a("runFilterSucceeded"),u.succeeded],["failed",a("runFilterFailed"),u.failed]],l=[];if(i&&l.push(i),l.push(e("div",{className:"ddi-runs-head"},e("div",{className:"ddi-runs-headtext"},e("h2",{className:"ddi-runs-title"},a("runsTitle")),e("span",{className:"ddi-runs-hint"},a("runsHint"))),e("div",{className:"ddi-run-filters",role:"group","aria-label":a("runFilterLabel")},x.map(([f,k,N])=>e("button",{key:f,type:"button",className:"ddi-run-filter","aria-pressed":n===f?"true":"false",onClick:()=>s(f)},e("span",{className:"ddi-run-filterlabel"},k),N>0?e("span",{className:"ddi-run-filtercount"},String(N)):null))))),p.status==="loading")l.push(e(ga));else if(p.status==="error"&&l.push(e(He,{message:p.error,code:p.code,onRetry:h})),p.items.length===0)p.status!=="error"&&l.push(e(Be,{title:a("noRunRecord"),hint:a("logsHint")}));else{const f=p.items.map((k,N)=>e(pt,{key:String(k.runId||k.sessionId||N),run:k,onCancel:h,onOpenSession:r}));l.push(e("div",{className:"ddi-run-flat"},f)),l.push(e(je,{shown:p.items.length,total:p.total,hasMore:p.hasMore,onMore:w,busy:m}))}return e("div",{className:"ddi-runs-page"},l)}function qa({open:t,onClose:i,onCreated:d}){const r=H[G()].categories||{},n=V("/workspaces",0),s=V("/modes",0),[o,p]=c.useState(""),[w,h]=c.useState(""),[m,S]=c.useState(""),[u,x]=c.useState("daily"),[l,f]=c.useState("09:00"),[k,N]=c.useState("Asia/Shanghai"),[R,I]=c.useState([1]),[C,E]=c.useState(1),[A,T]=c.useState(""),[D,j]=c.useState(""),F=c.useRef(!1),Y=c.useRef(!1),[K,$]=c.useState("dsh-dti-intel"),[B,W]=c.useState("research"),[y,v]=c.useState({runTimeoutMinutes:60,idleTimeoutMinutes:5,maxSteps:300,maxToolCalls:1200}),[M,z]=c.useState({inApp:!0,onFailure:!0,onSuccess:!0,feishu:!0}),[q,X]=c.useState(!1),[Q,ce]=c.useState(""),[ht,fe]=c.useState({});if(c.useEffect(()=>{t&&(p(a("newTaskDefaultTitle")),h(""),S(""),x("daily"),f("09:00"),N("Asia/Shanghai"),I([1]),E(1),T(""),j(""),F.current=!1,Y.current=!1,$("dsh-dti-intel"),W("research"),v({runTimeoutMinutes:60,idleTimeoutMinutes:5,maxSteps:300,maxToolCalls:1200}),z({inApp:!0,onFailure:!0,onSuccess:!0,feishu:!0}),X(!1),ce(""),fe({}))},[t]),c.useEffect(()=>{if(!t||F.current)return;const b=n.data;if(!b||(F.current=!0,Y.current||A))return;const _=typeof b.defaultWorkspace=="string"?b.defaultWorkspace:"";if(!_)return;const te=(Array.isArray(b.workspaces)?b.workspaces:[]).find(Me=>String(Me.id)===_);T(_),j(te?String(te.title||te.path||_):_)},[t,n.data,A]),!t)return null;const he={};o.trim().length===0&&(he.title=a("titleRequired")),m.trim().length===0&&(he.instruction=a("instructionRequired"));const We=b=>ht[b]===!0?he[b]:void 0,Te=b=>fe(_=>_[b]===!0?_:{..._,[b]:!0}),gt=async()=>{if(Object.keys(he).length>0){fe({title:!0,instruction:!0});return}X(!0),ce("");try{const b=await Z("/task/create",{title:o.trim(),description:w.trim(),instruction:m.trim(),category:B,mode:K,workspace:Y.current?A:"",workspaceTitle:Y.current?D:"",limits:y,trigger:{cadence:u,time:l,timeZone:k,...u==="weekly"?{weekdays:R}:{},...u==="monthly"?{dayOfMonth:C}:{}},notifications:M});d&&d(b.task||b.result||null)}catch(b){ce(b.message||a("createFailed"))}finally{X(!1)}},Ge=b=>{b.freq!==void 0&&x(b.freq),b.time!==void 0&&f(b.time),b.timeZone!==void 0&&N(b.timeZone),b.weekdays!==void 0&&I(b.weekdays),b.dayOfMonth!==void 0&&E(b.dayOfMonth)},Ze=n.data&&Array.isArray(n.data.workspaces)?n.data.workspaces:[],Ye=n.data&&typeof n.data.defaultWorkspace=="string"?n.data.defaultWorkspace:"",ge=(s.data&&Array.isArray(s.data.modes)?s.data.modes:[]).slice();K&&!ge.some(b=>String(b.id)===String(K))&&ge.push({id:K,title:K});const xt=b=>{const _=b.title||b.path||String(b.id);return String(b.id)===Ye?_+"\uFF08"+a("defaultTag")+"\uFF09":_},re=(b,_,J)=>e("label",{className:"ddi-field"},e("span",{className:"ddi-field-label"},b,J?e("span",{className:"ddi-count"},J):null),_),ne=[["runTimeoutMinutes",a("runTimeout")],["idleTimeoutMinutes",a("idleTimeout")],["maxSteps",a("maxSteps")],["maxToolCalls",a("maxToolCalls")]].map(([b,_])=>e("label",{key:b,className:"ddi-field"},e("span",{className:"ddi-field-label"},_),e("input",{className:"ddi-input",type:"number",value:y[b],onChange:J=>v(te=>({...te,[b]:Number(J.target.value)}))}))),xe=We("title"),be=We("instruction");return e("div",{className:"ddi-modal-backdrop",onMouseDown:b=>{!q&&b.target===b.currentTarget&&i()}},e("div",{className:"ddi-modal ddi-modal-new",role:"dialog","aria-modal":"true","aria-label":a("newTaskTitle")},e("div",{className:"ddi-modal-head"},e("h2",{className:"ddi-detail-title"},a("newTaskTitle")),e(O,{className:"ddi-btn ddi-btn-sm",type:"button",onClick:i,"aria-label":a("cancel")},"\xD7")),e("div",{className:"ddi-modal-headline","data-invalid":xe?"true":void 0},e(ve,{category:B,size:"lg"}),e("input",{className:"ddi-input ddi-modal-title",value:o,maxLength:120,placeholder:a("titlePlaceholder"),"aria-label":a("taskTitle"),"aria-invalid":xe?"true":void 0,onChange:b=>p(b.target.value),onBlur:()=>Te("title")})),xe?e("span",{className:"ddi-field-error",role:"alert"},xe):null,re(a("descriptionField"),e("input",{className:"ddi-input",value:w,maxLength:500,placeholder:a("descriptionPlaceholder"),onChange:b=>h(b.target.value)}),String(w.length)+"/500"),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},a("trigger")),e(It,{freq:u,time:l,timeZone:k,weekdays:R,dayOfMonth:C,patch:Ge,disabled:q})),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},a("instructionField")),e("textarea",{className:"ddi-textarea",rows:8,value:m,placeholder:a("instructionPlaceholder"),"aria-invalid":be?"true":void 0,onChange:b=>S(b.target.value),onBlur:()=>Te("instruction")}),e("div",{className:"ddi-prompt-toolbar"},e("span",null,a("workspace")),e("select",{className:"ddi-select",value:A,onChange:b=>{const _=Ze.find(J=>String(J.id)===b.target.value);Y.current=!0,T(b.target.value),j(_?String(_.title||_.path||""):"")}},e("option",{value:""},a("followDefault")),Ze.map(b=>e("option",{key:String(b.id),value:String(b.id)},xt(b)))),e("span",null,a("categoryField")),e("select",{className:"ddi-select",value:B,onChange:b=>W(b.target.value)},Object.keys(r).map(b=>e("option",{key:b,value:b},r[b]))),e("span",null,a("mode")),e("select",{className:"ddi-select",value:K,onChange:b=>$(b.target.value)},ge.map(b=>e("option",{key:String(b.id),value:String(b.id)},ct(b.id,b.title))))),be?e("span",{className:"ddi-field-error",role:"alert"},be):null),e("details",{className:"ddi-advanced"},e("summary",{className:"ddi-field-label"},a("advanced")),e("div",{className:"ddi-limit-grid"},ne),e("p",{className:"ddi-empty-hint"},a("tasksHint"))),e("div",{className:"ddi-modal-section"},e("span",{className:"ddi-field-label"},a("notifySection")),[["inApp",a("notifyInApp")],["onFailure",a("notifyOnFailure")],["onSuccess",a("notifyOnSuccess")],["feishu",a("notifyFeishu")]].map(([b,_])=>e("div",{key:b,className:"ddi-notify-row"},e("span",{className:"ddi-notify-label"},_),e(Nt,{checked:M[b]===!0,onChange:J=>z(te=>({...te,[b]:J})),label:_}))),e("p",{className:"ddi-empty-hint"},a("notifyHint"))),Q?e("div",{className:"ddi-action-error",role:"alert"},Q):null,e("div",{className:"ddi-modal-actions"},e(O,{className:"ddi-btn",type:"button",onClick:i,disabled:q},a("cancel")),e(O,{className:"ddi-btn ddi-btn-primary",type:"button",onClick:gt,disabled:q},a(q?"creating":"create")))))}function Wa({version:t,onRefresh:i,onOpen:d}){const r=V("/templates",t);if(r.status==="error"&&!r.data)return null;const n=r.data&&Array.isArray(r.data.templates)?r.data.templates:[];return e("div",{className:"ddi-tpl-section"},e("div",{className:"ddi-section-label"},a("sectionTemplates")),n.length===0?e("div",{className:"ddi-empty-hint"},r.data?.total>0?a("allTemplatesAdded"):a("noTemplatesHint")):e("div",{className:"ddi-tpl-grid"},n.map(s=>e("div",{key:s.id,className:"ddi-tpl-card"},e("button",{className:"ddi-tpl-main",type:"button",onClick:()=>d&&d(s),"aria-label":s.title},e("div",{className:"ddi-tpl-head"},e(ve,{category:ae(s),size:"sm"}),e("span",{className:"ddi-tpl-title"},s.title),e("span",{className:"ddi-cat ddi-cat-"+ae(s)},(H[G()].categories||{})[ae(s)]||ae(s))),e("div",{className:"ddi-tpl-summary"},s.description||"\u2014")),e("div",{className:"ddi-tpl-foot"},e("span",{className:"ddi-card-meta"},[s.origin==="builtin"?a("builtin"):a("manual"),ut(s)].filter(Boolean).join(" \xB7 ")),e(O,{className:"ddi-btn ddi-btn-primary ddi-btn-sm",type:"button",onClick:()=>d&&d(s)},"+ "+a("addTemplate")))))))}function Wt(t){aa();const i=t&&typeof t.openSession=="function"?t.openSession:null,[d,r]=c.useState("board"),[n,s]=c.useState(0),[o,p]=c.useState(""),[w,h]=c.useState(""),[m,S]=c.useState(!1),u=[{value:"board",label:a("viewBoard")},{value:"tasks",label:a("viewTasks")},{value:"runs",label:a("viewRuns")}],[x,l]=Ra("ddi.rail.collapsed",!1),[f,k]=c.useState("0"),N=V("/reports?days="+(f||"0")+"&limit=20",n),R=c.useRef(0);R.current||(R.current=Ne());const I=c.useRef(!1);c.useEffect(()=>{const B=Ne(),W=rt||nt;typeof window<"u"&&(window.__DDI_LAST_TIMING__={clickToMountMs:Math.max(0,B-W),mountToBoardMs:null,at:new Date().toISOString()})},[]),c.useEffect(()=>{if(I.current||!N.data)return;I.current=!0;const B=Ne(),W=typeof window<"u"&&window.__DDI_LAST_TIMING__?window.__DDI_LAST_TIMING__:{};typeof window<"u"&&(window.__DDI_LAST_TIMING__={clickToMountMs:typeof W.clickToMountMs=="number"?W.clickToMountMs:Math.max(0,R.current-(rt||nt)),mountToBoardMs:Math.max(0,B-R.current),at:new Date().toISOString()})},[N.data]);const C=()=>e("div",{id:"ddi-anchor-heatmap",className:"ddi-heat-full"},e(Sa,{version:n})),E=d==="board"&&!o&&!N.data&&(N.status==="loading"||N.status==="revalidating");let A;d==="board"?A=o?e(ka,{date:o,onBack:()=>p("")}):E?e(fa):e(Ca,{version:n,days:f,onOpenReport:p,onGotoTasks:()=>r("tasks")}):d==="tasks"?A=e(qt,{version:n,onRefresh:()=>s(B=>B+1),onOpenSession:i}):A=e(Ba,{version:n,heatmap:C(),pickedDay:w,onOpenSession:i});const T=d==="board"&&!o,D=T?e(Ma,{version:n,days:f,onGotoTasks:()=>r("tasks")}):null,j=T?e("div",{className:"ddi-filter-row ddi-board-filter"},e("button",{type:"button",className:"ddi-filter"+(f==="7"?" ddi-filter-on":""),onClick:()=>k("7")},a("days7")),e("button",{type:"button",className:"ddi-filter"+(f==="30"?" ddi-filter-on":""),onClick:()=>k("30")},a("days30")),e("button",{type:"button",className:"ddi-filter"+(f==="0"?" ddi-filter-on":""),onClick:()=>k("0")},a("daysAll")),e(O,{type:"button",className:"ddi-btn ddi-btn-sm ddi-force-refresh",onClick:sa},a("forceRefresh"))):null,F=T?e("div",{className:"ddi-board-head"},j,D):null,Y=T?e("div",{className:"ddi-split"},e("div",{className:"ddi-split-main"},A),e("div",{className:"ddi-split-rail"},e(Aa,{version:n,collapsed:x,onToggle:()=>l(!x),onGotoTasks:()=>r("tasks"),onGotoRuns:()=>r("runs")}))):A,K=E?A:Y,$=()=>S(!0);return e("div",{className:"ddi-page ddi-root"},e("div",{className:"ddi-page-head"},e("div",{className:"ddi-page-titles"},e("h1",{className:"ddi-page-title"},a("title")),e("div",{className:"ddi-page-sub"},a("subtitle"))),e("div",{className:"ddi-page-nav"},e(kt,{id:"ddi-page-tabs",value:d,options:u,label:a("title"),disabled:!1,className:"ddi-segmented",onChange:B=>{Rt(),r(B),p(""),h("")}})),e("div",{className:"ddi-page-actions"},e(O,{className:"ddi-btn ddi-btn-primary",type:"button",onClick:$},"+ "+a("newTask")))),e("div",{className:"ddi-page-scroll"},e(la,{version:n,onRetry:()=>s(B=>B+1)}),E?null:F,K),e(qa,{open:m,onClose:()=>S(!1),onCreated:()=>{S(!1),r("tasks"),s(B=>B+1)}}))}const Ga="ddi.page";function Za(t){const i=()=>{try{t.locale.register(Ga,{zh:H.zh,en:H.en})}catch{}},d=r=>{const n=String(r?.active||"");Fe=n==="zh"||n==="en"?n:null};try{i(),d(t.locale.getSnapshot()),t.on("locale/change",d)}catch{}}function Ya(t){Za(t),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:$e,order:30,label:()=>a("panel")},Mt)),t.slots.inject("main",()=>t.slots.register({name:"main",key:$e,inject:()=>({openSession:i=>{try{const d=t.get?.("uiWorkspace");if(d&&typeof d.openSession=="function")return d.openSession(String(i)),!0}catch{}return!1}})},Wt));try{typeof requestIdleCallback=="function"?requestIdleCallback(_e,{timeout:4e3}):typeof setTimeout=="function"&&setTimeout(_e,2e3)}catch{try{typeof setTimeout=="function"&&setTimeout(_e,2e3)}catch{}}}return ee.name="ddi-daily-page",ee.apply=Ya,ee.inject=["slots","locale"],ee.DdiDailyPage=Wt,ee.TaskDetail=jt,ee.TasksView=qt,ee.TaskConfigForm=Bt,ee.DdiPanelIcon=Mt,ee.PANEL_ID=$e,ee.PAGE_ROUTE=ze,ee.__lazyTest__={readSnapshot:ot,writeSnapshot:At,snapshotKey:Le,SNAPSHOT_KEY:it,SNAPSHOT_VERSION:at,SNAPSHOT_TTL_MS:Ct,SNAPSHOT_MAX_BYTES:dt,clearPageCache:Dt,getPageCache:le,startWarm:_e,markTabClick:Rt},wt.exports}});})();
