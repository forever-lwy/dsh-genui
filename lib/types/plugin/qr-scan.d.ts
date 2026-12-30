/**
 * Scan plumbing for the `qrcode` component's `scan` trigger.
 *
 * The authenticated web client asks `POST /api/genui/qr/mint` for a short
 * random token bound to its session and message; the returned URL is encoded
 * in the QR code. Opening `GET /api/genui/qr/scan/<token>` (typically from a
 * phone) only displays a confirmation page. An explicit POST delivers the
 * message through the session controller.
 *
 * Tokens live only in this plugin instance (no persistence), expire after the
 * configured TTL, and by default are single-use.
 * @module @forever-lwy/dsh-genui/plugin/qr-scan
 */
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Context } from '@deepseek-ai/cordis';
import { DEFAULT_QR_SCAN_TTL_MS, normalizePublicOrigin } from '../shared/qr-config.ts';
export { DEFAULT_QR_SCAN_TTL_MS, normalizePublicOrigin };
/** Authenticated endpoint that mints a scan token for the current session. */
export declare const QR_MINT_ROUTE_PATH = "/api/genui/qr/mint";
/** Anonymous prefix whose suffix is the token embedded in the QR code. */
export declare const QR_SCAN_ROUTE_PREFIX = "/api/genui/qr/scan";
/** One minted scan token bound to a session and its pending message. */
export interface QrScanRecord {
    readonly token: string;
    readonly sessionId: string;
    readonly agentId?: string;
    readonly message: string;
    readonly createdAt: number;
    readonly expiresAt: number;
    /** Default true; false allows repeated scans to deliver again until expiry. */
    readonly once: boolean;
    /** Set when a once-only token has been claimed by a scan. */
    usedAt?: number;
}
/** Result of claiming one token for a scan. */
export type QrScanClaim = {
    readonly status: 'ok';
    readonly record: QrScanRecord;
} | {
    readonly status: 'unknown';
} | {
    readonly status: 'expired';
} | {
    readonly status: 'used';
};
/** In-memory scan token table owned by one plugin instance. */
export declare class QrScanTokenStore {
    private readonly now;
    private readonly tokens;
    private readonly ttlSource;
    /**
     * @param ttlMs - positive token lifetime in milliseconds, or a live getter read on each mint.
     * @param now - clock injection for tests; defaults to `Date.now`.
     */
    constructor(ttlMs?: number | (() => number), now?: () => number);
    /** Effective token lifetime in milliseconds for the next mint. */
    get ttlMs(): number;
    /** Mint one token bound to a session and message, pruning expired entries. */
    mint(input: {
        readonly sessionId: string;
        readonly agentId?: string;
        readonly message: string;
        readonly once: boolean;
    }): QrScanRecord;
    /** Inspect without reserving a message. Link previews must be read-only. */
    inspect(token: string): QrScanClaim;
    /** Reserve a single-use token before awaiting admission. */
    claim(token: string): QrScanClaim;
    /** Undo the once-only claim after delivery failed, so the scan can be retried. */
    release(token: string): void;
    /** Drop expired tokens; the map is bounded by the number of live codes. */
    prune(): void;
    /** Number of retained tokens (live and expired-but-not-pruned). */
    get size(): number;
}
/**
 * Deliver one scanned message into its session as an ordinary user message.
 * Uses the session controller so a cold session is resumed and an idle agent
 * is woken by the queued prompt.
 * @param ctx - plugin context carrying optional host services.
 * @param record - claimed scan token record.
 */
export declare function deliverQrScanMessage(ctx: Context, record: QrScanRecord): Promise<void>;
/** Derive the browser-visible origin from the incoming mint request, honoring a reverse proxy. */
export declare function requestOrigin(req: IncomingMessage): string | undefined;
/** Dependencies shared by the mint and scan route handlers. */
export interface QrScanRouteDeps {
    readonly store: QrScanTokenStore;
    /** Fixed or live-read origin configured as `publicOrigin`; empty/omitted derives it from the mint request. */
    readonly publicOrigin?: string | (() => string | undefined);
    /** Fixed or live-read prefix configured as `baseUrl`; only an absolute http(s) value prefixes the scan link, ahead of `publicOrigin`. */
    readonly baseUrl?: string | (() => string | undefined);
    /** Resolve the live agent id for a session when available (stored on the token). */
    readonly agentIdOf?: (sessionId: string) => string | undefined;
    /** Deliver one claimed scan; resolves after the session accepts the message. */
    readonly deliver: (record: QrScanRecord) => Promise<void>;
}
/**
 * Build the authenticated mint handler (`POST /api/genui/qr/mint`).
 * Request body: `{ sessionId, message, once? }`; response: `{ url, expiresAt }`.
 * @param deps - token store, origin configuration, and agent lookup.
 * @returns Node HTTP handler.
 */
export declare function createQrMintHandler(deps: QrScanRouteDeps): (req: IncomingMessage, res: ServerResponse) => Promise<void>;
/**
 * Build the anonymous token-gated scan handler (`GET /api/genui/qr/scan/<token>`).
 * Claims the token, delivers the bound message into its session, and answers
 * with a small mobile-friendly HTML page.
 * @param deps - token store and delivery implementation.
 * @returns Node HTTP handler.
 */
export declare function createQrScanHandler(deps: QrScanRouteDeps): (req: IncomingMessage, res: ServerResponse) => Promise<void>;
