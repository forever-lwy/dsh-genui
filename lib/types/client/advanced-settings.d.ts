/**
 * GenUI settings page.
 *
 * Mounted into the host settings shell's `settings.section` slot when the
 * host exposes the `configForms` service (DSH 0.3+) and serves the plugin's
 * `genui` namespace. Every field of the plugin Config is volatile, so saving
 * persists through the host's config editor and the Loader applies the edit
 * without remounting the plugin.
 *
 * The page deliberately renders its own controls instead of importing host
 * UI primitives: this package already ships a renderer and must keep working
 * on hosts without those client packages.
 */
import type { Context } from '@deepseek-ai/cordis';
import type { ConfigForm, ConfigFormSnapshot } from '@deepseek-ai/dsh-client-ui-settings/client';
import { type FenceSection, type PromptMode } from '../shared/prompt-limits.ts';
import { type MermaidHeightMode, type MermaidOverflowMode } from '../shared/mermaid-size.ts';
import { type SkillMode } from '../shared/skill-mode.ts';
import { type VisualMode } from '../shared/visual.ts';
export type PathOp = Parameters<ConfigForm<Record<string, unknown>>['mutate']>[0][number];
/** Minimal structural view of the host's shared config form snapshot. */
export type ConfigFormSnapshotLike = Pick<ConfigFormSnapshot<Record<string, unknown>>, 'status' | 'value' | 'revision' | 'writable'>;
/** Minimal structural view of the host's shared config form. */
export interface ConfigFormLike {
    getSnapshot(): ConfigFormSnapshotLike;
    subscribe(listener: () => void): () => void;
    mutate(ops: readonly PathOp[], expectedRevision?: number): Promise<boolean>;
}
/** The editable fields, resolved for rendering. */
export interface GenuiSettingsValue {
    fenceSection: FenceSection;
    skillMode: SkillMode;
    renderUiTool: boolean;
    fenceFeedback: boolean;
    customPrompt: string;
    promptMode: PromptMode;
    mermaidHeightMode: MermaidHeightMode;
    mermaidHeight: number;
    mermaidOverflow: MermaidOverflowMode;
    mermaidMaxWidth: number;
    publicOrigin: string;
    qrScanTtlMs: number;
    visualMode: VisualMode;
    visualDir: string;
}
/** Normalize a raw host value into the page's draft shape. */
export declare function settingsValueOf(raw: Record<string, unknown> | undefined): GenuiSettingsValue;
/** The edits the user made on top of the host's current value. */
export type GenuiSettingsDraft = Partial<GenuiSettingsValue>;
/**
 * Build the path operations for one save. Only fields that differ from the
 * host's accepted value are sent, so unrelated fields another surface edits
 * are never overwritten with stale copies.
 */
export declare function settingsOps(current: GenuiSettingsValue, next: GenuiSettingsValue): PathOp[];
/** Validation result for the visual directory (trimmed length, empty = default dir). */
export type VisualDirCheck = {
    ok: true;
} | {
    ok: false;
    reason: 'too-long';
    length: number;
};
/** Validate the configured visual directory against the schema limit. */
export declare function checkVisualDir(value: Pick<GenuiSettingsValue, 'visualDir'>): VisualDirCheck;
/** Validation result for the custom prompt under the draft configuration. */
export type PromptCheck = {
    ok: true;
    warning?: 'fallback-truncation';
    length?: number;
    capacity?: number;
    fallbackCapacity?: number;
} | {
    ok: false;
    reason: 'too-long' | 'over-capacity';
    length: number;
    capacity: number;
};
/** Validate the custom prompt text against the hard limit and live budget. */
export declare function checkPrompt(value: GenuiSettingsValue): PromptCheck;
/** Props the settings page renders from. */
export interface GenuiSettingsPanelProps {
    form: ConfigFormLike;
}
/**
 * The GenUI settings page body: fence tier, channel switches, and the custom
 * prompt editor with live character accounting.
 */
export declare function GenuiSettingsPanel({ form }: GenuiSettingsPanelProps): import("react").JSX.Element;
/** Host entry id / settings namespace that owns the GenUI Loader row. */
export declare const GENUI_SETTINGS_NAMESPACE = "genui";
/** Slot id of the GenUI page in the settings navigation. */
export declare const GENUI_SETTINGS_SECTION_ID = "genui-settings";
/**
 * Register the GenUI settings page when the host serves both the settings
 * namespace and the `settings.section` slot. Hosts without `configForms` (or
 * without the namespace) never mount the page and keep rendering fences.
 */
export declare function installGenuiSettings(ctx: Context): void;
