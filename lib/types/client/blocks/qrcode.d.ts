/**
 * `qrcode` node: a QR code drawn as SVG in the browser. `content` encodes
 * locally; `scan` asks the host for a session-bound scan URL and encodes that
 * instead, so scanning with a phone delivers the configured message into the
 * owning session.
 * @module @forever-lwy/dsh-genui/client/blocks/qrcode
 */
import { type ReactNode } from 'react';
import type { GenuiQrcode } from '../spec.ts';
/**
 * Render one `qrcode` node.
 * @param props.node - validated qrcode component.
 * @returns the framed QR code, optional label/caption, and scan status note.
 */
export declare function QrcodeNode({ node }: {
    node: GenuiQrcode;
}): ReactNode;
