import { type ReactNode } from 'react';
import { type GenuiActionHandler } from '../action-context.ts';
import type { GenuiChoices } from '../spec.ts';
import type { AnswersState } from './state.ts';
export declare function ChoicesNode({ node, onAction, answers }: {
    node: GenuiChoices;
    onAction?: GenuiActionHandler | undefined;
    answers?: AnswersState | undefined;
}): ReactNode;
