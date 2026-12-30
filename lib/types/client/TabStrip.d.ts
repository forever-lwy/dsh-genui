/** A single row shared by inline tabs and the template browser. The caller
 * owns selection and the matching panel. Paging alone never changes it. */
export declare function TabStrip({ uid, list, active, onSelect, label }: {
    uid: string;
    list: readonly {
        label: string;
    }[];
    active: number;
    onSelect: (index: number) => void;
    label?: string;
}): import("react").JSX.Element;
