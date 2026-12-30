import { type ConditionState } from './conditions.ts';
import type { GenuiSpec } from './spec.ts';
/** A formula can hide an input to a different formula. Resolve both together
 * so the card and the continue/refine draft agree on which values are visible.
 * The renderer may use a last valid numeric value while a draft is incomplete. */
export declare function resolveComputedVisibility(spec: GenuiSpec, state: Omit<ConditionState, 'computed'>, effectiveFields?: Readonly<Record<string, string>>): {
    computedResult: import("./computed.ts").ComputedEvaluation;
    hiddenKeys: ReadonlySet<string>;
};
