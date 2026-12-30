/**
 * Conditional visibility for GenUI nodes.
 *
 * A node carrying `when` renders only while the condition holds. The condition
 * reads the block's own field/answer state, so a decision tree reacts instantly
 * with no model round trip:
 *
 *     { "type": "select", "id": "entity", "options": ["公司", "个人"] }
 *     { "type": "input", "id": "taxId", "label": "税号",
 *       "when": { "field": "entity", "op": "eq", "value": "公司" } }
 *
 * Two rules make this safe rather than merely visual:
 *
 * 1. A hidden node is not rendered, so the reader never sees a stale control.
 * 2. `collectHiddenKeys` lists the field ids/groups under a false condition, and
 *    the sibling `submit` filters them out of its payload and its required set.
 *    A hidden field must never submit a value the reader cannot see, and it must
 *    never block submission by looking unanswered.
 *
 * Without block state (export, panel, embedded renderer with no provider) the
 * condition cannot be evaluated: nodes stay VISIBLE. Hiding content on missing
 * state would silently drop a whole branch of an exported document.
 *
 * @module conditions
 */
import type { GenuiNode, GenuiWhen } from './spec.ts';
/** 最大组合条件嵌套深度（0 为顶层原子条件，最多允许 3 层嵌套）。 */
export declare const MAX_WHEN_DEPTH = 3;
/** 单个 when/enableWhen 允许包含的原子条件上限。 */
export declare const MAX_WHEN_ATOMS = 8;
/** The slice of block state a condition can read. */
export interface ConditionState {
    fields: Readonly<Record<string, string>>;
    answers: Readonly<Record<string, string>>;
    multiAnswers: Readonly<Record<string, string[]>>;
    computed?: Readonly<Record<string, number>>;
    conditionHidden?: ReadonlySet<string>;
}
/** 递归提取条件树中引用的全部字段名与诊断路径。 */
export declare function extractWhenFields(when: GenuiWhen, basePath?: string, depth?: number): Array<{
    field: string;
    path: string;
}>;
/**
 * Evaluate one condition (atomic or compound and/or/not) against block state.
 * @param when - the condition carried by a node.
 * @param state - current field/answer/computed state.
 * @returns true when the node should render.
 */
export declare function evaluateWhen(when: GenuiWhen, state: ConditionState): boolean;
/**
 * Field ids and answer groups hidden by a false condition anywhere in the tree.
 * @param items - root node list.
 * @param state - current field/answer state.
 * @returns keys whose visible controls are not on screen right now.
 */
export declare function collectHiddenKeys(items: unknown, state: ConditionState): ReadonlySet<string>;
/** Add only real GenUI field ids/groups (plus derived plot param keys), keeping diagram-internal node ids out. */
export declare function collectNodeKeys(value: GenuiNode, into: Set<string>, basePath?: string): void;
