import { TiledSearchItem, TableStructure } from './types';
type PreviewTableProps = {
    tableItem: TiledSearchItem<TableStructure>;
    /** Not used for requests: the client (and its base URL) comes from TiledApiProvider. */
    url?: string;
};
export default function PreviewTable({ tableItem }: PreviewTableProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=PreviewTable.d.ts.map