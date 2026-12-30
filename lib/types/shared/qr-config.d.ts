/**
 * Pure QR scan configuration constants and validators shared between the Host
 * plugin and the browser settings page. Keep free of Node and host imports.
 */
/** Default lifetime of one scan token (ten minutes). */
export declare const DEFAULT_QR_SCAN_TTL_MS: number;
/** Normalize and validate the configured public origin (no path/query/fragment). */
export declare function normalizePublicOrigin(raw: string): string;
/** Whether a settings-page `publicOrigin` draft is valid (empty means auto-derive). */
export declare function isValidPublicOrigin(raw: string): boolean;
/** Whether a `qrScanTtlMs` value is a positive integer number of milliseconds. */
export declare function isValidQrScanTtlMs(value: number): boolean;
