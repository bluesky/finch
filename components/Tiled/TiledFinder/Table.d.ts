import { default as React } from '../../../../node_modules/react';
import { TiledTableRow, TiledStructuredArrayRow } from './types';
interface TableProps {
    isLoading: boolean;
    columns: string[];
    visibleData: (TiledTableRow | TiledStructuredArrayRow)[];
    observerRef: React.RefObject<HTMLDivElement>;
    precision?: number;
    isStructuredArray?: boolean;
}
export default function Table({ isLoading, columns, visibleData, observerRef, precision, isStructuredArray, }: TableProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=Table.d.ts.map