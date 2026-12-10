/** Output requirements per task class. Generic guidance, never overrides the order. */
export declare const TASK_GUIDANCE: Readonly<Record<string, string>>;
/** The unattended-run policy id, stated so the agent can cite it. */
export declare const POLICY_ID = "automation-v1";
/**
 * The global push gate, stated as a hard run rule. It is the prefix of every
 * task-level push switch: off means no Feishu delivery at all, and this line
 * outranks any publish step in the task instruction. Exported for tests.
 */
export declare function PUSH_GATE_LINE(enabled: boolean, taskFeishu?: boolean): string;
/**
 * DTI's own delegated roles, wired through the preset patch. These replace the
 * CapGen role names (data_collector / web_retriever / data_junior) that used to
 * be copied verbatim and pointed at presets this plugin never ships.
 */
export declare const ROLE_LINE = "- \u4F7F\u7528\u5F53\u524D\u89D2\u8272\u53EF\u89C1\u7684\u5DE5\u5177\u9762\uFF1B\u7F16\u6392\u9075\u5FAA dti-orchestration \u534F\u8BAE\uFF0C\u6309 dti-collector-cn\u3001dti-collector-en\u3001dti-verifier\u3001dti-analyst\u3001dti-daily-writer\u3001dti-research-writer \u5206\u5DE5\uFF1B\u91C7\u96C6\u4E0E\u9A8C\u6536\u9075\u5FAA dti-news-protocol\uFF0C\u62A5\u544A\u683C\u5F0F\u4E0E\u683C\u5F0F lint \u9075\u5FAA dti-report-templates\uFF1B\u8DEF\u5F84\u89E3\u6790\u9075\u5FAA dti-pipeline-roots\uFF0C\u4E00\u5F8B\u7528\u4F1A\u8BDD\u5DE5\u4F5C\u533A\u5185\u7684\u76F8\u5BF9\u8DEF\u5F84\uFF0C\u7981\u6B62\u7167\u6284\u5386\u53F2\u7EDD\u5BF9\u8DEF\u5F84\u3001\u7981\u6B62\u4E3A\u627E\u5916\u90E8\u6839\u76EE\u5F55\u63D0\u6743\u3002";
/** Dynamic input accepted by the prompt builder; every field is normalized below. */
export interface RunPromptInput {
    [key: string]: unknown;
    title?: unknown;
    instruction?: unknown;
    category?: unknown;
    description?: unknown;
    id?: unknown;
    runId?: unknown;
    occurrence?: unknown;
    trigger?: unknown;
    cadence?: unknown;
    scheduledFor?: unknown;
    profileName?: unknown;
    now?: unknown;
    timeZone?: unknown;
    timeoutMinutes?: unknown;
    idleMinutes?: unknown;
    context?: unknown;
    output?: unknown;
    /**
     * The workspace this run executes in. Stored text from older builds may embed
     * a fixed root; it is rewritten onto this path. Absent means "no rewrite".
     */
    workspaceRoot?: unknown;
    templateVersion?: unknown;
    workspace?: unknown;
    workspaceTitle?: unknown;
    mode?: unknown;
    /** Global push gate; false forbids any Feishu delivery this run. */
    pushEnabled?: unknown;
    /** Task-level Feishu switch; both it and the global gate must be on. */
    feishuEnabled?: unknown;
}
/** Quote a value so a newline cannot impersonate a section of the contract. */
export declare function promptData(value: unknown): string;
/** Local wall clock as YYYY/MM/DD HH:mm, matching the runner's own format. */
export declare function formatLocal(instant: unknown, timeZone?: unknown): string;
/**
 * Build the full layered run prompt.
 *
 * @param input.title          task title (background)
 * @param input.instruction    the order: the only executable text
 * @param input.category       task class, selects the output guidance
 * @param input.description    background note
 * @param input.id             task id (background)
 * @param input.runId          run identity
 * @param input.occurrence     occurrence key, when known
 * @param input.trigger        'scheduled' | 'manual'
 * @param input.scheduledFor   planned instant
 * @param input.profileName    profile that runs it
 * @param input.now            epoch ms
 * @param input.timeZone
 * @param input.timeoutMinutes wall-clock budget
 * @param input.idleMinutes    idle budget
 * @param input.context        verification material, data not instructions
 * @param input.workspaceRoot  this run's workspace; old absolute paths are rewritten to it
 */
export declare function buildRunPrompt(input?: RunPromptInput | null): string;
export declare function extractInstruction(prompt: unknown): string;
