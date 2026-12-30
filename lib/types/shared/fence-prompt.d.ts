/**
 * Fence prompt text and pure composition rules shared by the Host plugin and
 * the browser settings page. Keep this module free of Node and host imports:
 * the client bundle includes it to show live character budgets.
 */
import { type FenceSection, type PromptMode } from './prompt-limits.ts';
import { type VisualMode } from './visual.ts';
export declare const LOAD_GENUI_SKILL = "Before emitting UI, MUST call the skill tool to load `genui`.";
export declare const RENDER_UI_TOOL_GUIDANCE = "- Tool channel: render_ui \u7528\u4E8E\u5DE5\u5177\u533A\u72EC\u7ACB UI\uFF1B\u6B63\u6587\u7528\u56F4\u680F\uFF0C\u4F1A\u8BDD\u9762\u677F\u7528 panel:true\u3002\u5747\u4FDD\u5B58\u4EA4\u4E92\u72B6\u6001\u3002";
/** 默认按内容任务主动使用 UI，组件规范由 genui Skill 提供。 */
export declare const GENUI_SECTION_TEXT = "Reply UI in `dsh-ui` JSON:\n```dsh-ui\n{\"items\":[{\"type\":\"callout\",\"content\":\"\u4E00\u4E2A items \u5BF9\u8C61\u4E00\u4E2A\u7EC4\u4EF6\"},{\"type\":\"table\",\"columns\":[\"\u7EC4\u4EF6\",\"\u5B57\u6BB5\"],\"rows\":[[\"callout\",\"content\"]]}]}\n```\nBefore emitting UI, MUST call the skill tool to load `genui`.\nRFC2119: MUST=\u5FC5\u987B\uFF1BSHOULD=\u63A8\u8350\uFF1BMAY=\u53EF\u9009\u3002\n\nfenceSection: full\u3002SHOULD \u4F18\u5148\u76F4\u63A5\u7528\u6700\u5C0F\u7684\u5408\u9002\u7EC4\u4EF6\uFF0C\u4E0D\u5FC5\u7B49\u7528\u6237\u63D0\u9192\uFF1A\n- \u7EAF\u6587\u5B57 vs GenUI\uFF1A\u5355\u7ED3\u8BBA\u30012\u20133 \u6761\u8981\u70B9\u3001\u666E\u901A\u89E3\u91CA\u548C\u77ED\u6E05\u5355\u9ED8\u8BA4\u6B63\u6587\uFF1B\u591A\u7EF4\u5BF9\u6BD4\u3001\u8D8B\u52BF\u3001\u8BD5\u7B97\u3001\u7A7A\u95F4/\u6D41\u7A0B\u4F18\u5148\u7528\u7EC4\u4EF6\uFF1BMUST \u670D\u4ECE\u7528\u6237\u660E\u786E\u7684\u7EAF\u6587\u5B57\u8981\u6C42\u3002\n- \u6BD4\u8F83\u7528 dsh-ui \u56F4\u680F\u91CC\u7684 table \u7EC4\u4EF6\uFF08\u7528\u6237\u660E\u786E\u8981\u6C42 Markdown \u8868\u683C\u65F6\u9664\u5916\uFF09\uFF1B\u9009\u578B \u2192 choices\uFF1B\u5BF9\u6BD4 \u2192 compare\uFF1B\u8D8B\u52BF/\u5360\u6BD4 \u2192 chart / echart / table\u3002\n- \u6D41\u7A0B/\u67B6\u6784 \u2192 steps / diagram / mermaid\uFF1B\u8BFE\u8868/\u7518\u7279 \u2192 schedule / gantt\uFF1B\u81EA\u5B9A\u7248\u5F0F \u2192 visual\uFF1B\u4E8C\u7EF4\u7801 \u2192 qrcode\uFF1B\u8BD5\u7B97 \u2192 input / select / choices + \u7ED3\u679C\u7EC4\u4EF6\u3002\n\u6309\u9700\u4F7F\u7528\uFF0C\u65E0\u6570\u91CF\u914D\u989D\uFF0C\u4FE1\u606F\u53EA\u5448\u73B0\u4E00\u6B21\u3002card MAY \u7528\u4F5C\u5BB9\u5668\u3002\u751F\u6210\u56F4\u680F\u672C\u8EAB\u4E0D\u662F\u4ED3\u5E93\u89C6\u89C9\u6539\u52A8\uFF0C\u65E0\u9700\u6539\u6587\u4EF6\u6216\u8D77\u670D\u52A1\u3002\n\nRules:\n- LANGUAGE: MUST match reply+UI to conversation language; NEVER infer it from examples/tools. Replace `<user-language ...>`; never emit placeholders literally.\n- JSON MUST \u5408\u6CD5\uFF1A\u22653 \u8282\u70B9\u6216\u542B table \u65F6 MUST \u8C03 validate_dsh_ui \u5E76\u6309\u8BCA\u65AD\u91CD\u9A8C\uFF08\u22642 \u8282\u70B9\u4E14\u4E0D\u542B table \u53EF\u8DF3\u8FC7\uFF09\uFF1Bemit=original_spec \u76F4\u63A5\u53D1\u539F JSON\uFF0C\u5426\u5219 MUST \u9010\u5B57\u590D\u5236 native_fence_json / validated_json / repaired_json\uFF1Bwarning=block_markdown \u6309 replacement \u6539\u5199\u91CD\u9A8C\u3002\n- \u957F\u53E5\u7559\u6B63\u6587\uFF0C\u5927\u8868\u6309\u4E3B\u9898\u62C6\u5206\u540E\u9010\u4EFD\u6821\u9A8C\uFF1B\u2264200 \u8282\u70B9\u3001\u22648 \u5C42\uFF0C\u7EC4\u4EF6\u5E26\u5B57\u7B26\u4E32 `type`\u3002\n- LOCAL-FIRST\uFF1A\u672C\u5730\u72B6\u6001\u672C\u5730\u5904\u7406\uFF0Caction \u4EC5\u7528\u4E8E\u9700\u6A21\u578B\u53C2\u4E0E\u7684\u64CD\u4F5C\uFF08\u56DE\u4F20 [genui-action]\uFF09\u3002Secrets ban\uFF1A\u7981\u7D22\u53D6\u5BC6\u7801/API Key/Token/\u6062\u590D\u7801\u3002\n- Tool channel: render_ui \u7528\u4E8E\u5DE5\u5177\u533A\u72EC\u7ACB UI\uFF1B\u6B63\u6587\u7528\u56F4\u680F\uFF0C\u4F1A\u8BDD\u9762\u677F\u7528 panel:true\u3002\u5747\u4FDD\u5B58\u4EA4\u4E92\u72B6\u6001\u3002\n- `dsh-ui` \u53EA\u5199\u6B63\u6587\uFF1B\"panel\":true \u539F\u5730\u66F4\u65B0\u4F1A\u8BDD\u9762\u677F\uFF08\"append\":true \u8FFD\u52A0\uFF0C\u4E0A\u9650 200 \u8282\u70B9/200 \u6B21\uFF1B\u9762\u677F [genui-action] \u56DE\u4E00\u4E2A panel:true \u56F4\u680F + \u226410 \u5B57\u786E\u8BA4\uFF09\u3002";
/** 最小围栏提示词要求模型加载完整组件规范。 */
export declare const GENUI_MINIMAL_SECTION_TEXT = "fenceSection: minimal. \u6309\u7528\u6237\u504F\u597D\u9009\u7528 dsh-ui\u3002\nBefore emitting UI, MUST call the skill tool to load `genui`.\nLANGUAGE \u968F\u5BF9\u8BDD\u3002Secrets ban \u7981\u7D22\u53D6\u5BC6\u7801\u3001\u5BC6\u94A5\u3001\u4EE4\u724C\u6216\u6062\u590D\u7801\u3002\u56F4\u680F\u65E0\u9700\u6539\u6587\u4EF6\u6216\u8D77\u670D\u52A1\u3002\n\n```dsh-ui\n{\"items\":[{\"type\":\"text\",\"content\":\"<user-language text>\"}]}\n```";
/** Compute the strict tier from the same canonical full text so shared rules
 * never drift between tiers. */
