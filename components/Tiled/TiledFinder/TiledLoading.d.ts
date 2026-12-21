export type TiledLoadingProps = {
    /** What is happening, e.g. "Loading". */
    message: string;
    /** The URL being requested, shown under the message so a slow or failing server is obvious. */
    requestUrl?: string;
    /** Failed attempts so far; shown once a request has started retrying. */
    failureCount?: number;
    /** `small` fits inside a column or a row of the tree; `large` fills the viewer's body. */
    size?: 'small' | 'large';
    className?: string;
};
/** A spinner with a line saying what the viewer is waiting on. */
export default function TiledLoading({ message, requestUrl, failureCount, size, className, }: TiledLoadingProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=TiledLoading.d.ts.map