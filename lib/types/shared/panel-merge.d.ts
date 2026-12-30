import type { GenuiSpec } from '../client/spec.ts';
/**
 * Merge an `append` spec into the current panel spec:
 * - both sides single-tabs containers → merge BY TAB LABEL: items of
 *   same-labelled tabs are appended, new labels are added (order preserved);
 * - otherwise → plain item lists are appended to the tail.
 * The previous title wins unless it was absent. `next` is returned as-is when
 * there is nothing to merge into. Export for tests.
 */
export declare function mergePanelSpecs(prev: GenuiSpec | null, next: GenuiSpec): GenuiSpec;
/**
 * Apply a lightweight `patch` spec to the current panel spec:
 * - nodes matching an `id` in `patch.items` are replaced in place (recursing
 *   into `row`, `col`, `grid`, `card`, `carousel`, `tabs`, `accordion`, `list`,
 *   and `table.details`);
 * - nodes whose `id` is listed in `patch.removeIds` (and not replaced by
 *   `patch.items`) are removed;
 * - items in `patch.items` that did not match an existing node are appended to
 *   the root `items` tail in order;
 * - `computed` fields are upserted by `id`;
 * - `title` overrides when provided by `patch`.
 */
export declare function patchPanelSpecs(prev: GenuiSpec | null, patch: GenuiSpec): GenuiSpec;
