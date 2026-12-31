import type { GenuiConfig } from '../shared/genui-config.ts';
export declare const RENDER_UI_TOOL_GUIDANCE = "- Tool channel: render_ui \u5DE5\u5177\u628A\u540C\u4E00 spec \u6E32\u67D3\u4E3A\u5DE5\u5177\u884C\u5361\u7247\uFF1B\u56F4\u680F\u7528\u4E8E\u56DE\u7B54\u5185\u8054 UI\u3002";
/**
 * Build the `genui:fence` section text for the given settings.
 * @param config - resolved settings; defaults reproduce {@link GENUI_SECTION_TEXT}.
 */
export declare function buildGenuiSectionText(config?: GenuiConfig, docsAvailable?: boolean): string;
/** The section text with default settings (kept as a named export for callers and tests). */
export declare const GENUI_SECTION_TEXT: string;
