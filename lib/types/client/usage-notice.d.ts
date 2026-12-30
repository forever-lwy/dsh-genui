import { type UsageStatus } from '../shared/usage.ts';
export declare function showUsageNotice(state: UsageStatus): () => void;
export declare function UsageControl({ disabled, drawer }: {
    disabled: boolean;
    drawer?: boolean;
}): import("react").JSX.Element;
