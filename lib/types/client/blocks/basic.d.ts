import { type ReactNode } from 'react';
import type { GenuiActionResult } from '../action-context.ts';
import type { GenuiAudio, GenuiVideo } from '../spec.ts';
export declare function avatarColor(name: string): string;
/** Button with real action delivery feedback:
 *  - Legacy synchronous `void` handlers show the brief "✓ 已触发" chip (1.4s).
 *  - Host receipt handlers (`Promise<GenuiActionResult>` / `GenuiActionResult`)
 *    lock the button while sending, confirm queued delivery ("✓ 已发送"), or
 *    unlock with a nearby error alert and one-click Retry on failure/unavailable. */
export declare function ClickFeedbackButton({ className, disabled, onClick, children }: {
    className: string;
    disabled?: boolean;
    onClick?: (() => void | GenuiActionResult | Promise<GenuiActionResult>) | undefined;
    children: ReactNode;
}): import("react").JSX.Element;
/** Native controls intentionally own play/pause/seek/volume. Model-authored
 * autoplay and controls hints are ignored: media starts only after the user
 * asks for it. */
export declare const AudioNode: import("react").NamedExoticComponent<{
    node: GenuiAudio;
}>;
export declare const VideoNode: import("react").NamedExoticComponent<{
    node: GenuiVideo;
}>;
