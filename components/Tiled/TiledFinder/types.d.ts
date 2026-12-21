import { TiledSearchResult, TiledMetadataResult as TiledSearchMetadataResult, TiledItemLinks, TiledSearchItem, TiledMetadata, TiledTableRow, TiledStructuredArrayRow, TiledTableData, TiledStructuredArrayData } from '../../../api/tiled/types/nodes';
import { TiledStructures, ArrayStructure, StructuredArrayStructure, StructuredArrayField, TableStructure, ContainerStructure, AwkwardStructure, AwkwardForm, SparseStructure, XArrayStructure } from '../../../api/tiled/types/structures';
export type { TiledSearchResult, TiledSearchMetadataResult, TiledItemLinks, TiledSearchItem, TiledMetadata, TiledTableRow, TiledStructuredArrayRow, TiledTableData, TiledStructuredArrayData, TiledStructures, ArrayStructure, StructuredArrayStructure, StructuredArrayField, TableStructure, ContainerStructure, AwkwardStructure, AwkwardForm, SparseStructure, XArrayStructure, };
export type PathItem = {
    id: string;
    structure: string;
};
export type Breadcrumb = {
    label: string;
    labelStyle?: string;
    icon?: JSX.Element;
    iconStyle?: string;
    onClick?: () => void;
};
export type Slider = {
    min: number;
    max: number;
    index: number;
    value: number;
};
export type Paths = PathItem[];
export declare const pathsSample: Paths;
export interface TiledItemSelectionData extends TiledItemLinks {
    id: string;
    ancestors: string[];
    refreshToken?: string | null;
    accessToken?: string | null;
    currentSlice?: number[];
}
export interface Spec {
    name: string;
    version: string | null;
}
export interface Sorting {
    key: string;
    direction: number;
}
export type PreviewSize = 'hidden' | 'small' | 'medium' | 'large';
export declare const isArrayStructure: (item: TiledSearchItem<unknown>) => item is TiledSearchItem<ArrayStructure>;
export declare const isTableStructure: (item: TiledSearchItem<unknown>) => item is TiledSearchItem<TableStructure>;
export declare const isContainerStructure: (item: TiledSearchItem<unknown>) => item is TiledSearchItem<ContainerStructure>;
export declare const isAwkwardStructure: (item: TiledSearchItem<unknown>) => item is TiledSearchItem<AwkwardStructure>;
export declare const isSparseStructure: (item: TiledSearchItem<unknown>) => item is TiledSearchItem<SparseStructure>;
export declare const isStructuredArrayStructure: (item: TiledSearchItem<TiledStructures>) => item is TiledSearchItem<StructuredArrayStructure>;
export declare const isXArrayStructure: (item: TiledSearchItem<TiledStructures>) => item is TiledSearchItem<XArrayStructure>;
export type TiledAuthProvider = {
    provider: string;
    mode: 'password' | 'external' | 'token' | 'internal';
    links: {
        auth_endpoint: string;
        /** Browser-facing authorize URL for external (OIDC) providers. Newer Tiled servers only; prefer over `auth_endpoint` when present. */
        authorize_endpoint?: string;
        [key: string]: string | undefined;
    };
    confirmation_message: string;
    [key: string]: any;
};
export type TiledInfoResponse = {
    api_version: number;
    library_version: string;
    formats: {
        container: string[];
        array: string[];
        awkward: string[];
        table: string[];
        sparse: string[];
        xarray_dataset: string[];
    };
    aliases: {
        container: {
            [key: string]: string[];
        };
        array: {
            [key: string]: string[];
        };
        awkward: {
            [key: string]: string[];
        };
        table: {
            [key: string]: string[];
        };
        sparse: {
            [key: string]: string[];
        };
        xarray_dataset: {
            [key: string]: string[];
        };
    };
    queries: string[];
    authentication?: {
        required: boolean;
        providers: TiledAuthProvider[];
        links: {
            whoami: string;
            apikey: string;
            refresh_session: string;
            revoke_session: string;
            logout: string;
        };
    };
    links: {
        self: string;
        documentation: string;
    };
    meta: {
        root_path: string;
    };
};
export declare function isValidTiledInfoResponse(data: any): data is TiledInfoResponse;
export declare const sampleTiledInfoResponse: TiledInfoResponse;
export type TiledTableJSONResponse = {
    [column: string]: number[];
};
export type TiledBlueskyPlanMetadataResponse = {
    data: {
        id: string;
        attributes: {
            ancestors: string[];
            structure_family: string;
            specs: Array<{
                name: string;
                version: string | null;
            }>;
            metadata: {
                start?: {
                    uid: string;
                    time: number;
                    versions: {
                        [key: string]: string;
                    };
                    scan_id: number;
                    plan_type: string;
                    plan_name: string;
                    detectors: string[];
                    num_points: number;
                    num_intervals: number;
                    plan_args: {
                        [key: string]: unknown;
                    };
                    hints: {
                        dimensions: unknown[];
                    };
                };
                stop?: {
                    uid: string;
                    time: number;
                    run_start: string;
                    exit_status: string;
                    reason: string;
                    num_events: {
                        [stream: string]: number;
                    };
                };
                [key: string]: unknown;
            };
            structure: {
                contents: unknown | null;
                count: number;
            };
            access_blob: {
                [key: string]: unknown;
            };
            sorting: Array<{
                key: string;
                direction: number;
            }>;
            data_sources: unknown | null;
        };
        links: {
            self: string;
            search: string;
            full: string;
            [key: string]: string;
        };
        meta: unknown | null;
    };
    error: unknown | null;
    links: unknown | null;
    meta: {
        [key: string]: unknown;
    };
};
//# sourceMappingURL=types.d.ts.map