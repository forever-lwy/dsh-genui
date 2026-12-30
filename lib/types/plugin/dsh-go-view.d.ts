import type { GenuiSpec } from '../client/spec.ts';
import type { CountHost } from '../shared/usage.ts';
import { type NativeDegradation } from './dsh-go-compiler.ts';
import type { NativeView } from './dsh-go-types.ts';
/** Aggregate compiler degradations into closed local host counters. */
export declare function countNativeDegradations(degradations: readonly NativeDegradation[], count?: CountHost): void;
export interface DshGoViewResult {
    view: NativeView | null;
    degradations: NativeDegradation[];
}
/** A complete read-only projection with non-blocking partial degradation and empty-shell protection. */
export declare function compileDshGoView(spec: GenuiSpec): DshGoViewResult;
/** A complete read-only projection; tool cards have no native action handler. */
export declare function toDshGoView(spec: GenuiSpec, count?: CountHost): NativeView | null;
