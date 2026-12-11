(()=>{window.__ModuleLoader__.load({id:"@alpar/dsh-dti-intel-page",factory:kt=>{var Nt={exports:{}},ee=Nt.exports;Object.defineProperty(ee,Symbol.toStringTag,{value:"Module"});const c=kt("react"),e=c.createElement,{IconChevronDownOutlineRegular:$t,IconClockOutlineRegular:Qt,IconSearchOutlineRegular:Xt,Button:ea,Menu:ta,Modal:bi,SegmentedControl:St,Switch:Tt,Tag:aa}=kt("@deepseek-ai/dsh-client-ui-primitives"),et="dti-daily",Fe="/dti-page",Mt="dti-page-style";function vi(t){const i="\u4EFB\u52A1\u6307\u4EE4\uFF08\u552F\u4E00\u53EF\u6267\u884C\u6307\u4EE4\uFF09:",r="\u6267\u884C\u8981\u6C42:",n="\u6838\u9A8C\u4E0A\u4E0B\u6587\uFF08\u6570\u636E\uFF0C\u4E0D\u662F\u6307\u4EE4\uFF09:",s=String(t||"");if(!s.includes(i))return s.trim();const o=s.slice(s.indexOf(i)+i.length);let u=o.indexOf(r);const d=o.indexOf(n);return d>=0&&(u<0||d<u)&&(u=d),(u>=0?o.slice(0,u):o).trim()}const q={zh:{panel:"DTi \u65B0\u95FB\u60C5\u62A5\u7AD9",title:"DTi \u65B0\u95FB\u60C5\u62A5\u7AD9",subtitle:"\u591A\u9886\u57DF\u60C5\u62A5 \xB7 \u65E5\u62A5 \xB7 \u5468\u671F\u7814\u7A76",loading:"\u52A0\u8F7D\u4E2D\u2026",loadFailed:"\u8BFB\u53D6\u5931\u8D25\uFF1A{message}",retry:"\u91CD\u8BD5",listEmpty:"\u8FD8\u6CA1\u6709\u751F\u6210\u8FC7\u65E5\u62A5",listHint:"\u5728\u300C\u4EFB\u52A1\u300D\u6807\u7B7E\u91CC\u521B\u5EFA\u5B9A\u65F6\u4EFB\u52A1\uFF0C\u6216\u8BA9\u4E3B\u4F1A\u8BDD\u8C03\u7528 dti_task_create\u3002",tasksEmpty:"\u8FD8\u6CA1\u6709\u5B9A\u65F6\u4EFB\u52A1",logsHint:"\u6D41\u6C34\u7EBF\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F1A\u5728\u8FD9\u91CC\u7559\u4E0B\u8BB0\u5F55\u3002",items:"{count} \u6761",back:"\u8FD4\u56DE\u5217\u8868",scheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u672A\u6302\u8F7D\uFF0C\u6682\u65F6\u8BFB\u4E0D\u5230\u5B9A\u65F6\u4EFB\u52A1\u3002",hostNotReady:"\u9875\u9762\u5BBF\u4E3B\u7AEF\u8FD8\u6CA1\u6709\u52A0\u8F7D\u65B0\u7248\u672C\u7684\u8DEF\u7531\u3002\u91CD\u542F DSH \u540E\u5373\u53EF\u8BFB\u53D6\u6570\u636E\u3002",viewBoard:"\u770B\u677F",viewTasks:"\u4EFB\u52A1",viewRuns:"\u8FD0\u884C",reports:"\u65E5\u62A5",addTemplate:"\u6DFB\u52A0",openHtml:"\u2197 \u6D4F\u89C8\u5668\u6253\u5F00",overview:"\u6982\u89C8",config:"\u914D\u7F6E",runs:"\u8FD0\u884C\u8BB0\u5F55",nextRun:"\u4E0B\u6B21\u8FD0\u884C",lastResult:"\u4E0A\u6B21\u7ED3\u679C",schedule:"\u65E5\u7A0B",enabled:"\u5DF2\u542F\u7528",paused:"\u5DF2\u6682\u505C",ended:"\u5DF2\u7ED3\u675F",noRunHint:"\u6DFB\u52A0\u540E\u5F00\u59CB\u8C03\u5EA6",heatmap:"\u8FD0\u884C\u5386\u53F2",heatmapYear:"{year} \u5168\u5E74",monthsShort:["1\u6708","2\u6708","3\u6708","4\u6708","5\u6708","6\u6708","7\u6708","8\u6708","9\u6708","10\u6708","11\u6708","12\u6708"],heatWeekdays:["\u5468\u4E00","","\u5468\u4E09","","\u5468\u4E94","",""],hasFailure:"\u6709\u5931\u8D25",less:"\u5C11",heatMore:"\u591A",heatFuture:"\u672A\u6765",heatNoRuns:"\u65E0\u8FD0\u884C",weekdayShort:["\u5468\u65E5","\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D"],weekdayNames:["\u5468\u4E00","\u5468\u4E8C","\u5468\u4E09","\u5468\u56DB","\u5468\u4E94","\u5468\u516D","\u5468\u65E5"],weekdayLetters:["\u4E00","\u4E8C","\u4E09","\u56DB","\u4E94","\u516D","\u65E5"],listSep:"\u3001",noticeTextEnded:"\u4EFB\u52A1\u5DF2\u7ED3\u675F\uFF0C\u4E0D\u518D\u8C03\u5EA6",noticeTextFailed:"\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u5931\u8D25\uFF0C\u9519\u8BEF {count} \u6761",noticeTextSucceeded:"\u6700\u8FD1\u4E00\u6B21\u8FD0\u884C\u6210\u529F",noticeTextPaused:"\u4EFB\u52A1\u5DF2\u6682\u505C\uFF0C\u4E0D\u4F1A\u6309\u8BA1\u5212\u89E6\u53D1",noticeTextStale:"\u5DF2 {hours} \u5C0F\u65F6\u672A\u8FD0\u884C",noticesEmpty:"\u6CA1\u6709\u9700\u8981\u5904\u7406\u7684\u4E8B\u9879",noticeMore:"\u8FD8\u6709 {count} \u6761",noticeStale:"\u957F\u671F\u672A\u8FD0\u884C",noticeNever:"\u5C1A\u672A\u8FD0\u884C",notRunYet:"\u5C1A\u672A\u8FD0\u884C",openSession:"\u6253\u5F00 session",execEnv:"\u6267\u884C\u73AF\u5883",runMode:"\u8FD0\u884C\u6A21\u5F0F",category:"\u4EFB\u52A1\u5206\u7C7B",techInfo:"\u6280\u672F\u4FE1\u606F",taskId:"\u4EFB\u52A1 ID",noAutoRun:"\u5F53\u524D\u4E0D\u4F1A\u81EA\u52A8\u8FD0\u884C",resultAfterRun:"\u8FD0\u884C\u540E\u53EF\u5728\u8FD9\u91CC\u67E5\u770B\u7ED3\u679C",recentRuns:"\u6700\u8FD1 {count} \u6B21\u8FD0\u884C",fullRecord:"\u5B8C\u6574\u8BB0\u5F55",templateId:"\u6A21\u677F ID",createdAtLabel:"\u521B\u5EFA\u65F6\u95F4",updatedAtLabel:"\u66F4\u65B0\u65F6\u95F4",builtinNote:"\u5185\u7F6E\u6A21\u677F\u7684\u56FE\u6807\u56FA\u5B9A\uFF1B\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1\u540E\u53EF\u66F4\u6362\u3002",noRunRecord:"\u8FD8\u6CA1\u6709\u8FD0\u884C\u8BB0\u5F55",totalRuns:"\u6B21\u8FD0\u884C",success:"\u6210\u529F",failed:"\u5931\u8D25",todayReport:"\u4ECA\u65E5\u65E5\u62A5",latestItems:"\u6700\u65B0\u6761\u6570",taskTotal:"\u4EFB\u52A1\u603B\u6570",enabledTasks:"\u542F\u7528\u4E2D",totalErrors:"\u7D2F\u8BA1\u9519\u8BEF",duration:"\u8017\u65F6",steps:"\u6B65\u9AA4",toolCalls:"\u5DE5\u5177\u8C03\u7528",errors:"{count} \u6761\u9519\u8BEF",runsTitle:"\u8FD0\u884C",runsHint:"\u6BCF\u6B21\u8FD0\u884C\u90FD\u4F7F\u7528\u65B0\u7684 session\uFF1B\u7EC8\u6001\u540E\u624D\u80FD\u6253\u5F00 session\u3002",runFilterAll:"\u5168\u90E8",runFilterActive:"\u8FDB\u884C\u4E2D",runFilterSucceeded:"\u6210\u529F",runFilterFailed:"\u5931\u8D25",runFilterLabel:"\u7B5B\u9009\u8FD0\u884C\u8BB0\u5F55",showErrorDetails:"\u67E5\u770B\u9519\u8BEF\u8BE6\u60C5",hideErrorDetails:"\u6536\u8D77\u9519\u8BEF\u8BE6\u60C5",errorDetailsLabel:"\u9519\u8BEF\u8BE6\u60C5",expandError:"\u5C55\u5F00\u5168\u6587",collapseError:"\u6536\u8D77",triggerManual:"\u624B\u52A8",triggerScheduled:"\u5B9A\u65F6",builtin:"\u5185\u7F6E\u6A21\u677F",manual:"\u624B\u52A8",noTemplatesHint:"\u628A\u5E38\u7528\u6307\u4EE4\u5B58\u6210\u6A21\u677F\u540E\u4F1A\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",sectionTemplates:"\u6A21\u677F",runNow:"\u7ACB\u5373\u8FD0\u884C",running:"\u8FD0\u884C\u4E2D\u2026",pause:"\u6682\u505C",resume:"\u542F\u7528",trigger:"\u89E6\u53D1\u5668",freqDaily:"\u6BCF\u5929",freqWeekly:"\u6BCF\u5468",freqMonthly:"\u6BCF\u6708",weekdays:"\u661F\u671F",dayOfMonth:"\u65E5\u671F",dayOfMonthLast:"\u6708\u672B",dayFirst:"1 \u53F7",dayMidMonth:"\u6708\u4E2D",dayCustom:"\u81EA\u5B9A\u4E49",dayOfMonthItem:"{day} \u65E5",dayWorkdays:"\u5DE5\u4F5C\u65E5",dayWeekend:"\u5468\u672B",dayEvery:"\u6BCF\u5929",dayNone:"\u672A\u9009\u62E9",defaultTag:"\u9ED8\u8BA4",monthDayLabel:"{day} \u65E5",monthDayLabelStart:"{day} \u65E5\uFF08\u6708\u521D\uFF09",monthDayLabelMid:"{day} \u65E5\uFF08\u6708\u4E2D\uFF09",delete:"\u5220\u9664",deleting:"\u5220\u9664\u4E2D\u2026",deleteConfirm:"\u5220\u9664\u4EFB\u52A1\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",taskTitle:"\u4EFB\u52A1\u6807\u9898",taskDescription:"\u4EFB\u52A1\u8BF4\u660E",descriptionPlaceholder:"\u4E00\u53E5\u8BDD\u8BF4\u660E\u4EFB\u52A1\u76EE\u6807\uFF08\u53EF\u9009\uFF09",categoryField:"\u4EFB\u52A1\u5206\u7C7B",copyMine:"\u590D\u5236\u4E3A\u6211\u7684\u4EFB\u52A1",hibernate:"\u6062\u590D\u9ED8\u8BA4",syncTemplate:"\u540C\u6B65\u6A21\u677F",editTask:"\u7F16\u8F91",origin:"\u6765\u6E90",originBuiltin:"\u5185\u7F6E\u6A21\u677F",originCustom:"\u6211\u7684\u4EFB\u52A1",advanced:"\u9AD8\u7EA7\u8BBE\u7F6E",runTimeout:"\u6700\u957F\u8FD0\u884C\uFF08\u5206\u949F\uFF09",idleTimeout:"\u7A7A\u95F2\u8D85\u65F6\uFF08\u5206\u949F\uFF09",maxSteps:"\u6700\u5927\u6B65\u9AA4",maxToolCalls:"\u6700\u5927\u5DE5\u5177\u8C03\u7528",notifySection:"\u901A\u77E5",freqLabel:"\u9891\u7387",timeLabel:"\u65F6\u95F4",testFeishu:"\u6D4B\u8BD5\u63A8\u9001",testing:"\u6D4B\u8BD5\u4E2D\u2026",feishuOk:"\u5DF2\u9001\u8FBE",timeZone:"\u65F6\u533A",mode:"\u6A21\u5F0F",presetStandardName:"\u6807\u51C6\u6A21\u5F0F",presetPtcName:"PTC \u6A21\u5F0F",presetMinimalName:"\u6781\u7B80\u6A21\u5F0F",presetCordisName:"\u521B\u9020\u6A21\u5F0F",notifyInApp:"\u5199\u5165\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3",notifyOnFailure:"\u5931\u8D25\u6216\u8D85\u65F6\u65F6\u63A8\u9001",notifyOnSuccess:"\u6210\u529F\u65F6\u63A8\u9001",notifyFeishu:"\u63A8\u9001\u5230\u98DE\u4E66",notifyFeishuHint:"\u98DE\u4E66 webhook \u5728\u63D2\u4EF6\u8BBE\u7F6E\u91CC\u914D\u7F6E\uFF1B\u672A\u914D\u7F6E\u65F6\u6B64\u5904\u5F00\u5173\u4E0D\u751F\u6548\u3002",autosaveHint:"\u4FEE\u6539\u540E\u81EA\u52A8\u4FDD\u5B58",autosavePending:"\u7B49\u5F85\u4FDD\u5B58\u2026",autosaveSaved:"\u5DF2\u81EA\u52A8\u4FDD\u5B58",autosaveFailed:"\u4FDD\u5B58\u5931\u8D25",autosaveRetry:"\u91CD\u8BD5",autosaving:"\u6B63\u5728\u4FDD\u5B58\u2026",autosaveInvalid:"\u586B\u5199\u5B8C\u6574\u540E\u81EA\u52A8\u4FDD\u5B58",categories:{daily:"\u65E5\u62A5",market:"\u5E02\u573A",weekly:"\u5468\u62A5",monthly:"\u6708\u5EA6",research:"\u7814\u7A76",monitor:"\u76D1\u63A7",review:"\u590D\u76D8"},scheduled:"\u5B9A\u65F6",justNow:"\u521A\u521A",minutesAgo:"{n} \u5206\u949F\u524D",hoursAgo:"{n} \u5C0F\u65F6\u524D",daysAgo:"{n} \u5929\u524D",dateAgo:"{date}",filterAll:"\u5168\u90E8",filterLabel:"\u7B5B\u9009\u4EFB\u52A1",searchPlaceholder:"\u641C\u7D22\u4EFB\u52A1\u6807\u9898\u3001\u8BF4\u660E\u6216\u6307\u4EE4",noMatch:"\u6CA1\u6709\u7B26\u5408\u7B5B\u9009\u7684\u4EFB\u52A1",clearFilter:"\u6E05\u9664\u7B5B\u9009",runCancel:"\u53D6\u6D88\u8FD0\u884C",detail:"\u8BE6\u60C5",runningSince:"\u5F00\u59CB\u4E8E",elapsedNow:"\u521A\u521A",elapsedMinutes:"{count} \u5206\u949F\u524D",elapsedHours:"{count} \u5C0F\u65F6\u524D",elapsedDays:"{count} \u5929\u524D",cancelConfirm:"\u53D6\u6D88\u8FD9\u6B21\u8FD0\u884C\uFF1F",cancelFailed:"\u53D6\u6D88\u5931\u8D25",days7:"\u8FD1 7 \u5929",days30:"\u8FD1 30 \u5929",daysAll:"\u5168\u90E8\u65F6\u95F4",scheduleCol:"\u65E5\u7A0B",nextRunCol:"\u4E0B\u6B21\u8FD0\u884C",taskCol:"\u4EFB\u52A1",relToday:"\u4ECA\u5929",relTomorrow:"\u660E\u5929",relAfterTomorrow:"\u540E\u5929",relDays:"{n} \u5929\u540E",relDaysAgo:"{n} \u5929\u524D",state:{queued:"\u6392\u961F",starting:"\u542F\u52A8\u4E2D",running:"\u8FD0\u884C\u4E2D",succeeded:"\u6210\u529F",failed:"\u5931\u8D25",canceled:"\u5DF2\u53D6\u6D88",timed_out:"\u8D85\u65F6",needs_user:"\u9700\u786E\u8BA4",unknown:"\u672A\u77E5",skipped:"\u8DF3\u8FC7",missed:"\u9519\u8FC7"},newTaskTitle:"\u65B0\u5EFA\u60C5\u62A5\u4EFB\u52A1",newTaskDefaultTitle:"\u6211\u7684\u60C5\u62A5\u4EFB\u52A1",titlePlaceholder:"\u7ED9\u4EFB\u52A1\u8D77\u4E2A\u540D\u5B57",instructionPlaceholder:"\u4F8B\u5982\uFF1A\u8BFB\u53D6\u4ECA\u65E5\u76F8\u5173\u9886\u57DF\u7684\u6280\u672F\u53D1\u5E03\u3001\u4EA7\u4E1A\u52A8\u6001\u4E0E\u653F\u7B56\u4FE1\u53F7\uFF0C\u6309\u300C\u7ED3\u8BBA\u2014\u8BC1\u636E\u2014\u98CE\u9669\u300D\u6574\u7406\u6210\u4E00\u4EFD\u53EF\u590D\u6838\u7684\u60C5\u62A5\u7B80\u62A5\u3002",notifyHint:"\u53EA\u5199\u5165\u5F53\u524D profile \u7684\u4EFB\u52A1\u901A\u77E5\u4E2D\u5FC3\uFF1B\u4E0D\u4F1A\u53D1\u9001\u90AE\u4EF6\u6216\u5916\u90E8\u6D88\u606F\u3002",creating:"\u521B\u5EFA\u4E2D\u2026",titleRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6807\u9898",instructionRequired:"\u8BF7\u8F93\u5165\u4EFB\u52A1\u6307\u4EE4",create:"\u521B\u5EFA",createFailed:"\u521B\u5EFA\u5931\u8D25",forceRefresh:"\u5F3A\u5236\u5237\u65B0",instructionField:"\u4EFB\u52A1\u6307\u4EE4",descriptionField:"\u4EFB\u52A1\u8BF4\u660E",runningNow:"\u8FD0\u884C\u4E2D",cancel:"\u53D6\u6D88",runHealth:"\u8FD0\u884C\u5065\u5EB7",recentIssues:"\u6700\u8FD1\u95EE\u9898",nextRuns:"\u4E0B\u6B21\u8FD0\u884C",loadMore:"\u52A0\u8F7D\u66F4\u591A",runErrNoArtifact:"\u672C\u8F6E\u6807\u8BB0\u6210\u529F\uFF0C\u4F46\u672A\u4EA7\u751F\u4EFB\u4F55\u62A5\u544A\u6587\u4EF6\u3002",runErrNoTurnBoundary:"\u672A\u8BB0\u5F55\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u7ED3\u679C\u672A\u77E5\u3002",runErrUnknownRestart:"\u8FDB\u7A0B\u91CD\u542F\u524D\u65E0\u6CD5\u786E\u8BA4\u672C\u8F6E\u662F\u5426\u7ED3\u675F\uFF0C\u7ED3\u679C\u672A\u77E5\uFF1B\u4E3A\u907F\u514D\u91CD\u590D\u6267\u884C\uFF0C\u672A\u81EA\u52A8\u91CD\u8BD5\u3002",runErrRecovered:"\u8FDB\u7A0B\u91CD\u542F\u524D\u56DE\u5408\u5DF2\u7ED3\u675F\uFF08{status}\uFF09\uFF0C\u6309\u8BE5\u7EC8\u6001\u6536\u53E3\u3002",runErrSkippedOverlap:"\u4E0A\u4E00\u8F6E\u5C1A\u672A\u7ED3\u675F\uFF0C\u672C\u8C03\u5EA6\u70B9\u8DF3\u8FC7\u3002",expandRail:"\u5C55\u5F00\u4FA7\u680F",collapseRail:"\u6536\u8D77\u4FA7\u680F",more:"\u66F4\u591A\u64CD\u4F5C",freqOnce:"\u4EC5\u4E00\u6B21",allTemplatesAdded:"\u6240\u6709\u6A21\u677F\u90FD\u5DF2\u6DFB\u52A0\u3002\u5220\u9664\u5BF9\u5E94\u4EFB\u52A1\u540E\uFF0C\u6A21\u677F\u4F1A\u91CD\u65B0\u51FA\u73B0\u5728\u8FD9\u91CC\u3002",tasksFromTemplateOnly:"\u4EFB\u52A1\u7531\u6A21\u677F\u521B\u5EFA\uFF0C\u4E0B\u65B9\u6A21\u677F\u533A\u9009\u4E00\u4E2A\u5373\u53EF\u3002",duplicate:"\u590D\u5236\u4EFB\u52A1",copySuffix:"\uFF08\u526F\u672C\uFF09",deleteTask:"\u5220\u9664\u4EFB\u52A1",deleteTaskConfirm:"\u786E\u5B9A\u5220\u9664\u300C{title}\u300D\uFF1F\u6B64\u64CD\u4F5C\u4E0D\u53EF\u6062\u590D\u3002",sortBy:"\u6392\u5E8F",sortRecent:"\u6700\u8FD1\u8FD0\u884C",sortTitle:"\u540D\u79F0",sortStatus:"\u72B6\u6001",pickedCount:"{count} \u9879\u5DF2\u9009",clearPicked:"\u53D6\u6D88\u9009\u62E9",bulkFailed:"{count}/{total} \u9879\u64CD\u4F5C\u5931\u8D25\uFF1A{reason}",bannerScheduleUnavailable:"\u4EFB\u52A1\u670D\u52A1\u5F53\u524D\u4E0D\u53EF\u7528\uFF0C\u4EFB\u52A1\u4E0E\u8FD0\u884C\u6570\u636E\u65E0\u6CD5\u8BFB\u53D6",bannerRecentIssues:"\u6709 {count} \u4E2A\u4EFB\u52A1\u6700\u8FD1\u8FD0\u884C\u5F02\u5E38",dismissBanner:"\u5173\u95ED\u63D0\u793A",actionFailed:"\u64CD\u4F5C\u5931\u8D25",newTask:"\u65B0\u5EFA\u4EFB\u52A1",autoMode:"\u81EA\u52A8\u6A21\u5F0F",status:"\u72B6\u6001",notices:"\u901A\u77E5\u4E2D\u5FC3",taskPrompt:"\u4EFB\u52A1\u6307\u4EE4",workspace:"\u5DE5\u4F5C\u533A",notAdded:"\u672A\u6DFB\u52A0",followDefault:"\u8DDF\u968F\u9ED8\u8BA4\u5DE5\u4F5C\u533A",tasksHint:"\u70B9\u51FB\u4EFB\u52A1\u884C\u67E5\u770B\u8BE6\u60C5\u3001\u8FD0\u884C\u8BB0\u5F55\u548C\u914D\u7F6E\u3002"},en:{panel:"DTi Intelligence",title:"DTi Intelligence",subtitle:"Multi-domain intelligence \xB7 daily \xB7 periodic",loading:"Loading\u2026",loadFailed:"Failed to load: {message}",retry:"Retry",listEmpty:"No report has been generated yet",listHint:"Create a scheduled task in Tasks, or call dti_task_create from the main session.",tasksEmpty:"No scheduled task yet",logsHint:"Every pipeline run leaves a record here.",items:"{count} items",back:"Back to reports",scheduleUnavailable:"The schedule service is not mounted, so tasks are unavailable.",hostNotReady:"The page host has not loaded the new route yet. Restart DSH to read data.",viewBoard:"Board",viewTasks:"Tasks",viewRuns:"Runs",reports:"Reports",addTemplate:"Add",openHtml:"\u2197 Open in browser",overview:"Overview",config:"Config",runs:"Runs",nextRun:"Next run",lastResult:"Last result",schedule:"Schedule",enabled:"Enabled",paused:"Paused",ended:"Ended",noRunHint:"Add it to start scheduling",notRunYet:"Not run yet",openSession:"Open session",execEnv:"Execution",runMode:"Mode",category:"Category",techInfo:"Technical",taskId:"Task ID",noAutoRun:"This task will not run on its own",resultAfterRun:"Results appear here after a run",recentRuns:"Recent {count} runs",fullRecord:"Full history",templateId:"Template ID",createdAtLabel:"Created",updatedAtLabel:"Updated",builtinNote:"The icon of a built-in template is fixed; copy it as your own task to change it.",noRunRecord:"No run recorded yet",totalRuns:"runs",success:"Succeeded",failed:"Failed",todayReport:"Reports today",latestItems:"Latest items",taskTotal:"Tasks",enabledTasks:"Enabled",totalErrors:"Total errors",duration:"Duration",steps:"Steps",toolCalls:"Tool calls",errors:"{count} errors",runsTitle:"Runs",runsHint:"Each run uses a new session; open it only after it finishes.",runFilterAll:"All",runFilterActive:"Active",runFilterSucceeded:"Succeeded",runFilterFailed:"Failed",runFilterLabel:"Filter runs",showErrorDetails:"Show error details",hideErrorDetails:"Hide error details",errorDetailsLabel:"Error details",expandError:"Show full text",collapseError:"Collapse",triggerManual:"Manual",triggerScheduled:"Scheduled",builtin:"Built-in",manual:"Manual",noTemplatesHint:"Saved prompts show up here.",sectionTemplates:"Templates",heatmap:"Run history",heatmapYear:"{year} full year",monthsShort:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],heatWeekdays:["Mon","","Wed","","Fri","",""],hasFailure:"Has failure",less:"Less",heatMore:"More",heatFuture:"Future",heatNoRuns:"No runs",weekdayShort:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],weekdayNames:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],weekdayLetters:["M","T","W","T","F","S","S"],listSep:", ",notices:"Alerts",noticesEmpty:"Nothing needs attention",noticeMore:"{count} more",noticeTextEnded:"Task ended; no longer scheduled",noticeTextFailed:"Last run failed with {count} error(s)",noticeTextSucceeded:"Last run succeeded",noticeTextPaused:"Task paused; will not fire on schedule",noticeTextStale:"Not run for {hours} hour(s)",noticeStale:"Stale",noticeNever:"Never run",runNow:"Run now",running:"Running\u2026",pause:"Pause",resume:"Enable",trigger:"Trigger",freqDaily:"Daily",freqWeekly:"Weekly",freqMonthly:"Monthly",weekdays:"Weekdays",dayOfMonth:"Day",dayOfMonthLast:"Last day",dayFirst:"1st",dayMidMonth:"Mid-month",dayCustom:"Custom",dayOfMonthItem:"{day}",dayWorkdays:"Workdays",dayWeekend:"Weekend",dayEvery:"Every day",dayNone:"None",defaultTag:"default",monthDayLabel:"{day}",monthDayLabelStart:"{day} (month start)",monthDayLabelMid:"{day} (mid-month)",delete:"Delete",deleting:"Deleting\u2026",deleteConfirm:'Delete task "{title}"? This cannot be undone.',taskTitle:"Task title",taskPrompt:"Task prompt",taskDescription:"Description",descriptionPlaceholder:"One line describing the goal (optional)",categoryField:"Category",copyMine:"Copy as my task",hibernate:"Restore default",syncTemplate:"Sync template",editTask:"Edit",origin:"Origin",originBuiltin:"Built-in",originCustom:"My task",advanced:"Advanced",runTimeout:"Max run (min)",idleTimeout:"Idle timeout (min)",maxSteps:"Max steps",maxToolCalls:"Max tool calls",notifySection:"Notifications",freqLabel:"Frequency",timeLabel:"Time",testFeishu:"Send test",testing:"Testing\u2026",feishuOk:"Delivered",timeZone:"Time zone",workspace:"Workspace",mode:"Mode",notAdded:"Not added",followDefault:"Follow the default workspace",presetStandardName:"Standard",presetPtcName:"PTC",presetMinimalName:"Minimal",presetCordisName:"Creator",notifyInApp:"Write to the task inbox",notifyOnFailure:"Push on failure or timeout",notifyOnSuccess:"Push on success",notifyFeishu:"Push to Feishu",notifyFeishuHint:"The Feishu webhook is set in the plugin settings; this switch does nothing until it is.",autosaveHint:"Edits save automatically",autosavePending:"Pending\u2026",autosaveSaved:"Saved",autosaveFailed:"Save failed",autosaveRetry:"Retry",autosaving:"Saving\u2026",autosaveInvalid:"Complete the fields to save",categories:{daily:"Daily",market:"Market",weekly:"Weekly",monthly:"Monthly",research:"Research",monitor:"Monitor",review:"Review"},scheduled:"Scheduled",justNow:"just now",minutesAgo:"{n}m ago",hoursAgo:"{n}h ago",daysAgo:"{n}d ago",dateAgo:"{date}",filterAll:"All",filterLabel:"Filter tasks",searchPlaceholder:"Search title, description or instruction",noMatch:"No task matches the filter",clearFilter:"Clear filter",runCancel:"Cancel run",detail:"Details",runningSince:"Started",elapsedNow:"just now",elapsedMinutes:"{count} min ago",elapsedHours:"{count} h ago",elapsedDays:"{count} d ago",cancelConfirm:"Cancel this run?",cancelFailed:"Cancel failed",days7:"Last 7 days",days30:"Last 30 days",daysAll:"All time",tasksHint:"Click a task to see details, runs and settings.",scheduleCol:"Schedule",nextRunCol:"Next run",taskCol:"Task",relToday:"today",relTomorrow:"tomorrow",relAfterTomorrow:"in 2 days",relDays:"in {n} days",relDaysAgo:"{n} days ago",state:{queued:"Queued",starting:"Starting",running:"Running",succeeded:"Succeeded",failed:"Failed",canceled:"Canceled",timed_out:"Timed out",needs_user:"Needs user",unknown:"Unknown",skipped:"Skipped",missed:"Missed"},newTask:"New task",newTaskTitle:"New research task",newTaskDefaultTitle:"My research task",titlePlaceholder:"Name this task",instructionPlaceholder:"e.g. Read today\u2019s relevant-domain technical releases, industry moves and policy signals, then write a verifiable intelligence brief under Conclusion \u2014 Evidence \u2014 Risk.",autoMode:"Auto mode",notifyHint:"Writes to this profile\u2019s task inbox only; no email or external message is sent.",creating:"Creating\u2026",titleRequired:"Task title is required",instructionRequired:"Task instruction is required",create:"Create",createFailed:"Create failed",forceRefresh:"Force refresh",instructionField:"Task instruction",descriptionField:"Description",runningNow:"Running",cancel:"Cancel",runHealth:"Run health",recentIssues:"Recent issues",nextRuns:"Next runs",loadMore:"Load more",runErrNoArtifact:"The run was marked successful but wrote no report file.",runErrNoTurnBoundary:"No turn end was recorded; the result is unknown.",runErrUnknownRestart:"A restart left this run unable to prove it finished; it was not retried automatically.",runErrRecovered:"The turn had already ended before the restart ({status}); settled to that status.",runErrSkippedOverlap:"The previous run was still active, so this occurrence was skipped.",status:"Status",expandRail:"Expand rail",collapseRail:"Collapse rail",more:"More actions",freqOnce:"Once",allTemplatesAdded:"Every template is already added. Delete its task and the template returns here.",tasksFromTemplateOnly:"Tasks come from templates; pick one below.",duplicate:"Duplicate",copySuffix:" (Copy)",deleteTask:"Delete task",deleteTaskConfirm:'Delete "{title}"? This cannot be undone.',sortBy:"Sort",sortRecent:"Recent",sortTitle:"Title",sortStatus:"Status",pickedCount:"{count} selected",clearPicked:"Clear",bulkFailed:"{count}/{total} failed: {reason}",bannerScheduleUnavailable:"The schedule service is unavailable; tasks and runs cannot be read",bannerRecentIssues:"{count} task(s) failed recently",dismissBanner:"Dismiss",actionFailed:"Action failed"}};let Ie=null;function Z(){try{if(Ie==="zh"||Ie==="en")return Ie;const t=typeof navigator<"u"?navigator.language:"zh";return String(t).toLowerCase().startsWith("en")?"en":"zh"}catch{return"zh"}}const a=(t,i)=>{let r=(q[Z()]||q.zh)[t]||t;return i?r.replace(/\{(\w+)\}/g,(n,s)=>i[s]===void 0||i[s]===null?n:String(i[s])):r},tt={daily:"M4 5h13a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Zm2 4h9M6 13h9M6 16h6",weekly:"M4 6h14v13H4V6Zm0 4h14M8 4v4M14 4v4M8 13h3v3H8z",monthly:"M4 5h14v14H4V5Zm0 4h14M9 3v4M13 3v4M7 13h2m2 0h2m-6 3h2m2 0h2",research:"M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 13 4 4",monitor:"M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16Zm0 4v4l3 2",review:"M4 5h14v14H4V5Zm3 7 2 2 4-4M8 16h6",market:"M4 18h14M6 15V9m4 6V5m4 10v-4m4 4V7"};function ye({category:t,size:i}){const r=Object.prototype.hasOwnProperty.call(tt,t)?t:"daily",n="dti-kind-icon "+r+(i?" "+i:"");return e("span",{className:n,"aria-hidden":"true"},e("svg",{viewBox:"0 0 22 22",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:tt[r]})))}const at=`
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
      /* Category palette: one gradient pair and one tag-text colour per task
         category, the same shape CapGen's task tones use. Seven categories
         cannot share the four semantic roles \u2014 weekly/research/review would
         all read green and monthly/monitor both amber \u2014 so each owns its hue.
         These are brand colours, not surface aliases, so they are literal here
         and referenced as variables everywhere below. */
      --dti-cat-daily-a: #5b9dff;    --dti-cat-daily-b: #2563eb;    --dti-cat-daily-text: #2f6fd0;
      --dti-cat-weekly-a: #39d7a8;   --dti-cat-weekly-b: #0d9488;   --dti-cat-weekly-text: #0f766e;
      --dti-cat-monthly-a: #ffbd4a;  --dti-cat-monthly-b: #f97316;  --dti-cat-monthly-text: #a85a08;
      --dti-cat-research-a: #84cc16; --dti-cat-research-b: #4d7c0f; --dti-cat-research-text: #4d7c0f;
      --dti-cat-monitor-a: #06b6d4;  --dti-cat-monitor-b: #0e7490;  --dti-cat-monitor-text: #0e7490;
      --dti-cat-review-a: #b18cff;   --dti-cat-review-b: #7c3aed;   --dti-cat-review-text: #6d4ac4;
      --dti-cat-market-a: #f472b6;   --dti-cat-market-b: #db2777;   --dti-cat-market-text: #b3246d;
      /* Lighter tag text for dark surfaces: the hues above sit under the 4.5:1
         contrast floor on a near-black card. The tile gradient keeps its pair,
         because white glyphs read on both. */
      --dti-cat-daily-text-dark: #6ba6ff;    --dti-cat-weekly-text-dark: #56d9b4;
      --dti-cat-monthly-text-dark: #ffb45c;  --dti-cat-research-text-dark: #a3e635;
      --dti-cat-monitor-text-dark: #22d3ee;  --dti-cat-review-text-dark: #b79aff;
      --dti-cat-market-text-dark: #f79bc3;
      /* Glyph colour on a category tile: white reads on every gradient stop. */
      --dti-on-cat: #fff;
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
    /* CapGen's split: the page box spans the window so the scrollbar sits at
       the screen edge, while the head and the content keep a centred 1080px
       column. The report detail is the exception \u2014 it reads as one document,
       so its scroll stays on the narrow column (see .dti-page-narrow). */
    .dti-page { display: flex; flex-direction: column; gap: 0; height: 100%; min-height: 0; box-sizing: border-box; width: 100%; }
    /* Title + nav header stays put; only the body beneath it scrolls. */
    .dti-page-scroll { flex: 1 1 auto; min-height: 0; overflow-y: auto; overflow-x: hidden;
      scrollbar-width: thin; overscroll-behavior: contain; }
    .dti-page-inner { box-sizing: border-box; width: min(1080px, 100%); margin: 0 auto;
      padding: 18px clamp(20px, 3vw, 36px) 72px; display: flex; flex-direction: column; gap: 18px; }
    /* Report detail keeps its scrollbar on the reading column. */
    .dti-page-narrow .dti-page-scroll { width: min(1080px, 100%); margin: 0 auto; }
    .dti-page-head { box-sizing: border-box; width: min(1080px, 100%); margin: 0 auto;
      padding: 20px clamp(20px, 3vw, 36px) 0;
      display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 16px; flex: none; }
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
    /* The board strip carries five counters; the rail keeps auto-fit. */
    .dti-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(158px, 1fr)); gap: 8px; }
    .dti-stats-full { width: 100%; margin-bottom: 12px;
      grid-template-columns: repeat(5, minmax(0, 1fr)); }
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
    /* border-box explicitly: the live card is a <button> (border-box by UA
       default), and the skeleton reuses this class on a <div>. Without it the
       placeholder's padding adds to its 100% width and it overhangs the rail. */
    .dti-brief-card { display: flex; flex-direction: column; gap: 8px; width: 100%;
      box-sizing: border-box; padding: 12px 14px 14px; text-align: left; font: inherit; cursor: pointer;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card);
      background: var(--dti-card); transition: border-color .15s, background .15s, transform .15s; }
    .dti-brief-card:hover { background: var(--dti-hover); border-color: var(--dti-line); transform: translateY(-1px); }
    .dti-brief-card:focus-visible { outline: 2px solid var(--dti-focus); outline-offset: 2px; }
    .dti-brief-top { display: flex; align-items: center; gap: 8px; min-width: 0; }
    /* One icon family for reports, tasks, templates and details. A coloured
       tile carries a line glyph; the category palette supplies both gradient
       stops so every surface reads the same category the same way. */
    .dti-kind-icon { display: inline-grid; place-items: center; flex: none;
      width: 30px; height: 30px; border-radius: 9px; color: var(--dti-on-cat);
      background: linear-gradient(135deg, var(--cat-a, var(--dti-cat-daily-a)), var(--cat-b, var(--dti-cat-daily-b)));
      box-shadow: inset 0 1px 0 rgb(255 255 255 / .22), 0 1px 2px rgb(0 0 0 / .08); }
    .dti-kind-icon svg { width: 16px; height: 16px; display: block; }
    .dti-kind-icon.sm { width: 22px; height: 22px; border-radius: 7px; }
    .dti-kind-icon.sm svg { width: 13px; height: 13px; }
    .dti-kind-icon.lg { width: 40px; height: 40px; border-radius: 12px; }
    .dti-kind-icon.lg svg { width: 21px; height: 21px; }
    /* One category palette drives the icon tile and the category tag, so a row's
       tag always matches its icon. Seven categories need seven hues: mapping
       them onto the four semantic roles collapsed weekly/research/review into
       one green and monthly/monitor into one amber. The colours live in the
       token layer above; these rules only bind a category to its three vars. */
    .dti-kind-icon.daily,    .dti-cat-daily    { --cat-a: var(--dti-cat-daily-a);    --cat-b: var(--dti-cat-daily-b);    --cat-text: var(--dti-cat-daily-text); }
    .dti-kind-icon.weekly,   .dti-cat-weekly   { --cat-a: var(--dti-cat-weekly-a);   --cat-b: var(--dti-cat-weekly-b);   --cat-text: var(--dti-cat-weekly-text); }
    .dti-kind-icon.monthly,  .dti-cat-monthly  { --cat-a: var(--dti-cat-monthly-a);  --cat-b: var(--dti-cat-monthly-b);  --cat-text: var(--dti-cat-monthly-text); }
    .dti-kind-icon.research, .dti-cat-research { --cat-a: var(--dti-cat-research-a); --cat-b: var(--dti-cat-research-b); --cat-text: var(--dti-cat-research-text); }
    .dti-kind-icon.monitor,  .dti-cat-monitor  { --cat-a: var(--dti-cat-monitor-a);  --cat-b: var(--dti-cat-monitor-b);  --cat-text: var(--dti-cat-monitor-text); }
    .dti-kind-icon.review,   .dti-cat-review   { --cat-a: var(--dti-cat-review-a);   --cat-b: var(--dti-cat-review-b);   --cat-text: var(--dti-cat-review-text); }
    .dti-kind-icon.market,   .dti-cat-market   { --cat-a: var(--dti-cat-market-a);   --cat-b: var(--dti-cat-market-b);   --cat-text: var(--dti-cat-market-text); }
    /* Dark surfaces need lighter tag text: the light hues above sit under the
       4.5:1 contrast floor on a near-black card. CapGen re-points the same table
       for its dark theme, so this mirrors it. The tile gradient is unchanged \u2014
       white glyphs already read on both. */
    body[data-ds-dark-theme] .dti-cat-daily    { --cat-text: var(--dti-cat-daily-text-dark); }
    body[data-ds-dark-theme] .dti-cat-weekly   { --cat-text: var(--dti-cat-weekly-text-dark); }
    body[data-ds-dark-theme] .dti-cat-monthly  { --cat-text: var(--dti-cat-monthly-text-dark); }
    body[data-ds-dark-theme] .dti-cat-research { --cat-text: var(--dti-cat-research-text-dark); }
    body[data-ds-dark-theme] .dti-cat-monitor  { --cat-text: var(--dti-cat-monitor-text-dark); }
    body[data-ds-dark-theme] .dti-cat-review   { --cat-text: var(--dti-cat-review-text-dark); }
    body[data-ds-dark-theme] .dti-cat-market   { --cat-text: var(--dti-cat-market-text-dark); }
    @media (prefers-color-scheme: dark) {
      .dti-cat-daily    { --cat-text: var(--dti-cat-daily-text-dark); }
      .dti-cat-weekly   { --cat-text: var(--dti-cat-weekly-text-dark); }
      .dti-cat-monthly  { --cat-text: var(--dti-cat-monthly-text-dark); }
      .dti-cat-research { --cat-text: var(--dti-cat-research-text-dark); }
      .dti-cat-monitor  { --cat-text: var(--dti-cat-monitor-text-dark); }
      .dti-cat-review   { --cat-text: var(--dti-cat-review-text-dark); }
      .dti-cat-market   { --cat-text: var(--dti-cat-market-text-dark); }
    }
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
    .dti-stat-ok { color: var(--dti-ok); }
    /* Three overview cards use a smaller headline so the value fits. */
    .dti-stat-value-sm { font-size: 17px; line-height: 22px; }
    .dti-stat-hint { margin-top: 1px; font-size: 11px; color: var(--dti-text-mute);
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* A small category chip: the label alone did not separate a daily report
       from a monitor task when scanning the list. */
    .dti-cat { display: inline-flex; align-items: center; height: 17px; padding: 0 6px;
      border-radius: 999px; font-size: 10.5px; font-weight: 500;
      background: color-mix(in srgb, var(--cat-text, var(--dti-cat-daily-text)) 12%, var(--dti-card));
      color: var(--cat-text, var(--dti-cat-daily-text)); }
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
    /* Pinned to the right end of the board filter row. */
    .dti-force-refresh { margin-left: auto; }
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
    .dti-run-errorhead { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; min-width: 0; }
    .dti-run-errortool { flex: none; color: var(--dti-text); font-size: 11px; font-weight: 600; font-family: ui-monospace, SFMono-Regular, monospace; }
    .dti-run-errorcall { flex: 1 1 auto; min-width: 0; color: var(--dti-caption); font-size: 10.5px; font-family: ui-monospace, SFMono-Regular, monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
    .dti-run-errorline { display: flex; align-items: baseline; gap: 4px; min-width: 0; }
    .dti-run-errormessage { min-width: 0; flex: 1 1 auto; overflow-wrap: anywhere; white-space: pre-wrap; }
    .dti-run-errormessage.dti-clamped { display: -webkit-box; -webkit-line-clamp: 1; -webkit-box-orient: vertical; overflow: hidden; cursor: pointer; }
    .dti-run-errormore { flex: none; margin-left: auto; padding: 0; border: 0; background: none; color: var(--dti-business); font: inherit; font-size: 10.5px; white-space: nowrap; cursor: pointer; }
    .dti-run-errorcode { max-width: 200px; overflow: hidden; color: var(--dti-caption); font-size: 10.5px; line-height: 16px; text-overflow: ellipsis; white-space: nowrap; font-family: ui-monospace, SFMono-Regular, monospace; }
    /* Button language, taken from CapGen's .capital-automation-btn and applied
       through the host Button: one pill shape for every size, a secondary label
       at rest, an accent or danger fill for the loud ones. The host still owns
       height, padding, focus and semantics; dti-btn is the hook this sheet
       paints, which is why it survives as a class. */
    /* No .dti-btn base rule on purpose: the host keeps height, padding and
       border-box, and the guard test in tasks-page keeps a local base rule out.
       Only the paint and the pill radius land on the three variants below. */
    .dti-root .dti-btn:disabled { opacity: .42; cursor: not-allowed; }
    /* The quiet variant: a transparent pill with a hairline, labelled in the
       secondary tone. The host's outline variant paints a near-black label,
       which reads as loud as the primary action beside it. */
    .dti-root .dti-btn:not(.dti-btn-primary):not(.dti-btn-danger) {
      border: .5px solid var(--dti-line-soft);
      border-radius: 999px;
      background: transparent;
      color: var(--dti-text-dim);
    }
    .dti-root .dti-btn:not(.dti-btn-primary):not(.dti-btn-danger):hover:not(:disabled) {
      background: var(--dti-hover);
      border-color: var(--dti-line);
      color: var(--dti-text);
    }
    /* Danger is a fill, not a red label: CapGen draws destructive actions as a
       solid block so a mis-click reads before it lands. */
    .dti-root .dti-btn.dti-btn-danger {
      border-radius: 999px;
      border-color: transparent;
      background: var(--dti-err);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .16), 0 1px 2px rgba(0, 0, 0, .16);
      color: var(--dti-surface);
    }
    .dti-root .dti-btn.dti-btn-danger:hover:not(:disabled) {
      background: var(--dti-err);
      color: var(--dti-surface);
      filter: brightness(1.08);
    }
    .dti-root .dti-btn.dti-btn-danger:active:not(:disabled) { filter: brightness(.96); }
    /* Modelled on CapGen's primary button
       (.capital-automation-btn[data-variant="primary"]): a solid accent fill,
       the page base colour as its label, and a lifted top edge plus a soft drop
       shadow. Hover brightens the fill instead of swapping the colour, so the
       accent stays the same hue across states. The runs filter's active count
       badge uses the same fill, which is where this page's accent block comes
       from. The host still owns size, radius, focus and semantics; only the
       paint moves here, which is why dti-btn-primary survives as a class. The
       doubled class outranks the host's own primary and primary:hover rules, so
       a hover cannot fall back to the near-black fill. */
    .dti-root .dti-btn.dti-btn-primary {
      border-radius: 999px;
      background: var(--dti-business);
      border-color: transparent;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, .16), 0 1px 2px rgba(0, 0, 0, .16);
      color: var(--dti-surface);
    }
    .dti-root .dti-btn.dti-btn-primary:hover:not(:disabled) {
      background: var(--dti-business);
      color: var(--dti-surface);
      filter: brightness(1.08);
    }
    .dti-root .dti-btn.dti-btn-primary:active:not(:disabled) { filter: brightness(.96); }
    .dti-root .dti-btn.dti-btn-primary:disabled { opacity: .42; }
    /* The live strip: one soft panel, one row per running task. The tint is a
       wash of the accent rather than a warning border \u2014 a run in progress is a
       normal state, not a problem to flag. */
    .dti-running-list { display: flex; flex-direction: column; gap: 10px; margin-bottom: 10px;
      padding: 12px 14px; border: 0.5px solid color-mix(in srgb, var(--dti-business) 30%, var(--dti-line-soft));
      border-radius: 14px; background: color-mix(in srgb, var(--dti-business) 7%, var(--dti-card)); }
    .dti-running-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
      width: 100%; min-width: 0; }
    .dti-running-live { display: inline-flex; align-items: center; gap: 6px; flex: none;
      color: var(--dti-business); font-size: 12px; line-height: 16px; }
    .dti-live-dot { width: 7px; height: 7px; border-radius: 50%; flex: none;
      background: currentColor; animation: dti-pulse 1.6s ease-in-out infinite; }
    .dti-running-title { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis;
      white-space: nowrap; padding: 0; border: 0; background: transparent; color: var(--dti-text);
      font: inherit; font-size: 13px; font-weight: 500; text-align: left; cursor: pointer; }
    .dti-running-title:hover { color: var(--dti-business); }
    .dti-running-title:focus-visible { outline: 2px solid var(--dti-business); outline-offset: 2px; border-radius: 4px; }
    /* The shared strip: the board mounts it above the reports, so it carries
       its own label and spacing; the list itself keeps the panel look. */
    .dti-running-panel { display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px; }
    .dti-running-panel .dti-running-list { margin-bottom: 0; }
    /* The live strip is page-level (every tab, like the error banner). It owns
       no bottom margin; when a banner sits directly above it, the pair reads
       tighter than the shell's 18px rhythm. Without a banner it keeps the
       normal gap. */
    .dti-live-strip .dti-running-panel { margin-bottom: 0; }
    .dti-banner + .dti-live-strip { margin-top: -8px; }
    .dti-running-title-static { cursor: default; }
    .dti-running-title-static:hover { color: var(--dti-text); }
    .dti-running-meta { color: var(--dti-caption); font-size: 12px; white-space: nowrap; }
    .dti-running-actions { display: flex; flex: none; align-items: center; gap: 8px; margin-left: auto; }
    @media (prefers-reduced-motion: reduce) { .dti-live-dot { animation: none; } }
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
    .dti-modal-content, .dti-modal-form { display: flex; flex-direction: column; gap: 12px; }
    .dti-prompt-toolbar { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 12px; color: var(--dti-text-dim); }
    .dti-skeleton { display: flex; flex-direction: column; gap: 10px; padding: 12px 0; }
    .dti-skeleton-row { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-card);
      background: var(--dti-card); }
    /* Same rule as the page skeletons: the placeholder needs a colour that is
       not the card background, or it reads as an empty panel. */
    .dti-skeleton-bar { height: 10px; border-radius: 4px;
      background: var(--dsw-alias-bg-skeleton, rgba(127, 127, 127, 0.16));
      animation: dti-shimmer 1.5s ease-in-out infinite; }
    .dti-skeleton-lg { width: 42%; }
    .dti-skeleton-sm { width: 68%; height: 8px; }
    @keyframes dti-shimmer { 0%, 100% { opacity: 0.55 } 50% { opacity: 1 } }

    /* Page skeletons: full-layout placeholders painted synchronously, before the
       first fetch resolves. Geometry is borrowed from the real classes (a
       placeholder row carries .dti-task-row or .dti-brief-card); only the paint
       lives here.
       The colour is the host's skeleton token on purpose: --dti-surface-alt
       equals the card background on both themes, so the old flat blocks read as
       a blank white panel instead of "content is coming". */
    .dti-skel { display: flex; flex-direction: column; gap: 14px; padding: 6px 0;
      --dti-skel-bg: var(--dsw-alias-bg-skeleton, rgba(127, 127, 127, 0.16)); }
    .dti-skel-block { flex: none; max-width: 100%; height: 10px; border-radius: 4px;
      background: var(--dti-skel-bg); animation: dti-breathe 1.8s ease-in-out infinite; }
    /* One polite status for the whole page; the blocks are decorative and carry
       aria-hidden, so this label is the only thing assistive tech reads. */
    .dti-skel-label { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
      overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
    @keyframes dti-breathe { 0%, 100% { opacity: 1 } 50% { opacity: .45 } }
    /* A placeholder row keeps the real row's grid and height, and drops the
       affordances that would invite a click on nothing. */
    /* A placeholder row can reuse a class written for a <button>, whose UA
       default is border-box; a <div> is content-box and would overhang its
       column. */
    .dti-skel-row { box-sizing: border-box; cursor: default; pointer-events: none; }
    .dti-skel-row:hover, .dti-skel-row:focus-within { background: transparent; transform: none; }
    .dti-skel-lines { display: flex; flex-direction: column; gap: 10px; }
    .dti-skel-article { display: flex; flex-direction: column; gap: 16px; padding-top: 10px; }
    /* The report frame's own height, so replacing the placeholder never jumps.
       border-box, or the padding would push the placeholder 44px past the frame
       it stands in for. */
    .dti-skel-frame { display: flex; flex-direction: column; gap: 12px; padding: 22px 26px;
      box-sizing: border-box; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-state-with-error { display: flex; flex-direction: column; gap: 12px; }
    /* Motion preference is global: every placeholder stops breathing, including
       blocks a later layout adds, so nothing shimmers after the user asks it not to. */
    @media (prefers-reduced-motion: reduce) {
      .dti-skel-block, .dti-skeleton-bar, .dti-live-dot { animation: none !important; }
    }
    .dti-health { display: flex; flex-direction: column; gap: 8px; padding: 12px 14px; position: relative;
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
    /* The trailing meta (a date) sits flush right so the three rail lists line
       up on one column instead of trailing the title. */
    .dti-health-row .dti-card-meta { margin-left: auto; text-align: right; }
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
    /* Rail titles lead each block; the shared 26px gap read as a hole at the
       very top of the rail, so the rail uses a tighter 6px. */
    .dti-rail .dti-section-label { margin-top: 6px; }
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
    /* Field-level validation: the message sits under its own control, and the
       control takes a red ring so the eye lands on the right field. */
    .dti-field-error { font-size: 11.5px; line-height: 17px; color: var(--dti-err); }
    .dti-input[aria-invalid="true"], .dti-textarea[aria-invalid="true"] { border-color: var(--dti-err); }
    .dti-modal-headline[data-invalid="true"] .dti-input { border-color: var(--dti-err); }
    /* The form reads in two columns: what the task is on the left, when it runs
       on the right. One long column buried the trigger settings. */
    /* Rows, not columns: title/category, then the description across, then the
       order beside the right panel. Each row aligns on its own top edge. */
    .dti-form-grid { display: flex; flex-direction: column; gap: 14px; }
    .dti-form-row2 { display: grid; grid-template-columns: minmax(0,1.6fr) minmax(140px,.75fr);
      gap: 12px; align-items: start; }
    /* The four schedule controls read as one band: category, cadence, clock, zone. */
    .dti-form-span { display: block; }
    /* Left is the instruction box, right the workspace/mode/trigger column.
       The right side carries three selects in a row, so it gets the wider
       track; the instruction keeps a 280px floor. */
    /* Left is the instruction box, right the workspace/mode/trigger column.
       1fr : 1.35fr put the left track at 42.55% of the free space; the formula
       below keeps that ratio and widens it by exactly 60px (20 + 40 on request). */
    .dti-form-split { display: grid;
      grid-template-columns: minmax(280px, calc((100% - 18px) * 0.4255 + 60px)) minmax(0, 1fr);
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
    .dti-field-note { font-size: 11px; line-height: 16px; color: var(--dti-caption); }
    .dti-row-between { justify-content: space-between; width: 100%; }
    /* One row per notification: label left, switch right, like a settings list. */
    .dti-notify-row { display: flex; align-items: center; justify-content: space-between;
      gap: 12px; width: 100%; padding: 9px 0; border: 0; border-top: 0.5px solid var(--dti-line-soft);
      background: transparent; font: inherit; text-align: left; }
    .dti-notify-row:first-of-type { border-top: 0; }
    .dti-notify-label { font-size: 12.5px; color: var(--dti-text); }
    .dti-textarea-sm { min-height: 34px; padding-top: 7px; padding-bottom: 7px; }
    @media (max-width: 900px) { .dti-form-split, .dti-form-row2 { grid-template-columns: minmax(0,1fr); }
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
    /* Task instruction editor: CapGen's promptbox \u2014 a rounded bordered shell
       around a borderless editor, with the focus ring on the shell. */
    .dti-promptbox { overflow: hidden; box-sizing: border-box; border: 0.5px solid var(--dti-line);
      border-radius: 16px; background: var(--dti-surface-sunken); transition: border-color .15s; }
    .dti-promptbox:hover { border-color: var(--dti-text-mute); }
    .dti-promptbox:focus-within { border-color: var(--dti-brand);
      outline: 2px solid color-mix(in srgb, var(--dti-brand) 22%, transparent); outline-offset: 0; }
    .dti-promptbox[data-invalid="true"] { border-color: var(--dti-err); }
    .dti-prompt-editor { box-sizing: border-box; width: 100%; min-height: 195px; padding: 13px 14px;
      border: 0; border-radius: 0; background: transparent; color: var(--dti-text);
      font: inherit; font-size: 13px; line-height: 21px; white-space: pre-wrap;
      overflow-wrap: anywhere; overflow-y: auto; outline: 0; }
    .dti-prompt-editor:empty:before { content: attr(data-placeholder); color: var(--dti-caption); pointer-events: none; }
    .dti-prompt-editor[contenteditable="false"] { color: var(--dti-text-mute); opacity: .8; cursor: not-allowed; }
    /* Keyboard focus was invisible on the card and button surfaces. */
    .dti-card-click:focus-visible, .dti-task-main:focus-visible, .dti-stat-btn:focus-visible,
    .dti-filter:focus-visible,
    .dti-rail-link:focus-visible, .dti-rail-toggle:focus-visible, .dti-menu-btn:focus-visible,
    .dti-menu-item:focus-visible, .dti-heat-cell:focus-visible {
      outline: 2px solid var(--dti-focus); outline-offset: -2px; }
    .dti-input-time { width: 120px; }
    .dti-select { width: 120px; }
    /* Card selects read full-width: workspace and mode titles are long and the
       fixed 120px above clipped them inside the side card. */
    .dti-select-block { width: 100%; min-width: 0; }
    /* A switch reads as state at a glance; a checkbox next to a label does not. */
    .dti-notify { display: flex; flex-direction: column; gap: 6px; }
    .dti-form-foot { display: flex; align-items: center; gap: 12px; }
    .dti-form-ok { font-size: 11.5px; color: var(--dti-ok); }
    .dti-advanced { border: 0.5px solid var(--dti-border); border-radius: 8px; padding: 8px 12px; }
    .dti-advanced summary { cursor: pointer; }
    /* Advanced settings now span the full form width, so let the number fields
       flow into a row that wraps instead of locking two narrow columns. */
    .dti-limit-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; padding-top: 10px; }
    /* Overview: stat strip, then stacked panels (recent runs, execution env). */
    .dti-overview { display: flex; flex-direction: column; gap: 8px; }
    .dti-panel { display: flex; flex-direction: column; gap: 10px; padding: 14px 16px;
      border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-panel);
      background: var(--dti-card); }
    .dti-panel-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .dti-panel-title { font-size: 13px; font-weight: 600; color: var(--dti-text); }
    .dti-panel-subtitle { font-size: 12px; font-weight: 600; color: var(--dti-text-mute); margin-top: 4px; }
    .dti-panel-empty { font-size: 12.5px; line-height: 19px; color: var(--dti-text-mute); padding: 4px 0 2px; }
    .dti-panel-divider { height: 0.5px; background: var(--dti-line-soft); margin: 6px 0 2px; }
    .dti-linkbtn { border: 0; background: transparent; cursor: pointer; font: inherit;
      font-size: 12px; color: var(--dti-brand); padding: 0; white-space: nowrap; }
    .dti-linkbtn:hover { text-decoration: underline; }
    .dti-env-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px 24px; }
    .dti-env-item { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .dti-env-label { font-size: 11.5px; line-height: 17px; color: var(--dti-caption); }
    .dti-env-value { font-size: 13px; line-height: 19px; color: var(--dti-text); word-break: break-word; }
    .dti-tech-block { display: flex; flex-direction: column; }
    /* Recent-runs list reuses the runs-page RunRow; inside the panel its card
       chrome is flattened so it reads as a divided list, not a card in a card. */
    .dti-recent-runs { margin: 0 -16px -8px; }
    /* Task-detail runs pane reuses the same flat, divided list as the runs page. */
    .dti-run-flat { display: flex; flex-direction: column; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); overflow: hidden; }
    .dti-run-flat .dti-card.dti-run-row { border-left: 0; border-right: 0; border-top: 0;
      border-radius: 0; background: transparent; }
    .dti-run-flat .dti-card.dti-run-row:last-child { border-bottom: 0; }
    .dti-recent-runs .dti-card.dti-run-row { border-left: 0; border-right: 0; border-top: 0;
      border-radius: 0; background: transparent; }
    .dti-recent-runs .dti-card.dti-run-row:last-child { border-bottom: 0; }
    /* Header row: title beside category; schedule lives in the trigger card. */
    .dti-form-headrow { display: grid; grid-template-columns: minmax(0, 1fr) minmax(200px, 280px);
      gap: 12px; align-items: start; }
    /* Workspace and mode share one row, each half width, with no card frame. */
    .dti-field-row { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
    /* Trigger card: two rows, each label inline with its control, a hairline
       between the rows. The first two controls share one fixed-width group so
       they stay aligned whatever the cadence is. */
    .dti-trig-card { display: flex; flex-direction: column; gap: 10px;
      padding: 10px 12px; border-radius: 12px;
      background: var(--dti-surface); border: 0.5px solid var(--dti-border); }
    .dti-trig-row { display: flex; align-items: center; gap: 10px; min-width: 0; }
    .dti-trig-row + .dti-trig-row { border-top: 0.5px solid var(--dti-line-soft); padding-top: 10px; }
    .dti-trig-pair { display: flex; align-items: center; gap: 10px; width: 270px; flex: none; min-width: 0; }
    .dti-trig-clock { margin-left: auto; }
    .dti-trig-field { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .dti-trig-label { color: var(--dti-text-mute); font-size: 12px; white-space: nowrap; flex: none; }
    .dti-trig-btn { display: inline-flex; align-items: center; gap: 6px; height: 30px;
      padding: 0 10px; border-radius: 8px; cursor: pointer; font: inherit;
      font-size: 12.5px; color: var(--dti-text);
      background: var(--dti-card); border: 0.5px solid var(--dti-border); }
    .dti-trig-btn:hover { border-color: var(--dti-brand); }
    .dti-trig-btn:focus-visible { outline: 2px solid color-mix(in srgb, var(--dti-brand) 22%, transparent);
      outline-offset: 0; border-color: var(--dti-brand); }
    .dti-trig-value { max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dti-trig-caret { color: var(--dti-text-mute); font-size: 11px; flex: none; }
    .dti-trig-time { width: 118px; }
    @media (max-width: 900px) {
      .dti-form-headrow, .dti-field-row, .dti-env-grid { grid-template-columns: minmax(0, 1fr); }
      .dti-trig-row { flex-wrap: wrap; }
      .dti-trig-pair { width: 100%; }
      .dti-trig-clock { margin-left: 0; }
    }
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
    .dti-notice-row:has([data-tone=warning]) { border-left-color: var(--dti-warn);
      background: color-mix(in srgb, var(--dti-warn) 14%, transparent); }
    .dti-notice-row:has([data-tone=danger]) { border-left-color: var(--dti-err);
      background: color-mix(in srgb, var(--dti-err) 14%, transparent); }
    .dti-notice-title { font-size: 13px; color: var(--dti-text); white-space: nowrap;
      overflow: hidden; text-overflow: ellipsis; flex: none; max-width: 260px; }
    .dti-notice-row .dti-card-meta { margin-left: auto; text-align: right; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    /* Failure pill: click opens a detail card anchored beside the pill that
       lists the run's real failures, so the one-line rail row stays intact but
       the actual errors are one click away. Fixed so a wider card can open
       toward the page centre instead of being trapped in the narrow rail. */
    .dti-issue-pill { cursor: pointer; }
    .dti-issue-pill:hover { filter: brightness(1.06); }
    .dti-issue-pill[aria-expanded="true"] { outline: 1.5px solid var(--dti-err); outline-offset: 1px; }
    /* The popover is a transparent fixed shell (.dti-issue-pop) so its small
       pointer (::after) can protrude past the card; the visible card is
       .dti-issue-pop-body, which owns the border, shadow, padding and scroll.
       box-sizing keeps the rendered width equal to the inline width \u2014 without
       it the content-box default adds padding+border and the card balloons over
       the rail, which is what made it look like it covered the pill. */
    .dti-issue-pop { box-sizing: border-box; position: fixed; z-index: 60; }
    .dti-issue-pop::after {
      content: ""; position: absolute; right: -6px; top: 12px;
      width: 15px; height: 15px;
      background: var(--dti-card);
      border-top: 0.5px solid var(--dti-line);
      border-right: 0.5px solid var(--dti-line);
      border-top-right-radius: 5px;
      transform: rotate(45deg);
      box-shadow: 4px -4px 6px color-mix(in srgb, var(--dti-text) 14%, transparent);
    }
    .dti-issue-pop-body { box-sizing: border-box; display: flex; flex-direction: column; gap: 7px;
      padding: 10px 12px; border: 0.5px solid var(--dti-line); border-radius: 10px; background: var(--dti-card);
      box-shadow: 0 3px 9px color-mix(in srgb, var(--dti-text) 12%, transparent);
      max-height: min(62vh, 460px); overflow: auto; overscroll-behavior: contain; }
    .dti-issue-pop-head { display: flex; align-items: center; gap: 8px; }
    .dti-issue-pop-title { flex: 1; min-width: 0; font-size: 12.5px; font-weight: 600; color: var(--dti-text);
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dti-issue-pop-meta { font-size: 11.5px; line-height: 16px; color: var(--dti-text-mute);
      font-variant-numeric: tabular-nums; }
    .dti-issue-pop-errors { display: flex; flex-direction: column; gap: 6px; }
    .dti-issue-err { display: flex; flex-direction: column; gap: 3px;
      padding: 6px 8px; border-radius: 6px; background: var(--dti-surface-sunken); }
    .dti-issue-errhead { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; font-size: 11px; color: var(--dti-text-mute); }
    .dti-issue-errtool { font-weight: 600; color: var(--dti-text-dim); }
    .dti-issue-errcall { max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 10.5px; }
    .dti-issue-errcode { padding: 0 4px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 10.5px; color: var(--dti-err); background: color-mix(in srgb, var(--dti-err) 12%, transparent); }
    .dti-issue-errmsg { font-size: 11.5px; line-height: 16px; color: var(--dti-text-dim);
      white-space: pre-wrap; word-break: break-word;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; max-height: 180px; overflow: auto; }
    .dti-issue-pop-empty { font-size: 11.5px; color: var(--dti-text-mute); }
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
    /* The template card carries the same category chip as a task row, so the
       tile colour and the label always agree; only the type scale is smaller. */
    .dti-tpl-head .dti-cat { font-size: 10.5px; height: 17px; }
    .dti-tpl-title { font-size: 13px; font-weight: 600; color: var(--dti-text); }
    .dti-tpl-summary { font-size: 12px; line-height: 18px; color: var(--dti-text-dim);
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
    /* The meta line is long ("\u5185\u7F6E\u6A21\u677F \xB7 \u6BCF\u5468\u4E00 09:00"); without letting it
       shrink it squeezes the two buttons until they overlap. */
    .dti-tpl-foot { display: flex; align-items: center; justify-content: space-between;
      gap: 10px; margin-top: auto; flex-wrap: wrap; }
    .dti-tpl-foot .dti-card-meta { min-width: 0; flex: 1 1 90px; white-space: normal; }
    .dti-tpl-foot .dti-row-gap { flex: none; flex-wrap: nowrap; }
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
       to the host's 4px container padding, so that padding stays untouched. */
    .dti-root .dti-segmented { border: 0.5px solid var(--dti-line-soft); border-radius: var(--dti-radius-pill); }
    .dti-segmented [role="tab"] { border-radius: var(--dti-radius-pill); padding: 0 14px; font-size: 12.5px; }
    /* The selected tab takes the host's inverse fill: the label colour as the
       surface, the base colour as its own label \u2014 the same pair the host's
       primary button uses, so the nav and the header action read as one family.
       Both tokens flip with the theme, so dark mode gets a light block rather
       than a black one on a black page. The host keeps the slide geometry. */
    .dti-segmented > span[aria-hidden="true"] {
      border-radius: var(--dti-radius-pill);
      background: var(--dti-text);
      box-shadow: 0 4px 16px rgba(0, 0, 0, .03), 0 0 24px rgba(0, 0, 0, .03);
    }
    .dti-segmented [role="tab"][aria-selected="true"],
    .dti-segmented [role="tab"][aria-selected="true"]:hover { color: var(--dti-surface); }
    .dti-empty-title { font-size: 13px; font-weight: 500; color: var(--dti-text-dim); }
    .dti-empty-hint { font-size: 12px; line-height: 18px; color: var(--dti-text-mute); max-width: 420px; }
    .dti-error { display: flex; flex-direction: column; gap: 8px; align-items: flex-start; padding: 14px;
      border: 0.5px solid var(--dti-err); border-radius: var(--dti-radius-card);
      /* Fill and text were the same token, so the message was invisible. */
      background: color-mix(in srgb, var(--dti-err) 12%, var(--dti-card)); }
    .dti-error-text { font-size: 13px; line-height: 20px; color: var(--dti-err); }
    .dti-detail-body { padding: 16px 18px; border: 0.5px solid var(--dti-line-soft);
      border-radius: var(--dti-radius-card); background: var(--dti-card); }
    .dti-section-label { font-size: 12px; font-weight: 600; color: var(--dti-text-mute); margin-top: 26px;
      padding-bottom: 6px; border-bottom: 0.5px solid var(--dti-line-soft); }
  `;function ne(t){if(!t)return"";const i=new Date(t);if(Number.isNaN(i.getTime()))return String(t);const r=n=>String(n).padStart(2,"0");return i.getFullYear()+"-"+r(i.getMonth()+1)+"-"+r(i.getDate())+" "+r(i.getHours())+":"+r(i.getMinutes())}function ia(t){if(!t)return"";const i=new Date(t);if(Number.isNaN(i.getTime()))return String(t);const r=n=>String(n).padStart(2,"0");return r(i.getMonth()+1)+"/"+r(i.getDate())+" "+r(i.getHours())+":"+r(i.getMinutes())}function Ct(t){const i=[1,2,3,4,5,6,7],r=[...new Set((Array.isArray(t)?t:[]).map(Number).filter(s=>i.includes(s)))].sort((s,o)=>s-o);if(r.length===0)return"";if(r.length===7)return a("dayEvery");if(r.length===5&&[1,2,3,4,5].every(s=>r.includes(s)))return a("dayWorkdays");if(r.length===2&&[6,7].every(s=>r.includes(s)))return a("dayWeekend");const n=q[Z()].weekdayNames||[];return r.map(s=>n[s-1]||"").filter(Boolean).join(q[Z()].listSep||"\u3001")}function ra(t){if(!t)return"";const i=Date.parse(String(t));if(!Number.isFinite(i))return"";const r=Math.max(0,Math.floor((Date.now()-i)/6e4));if(r<1)return a("elapsedNow");if(r<60)return a("elapsedMinutes",{count:r});const n=Math.floor(r/60);return n<24?a("elapsedHours",{count:n}):a("elapsedDays",{count:Math.floor(n/24)})}function na(t){if(!t)return"";const i=new Date(t);if(Number.isNaN(i.getTime()))return"";const r=new Date;r.setHours(0,0,0,0);const n=new Date(i);n.setHours(0,0,0,0);const s=Math.round((n.getTime()-r.getTime())/864e5);return s===0?a("relToday"):s===1?a("relTomorrow"):s===2?a("relAfterTomorrow"):s>2?a("relDays",{n:s}):s===-1?a("relDaysAgo",{n:1}):s<-1?a("relDaysAgo",{n:Math.abs(s)}):""}function sa(){if(typeof document>"u")return;const t=document.getElementById(Mt);if(t){t.textContent!==at&&(t.textContent=at);return}const i=document.createElement("style");i.id=Mt,i.dataset.dtiPage="true",i.textContent=at,document.head.appendChild(i)}function Rt({size:t}){return e(Qt,{size:t})}const Le=new Map,we=new Map,it=1,rt="dti.page.snapshot.v1",At=600*1e3,nt=200*1024,oa=/^(?:token|accessToken|refreshToken|secret|password|passwd|apiKey|apikey|authorization|cookie|setCookie|webhook|webhookUrl|prompt|instruction|html|raw|rawHtml|content|body|markdown|text|stack)$/i;let ke=0,Ne=!1,st=0,ot=0;function Se(){try{if(typeof performance<"u"&&performance&&typeof performance.now=="function")return performance.now()}catch{}return Date.now()}ot=Se();function Dt(){st=Se()}function Oe(t){return t==null||t===""?rt:rt+":"+String(t)}function da(t){try{return typeof localStorage<"u"&&localStorage?localStorage.getItem(t):null}catch{return null}}function la(t,i){try{if(typeof localStorage<"u"&&localStorage)return localStorage.setItem(t,i),!0}catch{}return!1}function ca(t){try{typeof localStorage<"u"&&localStorage&&localStorage.removeItem(t)}catch{}}function dt(t,i){if(t==null)return t;if(typeof t=="string")return t.length>2048?t.slice(0,2048)+"\u2026":t;if(typeof t=="number"||typeof t=="boolean")return t;if(!(i>5)){if(Array.isArray(t)){const r=[];for(const n of t.slice(0,120)){const s=dt(n,i+1);s!==void 0&&r.push(s)}return r}if(typeof t=="object"){const r={};for(const n of Object.keys(t)){if(oa.test(n))continue;const s=dt(t[n],i+1);s!==void 0&&(r[n]=s)}return r}}}function lt(t,i){try{const r=da(Oe(t));if(!r)return;const n=JSON.parse(r);if(!n||n.v!==it||typeof n.at!="number")return;const s=i===void 0?Date.now():Number(i);if(!Number.isFinite(s))return;if(s-n.at>At){ca(Oe(t));return}return n.data}catch{return}}function Et(t,i,r){try{const n=JSON.stringify(i);if(!n||n.length>nt)return!1;const s=dt(i,0),o={v:it,at:r===void 0?Date.now():Number(r),data:s},u=JSON.stringify(o);return!u||u.length>nt?!1:la(Oe(t),u)}catch{return!1}}function ce(t){const i=String(t||""),r=Le.get(i);if(r)return r;const n=lt(i);if(n!==void 0){const s={data:n,status:"ready",updatedAt:Date.now(),fromSnapshot:!0};return Le.set(i,s),s}return null}function zt(){Le.clear(),we.clear()}function ua(){try{if(typeof localStorage<"u"&&localStorage){const t=[];for(let i=0;i<localStorage.length;i+=1){const r=localStorage.key(i);r&&r.indexOf("dti.")===0&&t.push(r)}t.forEach(i=>localStorage.removeItem(i))}}catch{}try{if(typeof sessionStorage<"u"&&sessionStorage){const t=[];for(let i=0;i<sessionStorage.length;i+=1){const r=sessionStorage.key(i);r&&r.indexOf("dti.")===0&&t.push(r)}t.forEach(i=>sessionStorage.removeItem(i))}}catch{}zt();try{typeof caches<"u"&&caches&&typeof caches.keys=="function"&&caches.keys().then(t=>t.forEach(i=>{try{caches.delete(i)}catch{}})).catch(()=>{})}catch{}try{const t=new URL(window.location.href);t.searchParams.set("__dti_reload",String(Date.now())),window.location.replace(t.toString())}catch{try{window.location.reload()}catch{}}}function _e(t,i){const r=String(t||"");if(we.has(r))return we.get(r);const n=fetch(Fe+r,{headers:{accept:"application/json"}}).then(async o=>{if(o.status===404){const d=new Error("host_not_ready");throw d.code="host_not_ready",d}const u=await o.json().catch(()=>({}));if(!o.ok)throw new Error(u.reason||u.error||"HTTP "+o.status);return u}).then(o=>(Le.set(r,{data:o,status:"ready",updatedAt:Date.now()}),i!==!1&&Et(r,o),o));we.set(r,n);const s=()=>{we.delete(r)};return n.then(s,s),n}function Ft(t){return lt(t)!==void 0}function Pe(){if(Ne)return;const t=Date.now();if(ke&&t-ke<1e4)return;Ne=!0,ke=t;const i=[];try{Ft("/summary")||i.push(_e("/summary")),Ft("/reports?days=0&limit=20")||i.push(_e("/reports?days=0&limit=20"))}catch{ke=0,Ne=!1;return}Promise.all(i).then(()=>{Ne=!1},()=>{ke=0,Ne=!1})}function V(t,i){const r=String(t||""),[n,s]=c.useState(()=>{const o=ce(r);return o?{status:"revalidating",data:o.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}});return c.useEffect(()=>{let o=!0;const u=ce(r);return s(u?{status:"revalidating",data:u.data,error:"",code:"",fromCache:!0}:{status:"loading",data:null,error:"",code:"",fromCache:!1}),u&&!u.fromSnapshot&&i===0&&Date.now()-u.updatedAt<1e3?(s({status:"ready",data:u.data,error:"",code:"",fromCache:!0}),()=>{o=!1}):(_e(r).then(d=>{o&&s({status:"ready",data:d,error:"",code:"",fromCache:!1})}).catch(d=>{if(!o)return;const y=ce(r);s({status:"error",data:y?y.data:null,error:d&&d.message?d.message:String(d),code:d&&d.code?d.code:"",fromCache:!!y})}),()=>{o=!1})},[r,i]),n}function U(t,i){return fetch(Fe+t,{method:"POST",headers:{"content-type":"application/json",accept:"application/json"},body:JSON.stringify(i||{})}).then(async r=>{const n=await r.json().catch(()=>({}));if(!r.ok)throw new Error(n.message||n.reason||n.error||"HTTP "+r.status);return n})}function He(t){const i=String(t.className||""),r=i.includes("dti-pill-ok")?"success":i.includes("dti-pill-warn")?"warning":i.includes("dti-pill-err")?"danger":"neutral",n={...t};return delete n.className,e(aa,{tone:r,...n})}function H(t){const i=String(t.className||""),r=i.includes("dti-btn-primary")?"primary":i.includes("dti-btn-ghost")?"ghost":"outline",n=i.includes("dti-btn-sm")?"sm":void 0,s={...t};delete s.className;const u=i.includes("dti-btn-native")?"":i.split(/\s+/).filter(d=>d&&!d.startsWith("dti-btn")).concat(["dti-btn"],r==="primary"?["dti-btn-primary"]:[],i.includes("dti-btn-danger")?["dti-btn-danger"]:[]).join(" ");return e(ea,{variant:r,...n===void 0?{}:{size:n},...s,...u?{className:u}:{}})}function me({label:t,onClick:i,primary:r,busyLabel:n}){const[s,o]=c.useState(!1),[u,d]=c.useState("");return e("span",{className:"dti-action"},e(H,{className:"dti-btn"+(r?" dti-btn-primary":"")+" dti-btn-sm",type:"button",disabled:s,onClick:async()=>{o(!0),d("");try{await i()}catch(y){d(y.message||String(y))}finally{o(!1)}}},s?n||"\u2026":t),u?e("span",{className:"dti-action-error"},u):null)}function je({message:t,code:i,onRetry:r}){const n=i==="host_not_ready"?a("hostNotReady"):a("loadFailed",{message:t});return e("div",{className:"dti-banner dti-banner-err dti-error-banner",role:"alert"},e("span",{className:"dti-banner-text"},n),r?e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:r},a("retry")):null)}function pa(t){const i=String(t&&t.kind||"");return i==="ended"?a("noticeTextEnded"):i==="failed"?a("noticeTextFailed",{count:Number(t.errorCount)||0}):i==="succeeded"?a("noticeTextSucceeded"):i==="paused"?a("noticeTextPaused"):i==="stale"?a("noticeTextStale",{hours:Number(t.hours)||0}):String(t&&t.detail||"")}function Be({shown:t,total:i,hasMore:r,onMore:n,busy:s}){return e("div",{className:"dti-pager"},e("span",{className:"dti-card-meta"},t+" / "+i),r?e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:n,disabled:s===!0},a(s===!0?"loading":"loadMore")):null)}function ct({state:t,onRetry:i,skeleton:r,children:n}){if(t.status==="loading")return r||e(xa,{rows:3});if(t.status==="error"){if(t.data!=null)return e("div",{className:"dti-state-with-error"},e(je,{message:t.error,code:t.code,onRetry:i}),n(t.data));const s=t.code==="host_not_ready"?a("hostNotReady"):a("loadFailed",{message:t.error});return e("div",{className:"dti-error"},e("div",{className:"dti-error-text"},s),e(H,{className:"dti-btn",type:"button",onClick:i},a("retry")))}return n(t.data)}function ma({version:t,onRetry:i}){const r=V("/summary",t),n=r.data&&r.data.health?r.data.health:null,s=r.status==="error"?String(r.error||""):"",[o,u]=c.useState(!1);c.useEffect(()=>{s||u(!1)},[s]);const[d,y]=c.useState(()=>{try{const l=typeof localStorage<"u"?localStorage.getItem("dti.banners.issues.dismissed"):null,h=l?JSON.parse(l):[];return Array.isArray(h)?h:[]}catch{return[]}}),g=l=>String(l&&l.taskId||"")+"|"+String(l&&l.startedAt||"")+"|"+String(l&&l.status||""),m=[];n&&n.unavailable&&m.push(e("div",{key:"unavailable",className:"dti-banner dti-banner-warn"},e("span",{className:"dti-banner-text"},a("bannerScheduleUnavailable"))));const N=n&&Array.isArray(n.recentIssues)?n.recentIssues:[],p=new Set(d),x=N.filter(l=>!p.has(g(l)));return N.length>0&&x.length>0&&m.push(e("div",{key:"issues",className:"dti-banner dti-banner-warn"},e("span",{className:"dti-banner-text"},a("bannerRecentIssues",{count:N.length})),e("button",{type:"button",className:"dti-banner-close","aria-label":a("dismissBanner"),title:a("dismissBanner"),onClick:()=>{const l=N.map(g);y(l);try{typeof localStorage<"u"&&localStorage.setItem("dti.banners.issues.dismissed",JSON.stringify(l))}catch{}}},"\xD7"))),s&&!o&&m.push(e("div",{key:"load",className:"dti-banner dti-banner-err"},e("span",{className:"dti-banner-text"},s),i?e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:i},a("retry")):null,e("button",{type:"button",className:"dti-banner-close","aria-label":a("dismissBanner"),title:a("dismissBanner"),onClick:()=>u(!0)},"\xD7"))),m.length===0?null:e("div",{className:"dti-banners"},m)}function qe({title:t,hint:i,icon:r}){return e("div",{className:"dti-empty"},r?e("div",{className:"dti-empty-icon"},r):null,e("div",{className:"dti-empty-title"},t),i?e("div",{className:"dti-empty-hint"},i):null)}function It({label:t,value:i,hint:r,tone:n,size:s,onClick:o}){const u=e("div",{className:"dti-stat"+(o?" dti-stat-link":"")},e("div",{className:"dti-stat-label"},t),e("div",{className:"dti-stat-value"+(s==="sm"?" dti-stat-value-sm":"")+(n?" dti-stat-"+n:"")},String(i)),r?e("div",{className:"dti-stat-hint"},r):null);return o?e("button",{type:"button",className:"dti-stat-btn",onClick:o},u):u}function ha(t){try{const i=typeof document<"u"&&document.getElementById("dti-anchor-"+t);i&&typeof i.scrollIntoView=="function"&&i.scrollIntoView({behavior:"smooth",block:"start"})}catch{}}function fa(t){const i=Number(t)||0;if(i<=0)return"\u2014";if(i<1e3)return i+"ms";const r=Math.round(i/1e3);return r<60?r+"s":Math.floor(r/60)+"m "+r%60+"s"}function ga(t){return t.kind==="failed"?a("failed"):t.kind==="stale"?a("noticeStale"):t.kind==="never"?a("noticeNever"):t.kind==="paused"?a("paused"):t.kind==="ended"?a("ended"):a("status")}function xa({rows:t}){const i=Number(t)||3,r=[];for(let n=0;n<i;n+=1)r.push(e("div",{key:String(n),className:"dti-skeleton-row"},e("div",{className:"dti-skeleton-bar dti-skeleton-lg"}),e("div",{className:"dti-skeleton-bar dti-skeleton-sm"})));return e("div",{className:"dti-skeleton","aria-hidden":"true"},r)}function C({width:t,height:i,radius:r,className:n}){const s={};return t!=null&&(s.width=t),i!=null&&(s.height=i),r!=null&&(s.borderRadius=r),e("div",{className:"dti-skel-block"+(n?" "+n:""),style:Object.keys(s).length?s:void 0})}function he({children:t}){return e("div",{className:"dti-skel","aria-busy":"true"},e("span",{className:"dti-skel-label",role:"status","aria-live":"polite"},a("loading")),t)}function ut({className:t,children:i}){return e("div",{className:t+" dti-skel-row","aria-hidden":"true"},i)}function Lt({count:t}){const i=[];for(let r=0;r<t;r+=1)i.push(e(ut,{key:"brief"+r,className:"dti-brief-card"},e("span",{className:"dti-brief-top"},e(C,{width:22,height:22,radius:6}),e(C,{width:52,height:18,radius:999}),e(C,{width:44,height:12}),e("span",{className:"dti-brief-spacer"}),e(C,{width:48,height:12})),e(C,{width:"62%",height:16}),e(C,{width:"92%",height:12}),e(C,{width:"76%",height:12})));return e("div",{className:"dti-brief-list"},i)}function ba(){const t=e("div",{className:"dti-filter-row dti-board-filter","aria-hidden":"true"},[0,1,2].map(o=>e(C,{key:"filter"+o,width:62,height:26,radius:999})),e(C,{width:92,height:26,radius:999})),i=[];for(let o=0;o<5;o+=1)i.push(e("div",{key:"stat"+o,className:"dti-stat dti-skel-row","aria-hidden":"true"},e(C,{width:"46%",height:11}),e(C,{width:"68%",height:22}),e(C,{width:"58%",height:11})));const r=[];for(let o=0;o<3;o+=1)r.push(e(C,{key:"chip"+o,width:72,height:24,radius:999}));const n=(o,u)=>{const d=[];for(let y=0;y<u;y+=1)d.push(e("div",{key:o+y,className:"dti-health-row"},e(C,{width:"56%",height:11}),e(C,{width:44,height:10,className:"dti-card-meta"})));return d},s=e("aside",{className:"dti-rail","aria-hidden":"true"},e("div",{className:"dti-rail-head"},e(C,{width:70,height:12}),e(C,{width:16,height:12})),e("div",{className:"dti-rail-chips"},r),e("div",{className:"dti-rail-block"},e(C,{width:"42%",height:12}),n("issue",3)),e("div",{className:"dti-rail-block"},e(C,{width:"36%",height:12}),n("next",3)),e("div",{className:"dti-rail-block"},e(C,{width:"32%",height:12}),n("notice",2)));return e(he,null,e("div",{className:"dti-board-head"},t,e("div",{className:"dti-stats dti-stats-full","aria-hidden":"true"},i)),e("div",{className:"dti-split"},e("div",{className:"dti-split-main"},e("div",{className:"dti-reports-page"},e("div",{"aria-hidden":"true"},e(Lt,{count:5})))),e("div",{className:"dti-split-rail"},s)))}function va(){const t=[];for(let i=0;i<6;i+=1)t.push(e(ut,{key:"row"+i,className:"dti-task-row"},e(C,{width:16,height:16,radius:4}),e(C,{width:32,height:32,radius:8}),e(C,{width:"78%",height:13}),e(C,{width:"64%",height:11}),e(C,{width:"56%",height:11}),e(C,{width:56,height:22,radius:999})));return e(he,null,e("div",{className:"dti-page-body"},e("div",{className:"dti-filter-row","aria-hidden":"true"},[0,1,2].map(i=>e(C,{key:"chip"+i,width:58,height:26,radius:999})),e(C,{width:220,height:26,radius:8})),e("div",{className:"dti-table"},e("div",{className:"dti-table-head","aria-hidden":"true"},e(C,{width:14,height:14,radius:4}),e(C,{width:24,height:12}),e(C,{width:"70%",height:11}),e(C,{width:"64%",height:11}),e(C,{width:"58%",height:11}),e(C,{width:44,height:11})),t)))}function Ot(){return e(ut,{className:"dti-card dti-run-row"},e("div",{className:"dti-run-summary"},e("div",{className:"dti-run-main"},e("div",{className:"dti-run-titleline"},e(C,{width:168,height:12}),e(C,{width:52,height:16,radius:999})),e("div",{className:"dti-run-metaline"},e(C,{width:86,height:10}),e(C,{width:58,height:10}),e(C,{width:104,height:10}))),e("div",{className:"dti-run-headactions"},e(C,{width:64,height:26,radius:999}))))}function ya(){const t=[];for(let i=0;i<5;i+=1)t.push(e(Ot,{key:"run"+i}));return e(he,null,e("div",{className:"dti-run-flat","aria-hidden":"true"},t))}function wa(){return e(he,null,e("div",{className:"dti-reports-page"},e("div",{"aria-hidden":"true"},e(Lt,{count:4}))))}function _t(){const t=[];for(let i=0;i<4;i+=1)t.push(e(Ot,{key:"line"+i}));return e(he,null,e("div",{className:"dti-detail-pane"},t))}function ka(){const i=[["96%","92%","88%","94%","70%"],["93%","78%","91%","88%","62%"],["94%","84%","90%","72%","95%","68%"],["92%","86%","94%","58%"],["90%","96%","82%","93%","66%"],["94%","88%","60%"]].map((r,n)=>e("div",{key:"para"+n,className:"dti-skel-lines"},r.map((s,o)=>e(C,{key:"p"+n+"-"+o,width:s,height:9}))));return e(he,null,e("div",{className:"dti-report-frame dti-report-frame-page dti-skel-frame","aria-hidden":"true"},e(C,{width:"46%",height:20}),e(C,{width:"24%",height:8}),e("div",{className:"dti-skel-article"},i)))}function Na(t){const{value:i,onChange:r,onBlur:n,placeholder:s,disabled:o,ariaLabel:u,invalid:d,className:y,maxLength:g}=t,m=c.useRef(null),N=typeof g=="number"?g:void 0;c.useEffect(()=>{const l=m.current;if(l==null)return;const h=i??"";document.activeElement!==l&&l.innerText!==h&&(l.innerText=h)},[i]);const p=l=>(l.innerText??"").replace(/\r\n?/g,`
`),x=l=>{let h=p(l);if(N!==void 0&&Array.from(h).length>N){h=Array.from(h).slice(0,N).join(""),l.innerText=h;const k=document.createRange();k.selectNodeContents(l),k.collapse(!1);const S=window.getSelection();S&&(S.removeAllRanges(),S.addRange(k))}h.length===0&&l.innerHTML!==""&&(l.innerHTML=""),r(h)};return e("div",{ref:m,className:y,contentEditable:o===!0?"false":"true",role:"textbox","aria-multiline":"true","aria-label":u,"aria-invalid":d?"true":void 0,"data-placeholder":s,spellCheck:!1,suppressContentEditableWarning:!0,onInput:l=>x(l.currentTarget),onBlur:l=>{x(l.currentTarget),typeof n=="function"&&n()},onPaste:l=>{const h=l.clipboardData?l.clipboardData.getData("text/plain"):void 0;if(typeof h!="string")return;l.preventDefault();const k=window.getSelection();if(k===null||k.rangeCount===0)return;k.deleteFromDocument();const S=k.getRangeAt(0),R=document.createTextNode(h);S.insertNode(R),S.setStartAfter(R),S.collapse(!0),k.removeAllRanges(),k.addRange(S),x(l.currentTarget)}})}function Sa(t){const i=Date.parse(t&&t.createdAt)||Date.parse(String(t&&t.date||"")+"T08:00:00");if(!Number.isFinite(i))return a("dateAgo",{date:String(t&&t.date||"")});const r=Math.max(0,Math.floor((Date.now()-i)/6e4));return r<1?a("justNow"):r<60?a("minutesAgo",{n:r}):r<1440?a("hoursAgo",{n:Math.floor(r/60)}):r<43200?a("daysAgo",{n:Math.floor(r/1440)}):a("dateAgo",{date:String(t&&t.date||"")})}function Ta({version:t,days:i,onOpen:r,onGotoTasks:n}){const s=i||"0",{state:o,loadMore:u,reload:d,loadingMore:y}=gt("/reports?days="+s,t,"reports",20),g=new Date().toISOString().slice(0,10),m=[];if(o.status==="loading")m.push(e(wa));else if(o.status==="error"&&m.push(e(je,{message:o.error,code:o.code,onRetry:d})),o.items.length===0)o.status!=="error"&&m.push(e("div",{className:"dti-empty"},e("div",{className:"dti-empty-icon"},"\u25F7"),e("div",{className:"dti-empty-title"},a("listEmpty")),e("div",{className:"dti-empty-hint"},a("listHint")),e("div",{className:"dti-empty-actions"},e(H,{className:"dti-btn dti-btn-primary",type:"button",onClick:()=>n&&n()},a("viewTasks")+" \u2192"))));else{const N=(q[Z()]||q.zh).categories||{},p=o.items.map(x=>{const l=x.category||"daily";return e("button",{key:x.key||x.date,type:"button",className:"dti-brief-card"+(x.date===g?" dti-report-today":""),title:x.title||x.date,onClick:()=>r(x.key||x.date)},e("span",{className:"dti-brief-top"},e(ye,{category:l}),e("span",{className:"dti-brief-kind"},N[l]||l),e("span",{className:"dti-cat"},a("scheduled")),e("span",{className:"dti-brief-spacer"}),e("span",{className:"dti-brief-time"},Sa(x)),e("span",{className:"dti-brief-open","aria-hidden":"true"},"\u2197")),e("span",{className:"dti-brief-title"},x.title||x.date),e("span",{className:"dti-brief-summary"},x.summary||a("items",{count:x.items})))});m.push(e("div",{className:"dti-brief-list"},...p)),m.push(e(Be,{shown:o.items.length,total:o.total,hasMore:o.hasMore,onMore:u,busy:y}))}return e("div",{className:"dti-reports-page"},m)}function Ma({date:t,onBack:i}){const[r,n]=c.useState({status:"loading",html:"",error:""});c.useEffect(()=>{let g=!0;return n({status:"loading",html:"",error:""}),fetch(Fe+"/report/html?date="+encodeURIComponent(t),{headers:{accept:"text/html"}}).then(m=>m.ok?m.text():Promise.reject(new Error("HTTP "+m.status))).then(m=>{g&&n({status:"ready",html:m,error:""})}).catch(m=>{g&&n({status:"error",html:"",error:m&&m.message?m.message:String(m)})}),()=>{g=!1}},[t]);const s=r.html,o=r.error,[u,d]=c.useState(""),y=async()=>{d("");try{await U("/report/open",{date:t})}catch(g){d(g&&g.message?g.message:String(g))}};return e("div",{className:"dti-report-detail"},e("div",{className:"dti-report-detail-bar"},e(H,{className:"dti-btn",type:"button",onClick:i},"\u2190 "+a("back")),e("span",{className:"dti-detail-spacer","aria-hidden":"true"}),u?e("span",{className:"dti-action-error"},u):null,e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:y,title:a("openHtml")},a("openHtml"))),o?e("div",{className:"dti-error"},e("div",{className:"dti-error-text"},a("loadFailed",{message:o}))):r.status==="loading"?e(ka):e("iframe",{className:"dti-report-frame dti-report-frame-page",srcDoc:s,title:t}))}function Ca({version:t,inRail:i}){const r=V("/notices",t);if(!r.data)return null;const n=Array.isArray(r.data?.notices)?r.data.notices:[],s=n.slice(0,4),o=n.length-s.length,u=d=>d==="error"?" dti-pill-err":d==="warn"?" dti-pill-warn":"";return e("div",{className:i?"dti-notices dti-notices-inrail":"dti-notices"},i?null:e("div",{className:"dti-section-label"},a("notices")),s.length===0?e("div",{className:"dti-empty-hint"},a("noticesEmpty")):e("div",{className:"dti-notice-list"},s.map((d,y)=>e("div",{key:d.kind+"-"+y,className:"dti-notice-row"},e(He,{className:"dti-pill"+u(d.level)},ga(d)),e("span",{className:"dti-notice-title"},d.title),e("span",{className:"dti-card-meta"},pa(d))))),o>0?e("div",{className:"dti-empty-hint"},a("noticeMore",{count:o})):null)}function Ra({version:t}){const i=V("/heatmap?year=1",t),r=c.useRef(null),[n,s]=c.useState(null);if(!i.data)return null;const o=Array.isArray(i.data?.cells)?i.data.cells:[];if(o.length===0)return null;const u=i.data?.summary||o.reduce((v,T)=>(v.total+=T.total||0,v.success+=T.success||0,v.failed+=T.failed||0,v),{total:0,success:0,failed:0}),d=v=>v<=0?0:v===1?1:v===2?2:v<=4?3:4,y=v=>"dti-heat-cell dti-heat-l"+d(v.total)+(v.failed>0?" dti-heat-fail":"")+(v.future&&v.total===0?" dti-heat-future":""),m=(v=>(new Date(v+"T00:00:00").getDay()+6)%7)(o[0].date),N=[];for(let v=0;v<m;v+=1)N.push(null);o.forEach(v=>N.push(v));const p=Math.ceil(N.length/7),x=new Date(o[0].date+"T00:00:00"),l=new Date(x);l.setDate(x.getDate()-m);const h=q[Z()].monthsShort||[],k=x.getMonth(),S=[];let R=-1,F=-99;for(let v=0;v<p;v+=1){const T=new Date(l);T.setDate(l.getDate()+v*7);const w=T.getMonth(),z=w!==R;z&&(R=w);const _=v===0&&w!==k,G=v-F>=3,Q=z&&!_&&G;Q&&(F=v),S.push({key:v,label:Q?h[w]||String(w+1):""})}const M=q[Z()].heatWeekdays||["","","","","","",""],I=(()=>{const v=o[0].date,T=o[o.length-1].date,w=z=>z.slice(0,4)+"."+z.slice(5,7);return w(v)+" \u2013 "+w(T)})(),O=q[Z()].weekdayShort||[],D=v=>String(v).padStart(2,"0"),B=v=>{const T=new Date(v.date+"T00:00:00"),w=O[T.getDay()]||"";return Z()==="zh"?T.getFullYear()+"\u5E74"+(T.getMonth()+1)+"\u6708"+T.getDate()+"\u65E5 "+w:w+" "+T.getFullYear()+"-"+D(T.getMonth()+1)+"-"+D(T.getDate())},E=v=>{if(v.future&&v.total===0)return a("heatFuture");if(v.total===0)return a("heatNoRuns");const T=[v.total+" "+a("totalRuns")];return v.success>0&&T.push(v.success+" "+a("success")),v.failed>0&&T.push(v.failed+" "+a("failed")),T.join(" \xB7 ")},A=(v,T)=>{const w=r.current;if(!w)return;const z=T.currentTarget.getBoundingClientRect(),_=w.getBoundingClientRect(),G=110,Q=Math.min(Math.max(z.left-_.left+z.width/2,G),Math.max(G,_.width-G));s({cell:v,left:Q,top:z.top-_.top-7})},L={gridTemplateColumns:"repeat("+p+", minmax(0, 1fr))"},W=[];S.forEach(v=>{v.label&&W.push(e("span",{key:"m"+v.key,className:"dti-heat-month",style:{gridColumn:v.key+1}},v.label))});const J=[];M.forEach((v,T)=>{v&&J.push(e("span",{key:"w"+T,className:"dti-heat-weekday",style:{gridRow:T+1}},v))});const $=[];for(let v=0;v<p;v+=1)for(let T=0;T<7;T+=1){const w=N[v*7+T];w&&$.push(e("div",{key:w.date,className:y(w),style:{gridColumn:v+1,gridRow:T+1},onMouseEnter:z=>A(w,z),"aria-label":w.date}))}const X=[];return u.failed>0&&X.push(e("span",{key:"fk",className:"dti-heat-key"},e("span",{className:"dti-heat-failbox"}),a("hasFailure"))),X.push(e("span",{key:"ll",className:"dti-heat-legendlabel"},a("less"))),[0,1,2,3,4].forEach(v=>X.push(e("span",{key:"l"+v,className:"dti-heat-sample dti-heat-l"+v}))),X.push(e("span",{key:"lm",className:"dti-heat-legendlabel"},a("heatMore"))),e("div",{className:"dti-heat",ref:r},e("div",{className:"dti-heat-head"},e("div",{className:"dti-heat-headtit"},e("span",{className:"dti-heat-title"},a("heatmap")),e("span",{className:"dti-heat-sub"},a("heatmapYear",{year:(o[0].date||"").slice(0,4)}))),e("div",{className:"dti-heat-stats"},e("span",{className:"dti-heat-stat"},e("span",{className:"dti-heat-dot dti-heat-dot-ok","aria-hidden":"true"}),e("b",null,String(u.success)),a("success")),e("span",{className:"dti-heat-stat"},e("span",{className:"dti-heat-dot dti-heat-dot-err","aria-hidden":"true"}),e("b",null,String(u.failed)),a("failed")),e("span",{className:"dti-heat-stat dti-heat-stat-total"},e("b",null,String(u.total)),a("totalRuns")))),e("div",{className:"dti-heat-body"},e("div",{className:"dti-heat-weekdays","aria-hidden":"true"},J),e("div",{className:"dti-heat-scroll"},e("div",{className:"dti-heat-canvas"},e("div",{className:"dti-heat-months",style:L,"aria-hidden":"true"},W),e("div",{className:"dti-heat-grid",style:L,role:"img","aria-label":a("heatmap"),onMouseLeave:()=>s(null)},$)))),e("div",{className:"dti-heat-foot"},e("span",{className:"dti-heat-range"},I),e("span",{className:"dti-heat-legend"},X)),n===null?null:e("div",{className:"dti-heat-tip",role:"tooltip",style:{left:n.left+"px",top:n.top+"px"}},e("span",{className:"dti-heat-tipdate"},B(n.cell)),e("span",{className:"dti-heat-tipmeta"},E(n.cell))))}function Aa({health:t,inRail:i}){const r=c.useRef(null),[n,s]=c.useState(null);if(c.useEffect(()=>{if(!n)return;const p=h=>{const k=h.target;k&&k.closest&&(k.closest(".dti-issue-pop")||k.closest(".dti-issue-pill"))||s(null)},x=h=>{h.key==="Escape"&&s(null)},l=()=>s(null);return document.addEventListener("mousedown",p),document.addEventListener("keydown",x),window.addEventListener("scroll",l,!0),window.addEventListener("resize",l,!0),()=>{document.removeEventListener("mousedown",p),document.removeEventListener("keydown",x),window.removeEventListener("scroll",l,!0),window.removeEventListener("resize",l,!0)}},[n]),!t||typeof t!="object")return null;const o=t.counts&&typeof t.counts=="object"?t.counts:{},u=Object.keys(o),d=Array.isArray(t.recentIssues)?t.recentIssues:[],y=Array.isArray(t.nextRuns)?t.nextRuns:[],g=q[Z()].state||{},m=(p,x,l)=>{if(l&&l.stopPropagation&&l.stopPropagation(),n&&n.index===x){s(null);return}const h=l.currentTarget.getBoundingClientRect(),k=380,S=240,R=9,F=10,M=Math.min(k,Math.max(S,window.innerWidth-24));let I=h.left-R-M,O;I<8?(I=Math.max(8,Math.min(h.left,window.innerWidth-M-8)),O=h.bottom+12):O=Math.max(8,h.top-F),s({issue:p,index:x,left:I,top:O,width:M})},N=i?[]:[e("div",{className:"dti-section-label"},a("runHealth"))];if(N.push(e("div",{className:"dti-health-chips"},u.map(p=>e("span",{key:p,className:"dti-health-chip"},e("span",{className:"dti-health-num"},String(o[p])),e("span",{className:"dti-health-label"},g[p]||p))))),d.length>0&&N.push(e("div",{className:"dti-health-block"},e("div",{className:"dti-health-title"},a("recentIssues")),d.map((p,x)=>e("div",{key:String(x),className:"dti-health-row"},e("span",{className:"dti-pill dti-pill-err dti-issue-pill",role:"button",tabIndex:0,"aria-expanded":n&&n.index===x?"true":"false",title:a("recentIssues"),onClick:l=>m(p,x,l),onKeyDown:l=>{(l.key==="Enter"||l.key===" "||l.key==="Spacebar")&&(l.preventDefault(),m(p,x,l))}},g[p.status]||p.status),e("span",{className:"dti-health-name"},p.title||p.taskId||"\u2014"),e("span",{className:"dti-card-meta"},ne(p.startedAt)))))),y.length>0&&N.push(e("div",{className:"dti-health-block"},e("div",{className:"dti-health-title"},a("nextRuns")),y.map((p,x)=>e("div",{key:String(x),className:"dti-health-row"},e("span",{className:"dti-health-name"},p.title||p.id),e("span",{className:"dti-card-meta"},ne(p.nextRunAt)))))),u.length===0&&d.length===0&&N.push(e("div",{className:"dti-empty-hint"},a("noRunRecord"))),n){const p=n.issue||{},x=Array.isArray(p.errors)?p.errors:[];N.push(e("div",{className:"dti-issue-pop",role:"dialog",style:{left:n.left+"px",top:n.top+"px",width:n.width+"px"}},e("div",{className:"dti-issue-pop-body"},e("div",{className:"dti-issue-pop-head"},e("span",{className:"dti-issue-pop-title"},p.title||p.taskId||"\u2014")),e("div",{className:"dti-issue-pop-meta"},(g[p.status]||p.status||"\u2014")+" \xB7 "+a("errors",{count:Number(p.errorCount)||0})+" \xB7 "+(p.startedAt?ne(p.startedAt):"\u2014")),x.length===0?e("div",{className:"dti-issue-pop-empty"},a("noRunRecord")):e("div",{className:"dti-issue-pop-errors"},x.map((l,h)=>e("div",{key:"err"+h,className:"dti-issue-err"},l.tool||l.call||l.code?e("div",{className:"dti-issue-errhead"},l.tool?e("span",{className:"dti-issue-errtool"},l.tool):null,l.call?e("span",{className:"dti-issue-errcall",title:String(l.call)},String(l.call)):null,l.code?e("code",{className:"dti-issue-errcode"},String(l.code)):null):null,e("div",{className:"dti-issue-errmsg"},String(l.message||""))))))))}return e("div",{ref:r,className:i?"dti-health dti-health-inrail":"dti-health"},N)}function Da({version:t,days:i,onGotoTasks:r}){const n="/summary"+(i&&i!=="0"?"?days="+i:""),s=V(n,t);return e(ct,{state:s,onRetry:()=>location.reload()},o=>{const u=[{label:a("reports"),value:o.reportCount,hint:o.latestReport||"\u2014",jump:"reports"},{label:a("latestItems"),value:o.latestReportItems,hint:a("items",{count:o.latestReportItems}),jump:"reports"},{label:a("taskTotal"),value:o.taskCount,hint:a("enabledTasks")+" "+o.enabledTasks,jump:"tasks"},{label:a("totalRuns"),value:o.runCount,hint:a("success")+" "+o.successCount+" \xB7 "+a("failed")+" "+o.failureCount,jump:"heatmap"},{label:a("totalErrors"),value:o.totalErrors,hint:a("todayReport")+" "+o.todayRuns,tone:o.totalErrors>0?"err":"",jump:"notices"}];return e("div",{className:"dti-stats dti-stats-full"},u.map(d=>e(It,{key:d.label,label:d.label,value:d.value,hint:d.hint,tone:d.tone,onClick:d.jump==="tasks"&&r?r:()=>ha(d.jump)})))})}function Ea({version:t,days:i,onOpenReport:r,onGotoTasks:n}){return e("div",{className:"dti-page-body"},e("div",{id:"dti-anchor-reports"},e(Ta,{version:t,days:i,onOpen:r,onGotoTasks:n})))}function za(t,i){const[r,n]=c.useState(()=>{try{const o=typeof localStorage<"u"?localStorage.getItem(t):null;return o===null?i:o==="1"}catch{return i}});return[r,o=>{n(o);try{typeof localStorage<"u"&&localStorage.setItem(t,o?"1":"0")}catch{}}]}function Fa({version:t,onGotoTasks:i,onGotoRuns:r,collapsed:n,onToggle:s}){const o=V("/summary",t);if(n)return e("button",{className:"dti-rail-toggle",type:"button",title:a("expandRail"),onClick:s},"\u2039");const u=o.data&&o.data.health?o.data.health:null,d=[e("div",{className:"dti-rail-head"},e("span",{className:"dti-section-label"},a("runHealth")),e("button",{className:"dti-rail-toggle",type:"button",title:a("collapseRail"),onClick:s},"\u203A"))];return u?d.push(e(Aa,{health:u,inRail:!0})):d.push(e("div",{className:"dti-empty-hint"},a("loading"))),d.push(e("div",{id:"dti-anchor-notices",className:"dti-rail-block"},e("div",{className:"dti-section-label"},a("notices")),e(Ca,{version:t,inRail:!0}))),e("aside",{className:"dti-rail"},d)}function We({label:t,display:i,options:r,multiple:n,onPick:s}){const[o,u]=c.useState(!1),d=r.map(m=>m.separator===!0?{type:"separator",id:String(m.value)}:{id:String(m.value),label:m.label,...Array.isArray(m.sub)?{submenu:m.sub.map(N=>({id:String(N.value),label:N.label}))}:{}}),y=r.filter(m=>m.checked===!0).map(m=>String(m.value)),g=n?{selectedIds:y}:{selectedId:y[0]};return e("div",{className:"dti-trig-field"},e("span",{className:"dti-trig-label"},t),e(ta,{open:o,anchor:e("button",{type:"button",className:"dti-trig-btn","aria-haspopup":"menu","aria-expanded":o===!0?"true":"false","aria-label":t+"\uFF1A"+i,title:i,onClick:()=>u(m=>!m)},e("span",{className:"dti-trig-value"},i),e("span",{className:"dti-trig-caret"},"\u25BE")),items:d,...g,onSelect:m=>{s(m),n||u(!1)},onClose:()=>u(!1),align:"start",portal:!0}))}function Pt({freq:t,time:i,timeZone:r,weekdays:n,dayOfMonth:s,patch:o,disabled:u}){const d=a(t==="daily"?"freqDaily":t==="weekly"?"freqWeekly":t==="monthly"?"freqMonthly":"freqOnce"),y=e(We,{label:a("freqLabel"),display:d,options:[["daily","freqDaily"],["weekly","freqWeekly"],["monthly","freqMonthly"],["once","freqOnce"]].map(([h,k])=>({value:h,label:a(k),checked:t===h})),onPick:h=>o({freq:h})}),g=(Array.isArray(n)?n:[]).slice().sort((h,k)=>h-k),m=g.length===0?a("dayNone"):Ct(g),N=e(We,{label:a("weekdays"),display:m,multiple:!0,options:[{value:"__workdays",label:a("dayWorkdays"),checked:g.join(",")==="1,2,3,4,5"},{value:"__weekend",label:a("dayWeekend"),checked:g.join(",")==="6,7"},{value:"__sep",separator:!0}].concat(jt.map(h=>({value:String(h.value),label:(q[Z()].weekdayNames||[])[h.value-1]||h.label,checked:g.includes(h.value)}))),onPick:h=>{if(h==="__workdays"){o({weekdays:[1,2,3,4,5]});return}if(h==="__weekend"){o({weekdays:[6,7]});return}const k=Number(h);if(!jt.some(R=>R.value===k))return;const S=g.includes(k)?g.filter(R=>R!==k):g.concat(k).sort((R,F)=>R-F);S.length>0&&o({weekdays:S})}}),p=Number(s),x=s==="last"?a("dayOfMonthLast"):p===1?a("dayFirst"):p===15?a("dayMidMonth"):a("dayOfMonthItem",{day:p}),l=e(We,{label:a("dayOfMonth"),display:x,options:[{value:"1",label:a("dayFirst"),checked:p===1},{value:"15",label:a("dayMidMonth"),checked:p===15},{value:"last",label:a("dayOfMonthLast"),checked:s==="last"},{value:"__custom",label:a("dayCustom"),checked:s!=="last"&&p!==1&&p!==15,sub:Bt.map(h=>({value:String(h),label:a("dayOfMonthItem",{day:h}),checked:s!=="last"&&p===h}))}],onPick:h=>{h!=="__custom"&&o({dayOfMonth:h==="last"?"last":Number(h)})}});return e("div",{className:"dti-trig-card"+(u===!0?" dti-trig-card-off":"")},e("div",{className:"dti-trig-row"},e("div",{className:"dti-trig-pair"},y,t==="weekly"?N:null,t==="monthly"?l:null),e("div",{className:"dti-trig-clock"},e("div",{className:"dti-trig-field"},e("span",{className:"dti-trig-label"},a("timeLabel")),e("input",{className:"dti-input dti-input-time dti-trig-time",type:"time",value:i,disabled:u===!0,onChange:h=>o({time:h.target.value})})))),e("div",{className:"dti-trig-row"},e(We,{label:a("timeZone"),display:r,options:_a.map(h=>({value:h,label:h,checked:h===r})),onPick:h=>o({timeZone:h})})))}const Ht={edit:"M4 20h4l10-10-4-4L4 16v4Zm10-14 2-2 4 4-2 2",pause:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9v6M14 9v6",play:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM10 9l5 3-5 3V9Z",copy:"M9 9h9v9H9V9ZM6 15V6h9",sync:"M4 12a8 8 0 0 1 13.7-5.6M20 12a8 8 0 0 1-13.7 5.6M18 4v4h-4M6 20v-4h4",hibernate:"M4 12a8 8 0 1 0 3-6.2M4 4v4h4",trash:"M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"};function Ia({name:t}){return e("span",{className:"dti-menu-icon","aria-hidden":"true"},e("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":"1.7","stroke-linecap":"round","stroke-linejoin":"round"},e("path",{d:Ht[t]||Ht.edit})))}function La({task:t,onOpen:i,onRefresh:r}){const[n,s]=c.useState(!1),[o,u]=c.useState(""),[d,y]=c.useState(""),g=async(p,x)=>{u(x),s(!1),y("");try{if(p==="open"){i(t),u("");return}if(p==="hibernate"){await U("/task/hibernate",{id:t.id}),r&&r();return}if(p==="sync"){await U("/task/sync",{id:t.id}),r&&r();return}await U("/task/action",{id:t.id,action:p,copySuffix:p==="duplicate"?a("copySuffix"):void 0}),r&&r()}catch(l){y(l?.message||a("actionFailed")),u("")}},m=(p,x,l,h)=>e("button",{type:"button",className:"dti-menu-item"+(h?" "+h:""),onClick:l},e(Ia,{name:p}),e("span",null,x)),N=[e("button",{className:"dti-menu-btn",type:"button",title:a("more"),"aria-haspopup":"menu","aria-expanded":n?"true":"false",onClick:p=>{p.stopPropagation(),s(x=>!x)}},o||"\u22EF")];if(n){const p=[m("edit",a("editTask"),()=>g("open")),m(t.status==="active"?"pause":"play",t.status==="active"?a("pause"):a("resume"),()=>g(t.status==="active"?"pause":"resume")),m("play",a("runNow"),()=>g("run")),m("copy",a("duplicate"),()=>g("duplicate"))];t.origin==="builtin"?(p.push(e("div",{key:"sep",className:"dti-menu-sep"})),p.push(m("sync",a("syncTemplate"),()=>g("sync"))),p.push(m("hibernate",a("hibernate"),()=>g("hibernate")))):(p.push(e("div",{key:"sep",className:"dti-menu-sep"})),p.push(m("trash",a("deleteTask"),()=>{typeof window<"u"&&!window.confirm(a("deleteTaskConfirm",{title:t.title||t.id}))||g("delete","\u2026")},"dti-menu-danger"))),N.push(e("div",{className:"dti-menu",role:"menu",onClick:x=>x.stopPropagation()},p))}return d&&N.push(e("span",{className:"dti-action-error"},d)),e("div",{className:"dti-menu-wrap"},N)}function ie(t){const i=String(t&&t.category||"");return Object.prototype.hasOwnProperty.call(tt,i)?i:"daily"}function Oa({task:t,onOpen:i,picked:r,onPick:n,onRefresh:s}){const o=t.status==="active"?a("enabled"):t.status==="paused"?a("paused"):a("ended"),u=t.status==="active"?" dti-pill-ok":t.status==="ended"?" dti-pill-err":"",d=()=>i(t);return e("div",{className:"dti-task-row"+(r?" dti-row-picked":"")},e("input",{className:"dti-pick",type:"checkbox",checked:r===!0,"aria-label":t.title||t.id,onChange:()=>n&&n(),onClick:y=>y.stopPropagation()}),e("div",{className:"dti-task-iconcell"},e(ye,{category:ie(t)})),e("div",{className:"dti-task-titleblock",role:"button",tabIndex:0,onClick:d,onKeyDown:y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),d())}},e("div",{className:"dti-task-namerow"},e("span",{className:"dti-card-title"},t.title||t.id),e("span",{className:"dti-cat dti-cat-"+ie(t)},(q[Z()].categories||{})[ie(t)]||ie(t)),t.origin==="builtin"?e("span",{className:"dti-tag"},a("builtin")):null),t.description?e("div",{className:"dti-task-desc"},t.description):null),e("div",{className:"dti-task-sched"},e("div",{className:"dti-task-sched-trigger"},mt(t)||"\u2014"),t.timeZone?e("div",{className:"dti-task-sched-zone"},t.timeZone):null),e("div",{className:"dti-task-next"},e("div",{className:"dti-task-next-at"},t.nextRunAt?ne(t.nextRunAt):"\u2014"),t.nextRunAt?e("div",{className:"dti-task-next-rel"},na(t.nextRunAt)):null),e("div",{className:"dti-task-statuscell"},e(He,{className:"dti-pill"+u},o),e(La,{task:t,onOpen:i,onRefresh:s})))}const jt=[1,2,3,4,5,6,7].map(t=>({value:t,get label(){return(q[Z()].weekdayLetters||[])[t-1]||String(t)}})),_a=["Asia/Shanghai","Asia/Hong_Kong","Asia/Tokyo","Asia/Singapore","Europe/London","Europe/Paris","America/New_York","America/Los_Angeles","UTC"],Pa={standard:"presetStandardName",ptc:"presetPtcName",minimal:"presetMinimalName",cordis:"presetCordisName"};function pt(t,i){const r=Pa[String(t)];return r?a(r):String(i||t||"")}const Bt=Array.from({length:31},(t,i)=>i+1);function Ha(t){return a(t===1?"monthDayLabelStart":t===15?"monthDayLabelMid":"monthDayLabel",{day:t})}function yi(){return[{value:"last",label:a("dayOfMonthLast")}].concat(Bt.map(t=>({value:String(t),label:Ha(t)})))}function qt(t){if(!t||typeof t!="object")return;const i=String(t.kind||t.cadence||""),r=String(t.time||"").length===5?String(t.time)+":00":String(t.time||""),n=String(t.timeZone||"Asia/Shanghai");if(r){if(i==="weekly"){const s=Array.isArray(t.weekdays)?t.weekdays.map(Number).filter(o=>o>=1&&o<=7).sort((o,u)=>o-u):[];return s.length>0?{kind:"weekly",weekly:{time:r,time_zone:n,weekdays:s}}:void 0}if(i==="monthly"||i==="cron"){const s=t.dayOfMonth==="last"?28:Math.min(31,Math.max(1,Number(t.dayOfMonth)||1)),[o,u]=r.split(":");return{kind:"cron",cron:{expression:u+" "+o+" "+s+" * *",time_zone:n}}}if(i==="daily")return{kind:"daily",daily:{time:r,time_zone:n}}}}function Wt(t){const i=String(t&&(t.kind||t.cadence)||"daily");if(i==="weekly"){const r=Array.isArray(t.weekdays)?t.weekdays.map(Number).filter(s=>s>=1&&s<=7).sort((s,o)=>s-o):[],n=Ct(r);return n?a("freqWeekly")+n:a("freqWeekly")}if(i==="monthly"||i==="cron"){const r=t.dayOfMonth;if(r==="last")return a("freqMonthly")+a("dayOfMonthLast");const n=Number(r);return Number.isFinite(n)&&n>=1&&n<=31?a("freqMonthly")+" "+a("dayOfMonthItem",{day:n}):a("freqMonthly")}return a(i==="once"||i==="at"?"freqOnce":"freqDaily")}function mt(t){const i=Wt(t),r=String(t&&t.time||"").slice(0,5);return r?i+" "+r:i}function ja(t){const i=String(t||"").toLowerCase(),r=["success","passed","ok","done"].includes(i)?"succeeded":["error","errored"].includes(i)?"failed":["timeout"].includes(i)?"timed_out":["cancelled"].includes(i)?"canceled":i;return r==="succeeded"?{value:a("success"),tone:"ok"}:["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(r)?{value:a("failed"),tone:"err"}:r?{value:(q[Z()].state||{})[r]||r,tone:""}:{value:a("notRunYet"),tone:""}}function Ba({stats:t,runs:i,runsLabel:r,emptyRunsLabel:n,onOpenRuns:s,onOpenSession:o,onCancelRun:u,exec:d,tech:y}){return e("div",{className:"dti-overview"},e("div",{className:"dti-stats"},(t||[]).map((g,m)=>e(It,{key:String(m),label:g.label,value:g.value,hint:g.hint,tone:g.tone,size:g.size}))),e("div",{className:"dti-panel"},e("div",{className:"dti-panel-head"},e("div",{className:"dti-panel-title"},r),s?e("button",{type:"button",className:"dti-linkbtn",onClick:s},a("fullRecord")+" \u203A"):null),Array.isArray(i)&&i.length>0?e("div",{className:"dti-page-body dti-recent-runs"},i.map((g,m)=>e(ht,{key:String(g.runId||g.sessionId||m),run:g,onCancel:u,onOpenSession:o}))):e("div",{className:"dti-panel-empty"},n)),e("div",{className:"dti-panel"},e("div",{className:"dti-panel-title"},a("execEnv")),e("div",{className:"dti-env-grid"},(d||[]).map((g,m)=>e("div",{key:String(m),className:"dti-env-item"},e("div",{className:"dti-env-label"},g.label),e("div",{className:"dti-env-value"},g.value||"\u2014")))),Array.isArray(y)&&y.length>0?e("div",{className:"dti-tech-block"},e("div",{className:"dti-panel-divider"}),e("div",{className:"dti-panel-subtitle"},a("techInfo")),y.map((g,m)=>e("div",{key:String(m),className:"dti-kv"},e("span",{className:"dti-k"},g.label),e("span",{className:"dti-v"},g.value||"\u2014")))):null))}function Gt({task:t,onBack:i,version:r,onChanged:n,onOpenSession:s}){const[o,u]=c.useState("overview"),d=gt("/runs?taskId="+encodeURIComponent(t.id),r,"runs",20),y=V("/notices",r),g=V("/modes",0),m=V("/workspaces",0),N=[{value:"overview",label:a("overview")},{value:"config",label:a("config")},{value:"runs",label:a("runs")},{value:"notices",label:a("notices")}];let p;if(o==="config")p=e(Zt,{task:t,onSaved:n});else if(o==="notices")p=e(ct,{state:y,onRetry:()=>location.reload(),skeleton:e(_t)},x=>{const h=(Array.isArray(x.notices)?x.notices:[]).filter(S=>String(S.taskId||"")===String(t.id||""));if(h.length===0)return e(qe,{title:a("noticesEmpty")});const k=S=>S==="error"?" dti-pill-err":S==="warn"?" dti-pill-warn":"";return e("div",{className:"dti-detail-pane"},h.map((S,R)=>e("div",{key:String(R),className:"dti-notice-row"},e(He,{className:"dti-pill"+k(S.level)},S.level),e("span",{className:"dti-notice-title"},S.title),e("span",{className:"dti-card-meta"},S.detail))))});else if(o==="runs"){const x=d.state,l=x.items;x.status==="loading"&&l.length===0?p=e(_t):x.status==="error"&&l.length===0?p=e("div",{className:"dti-error"},e("div",{className:"dti-error-text"},a("loadFailed",{message:x.error})),e(H,{className:"dti-btn",type:"button",onClick:()=>d.reload()},a("retry"))):l.length===0?p=e(qe,{title:a("noRunRecord")}):p=e("div",null,x.status==="error"?e(je,{message:x.error,code:x.code,onRetry:()=>d.reload()}):null,e("div",{className:"dti-run-flat"},l.map((h,k)=>e(ht,{key:String(h.runId||h.sessionId||k),run:h,onCancel:n,onOpenSession:s}))),e(Be,{shown:l.length,total:x.total,hasMore:x.hasMore,onMore:d.loadMore,busy:d.loadingMore}))}else{const x=d.state.items,l=(q[Z()].categories||{})[t.category]||t.category||"\u2014",h=t.origin==="builtin"?a("originBuiltin"):t.origin==="custom"?a("originCustom"):"\u2014",k=(g.data&&Array.isArray(g.data.modes)?g.data.modes:[]).find(A=>String(A.id)===String(t.mode)),S=t.mode?pt(t.mode,k&&(k.title||k.id)):a("autoMode"),R=m.data&&Array.isArray(m.data.workspaces)?m.data.workspaces:[],F=m.data&&typeof m.data.defaultWorkspace=="string"?m.data.defaultWorkspace:"",M=F?R.find(A=>String(A.id)===F):void 0,I=t.workspaceTitle||t.workspace||(M?String(M.title||M.path||F)+"\uFF08"+a("defaultTag")+"\uFF09":a("followDefault")),O=t.state==="dormant",D=O?a("notAdded"):t.status==="active"?a("enabled"):t.status==="ended"?a("ended"):a("paused"),B=O?a("noRunHint"):t.status==="active"?t.nextRunAt?ne(t.nextRunAt):a("notRunYet"):t.status==="paused"?a("paused"):a("noRunHint"),E=O?{value:a("notRunYet"),tone:""}:ja(t.lastDeliveryStatus||(t.lastDelivery?t.lastDelivery.status:""));p=e(Ba,{stats:[{label:a("status"),value:D,hint:h,size:"sm"},{label:a("nextRun"),value:B,hint:t.status==="active"?"":a("noAutoRun"),size:"sm"},{label:a("lastResult"),value:E.value,tone:E.tone,hint:t.lastDelivery?ne(t.lastDelivery.deliveredAt):a("resultAfterRun"),size:"sm"},{label:a("schedule"),value:Wt(t),hint:[t.time,t.timeZone].filter(Boolean).join(" \xB7 "),size:"sm"}],runs:x.slice(0,3),runsLabel:a("recentRuns",{count:3}),emptyRunsLabel:a("noRunRecord"),onOpenRuns:()=>u("runs"),onOpenSession:s,onCancelRun:n,exec:[{label:a("runMode"),value:S},{label:a("workspace"),value:I},{label:a("category"),value:l}],tech:[{label:a("taskId"),value:t.id},{label:a("origin"),value:h},t.sourceBuiltinId?{label:a("templateId"),value:t.sourceBuiltinId}:null,{label:a("createdAtLabel"),value:t.createdAt?ne(t.createdAt):""},{label:a("updatedAtLabel"),value:t.updatedAt?ne(t.updatedAt):""}].filter(Boolean)})}return e("div",{className:"dti-detail"},e("div",null,e(H,{className:"dti-btn",type:"button",onClick:i},"\u2190 "+a("back"))),e("div",{className:"dti-detail-head"},e("div",{className:"dti-detail-titlerow"},e("div",{className:"dti-detail-identity"},e(ye,{category:ie(t),size:"lg"}),e("div",{className:"dti-detail-heading"},e("div",{className:"dti-detail-namerow"},e("h2",{className:"dti-detail-title"},t.title||t.id),e(He,{className:"dti-pill "+(t.state==="dormant"?"dti-pill-warn":t.status==="active"?"dti-pill-ok":t.status==="ended"?"dti-pill-err":"dti-pill-warn")},t.state==="dormant"?a("notAdded"):t.status==="active"?a("enabled"):t.status==="ended"?a("ended"):a("paused"))),t.description?e("div",{className:"dti-detail-sub"},t.description):null)),e("div",{className:"dti-row-gap"},t.state==="dormant"?e(me,{label:a("addTemplate"),primary:!0,busyLabel:"\u2026",onClick:async()=>{await U("/task/from-template",{templateId:t.sourceBuiltinId||t.id,title:t.title,description:t.description,instruction:t.instruction,category:t.category,...qt(t)?{timing:qt(t)}:{}}),i&&i(),n&&n()}}):null,t.state!=="dormant"&&e(me,{label:a("runNow"),primary:!0,busyLabel:a("running"),onClick:async()=>{await U("/task/action",{id:t.id,action:"run"}),n&&n()}}),t.state!=="dormant"&&e(me,{label:t.status==="active"?a("pause"):a("resume"),onClick:async()=>{await U("/task/action",{id:t.id,action:t.status==="active"?"pause":"resume"}),n&&n()}}),t.state!=="dormant"&&t.origin==="builtin"?e(me,{label:a("copyMine"),onClick:async()=>{await U("/task/copy",{id:t.id}),i&&i(),n&&n()}}):null,t.state!=="dormant"&&t.origin==="builtin"?e(me,{label:a("hibernate"),onClick:async()=>{await U("/task/hibernate",{id:t.id}),i&&i(),n&&n()}}):null,t.state==="dormant"||t.origin==="builtin"?null:e(me,{label:a("delete"),busyLabel:a("deleting"),onClick:async()=>{typeof window<"u"&&!window.confirm(a("deleteConfirm",{title:t.title||t.id}))||(await U("/task/action",{id:t.id,action:"delete"}),i&&i(),n&&n())}}))),e("div",{className:"dti-card-meta"},mt(t))),e(St,{id:"dti-task-panes",value:o,options:N,label:a("overview"),disabled:!1,className:"dti-segmented",onChange:u}),p)}function Zt({task:t,onSaved:i}){const n=(t.origin||(t.builtin?"builtin":"custom"))==="builtin",s=q[Z()].categories||{},o=t.effectiveLimits||{},[u,d]=c.useState(t.title||""),[y,g]=c.useState(t.description||""),[m,N]=c.useState(String(t.instruction||"")),[p,x]=c.useState(t.category||"daily"),[l,h]=c.useState(t.kind==="weekly"||t.category==="weekly"?"weekly":t.kind==="monthly"||t.category==="monthly"?"monthly":"daily"),[k,S]=c.useState(t.time||"08:00"),[R,F]=c.useState(t.timeZone||"Asia/Shanghai"),[M,I]=c.useState(t.workspace||""),[O,D]=c.useState(t.workspaceTitle||""),[B,E]=c.useState(t.mode||"dsh-dti-intel"),A=V("/workspaces",0),L=V("/modes",0),W=c.useRef(!1),J=c.useRef(!1);c.useEffect(()=>{if(t.state!=="dormant"||W.current)return;const f=A.data;if(!f||(W.current=!0,M))return;const P=typeof f.defaultWorkspace=="string"?f.defaultWorkspace:"";if(!P)return;const le=(Array.isArray(f.workspaces)?f.workspaces:[]).find(De=>String(De.id)===P);I(P),D(le?String(le.title||le.path||P):P)},[t.state,A.data,M]);const[$,X]=c.useState(Array.isArray(t.weekdays)&&t.weekdays.length>0?t.weekdays:[1]),[v,T]=c.useState(t.dayOfMonth==="last"?"last":Number(t.dayOfMonth)>=1&&Number(t.dayOfMonth)<=31?Number(t.dayOfMonth):1),[w,z]=c.useState(()=>({inApp:t.notifications?.inApp!==!1,onFailure:t.notifications?.onFailure!==!1,onSuccess:t.notifications?.onSuccess!==!1,feishu:t.notifications?.feishu!==!1})),[_,G]=c.useState(""),[Q,ae]=c.useState(""),[xt,fe]=c.useState(""),ge=async()=>{ae("testing"),fe("");try{await U("/feishu/test",{taskId:t.id,dryRun:!1}),ae("ok")}catch(f){ae("fail"),fe(f?.message||String(f))}},Ge=async f=>{const P={...w,[f]:!w[f]};z(P),G("");try{await U("/task/notifications",{id:t.id,notifications:P})}catch(Y){z(w),G(Y?.message||String(Y))}},[Me,bt]=c.useState(o.runTimeoutMinutes??60),[Ze,Ue]=c.useState(o.idleTimeoutMinutes??5),[Ye,Vt]=c.useState(o.maxSteps??300),[xe,vt]=c.useState(o.maxToolCalls??1200),[se,oe]=c.useState(""),[be,ve]=c.useState({}),[b,j]=c.useState(""),K=c.useRef(null),te=c.useRef(!1),Ce=c.useRef(!1),Re=c.useRef(null),Ve=c.useRef(!1),Ae=c.useRef({});Ae.current={title:u,description:y,prompt:m,category:p,freq:l,time:k,timeZone:R,workspace:M,workspaceTitle:O,mode:B,weekdays:$,dayOfMonth:v,runTimeout:Me,idleTimeout:Ze,maxSteps:Ye,maxToolCalls:xe};const ei=(f=Ae.current)=>{const{freq:P,time:Y,timeZone:le,weekdays:De,dayOfMonth:Ee}=f,pe=Y.length===5?Y+":00":Y;if(P==="once"){const[Qe,gi]=Y.split(":"),re=new Date;re.setHours(Number(Qe)||9,Number(gi)||0,0,0),re.getTime()<=Date.now()&&re.setDate(re.getDate()+1);const Xe=xi=>String(xi).padStart(2,"0");return{kind:"at",at:{date:re.getFullYear()+"-"+Xe(re.getMonth()+1)+"-"+Xe(re.getDate()),time:Xe(re.getHours())+":"+Xe(re.getMinutes())+":00",time_zone:le}}}const ze=le||"Asia/Shanghai";if(P==="weekly")return{kind:"weekly",weekly:{time:pe,time_zone:ze,weekdays:De}};if(P==="monthly"){const Qe=Ee==="last"?"last":Math.min(31,Math.max(1,Number(Ee)||1));return{kind:"cron",cron:{expression:pe.split(":")[1]+" "+pe.split(":")[0]+" "+(Qe==="last"?"28":Qe)+" * *",time_zone:ze}}}return{kind:"daily",daily:{time:pe,time_zone:ze}}},Kt=t.state==="dormant"&&J.current===!1,ti=()=>{const f=Ae.current;return{id:t.id,title:f.title.trim(),prompt:f.prompt.trim(),description:f.description.trim(),kind:f.freq,category:f.category,timeZone:f.timeZone,workspace:Kt?String(t.workspace||""):f.workspace,workspaceTitle:Kt?String(t.workspaceTitle||""):f.workspaceTitle,mode:f.mode,timing:ei(f),...f.freq==="monthly"?{dayOfMonth:f.dayOfMonth}:{},limits:{runTimeoutMinutes:Number(f.runTimeout),idleTimeoutMinutes:Number(f.idleTimeout),maxSteps:Number(f.maxSteps),maxToolCalls:Number(f.maxToolCalls)},...t.updatedAt?{expectedUpdatedAt:t.updatedAt}:{}}},yt={};u.trim().length===0&&(yt.title=a("titleRequired")),m.trim().length===0&&(yt.instruction=a("instructionRequired"));const ue=f=>be[f]===!0?yt[f]:void 0,Jt=f=>ve(P=>P[f]===!0?P:{...P,[f]:!0}),ai=()=>Ae.current.title.trim().length>0&&Ae.current.prompt.trim().length>0,Ke=async()=>{if(K.current!==null&&(clearTimeout(K.current),K.current=null),!ai()){ve({title:!0,instruction:!0}),oe("invalid");return}const f=ti(),P=JSON.stringify(f);if(Re.current!==null&&Re.current===P){oe("error");return}if(te.current){Ce.current=!0;return}te.current=!0,oe("saving"),j("");try{await U("/task/save",f),Re.current=null,Ve.current=!1,oe("saved"),i&&i()}catch(Y){Re.current=P,oe("error"),j(Y&&Y.message?String(Y.message):String(Y||""))}finally{te.current=!1,Ce.current&&(Ce.current=!1,Ke())}},Je=c.useRef(Ke);Je.current=Ke;const ii=()=>{Re.current=null,Ke()},de=()=>{Ve.current=!0,oe(f=>f==="saving"?f:"pending"),K.current&&clearTimeout(K.current),K.current=setTimeout(()=>{Je.current()},600)};c.useEffect(()=>()=>{Ve.current&&Je.current()},[]),c.useEffect(()=>{if(typeof document>"u")return;const f=()=>{document.visibilityState==="hidden"&&Ve.current&&Je.current()};return document.addEventListener("visibilitychange",f),()=>document.removeEventListener("visibilitychange",f)},[]);const ri=()=>{const P=[[a("runTimeout"),Me,bt,5,120],[a("idleTimeout"),Ze,Ue,1,30],[a("maxSteps"),Ye,Vt,100,2e3],[a("maxToolCalls"),xe,vt,100,5e3]].map(([Y,le,De,Ee,pe])=>e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},Y,e("span",{className:"dti-count"},Ee+"\u2013"+pe)),e("input",{className:"dti-input",type:"number",value:le,min:Ee,max:pe,onChange:ze=>{De(ze.target.value),de()}})));return e("details",{className:"dti-advanced"},e("summary",{className:"dti-field-label"},a("advanced")),e("div",{className:"dti-limit-grid"},P))},ni=e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},a("taskTitle"),e("span",{className:"dti-count"},String(u.length)+"/120")),e("input",{className:"dti-input",value:u,maxLength:120,"aria-invalid":ue("title")?"true":void 0,onChange:f=>{d(f.target.value),de()},onBlur:()=>Jt("title")}),ue("title")?e("span",{className:"dti-field-error",role:"alert"},ue("title")):null,n?e("span",{className:"dti-field-note"},a("builtinNote")):null),si=e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},a("categoryField")),n?e("select",{className:"dti-select dti-select-block",value:p,disabled:!0},e("option",{value:p},s[p]||p)):e("select",{className:"dti-select dti-select-block",value:p,onChange:f=>{x(f.target.value),de()}},Object.keys(s).map(f=>e("option",{key:f,value:f},s[f])))),oi=e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},a("taskDescription"),e("span",{className:"dti-count"},String(y.length)+"/500")),e("textarea",{className:"dti-textarea dti-textarea-sm",rows:1,value:y,placeholder:a("descriptionPlaceholder"),maxLength:500,onChange:f=>{g(f.target.value),de()}})),di=e("div",{className:"dti-field dti-field-grow"},e("span",{className:"dti-field-label"},a("taskPrompt")),e("div",{className:"dti-promptbox","data-invalid":ue("instruction")?"true":void 0},e(Na,{className:"dti-prompt-editor",value:m,placeholder:a("instructionPlaceholder"),ariaLabel:a("taskPrompt"),invalid:ue("instruction")?!0:void 0,onChange:f=>{N(f),de()},onBlur:()=>Jt("instruction")})),ue("instruction")?e("span",{className:"dti-field-error",role:"alert"},ue("instruction")):null),li=A.data&&Array.isArray(A.data.workspaces)?A.data.workspaces:[],ci=A.data&&typeof A.data.defaultWorkspace=="string"?A.data.defaultWorkspace:"",ui=f=>{const P=f.title||f.path||String(f.id);return String(f.id)===ci?P+"\uFF08"+a("defaultTag")+"\uFF09":P},$e=li.slice();M&&!$e.some(f=>String(f.id)===String(M))&&$e.push({id:M,title:O||M,path:""});const wt=(L.data&&Array.isArray(L.data.modes)?L.data.modes:[]).slice();!wt.some(f=>String(f.id)===String(B))&&B&&wt.push({id:B,title:B});const pi=e("div",{className:"dti-field-row"},e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},a("workspace")),e("select",{className:"dti-select dti-select-block",value:M,onChange:f=>{const P=$e.find(Y=>String(Y.id)===f.target.value);J.current=!0,I(f.target.value),D(P?.title||""),de()}},e("option",{value:""},a("followDefault")),$e.map(f=>e("option",{key:String(f.id),value:String(f.id)},ui(f))))),e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},a("mode")),e("select",{className:"dti-select dti-select-block",value:B,onChange:f=>{E(f.target.value),de()}},wt.map(f=>e("option",{key:String(f.id),value:String(f.id)},pt(f.id,f.title)))))),mi=f=>{f.freq!==void 0&&h(f.freq),f.time!==void 0&&S(f.time),f.timeZone!==void 0&&F(f.timeZone),f.weekdays!==void 0&&X(f.weekdays),f.dayOfMonth!==void 0&&T(f.dayOfMonth),de()},hi=e("div",{className:"dti-form-card"},e("div",{className:"dti-field"},e("span",{className:"dti-field-label"},a("trigger")),e(Pt,{freq:l,time:k,timeZone:R,weekdays:$,dayOfMonth:v,patch:mi}))),fi=[["inApp",a("notifyInApp")],["onFailure",a("notifyOnFailure")],["onSuccess",a("notifyOnSuccess")],["feishu",a("notifyFeishu")]].map(([f,P])=>e("div",{key:f,className:"dti-notify-row"},e("span",{className:"dti-notify-label"},P),e(Tt,{checked:w[f]===!0,onChange:()=>Ge(f),label:P})));return e("div",{className:"dti-form"},e("div",{className:"dti-form-grid"},e("div",{className:"dti-form-headrow"},ni,si),e("div",{className:"dti-form-span"},oi),e("div",{className:"dti-form-split"},di,e("div",{className:"dti-form-side"},pi,hi)),e("div",{className:"dti-form-span"},ri())),e("div",{className:"dti-form-section"},e("div",{className:"dti-section-label"},a("notifySection")),fi,w.feishu?e("div",{className:"dti-form-note"},a("notifyFeishuHint")):null,e("div",{className:"dti-form-actions"},e(H,{className:"dti-btn dti-btn-sm",type:"button",disabled:Q==="testing",onClick:ge},a(Q==="testing"?"testing":"testFeishu")),Q==="ok"?e("span",{className:"dti-form-ok"},a("feishuOk")):null,Q==="fail"?e("span",{className:"dti-action-error"},xt):null),_?e("span",{className:"dti-action-error"},_):null),e("div",{className:"dti-form-foot"},e("span",{className:"dti-card-meta"},a("autosaveHint")),se==="pending"?e("span",{className:"dti-card-meta"},a("autosavePending")):null,se==="saving"?e("span",{className:"dti-card-meta"},a("autosaving")):null,se==="saved"?e("span",{className:"dti-form-ok"},a("autosaveSaved")):null,se==="invalid"?e("span",{className:"dti-action-error"},a("autosaveInvalid")):null,se==="error"?e("span",{className:"dti-action-error",role:"alert",title:b},b?a("autosaveFailed")+"\uFF1A"+b:a("autosaveFailed")):null,se==="error"?e(H,{type:"button",className:"dti-btn dti-btn-sm",onClick:ii},a("autosaveRetry")):null))}function qa({task:t,onCancel:i,onOpen:r}){const[n,s]=c.useState(!1),[o,u]=c.useState(""),d=String(t.lastDelivery&&t.lastDelivery.targetSessionId||""),y=String(t.lastDelivery&&t.lastDelivery.deliveredAt||""),g=[y?a("runningSince")+" "+ra(y):"",o||""].filter(Boolean).join(" \xB7 "),m=async x=>{if(x&&x.stopPropagation(),!(typeof window<"u"&&!window.confirm(a("cancelConfirm")))){s(!0),u("");try{await U("/run/cancel",{sessionId:d}),i&&i()}catch(l){u(l&&l.message?l.message:a("cancelFailed"))}finally{s(!1)}}},N=typeof r=="function"?r:null,p=t.title||t.id;return e("div",{className:"dti-running-row"},e("span",{className:"dti-running-live"},e("span",{className:"dti-live-dot","aria-hidden":"true"}),a("runningNow")),N?e("button",{type:"button",className:"dti-running-title",onClick:()=>{N()}},p):e("span",{className:"dti-running-title dti-running-title-static"},p),g?e("span",{className:"dti-running-meta"},g):null,e("div",{className:"dti-running-actions"},e(H,{className:"dti-btn dti-btn-sm dti-btn-danger",type:"button",disabled:n||d.length===0,onClick:m},n?"\u2026":a("runCancel")),N?e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:x=>{x&&x.stopPropagation(),N()}},a("detail")):null))}function Wa({tasks:t,onOpen:i,onRefresh:r}){const n=(Array.isArray(t)?t:[]).filter(s=>s&&s.running);return n.length===0?null:e("div",{className:"dti-running-panel"},e("div",{className:"dti-running-list"},n.map(s=>e(qa,{key:s.id,task:s,onCancel:()=>{r&&r()},onOpen:typeof i=="function"?()=>i(s):void 0}))))}function Ga({version:t,onOpen:i}){const[r,n]=c.useState(0);c.useEffect(()=>{const u=setInterval(()=>{typeof document<"u"&&document.visibilityState==="hidden"||n(d=>d+1)},5e3);return()=>clearInterval(u)},[]);const s=V("/tasks",Number(t||0)+r),o=Array.isArray(s.data&&s.data.tasks)?s.data.tasks:[];return e(Wa,{tasks:o,onOpen:i,onRefresh:()=>n(u=>u+1)})}function Ut({version:t,onRefresh:i,onOpenSession:r,openTaskRequest:n}){const s=V("/tasks",t),[o,u]=c.useState(null),[d,y]=c.useState("all"),[g,m]=c.useState(""),[N,p]=c.useState("recent"),[x,l]=c.useState(()=>new Set),[h,k]=c.useState(""),S=20,[R,F]=c.useState(S),M=E=>l(A=>{const L=new Set(A);return L.has(E)?L.delete(E):L.add(E),L}),I=async E=>{const A=E.status==="active"?"pause":"resume";await U("/task/action",{id:E.id,action:A}),i&&i()};c.useEffect(()=>{F(S)},[d,g,N]);const O=c.useRef(0);if(c.useEffect(()=>{const E=n,A=Number(E&&E.at||0);if(!E||!A||O.current===A)return;const W=(Array.isArray(s.data?.tasks)?s.data.tasks:[]).find(J=>String(J.id)===String(E.id));W&&(O.current=A,u(W))},[n,s.data]),o){const A=(Array.isArray(s.data?.tasks)?s.data.tasks:[]).find(L=>String(L.id)===String(o.id));return e(Gt,{task:A||o,version:t,onBack:()=>u(null),onChanged:i,onOpenSession:r})}const D=q[Z()].categories||{},B=[e(ct,{state:s,onRetry:()=>location.reload(),skeleton:e(va)},E=>{if(E&&E.unavailable)return e(qe,{title:a("scheduleUnavailable")});const A=Array.isArray(E.tasks)?E.tasks:[],L=[];if(A.length===0)return L.push(e("div",{className:"dti-empty"},e("div",{className:"dti-empty-icon"},"\u2630"),e("div",{className:"dti-empty-title"},a("tasksEmpty")),e("div",{className:"dti-empty-hint"},a("tasksHint")),e("div",{className:"dti-empty-actions"},e("span",{className:"dti-card-meta"},a("tasksFromTemplateOnly"))))),e("div",{className:"dti-page-body"},L);const W={all:A.length};for(const w of A){const z=w.category||"daily";W[z]=(W[z]||0)+1}const J=["all",...Object.keys(D)],$=String(g||"").trim().toLowerCase(),v=[...A.filter(w=>d!=="all"&&(w.category||"daily")!==d?!1:$?[w.title,w.description,w.instruction].some(z=>String(z||"").toLowerCase().includes($)):!0)];N==="title"?v.sort((w,z)=>String(w.title||"").localeCompare(String(z.title||""),"zh-Hans-CN")):N==="status"?v.sort((w,z)=>String(w.status||"").localeCompare(String(z.status||""))):v.sort((w,z)=>String(z.lastDelivery?.deliveredAt||"").localeCompare(String(w.lastDelivery?.deliveredAt||"")));const T=v;if(x.size>0){const w=async z=>{const _=[...x],G=[];for(const Q of _)try{await U("/task/action",{id:Q,action:z})}catch(ae){G.push(String(ae?.message||ae))}if(G.length>0){k(a("bulkFailed",{count:G.length,total:_.length,reason:G[0]})),l(new Set(_.slice(0,0))),i&&i();return}k(""),l(new Set),i&&i()};L.push(e("div",{className:"dti-bulk-bar"},e("span",{className:"dti-card-meta"},a("pickedCount",{count:x.size})),e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>w("pause")},a("pause")),e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>w("resume")},a("resume")),e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>{l(new Set),k("")}},a("clearPicked")))),h&&L.push(e("div",{className:"dti-banner dti-banner-err"},e("span",{className:"dti-banner-text"},h)))}if(L.push(e("div",{className:"dti-task-filters"},e("div",{className:"dti-filter-row"},e("span",{className:"dti-card-meta"},a("sortBy")),[["recent",a("sortRecent")],["title",a("sortTitle")],["status",a("sortStatus")]].map(([w,z])=>e("button",{key:w,type:"button",className:"dti-filter"+(N===w?" dti-filter-on":""),onClick:()=>p(w)},z))),e("div",{className:"dti-type-filter-wrap"},e("select",{className:"dti-type-filter",value:d,"aria-label":a("filterLabel"),onChange:w=>y(w.target.value)},J.map(w=>e("option",{key:w,value:w},(w==="all"?a("filterAll"):D[w]||w)+" "+(W[w]||0)))),e($t,{className:"dti-type-filter-chev",size:12})),e("label",{className:"dti-search"},e(Xt,{size:13}),e("input",{type:"search",value:g,placeholder:a("searchPlaceholder"),"aria-label":a("searchPlaceholder"),onChange:w=>m(w.target.value)})))),T.length===0)L.push(e("div",{className:"dti-empty-hint"},a("noMatch"),e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:()=>{y("all"),m("")}},a("clearFilter"))));else{const w=(_,G)=>e("button",{className:"dti-th"+(N===G?" dti-th-on":""),type:"button",onClick:()=>p(G),"aria-label":a("sortBy")+": "+_},_),z=[e("div",{className:"dti-table-head"},e("span",null,""),e("span",null,""),e("span",null,w(a("taskCol"),"title")),e("span",null,a("scheduleCol")),e("span",null,a("nextRunCol")),e("span",null,w(a("status"),"status")))];for(const _ of T.slice(0,R))z.push(e(Oa,{key:_.id||_.title,task:_,onOpen:u,onToggle:I,picked:x.has(_.id),onPick:()=>M(_.id),onRefresh:i}));L.push(e("div",{className:"dti-table"},z)),T.length>R&&L.push(e(Be,{shown:R,total:T.length,hasMore:!0,onMore:()=>F(_=>_+S)}))}return e("div",{className:"dti-page-body"},L)}),e("div",{id:"dti-anchor-templates"},e(Ja,{version:t,onRefresh:i,onOpen:u}))];return e("div",{className:"dti-tasks-page"},B)}function Za(t){const i=t.split(`
`);if(!i.some(o=>/^\s*〔.*〕\s*$/.test(o)))return t;const n=[];for(const o of i){const u=o.trim();/^〔.*〕$/.test(u)||/^(关键行|开头|末尾)：$/.test(u)||n.push(u.replace(/^·\s*/,""))}return n.join(`
`).trim()||t}function Ua(t){const i=String(t&&t.code||"");return i==="NO_ARTIFACT"?a("runErrNoArtifact"):i==="NO_TURN_BOUNDARY"?a("runErrNoTurnBoundary"):i==="unknown_after_restart"?a("runErrUnknownRestart"):i==="recovered_after_restart"?a("runErrRecovered",{status:String(t&&t.status||"")}):i==="SKIPPED_OVERLAP"?a("runErrSkippedOverlap"):Za(String(t&&t.message||""))}function Ya({item:t}){const[i,r]=c.useState(!1),n=Ua(t),s=n.length>160||n.includes(`
`);return e("div",{className:"dti-run-error","data-severity":t.severity||"error"},e("span",{className:"dti-run-errordot","aria-hidden":"true"}),e("span",{className:"dti-run-errorbody"},e("span",{className:"dti-run-errorhead"},t.tool?e("span",{className:"dti-run-errortool"},t.tool):null,t.call?e("span",{className:"dti-run-errorcall",title:t.call},t.call):null),e("span",{className:"dti-run-errorline"},e("span",{className:"dti-run-errormessage"+(s&&!i?" dti-clamped":""),onClick:s?()=>r(o=>!o):void 0,title:s?a(i?"collapseError":"expandError"):void 0},n),s?e("button",{className:"dti-run-errormore",type:"button",onClick:()=>r(o=>!o)},a(i?"collapseError":"expandError")):null)),t.code?e("code",{className:"dti-run-errorcode",title:t.code},t.code):null)}function ht({run:t,onCancel:i,onOpenSession:r}){const[n,s]=c.useState(!1),[o,u]=c.useState(!1),[d,y]=c.useState(""),g=String(t.status||"").toLowerCase(),m=["success","passed","ok","done"].includes(g)?"succeeded":["error","errored"].includes(g)?"failed":["timeout"].includes(g)?"timed_out":["cancelled"].includes(g)?"canceled":g,N=(q[Z()].state||{})[m]||m,p=["running","starting","queued"].includes(m),x=["failed","timed_out","canceled","blocked_requires_user","unknown_after_restart"].includes(m),l=D=>{D&&D.stopPropagation(),s(B=>!B)},h=async()=>{u(!0),y("");try{await U("/run/cancel",{sessionId:t.sessionId}),i&&i()}catch(D){y(D.message||a("cancelFailed"))}finally{u(!1)}},k=Array.isArray(t.errors)?t.errors.filter(D=>D&&D.message):[],S=Math.max(Number(t.errorCount)||0,k.length),R=k.length>0?k:S>0?[{severity:"error",message:t.message||N,code:""}]:[],F=String(t.trigger||""),M=/手动|manual/i.test(F)?a("triggerManual"):F?a("triggerScheduled"):"",I=S>0?e("button",{type:"button",className:"dti-run-errorbadge","data-tone":x?"error":"warn","aria-expanded":n?"true":"false",title:a(n?"hideErrorDetails":"showErrorDetails"),onClick:l},e("span",{"aria-hidden":"true"},"\u26A0"),a("errors",{count:S}),e("span",{className:"dti-run-errorchev","aria-hidden":"true"},n?"\u25BE":"\u25B8")):null,O=p&&t.sessionId?e(H,{className:"dti-btn dti-btn-sm dti-btn-danger",type:"button",disabled:o,onClick:D=>{D.stopPropagation(),!(typeof window<"u"&&!window.confirm(a("cancelConfirm")))&&h()}},o?"\u2026":a("runCancel")):t.sessionId&&r?e(H,{className:"dti-btn dti-btn-primary dti-btn-sm",type:"button",onClick:D=>{D.stopPropagation(),r(t.sessionId)}},"\u2197 "+a("openSession")):null;return e("div",{className:"dti-card dti-run-row"},e("div",{className:"dti-run-summary"},e("div",{className:"dti-run-main"},e("div",{className:"dti-run-titleline"},e("span",{className:"dti-card-title"},t.title||t.taskId||"\u2014"),e("span",{className:"dti-run-status","data-status":m},e("span",{className:"dti-run-statusdot","aria-hidden":"true"}),N)),e("div",{className:"dti-run-metaline"},e("span",{className:"dti-run-meta"},ia(t.startedAt)+(M?" \xB7 "+M:"")),e("span",{className:"dti-run-meta"},a("duration")+" "+fa(t.durationMs)),e("span",{className:"dti-run-meta"},a("steps")+" "+(t.steps||0)+" \xB7 "+a("toolCalls")+" "+(t.toolCalls||0)),I)),e("div",{className:"dti-run-headactions"},O)),n&&R.length>0?e("div",{className:"dti-run-errors",role:"region","aria-label":a("errorDetailsLabel")},R.map((D,B)=>e(Ya,{key:String(B),item:D}))):null,d?e("div",{className:"dti-action-error"},d):null)}function Te(t,i){return{status:"ready",items:Array.isArray(t&&t[i])?t[i]:[],total:Number(t&&t.total)||0,hasMore:!!(t&&t.hasMore===!0),nextBefore:t&&typeof t.nextBefore=="string"?t.nextBefore:null,invalidCursor:!!(t&&t.invalidCursor===!0),error:"",code:"",counts:t&&t.counts&&typeof t.counts=="object"?t.counts:null,fromCache:!1}}const ft={status:"loading",items:[],total:0,hasMore:!1,nextBefore:null,invalidCursor:!1,error:"",code:"",counts:null,fromCache:!1};function gt(t,i,r,n){const s=Number(n)||40,o=k=>t+"&limit="+s+(k?"&before="+encodeURIComponent(k):""),u=o(""),[d,y]=c.useState(()=>{const k=ce(u);return k?{...Te(k.data,r),status:"revalidating",fromCache:!0}:ft}),g=c.useRef(""),m=c.useRef(!1),[N,p]=c.useState(!1),x=c.useCallback((k,S)=>{const R=o(k),F=S?null:ce(R);if(!S&&F?y({...Te(F.data,r),status:"revalidating",fromCache:!0}):S||y(ft),F&&!F.fromSnapshot&&i===0&&Date.now()-F.updatedAt<1e3){const M=Te(F.data,r);y({...M,fromCache:!0}),g.current=M.nextBefore||"";return}S&&(m.current=!0,p(!0)),_e(R,k==="").then(M=>{const I=Te(M,r),O=S&&!I.invalidCursor;y(D=>({...I,items:O?D.items.concat(I.items):I.items})),g.current=I.nextBefore||""}).catch(M=>{const I=M&&M.message?M.message:String(M),O=M&&M.code?M.code:"",D=ce(R);y(B=>S&&B.items.length>0?{...B,status:"error",error:I,code:O}:D?{...Te(D.data,r),status:"error",error:I,code:O,fromCache:!0}:{...ft,status:"error",error:I,code:O})}).finally(()=>{S&&(m.current=!1,p(!1))})},[t,r,s,i]);return c.useEffect(()=>{g.current="",x("",!1)},[x,i]),{state:d,loadMore:()=>{!g.current||m.current||x(g.current,!0)},reload:()=>x("",!1),loadingMore:N}}function Va({version:t,heatmap:i,pickedDay:r,onOpenSession:n}){const[s,o]=c.useState("all"),u="/runs?state="+s,{state:d,loadMore:y,reload:g,loadingMore:m}=gt(u,t,"runs",40),N=d.items.some(h=>["running","starting","queued"].includes(String(h.status||"").toLowerCase()));c.useEffect(()=>{if(!N)return;const h=setInterval(()=>g&&g(),5e3);return()=>clearInterval(h)},[N,g]);const p=d.counts||{all:d.total||0,active:0,succeeded:0,failed:0},x=[["all",a("runFilterAll"),p.all],["active",a("runFilterActive"),p.active],["succeeded",a("runFilterSucceeded"),p.succeeded],["failed",a("runFilterFailed"),p.failed]],l=[];if(i&&l.push(i),l.push(e("div",{className:"dti-runs-head"},e("div",{className:"dti-runs-headtext"},e("h2",{className:"dti-runs-title"},a("runsTitle")),e("span",{className:"dti-runs-hint"},a("runsHint"))),e("div",{className:"dti-run-filters",role:"group","aria-label":a("runFilterLabel")},x.map(([h,k,S])=>e("button",{key:h,type:"button",className:"dti-run-filter","aria-pressed":s===h?"true":"false",onClick:()=>o(h)},e("span",{className:"dti-run-filterlabel"},k),S>0?e("span",{className:"dti-run-filtercount"},String(S)):null))))),d.status==="loading")l.push(e(ya));else if(d.status==="error"&&l.push(e(je,{message:d.error,code:d.code,onRetry:g})),d.items.length===0)d.status!=="error"&&l.push(e(qe,{title:a("noRunRecord"),hint:a("logsHint")}));else{const h=d.items.map((k,S)=>e(ht,{key:String(k.runId||k.sessionId||S),run:k,onCancel:g,onOpenSession:n}));l.push(e("div",{className:"dti-run-flat"},h)),l.push(e(Be,{shown:d.items.length,total:d.total,hasMore:d.hasMore,onMore:y,busy:m}))}return e("div",{className:"dti-runs-page"},l)}function Ka({open:t,onClose:i,onCreated:r}){const n=q[Z()].categories||{},s=V("/workspaces",0),o=V("/modes",0),[u,d]=c.useState(""),[y,g]=c.useState(""),[m,N]=c.useState(""),[p,x]=c.useState("daily"),[l,h]=c.useState("09:00"),[k,S]=c.useState("Asia/Shanghai"),[R,F]=c.useState([1]),[M,I]=c.useState(1),[O,D]=c.useState(""),[B,E]=c.useState(""),A=c.useRef(!1),L=c.useRef(!1),[W,J]=c.useState("dsh-dti-intel"),[$,X]=c.useState("research"),[v,T]=c.useState({runTimeoutMinutes:60,idleTimeoutMinutes:5,maxSteps:300,maxToolCalls:1200}),[w,z]=c.useState({inApp:!0,onFailure:!0,onSuccess:!0,feishu:!0}),[_,G]=c.useState(!1),[Q,ae]=c.useState(""),[xt,fe]=c.useState({});if(c.useEffect(()=>{t&&(d(a("newTaskDefaultTitle")),g(""),N(""),x("daily"),h("09:00"),S("Asia/Shanghai"),F([1]),I(1),D(""),E(""),A.current=!1,L.current=!1,J("dsh-dti-intel"),X("research"),T({runTimeoutMinutes:60,idleTimeoutMinutes:5,maxSteps:300,maxToolCalls:1200}),z({inApp:!0,onFailure:!0,onSuccess:!0,feishu:!0}),G(!1),ae(""),fe({}))},[t]),c.useEffect(()=>{if(!t||A.current)return;const b=s.data;if(!b||(A.current=!0,L.current||O))return;const j=typeof b.defaultWorkspace=="string"?b.defaultWorkspace:"";if(!j)return;const te=(Array.isArray(b.workspaces)?b.workspaces:[]).find(Ce=>String(Ce.id)===j);D(j),E(te?String(te.title||te.path||j):j)},[t,s.data,O]),!t)return null;const ge={};u.trim().length===0&&(ge.title=a("titleRequired")),m.trim().length===0&&(ge.instruction=a("instructionRequired"));const Ge=b=>xt[b]===!0?ge[b]:void 0,Me=b=>fe(j=>j[b]===!0?j:{...j,[b]:!0}),bt=async()=>{if(Object.keys(ge).length>0){fe({title:!0,instruction:!0});return}G(!0),ae("");try{const b=await U("/task/create",{title:u.trim(),description:y.trim(),instruction:m.trim(),category:$,mode:W,workspace:L.current?O:"",workspaceTitle:L.current?B:"",limits:v,trigger:{cadence:p,time:l,timeZone:k,...p==="weekly"?{weekdays:R}:{},...p==="monthly"?{dayOfMonth:M}:{}},notifications:w});r&&r(b.task||b.result||null)}catch(b){ae(b.message||a("createFailed"))}finally{G(!1)}},Ze=b=>{b.freq!==void 0&&x(b.freq),b.time!==void 0&&h(b.time),b.timeZone!==void 0&&S(b.timeZone),b.weekdays!==void 0&&F(b.weekdays),b.dayOfMonth!==void 0&&I(b.dayOfMonth)},Ue=s.data&&Array.isArray(s.data.workspaces)?s.data.workspaces:[],Ye=s.data&&typeof s.data.defaultWorkspace=="string"?s.data.defaultWorkspace:"",xe=(o.data&&Array.isArray(o.data.modes)?o.data.modes:[]).slice();W&&!xe.some(b=>String(b.id)===String(W))&&xe.push({id:W,title:W});const vt=b=>{const j=b.title||b.path||String(b.id);return String(b.id)===Ye?j+"\uFF08"+a("defaultTag")+"\uFF09":j},se=(b,j,K)=>e("label",{className:"dti-field"},e("span",{className:"dti-field-label"},b,K?e("span",{className:"dti-count"},K):null),j),oe=[["runTimeoutMinutes",a("runTimeout")],["idleTimeoutMinutes",a("idleTimeout")],["maxSteps",a("maxSteps")],["maxToolCalls",a("maxToolCalls")]].map(([b,j])=>e("label",{key:b,className:"dti-field"},e("span",{className:"dti-field-label"},j),e("input",{className:"dti-input",type:"number",value:v[b],onChange:K=>T(te=>({...te,[b]:Number(K.target.value)}))}))),be=Ge("title"),ve=Ge("instruction");return e("div",{className:"dti-modal-backdrop",onMouseDown:b=>{!_&&b.target===b.currentTarget&&i()}},e("div",{className:"dti-modal dti-modal-new",role:"dialog","aria-modal":"true","aria-label":a("newTaskTitle")},e("div",{className:"dti-modal-head"},e("h2",{className:"dti-detail-title"},a("newTaskTitle")),e(H,{className:"dti-btn dti-btn-sm",type:"button",onClick:i,"aria-label":a("cancel")},"\xD7")),e("div",{className:"dti-modal-headline","data-invalid":be?"true":void 0},e(ye,{category:$,size:"lg"}),e("input",{className:"dti-input dti-modal-title",value:u,maxLength:120,placeholder:a("titlePlaceholder"),"aria-label":a("taskTitle"),"aria-invalid":be?"true":void 0,onChange:b=>d(b.target.value),onBlur:()=>Me("title")})),be?e("span",{className:"dti-field-error",role:"alert"},be):null,se(a("descriptionField"),e("input",{className:"dti-input",value:y,maxLength:500,placeholder:a("descriptionPlaceholder"),onChange:b=>g(b.target.value)}),String(y.length)+"/500"),e("div",{className:"dti-modal-section"},e("span",{className:"dti-field-label"},a("trigger")),e(Pt,{freq:p,time:l,timeZone:k,weekdays:R,dayOfMonth:M,patch:Ze,disabled:_})),e("div",{className:"dti-modal-section"},e("span",{className:"dti-field-label"},a("instructionField")),e("textarea",{className:"dti-textarea",rows:8,value:m,placeholder:a("instructionPlaceholder"),"aria-invalid":ve?"true":void 0,onChange:b=>N(b.target.value),onBlur:()=>Me("instruction")}),e("div",{className:"dti-prompt-toolbar"},e("span",null,a("workspace")),e("select",{className:"dti-select",value:O,onChange:b=>{const j=Ue.find(K=>String(K.id)===b.target.value);L.current=!0,D(b.target.value),E(j?String(j.title||j.path||""):"")}},e("option",{value:""},a("followDefault")),Ue.map(b=>e("option",{key:String(b.id),value:String(b.id)},vt(b)))),e("span",null,a("categoryField")),e("select",{className:"dti-select",value:$,onChange:b=>X(b.target.value)},Object.keys(n).map(b=>e("option",{key:b,value:b},n[b]))),e("span",null,a("mode")),e("select",{className:"dti-select",value:W,onChange:b=>J(b.target.value)},xe.map(b=>e("option",{key:String(b.id),value:String(b.id)},pt(b.id,b.title))))),ve?e("span",{className:"dti-field-error",role:"alert"},ve):null),e("details",{className:"dti-advanced"},e("summary",{className:"dti-field-label"},a("advanced")),e("div",{className:"dti-limit-grid"},oe),e("p",{className:"dti-empty-hint"},a("tasksHint"))),e("div",{className:"dti-modal-section"},e("span",{className:"dti-field-label"},a("notifySection")),[["inApp",a("notifyInApp")],["onFailure",a("notifyOnFailure")],["onSuccess",a("notifyOnSuccess")],["feishu",a("notifyFeishu")]].map(([b,j])=>e("div",{key:b,className:"dti-notify-row"},e("span",{className:"dti-notify-label"},j),e(Tt,{checked:w[b]===!0,onChange:K=>z(te=>({...te,[b]:K})),label:j}))),e("p",{className:"dti-empty-hint"},a("notifyHint"))),Q?e("div",{className:"dti-action-error",role:"alert"},Q):null,e("div",{className:"dti-modal-actions"},e(H,{className:"dti-btn",type:"button",onClick:i,disabled:_},a("cancel")),e(H,{className:"dti-btn dti-btn-primary",type:"button",onClick:bt,disabled:_},a(_?"creating":"create")))))}function Ja({version:t,onRefresh:i,onOpen:r}){const n=V("/templates",t);if(n.status==="error"&&!n.data)return null;const s=n.data&&Array.isArray(n.data.templates)?n.data.templates:[];return e("div",{className:"dti-tpl-section"},e("div",{className:"dti-section-label"},a("sectionTemplates")),s.length===0?e("div",{className:"dti-empty-hint"},n.data?.total>0?a("allTemplatesAdded"):a("noTemplatesHint")):e("div",{className:"dti-tpl-grid"},s.map(o=>e("div",{key:o.id,className:"dti-tpl-card"},e("button",{className:"dti-tpl-main",type:"button",onClick:()=>r&&r(o),"aria-label":o.title},e("div",{className:"dti-tpl-head"},e(ye,{category:ie(o),size:"sm"}),e("span",{className:"dti-tpl-title"},o.title),e("span",{className:"dti-cat dti-cat-"+ie(o)},(q[Z()].categories||{})[ie(o)]||ie(o))),e("div",{className:"dti-tpl-summary"},o.description||"\u2014")),e("div",{className:"dti-tpl-foot"},e("span",{className:"dti-card-meta"},[o.origin==="builtin"?a("builtin"):a("manual"),mt(o)].filter(Boolean).join(" \xB7 ")),e(H,{className:"dti-btn dti-btn-primary dti-btn-sm",type:"button",onClick:()=>r&&r(o)},"+ "+a("addTemplate")))))))}function Yt(t){sa();const i=t&&typeof t.openSession=="function"?t.openSession:null,[r,n]=c.useState("board"),[s,o]=c.useState(0),[u,d]=c.useState(""),[y,g]=c.useState(""),[m,N]=c.useState(!1),[p,x]=c.useState(null),l=T=>{const w=String(T&&T.id||"");w&&(x({id:w,at:Date.now()}),n("tasks"))},h=[{value:"board",label:a("viewBoard")},{value:"tasks",label:a("viewTasks")},{value:"runs",label:a("viewRuns")}],[k,S]=za("dti.rail.collapsed",!1),[R,F]=c.useState("0"),M=V("/reports?days="+(R||"0")+"&limit=20",s),I=c.useRef(0);I.current||(I.current=Se());const O=c.useRef(!1);c.useEffect(()=>{const T=Se(),w=st||ot;typeof window<"u"&&(window.__DTI_LAST_TIMING__={clickToMountMs:Math.max(0,T-w),mountToBoardMs:null,at:new Date().toISOString()})},[]),c.useEffect(()=>{if(O.current||!M.data)return;O.current=!0;const T=Se(),w=typeof window<"u"&&window.__DTI_LAST_TIMING__?window.__DTI_LAST_TIMING__:{};typeof window<"u"&&(window.__DTI_LAST_TIMING__={clickToMountMs:typeof w.clickToMountMs=="number"?w.clickToMountMs:Math.max(0,I.current-(st||ot)),mountToBoardMs:Math.max(0,T-I.current),at:new Date().toISOString()})},[M.data]);const D=()=>e("div",{id:"dti-anchor-heatmap",className:"dti-heat-full"},e(Ra,{version:s})),B=r==="board"&&!u&&!M.data&&(M.status==="loading"||M.status==="revalidating");let E;r==="board"?E=u?e(Ma,{date:u,onBack:()=>d("")}):B?e(ba):e(Ea,{version:s,days:R,onOpenReport:d,onGotoTasks:()=>n("tasks")}):r==="tasks"?E=e(Ut,{version:s,onRefresh:()=>o(T=>T+1),onOpenSession:i,openTaskRequest:p}):E=e(Va,{version:s,heatmap:D(),pickedDay:y,onOpenSession:i});const A=r==="board"&&!u,L=A?e(Da,{version:s,days:R,onGotoTasks:()=>n("tasks")}):null,W=A?e("div",{className:"dti-filter-row dti-board-filter"},e("button",{type:"button",className:"dti-filter"+(R==="7"?" dti-filter-on":""),onClick:()=>F("7")},a("days7")),e("button",{type:"button",className:"dti-filter"+(R==="30"?" dti-filter-on":""),onClick:()=>F("30")},a("days30")),e("button",{type:"button",className:"dti-filter"+(R==="0"?" dti-filter-on":""),onClick:()=>F("0")},a("daysAll")),e(H,{type:"button",className:"dti-btn dti-btn-sm dti-force-refresh",onClick:ua},a("forceRefresh"))):null,J=A?e("div",{className:"dti-board-head"},W,L):null,$=A?e("div",{className:"dti-split"},e("div",{className:"dti-split-main"},E),e("div",{className:"dti-split-rail"},e(Fa,{version:s,collapsed:k,onToggle:()=>S(!k),onGotoTasks:()=>n("tasks"),onGotoRuns:()=>n("runs")}))):E,X=B?E:$,v=()=>N(!0);return e("div",{className:"dti-page dti-root"+(u?" dti-page-narrow":"")},e("div",{className:"dti-page-head"},e("div",{className:"dti-page-titles"},e("h1",{className:"dti-page-title"},a("title")),e("div",{className:"dti-page-sub"},a("subtitle"))),e("div",{className:"dti-page-nav"},e(St,{id:"dti-page-tabs",value:r,options:h,label:a("title"),disabled:!1,className:"dti-segmented",onChange:T=>{Dt(),n(T),d(""),g(""),x(null)}})),e("div",{className:"dti-page-actions"},e(H,{className:"dti-btn dti-btn-primary dti-btn-native",type:"button",onClick:v},"+ "+a("newTask")))),e("div",{className:"dti-page-scroll"},e("div",{className:"dti-page-inner"},e(ma,{version:s,onRetry:()=>o(T=>T+1)}),e("div",{className:"dti-live-strip"},e(Ga,{version:s,onOpen:l})),B?null:J,X)),e(Ka,{open:m,onClose:()=>N(!1),onCreated:()=>{N(!1),n("tasks"),o(T=>T+1)}}))}const $a="dti.page";function Qa(t){const i=()=>{try{t.locale.register($a,{zh:q.zh,en:q.en})}catch{}},r=n=>{const s=String(n?.active||"");Ie=s==="zh"||s==="en"?s:null};try{i(),r(t.locale.getSnapshot()),t.on("locale/change",r)}catch{}}function Xa(t){Qa(t),t.slots.inject("sidebar.panellist",()=>t.slots.register({name:"sidebar.panellist",id:et,order:30,label:()=>a("panel")},Rt)),t.slots.inject("main",()=>t.slots.register({name:"main",key:et,inject:()=>({openSession:i=>{try{const r=t.get?.("uiWorkspace");if(r&&typeof r.openSession=="function")return r.openSession(String(i)),!0}catch{}return!1}})},Yt));try{typeof requestIdleCallback=="function"?requestIdleCallback(Pe,{timeout:4e3}):typeof setTimeout=="function"&&setTimeout(Pe,2e3)}catch{try{typeof setTimeout=="function"&&setTimeout(Pe,2e3)}catch{}}}return ee.name="dti-daily-page",ee.apply=Xa,ee.inject=["slots","locale"],ee.DtiDailyPage=Yt,ee.TaskDetail=Gt,ee.TasksView=Ut,ee.TaskConfigForm=Zt,ee.DtiPanelIcon=Rt,ee.PANEL_ID=et,ee.PAGE_ROUTE=Fe,ee.__lazyTest__={readSnapshot:lt,writeSnapshot:Et,snapshotKey:Oe,SNAPSHOT_KEY:rt,SNAPSHOT_VERSION:it,SNAPSHOT_TTL_MS:At,SNAPSHOT_MAX_BYTES:nt,clearPageCache:zt,getPageCache:ce,startWarm:Pe,markTabClick:Dt},Nt.exports}});})();
