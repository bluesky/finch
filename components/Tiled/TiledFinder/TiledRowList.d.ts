import { TiledSearchItem, TiledStructures, Breadcrumb } from './types';
import { TiledColumnRequest } from './useTiledColumnResult';
type TiledRowListProps = {
    /** One request per level; each level reads its own data through Finch's query hooks. */
    columns: TiledColumnRequest[];
    /** Called when a level's search fails. */
    onError?: (request: TiledColumnRequest, error: unknown) => void;
    breadcrumbs: Breadcrumb[];
    onItemClick: (item: TiledSearchItem<TiledStructures>, depth: number) => void;
    handleNewPageClick: (link: string, columnIndex: number) => void;
    showPlanName?: boolean;
    showPlanStartTime?: boolean;
};
export default function TiledRowList(props: TiledRowListProps): import("react/jsx-runtime").JSX.Element | null;
export {};
//# sourceMappingURL=TiledRowList.d.ts.map