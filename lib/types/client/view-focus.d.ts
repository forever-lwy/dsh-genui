import { type ConditionState } from './conditions.ts';
import type { ViewFocusContext } from './interaction-store.ts';
import type { GenuiSpec } from './spec.ts';
export declare function isCurrentViewFocus(spec: GenuiSpec, focus: ViewFocusContext, state: ConditionState): boolean;
