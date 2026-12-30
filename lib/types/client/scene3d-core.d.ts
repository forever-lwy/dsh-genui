/**
 * three.js scene renderer — the HEAVY half. This module imports three and is
 * bundled ONLY into the lazy asset bundle `lib/assets/three.js`, loaded on
 * demand by the scene3d-lazy loader when a spec contains a `scene3d` node;
 * the main client bundle stays small.
 *
 * Security: the model only supplies white-listed primitive shapes, numeric
 * transforms, and colors. No textures, no external URLs, no scripts, no
 * custom shaders — everything is geometry + material colors constructed
 * locally. The renderer mounts into a caller-owned container and returns a
 * disposer that tears down the WebGL context.
 * @module @forever-lwy/dsh-genui/client/scene3d-core
 */
import type { GenuiScene3D } from './spec.ts';
/** Optional lifecycle callbacks for WebGL context state transitions. */
export interface Scene3DMountOptions {
    ariaLabel?: string;
    onContextLost?: (() => void) | undefined;
    onContextRestored?: (() => void) | undefined;
}
/** Imperative camera controls attached to the scene disposer function. */
export interface Scene3DControls {
    rotateBy: (dTheta: number, dPhi: number) => void;
    zoomBy: (dRadius: number) => void;
    resetView: () => void;
    dispose: () => void;
}
/** Callable disposer with attached imperative camera controls (backwards-compatible). */
export type Scene3DHandle = (() => void) & Scene3DControls;
/**
 * Mount a GenUI 3D scene into `container`.
 * @param container - the DOM node to host the WebGL canvas.
 * @param scene - the declarative scene spec.
 * @param options - optional WebGL context loss/restore callbacks.
 * @returns a disposer that removes the renderer and its context.
 */
export declare function mountScene(container: HTMLElement, scene: GenuiScene3D, options?: Scene3DMountOptions): Promise<Scene3DHandle>;
