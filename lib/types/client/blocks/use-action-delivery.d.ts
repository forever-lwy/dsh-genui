import { type GenuiActionResult } from '../action-context.ts';
export type ActionDeliveryPhase = 'idle' | 'sending' | 'sent' | 'failed' | 'unavailable';
export interface ActionDeliveryState {
    phase: ActionDeliveryPhase;
    /** True when `sent` came from a legacy synchronous `void` handler rather than a host receipt. */
    legacy: boolean;
    error: string | undefined;
    sending: boolean;
    canRetry: boolean;
    dispatch: (run: () => void | GenuiActionResult | Promise<GenuiActionResult>) => void;
    retry: () => void;
    reset: () => void;
}
export declare function useActionDelivery(options?: {
    clearSentAfterMs?: number;
}): ActionDeliveryState;
