import type { HostMetric } from '../shared/usage.ts';
export declare function packageOrigin(spec: unknown): HostMetric;
export declare function distribution(profile: string | undefined, manifest?: string): HostMetric[];
