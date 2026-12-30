/** Resolve computed styles onto a cloned SVG so exported files do not depend on host CSS variables. */
export declare function serializeStandaloneSvg(svg: SVGSVGElement, background?: string): {
    markup: string;
    width: number;
    height: number;
};
/** Resolve the current surface background color for crisp PNG rasterization. */
export declare function resolveChartBackground(el?: Element | null): string;
/** Download a data: URL directly as a file (used for ECharts PNG export). */
export declare function downloadDataUrl(dataUrl: string, baseName: string, extension: 'png' | 'svg'): boolean;
/** Export a live SVG element as a standalone `.svg` file. */
export declare function exportSvgElementAsSvg(svg: SVGSVGElement, baseName: string): boolean;
/** Export a live SVG element as a 2x rasterized `.png` file via an offscreen Canvas. */
export declare function exportSvgElementAsPng(svg: SVGSVGElement, baseName: string): Promise<boolean>;
