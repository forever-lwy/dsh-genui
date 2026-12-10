import type { GenuiGantt, GenuiSchedule, GenuiScheduleRange } from './spec.ts';
export type TimeScale = 'clock' | 'date' | 'datetime';
export interface AxisTick {
    value: number;
    pos: number;
    label: string;
}
export interface AxisDayColumn {
    pos: number;
    width: number;
    label: string;
    weekend: boolean;
}
/** Detect the time format scale used by a gantt timestamp. */
export declare function detectTimeScale(value: unknown): TimeScale | undefined;
/** Turn a validated clock time into minutes from midnight. */
export declare function scheduleMinutes(time: string): number;
/** Parse a validated timestamp into linear numeric coordinates for its scale. */
export declare function parseTimeValue(value: string, scale: TimeScale): number;
/** Format a tick label for the axis ruler. */
export declare function formatTimeTick(value: number, scale: TimeScale, span?: number, prevValue?: number): string;
/** Format a concise timestamp for row sub-labels and milestone callouts. */
export declare function formatShortTimestamp(value: string, scale: TimeScale): string;
/** Format a compact event time range suitable for inline task-cell display. */
export declare function formatCompactEventRange(start: string, end: string, scale: TimeScale, milestone?: boolean): string;
/** Numeric start, end (inclusive day end for date scale), and total span. */
export declare function rangeBounds(range: GenuiScheduleRange, scale: TimeScale): {
    start: number;
    end: number;
    span: number;
};
/** Duration in minutes for any scale (date scale uses inclusive calendar days). */
export declare function ganttDurationMinutes(start: string, end: string, scale: TimeScale): number;
/** Format duration consistently across bars, tooltips, and headers (`30m`, `1h 15m`, `3d`). */
export declare function formatCompactDuration(minutes: number, scale: TimeScale, dayLabel: (days: number) => string): string;
/** Generate clean, non-colliding axis ticks and optional day columns. */
export declare function generateAxisTicks(axis: GenuiScheduleRange, scale: TimeScale): {
    ticks: AxisTick[];
    dayColumns?: AxisDayColumn[];
};
export declare function inferGanttAxis(rows: readonly unknown[]): {
    range: GenuiScheduleRange;
    scale: TimeScale;
} | undefined;
export declare function repairSchedule(value: Record<string, unknown>): GenuiSchedule | GenuiGantt | null;
/** Validate time semantics in addition to the registry's field checks. */
export declare function validateSchedule(value: Record<string, unknown>, at: string, errors: string[]): void;
