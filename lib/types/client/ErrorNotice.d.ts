/** Failures share one visual language, including those outside a GenUI card. */
export declare function ErrorNotice({ id, message, detail, retry, boundary, role }: {
    id?: string;
    message: string;
    detail?: string;
    retry?: (() => void) | undefined;
    boundary?: '' | 'node';
    role?: 'alert' | 'status';
}): import("react").JSX.Element;
