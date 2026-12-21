import { TiledSearchItem, TiledStructures, Breadcrumb } from './types';
import { TiledColumnRequest } from './useTiledColumnResult';
type TiledColumnProps = {
    /** What this column lists; it reads the data itself through Finch's query hooks. */
    request: TiledColumnRequest;
    /** Called when the column's search fails. */
    onError?: (request: TiledColumnRequest, error: unknown) => void;
    onItemClick: (item: TiledSearchItem<TiledStructures>, index: number) => void;
    index: number;
    breadcrumbs: Breadcrumb[];
    handleSelectClick?: (item: TiledSearchItem<TiledStructures>) => void;
    className?: string;
    showTooltip?: boolean;
    handleNewPageClick: (link: string, columnIndex: number) => void;
    showPlanName?: boolean;
    showPlanStartTime?: boolean;
};
export declare function TiledColumn({ request, onError, index, onItemClick, breadcrumbs, handleSelectClick, className, showTooltip, handleNewPageClick, showPlanName, showPlanStartTime, }: TiledColumnProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=TiledColumn.d.ts.map