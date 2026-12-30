import type { GenuiPlot } from './spec.ts';
export declare const PLOT_PARAM_PREFIX = "__plot__:";
export interface PlotParamDescriptor {
    key: string;
    seriesIndex: number;
    paramName: string;
    displayLabel: string;
    min: number;
    max: number;
    step: number;
    defaultValue: number;
}
/** Deterministic field key isolated from user-declared form ids. */
export declare function plotParamFieldKey(path: string, seriesIndex: number, paramName: string): string;
export declare function isPlotParamFieldKey(key: string): boolean;
/** Collect all parameter descriptors for a `plot` node at `path`. */
export declare function collectPlotParams(plot: GenuiPlot, path: string): PlotParamDescriptor[];
/** Clamp and snap a persisted/draft plot parameter value to its declared bounds. */
export declare function normalizePlotParamValue(param: Pick<PlotParamDescriptor, 'min' | 'max' | 'step' | 'defaultValue'>, saved: number): number;
