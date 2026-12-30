/**
 * Rendering error boundary: a component render failure inside one GenUI
 * block must never take down the whole chat surface (pre-2026-08-09 builds
 * crashed the entire conversation tree on a missing API). Every fence,
 * toolview card and panel body renders under this boundary; on error the
 * block degrades to a compact inline alert instead of unmounting the tree.
 * @module @forever-lwy/dsh-genui/client
 */
import { Component, type ErrorInfo, type ReactNode } from 'react';
interface ErrorBoundaryProps {
    /** What the block or node is, shown in the fallback alert (fence / tool / panel / component). */
    label?: string;
    /** When this value changes while in an error state, the boundary clears its error and retries rendering. */
    resetKey?: unknown;
    /** Compact node-level fallback styling for isolated top-level items inside a GenUI card. */
    compact?: boolean;
    /** Notifies the parent when this boundary enters or leaves an error state. */
    onErrorChange?: (hasError: boolean) => void;
    children: ReactNode;
}
interface ErrorBoundaryState {
    error: Error | null;
}
/**
 * Class boundary because function components cannot catch their own subtree
 * errors. `getDerivedStateFromError` flips to the fallback render; the error
 * itself is logged (and its message surfaced in the alert) so the user sees
 * a hint instead of a silent white region. Changing `resetKey` or clicking
 * Retry clears `state.error` without remounting healthy trees.
 */
export declare class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState;
    static getDerivedStateFromError(error: Error): ErrorBoundaryState;
    componentDidCatch(error: Error, info: ErrorInfo): void;
    componentDidUpdate(prevProps: ErrorBoundaryProps, prevState: ErrorBoundaryState): void;
    componentWillUnmount(): void;
    private handleRetry;
    render(): ReactNode;
}
export {};
