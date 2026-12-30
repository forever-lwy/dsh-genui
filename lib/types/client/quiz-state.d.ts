import { type BlockInteractionState } from './interaction-store.ts';
import type { GenuiQuiz } from './spec.ts';
/** The same id may be reused after a patch. Positional answers only apply
 * to one question and ordered set of choices. Feedback edits are harmless. */
export declare function quizVersion(quiz: GenuiQuiz): string;
export declare function currentQuizAnswer(state: BlockInteractionState, key: string, quiz: GenuiQuiz): number | undefined;
export declare function restoreQuizAnswers(state: BlockInteractionState | null, quizzes: ReadonlyMap<string, GenuiQuiz>): Record<string, number>;
export declare function quizSnapshot(quizAnswers: Record<string, number>, quizzes: ReadonlyMap<string, GenuiQuiz>): {
    quizAnswers?: never;
    quizVersions?: never;
} | {
    quizAnswers: Record<string, number>;
    quizVersions: {
        [k: string]: string;
    };
};
