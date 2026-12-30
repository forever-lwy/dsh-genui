/** Local daily counters and the owner’s installation-wide preference. No browser or conversation identity on disk. */
import type { ResolvedGenuiConfig } from './config.ts';
import { type postReport } from './usage-report.ts';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { type HostMetric, type CountHost } from '../shared/usage.ts';
interface UsageOptions {
    mode: () => ResolvedGenuiConfig['usageMode'];
    blocked?: boolean;
    file?: string;
    now?: () => number;
    send?: typeof postReport;
    origin?: () => HostMetric[];
}
export declare function createUsage({ mode, blocked, now, send, origin, file, }: UsageOptions): {
    count: CountHost;
    handler: (req: IncomingMessage, res: ServerResponse, peer?: {
        principal?: {
            kind?: string;
        };
    }) => Promise<void>;
    close(): void;
};
export {};
