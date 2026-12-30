import type { DatabaseSync } from 'node:sqlite';
import { type HostMetric } from '../shared/usage.ts';
export declare function postReport(body: string, signal: AbortSignal): Promise<void>;
export declare function reporter(consent: () => boolean, open: () => DatabaseSync, now: () => number, send?: typeof postReport, origin?: () => HostMetric[]): {
    record: (db: DatabaseSync, day: string, entries: [string, number][]) => void;
    schedule: () => void;
    cancel: () => void;
    deferFirstUpload: () => void;
    close(): void;
};
