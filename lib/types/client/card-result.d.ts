export type LocalResult = 'copy' | 'table_copy' | 'copy_failed' | 'quiz' | 'graded' | 'export';
export declare const CardResult: import("react").Context<(result: LocalResult) => void>;
export declare const useCardResult: () => (result: LocalResult) => void;
