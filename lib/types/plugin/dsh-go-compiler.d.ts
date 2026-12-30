import type { GenuiNode, GenuiSpec } from '../client/spec.ts';
import type { NativeState, NativeView } from './dsh-go-types.ts';
export type NativeSurface = 'tool' | 'fence' | 'panel';
export interface NativeAction {
    node: GenuiNode;
    key: string;
    kind?: 'tab' | 'accordion' | 'reset' | 'choices-submit';
}
export interface NativeDegradation {
    key: string;
    kind: 'unmapped' | 'unsupported';
    componentType?: string;
    reason?: NativeUnsupportedReason;
    blocking: boolean;
}
export declare const nativeIdentity: (spec: GenuiSpec) => string;
type NativeUnsupportedReason = keyof typeof UNSUPPORTED_MESSAGES;
declare const UNSUPPORTED_MESSAGES: {
    options_limit: {
        zh: string;
        en: string;
    };
    panel_only: {
        zh: string;
        en: string;
    };
    table_details_or_graphic: {
        zh: string;
        en: string;
    };
    table_cell_value: {
        zh: string;
        en: string;
    };
    chart_stacked: {
        zh: string;
        en: string;
    };
    chart_labels_or_values: {
        zh: string;
        en: string;
    };
    chart_multiple_donut: {
        zh: string;
        en: string;
    };
    choices_none_selectable: {
        zh: string;
        en: string;
    };
    tabs_limit: {
        zh: string;
        en: string;
    };
    accordion_limit: {
        zh: string;
        en: string;
    };
    copy_empty: {
        zh: string;
        en: string;
    };
    clipboard_limit: {
        zh: string;
        en: string;
    };
    link_invalid: {
        zh: string;
        en: string;
    };
    image_unsupported: {
        zh: string;
        en: string;
    };
    submit_unsupported_input: {
        zh: string;
        en: string;
    };
    visual_web_only: {
        zh: string;
        en: string;
    };
};
export type DualNativeFenceSkipReason = 'panel_or_append' | 'blocking_issues' | 'budget_exceeded' | 'multiple_controls' | 'dual_size_exceeded';
export interface DualNativeFenceResult {
    dual: Record<string, unknown> | null;
    degradations: NativeDegradation[];
    skipReason?: DualNativeFenceSkipReason;
}
/** The original web spec stays authoritative; native limitations are visible. */
export declare function compileDshGo(spec: GenuiSpec, surface: NativeSurface, state?: NativeState, locale?: string, generation?: string): {
    view: {
        title?: string;
        type: string;
    };
    actions: Map<string, NativeAction>;
    issues: string[];
    degradations: NativeDegradation[];
    identity: string;
    hasEffectiveContent: boolean;
};
/** The published native budgets; refuse truncation of meaningful content. */
export declare function fitsNativeView(view: NativeView, surface: NativeSurface): boolean;
/** Fixed stack root is deliberately unknown to the web component vocabulary. */
export declare function compileDualNativeFence(spec: GenuiSpec): DualNativeFenceResult;
export declare function dualNativeFence(spec: GenuiSpec): Record<string, unknown> | null;
export {};
