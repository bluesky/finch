import { TiledColumnRequest } from './useTiledColumnResult';
import { TiledSearchItem, Breadcrumb, ArrayStructure, AwkwardStructure, ContainerStructure, TableStructure, TiledStructures, PreviewSize, SparseStructure } from './types';
export type useTiledProps = {
    url?: string;
    apiKey?: string;
    searchPath?: string;
    bearerToken?: string;
    initialSearchPath?: string;
    reverseSort?: boolean;
    pageLimit?: number;
    reloadLastItemOnStartup?: boolean;
    /** Called when a request is rejected with 401, so the viewer can show its login screen. */
    onAuthError?: () => void;
};
type Url = string;
export declare const useTiled: ({ url, apiKey, searchPath, bearerToken, initialSearchPath, reverseSort, pageLimit, reloadLastItemOnStartup, onAuthError, }: useTiledProps) => {
    columns: TiledColumnRequest[];
    breadcrumbs: Breadcrumb[];
    imageUrl: string | undefined;
    popoutUrl: string | undefined;
    previewSize: PreviewSize;
    previewItem: TiledSearchItem<ArrayStructure> | TiledSearchItem<TableStructure> | TiledSearchItem<AwkwardStructure> | TiledSearchItem<SparseStructure> | null;
    selectedContainerForPreview: TiledSearchItem<ContainerStructure> | null;
    handleColumnItemClick: (item: TiledSearchItem<TiledStructures>) => void;
    handleRowItemClick: (item: TiledSearchItem<TiledStructures>, depth: number) => void;
    handleLeftArrowClick: () => void;
    handleRightArrowClick: () => void;
    resetAllData: () => void;
    warning: string | undefined;
    handleNewPageClick: (link: Url, columnIndex: number, nextPageIndex?: number) => void;
    handleSearchId: (id: string) => void;
    handleSearchMetadata: (metadata: string) => void;
    handleSearchSpec: (spec: string) => void;
    handleColumnError: (request: TiledColumnRequest, error: unknown) => void;
};
export {};
//# sourceMappingURL=useTiled.d.ts.map