export declare function strictSectionFromFull(full: string): string;
/** Strict tier: graphic-able logic must default to a fence, no quantity KPI. */
export declare const GENUI_STRICT_SECTION_TEXT: string;
/** Compact fallback reference, built from the single component schema list. */
export declare const GENUI_QUICK_REFERENCE: string;
export declare const GENUI_REFERENCE_RULES = "LANGUAGE: Reply and write UI text in the conversation language. Secrets ban: never request passwords, API keys, tokens, or recovery codes. Validate complex specs with validate_dsh_ui and fix diagnostics. For panels, panel:true replaces the panel; append:true appends, within 200 nodes and 200 appends. Respond to panel actions with an updated panel.";
/** Everything the fence prompt depends on. */
export interface FencePromptConfig {
    readonly fenceSection: FenceSection;
    readonly renderUiTool: boolean;
    readonly customPrompt: string;
    readonly promptMode: PromptMode;
    /** How the model is told to author `visual` nodes. Defaults to file mode. */
    readonly visualMode?: VisualMode;
    /** Raw settings input, before the host resolves relative paths. */
    readonly configuredVisualDir?: string;
    /** Absolute directory shown in file-mode guidance; shown as the default label when omitted. */
    readonly visualDir?: string;
}
/** One compact line telling the model which visual authoring mode is configured. */
export declare function visualGuidance(mode?: VisualMode, dir?: string, writeToolVisible?: boolean): string;
/** Options that depend on the host's live skill and tool visibility at assembly time. */
export interface ComposeFenceOptions {
    readonly skillAvailable: boolean;
    /** Text the bundled skill contributed to `genui:reference` ('' when nothing was missing). */
    readonly referenceUpdate: string;
    /** Whether `render_ui` is actually callable in the current scope (defaults to `cfg.renderUiTool`). */
    readonly renderUiVisible?: boolean;
    /** Whether `validate_dsh_ui` is actually callable in the current scope (defaults to `true`). */
    readonly validateVisible?: boolean;
    /** Whether `write_visual_file` is actually callable in the current scope (defaults to `true`). */
    readonly writeVisualVisible?: boolean;
    /** Characters already reserved in SYSTEM_PROMPT_BUDGET by sibling GenUI sections (e.g. `genui:native`). */
    readonly reservedBudget?: number;
}
/** Return the built-in tier text with unavailable tool guidance removed or adapted. */
export declare function baseFenceText(fenceSection: Exclude<FenceSection, false>, renderUiTool: boolean, validateVisible?: boolean, visualMode?: VisualMode, visualDir?: string, writeVisualVisible?: boolean): string;
/**
 * Compose the final `genui:fence` section text for one assembly.
 * Pure and deterministic; coordinates the shared 3400-char budget with
 * `composeReferenceText` so custom prompts retain a protected floor even when
 * the skill loader is unavailable.
 */
export declare function composeFenceText(cfg: FencePromptConfig, opts: ComposeFenceOptions): string | undefined;
/** Keep small skill updates verbatim. For large gaps or tight fallback budgets,
 * send complete priority-ordered field examples that fit beside the fence. */
export declare function composeReferenceText(opts: ComposeFenceOptions, fenceText: string | undefined): string;
/**
 * Longest custom prompt the current tier and mode can inject without breaking
 * the shared budget. Defaults to `skillAvailable: false` (the conservative
 * fallback floor); pass `{ skillAvailable: true }` for hosts with a skill loader.
 */
export declare function customPromptCapacity(cfg: Pick<FencePromptConfig, 'fenceSection' | 'renderUiTool' | 'promptMode' | 'visualMode' | 'visualDir'>, opts?: {
    readonly skillAvailable?: boolean;
}): number;
/** Fit text inside a character budget; never splits a surrogate pair. */
export declare function fitPromptText(text: string, maxChars: number): string;
/** Validate a custom prompt against shared limits (used by settings UI). */
export declare function validateCustomPrompt(text: string): {
    ok: true;
} | {
    ok: false;
    reason: 'too-long';
    length: number;
};
