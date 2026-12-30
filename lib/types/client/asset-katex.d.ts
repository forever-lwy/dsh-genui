/**
 * KaTeX asset bundle — shipped as a standalone on-demand IIFE (`lib/assets/katex.js`)
 * and fetched only when a GenUI card renders TeX math expressions.
 * @module @forever-lwy/dsh-genui/client/asset-katex
 */
import katex from 'katex';
export interface KatexAssetApi {
    render: typeof katex.render;
}
