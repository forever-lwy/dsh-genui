import type { LocaleId } from '../i18n/runtime.ts';
/** The outer document owns the child's navigation policy. A fragment can
 * replace its own document, so a policy in the fragment alone is insufficient. */
export declare const VISUAL_BRIDGE = "dsh-genui:visual";
export declare function buildVisualDocument(html: string, label: string, locale: LocaleId, scripts?: boolean): string;
