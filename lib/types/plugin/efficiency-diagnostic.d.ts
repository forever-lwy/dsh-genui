import type { GenuiSpec } from '../client/spec.ts';
export type EfficiencyWarningKind = 'single_child_card' | 'dual_focal_point' | 'repeated_computed_field';
export interface EfficiencyWarning {
    readonly kind: EfficiencyWarningKind;
    readonly path: string;
    readonly detail: string;
}
/**
 * 收集轻量、非阻断的呈现效率提醒：
 * 1. `single_child_card`：非语义风险列表的 `card` 仅包裹单个子节点；
 * 2. `dual_focal_point`：同一规格同时包含 `hero` 与 `text(size:"display")`（或 `stat(size:"hero")`）；
 * 3. `repeated_computed_field`：同一 `computed` 字段在 3 种及以上不同展示组件类型中重复出现。
 */
export declare function collectEfficiencyWarnings(spec: GenuiSpec): EfficiencyWarning[];
