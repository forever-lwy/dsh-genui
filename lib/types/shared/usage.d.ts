export declare const USAGE_PATH = "/api/genui/usage";
export declare const RETENTION_DAYS = 30;
export declare const REMOTE_V1_CLIENT_METRICS: Set<string>;
export declare const LOCAL_CLIENT_METRICS: Set<string>;
export declare const CLIENT_METRICS: Set<string>;
export declare const REMOTE_V1_HOST_METRICS: readonly ["distribution.registry", "distribution.github", "distribution.git", "distribution.archive", "distribution.local", "distribution.unknown", "entry.script", "version.upgrade", "onboarding.first_seen", "onboarding.upgrade", "assistant.message", "assistant.with_fence", "assistant.fences", "validate.valid", "validate.warning", "validate.repaired", "validate.invalid", "render_ui.valid", "render_ui.invalid", "feedback.repair", "feedback.delivery", "feedback.failed", "qr.delivered", "qr.failed", "native.action", "native.followup"];
export declare const LOCAL_HOST_METRICS: readonly ["settings.skill_compact", "settings.skill_full", "native.degraded", "native.fence_skipped", "native.tool_null", "native.degrade_unmapped", "native.degrade_unsupported", "native.degrade_panel_only"];
export declare const HOST_METRICS: readonly ["distribution.registry", "distribution.github", "distribution.git", "distribution.archive", "distribution.local", "distribution.unknown", "entry.script", "version.upgrade", "onboarding.first_seen", "onboarding.upgrade", "assistant.message", "assistant.with_fence", "assistant.fences", "validate.valid", "validate.warning", "validate.repaired", "validate.invalid", "render_ui.valid", "render_ui.invalid", "feedback.repair", "feedback.delivery", "feedback.failed", "qr.delivered", "qr.failed", "native.action", "native.followup", "settings.skill_compact", "settings.skill_full", "native.degraded", "native.fence_skipped", "native.tool_null", "native.degrade_unmapped", "native.degrade_unsupported", "native.degrade_panel_only"];
export interface UsageStatus {
    enabled: boolean;
    sharing: boolean;
    notice: boolean;
    upgrade: boolean;
    locked: boolean;
}
export type HostMetric = typeof HOST_METRICS[number];
export type CountHost = (metric: HostMetric, amount?: number) => void;
export interface UsageRow {
    day: string;
    metric: string;
    count: number;
}
export declare function usageCsv(rows: UsageRow[]): string;
