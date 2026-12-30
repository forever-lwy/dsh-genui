import type { Scene3DHandle } from './scene3d-core.ts';
import type { GenuiScene3D } from './spec.ts';
import type { Scene3DMountOptions } from './scene3d-core.ts';
export type { Scene3DMountOptions };
/**
 * Mount a GenUI 3D scene into `container` (engine loaded on demand).
 * @param container - the DOM node to host the WebGL canvas.
 * @param scene - the declarative scene spec.
 * @param options - optional WebGL context loss/restore callbacks.
 * @returns a disposer that removes the renderer and its context.
 */
export declare function mountScene(container: HTMLElement, scene: GenuiScene3D, options?: Scene3DMountOptions & {
    bypassCooldown?: boolean;
}): Promise<Scene3DHandle>;
