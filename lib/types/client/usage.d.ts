/** Active only in the DSH browser entry. Only owner sessions can submit counts. */
import { type GenuiActionResult } from './action-context.ts';
import { type UsageStatus } from '../shared/usage.ts';
import type { GenuiSpec } from './spec.ts';
export declare function track(metric: string): void;
/** Bounded per-page replay protection. Raw keys and their hashes never leave the page. */
export declare function firstObservation(kind: string, key: string | (() => string)): boolean;
export declare function trackCard(surface: 'inline' | 'tool' | 'sidechat', key: string, spec: GenuiSpec): void;
export declare function interactCard(node: Element, target: Element, key: string, streamed: boolean): void;
export declare function cardResult(key: string, streamed: boolean): void;
export declare function observeCard(node: Element, key: string, streamed?: boolean): (() => void) | undefined;
export declare function trackSend(surface: 'inline' | 'sidechat' | 'panel', send?: () => Promise<void>, form?: boolean): Promise<GenuiActionResult>;
export declare function flushUsage(): Promise<void>;
export declare function usageStatus(action?: 'seen' | 'upgrade' | 'off' | 'on'): Promise<UsageStatus>;
/** A single in-flight request and bounded pending counters. Retry the exact same batch. */
export declare function installUsage(showNotice?: (status: UsageStatus) => () => void): () => void;
