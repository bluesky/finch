import { TiledSearchResult } from './types';
export declare const sampleTiledSearchData: TiledSearchResult;
export declare const sampleServerInfoRespnse: {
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
            'application/x-hdf5': string[];
            'application/json': string[];
            'application/x-parquet': string[];
            'application/vnd.apache.arrow.file': string[];
            'application/netcdf': string[];
            'text/plain': string[];
        };
        array: {
            'application/json': string[];
            'text/csv': string[];
            'image/png': string[];
            'image/tiff': string[];
            'text/html': string[];
            'application/x-hdf5': string[];
            'application/x-parquet': string[];
            'application/vnd.apache.arrow.file': string[];
            'application/netcdf': string[];
            'text/plain': string[];
        };
        awkward: {
            'application/zip': string[];
            'application/json': string[];
            'application/x-hdf5': string[];
            'application/x-parquet': string[];
            'application/vnd.apache.arrow.file': string[];
            'application/netcdf': string[];
            'text/plain': string[];
        };
        table: {
            'text/csv': string[];
            'text/html': string[];
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': string[];
            'application/json': string[];
            'application/x-hdf5': string[];
            'application/x-parquet': string[];
            'application/vnd.apache.arrow.file': string[];
            'application/netcdf': string[];
            'text/plain': string[];
        };
        sparse: {
            'application/x-hdf5': string[];
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': string[];
            'text/csv': string[];
            'text/html': string[];
            'application/json': string[];
            'application/x-parquet': string[];
            'application/vnd.apache.arrow.file': string[];
            'application/netcdf': string[];
            'text/plain': string[];
        };
        xarray_dataset: {
            'application/x-netcdf': string[];
            'text/csv': string[];
            'text/html': string[];
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': string[];
            'application/json': string[];
            'application/x-hdf5': string[];
            'application/x-parquet': string[];
            'application/vnd.apache.arrow.file': string[];
            'application/netcdf': string[];
            'text/plain': string[];
        };
    };
    queries: string[];
    authentication: {
        required: boolean;
        providers: {
            provider: string;
            mode: string;
            links: {
                auth_endpoint: string;
            };
            confirmation_message: string;
        }[];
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
export declare const sampleLoginSuccessResponse: {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    refresh_token_expires_in: number;
    token_type: string;
    identity: {
        id: string;
        provider: string;
    };
    principal: string;
};
export declare const sampleLoginFailureResponse: {
    detail: string;
};
export declare const sampleBlueskyPlanMetadataResponse: {
    data: {
        id: string;
        attributes: {
            ancestors: never[];
            structure_family: string;
            specs: {
                name: string;
                version: string;
            }[];
            metadata: {
                start: {
                    uid: string;
                    time: number;
                    versions: {
                        ophyd: string;
                        bluesky: string;
                    };
                    scan_id: number;
                    plan_type: string;
                    plan_name: string;
                    detectors: string[];
                    num_points: number;
                    num_intervals: number;
                    plan_args: {
                        detectors: string[];
                        num: number;
                        delay: number;
                    };
                    hints: {
                        dimensions: (string | string[])[][];
                    };
                };
                stop: {
                    uid: string;
                    time: number;
                    run_start: string;
                    exit_status: string;
                    reason: string;
                    num_events: {
                        primary: number;
                    };
                };
            };
            structure: {
                contents: null;
                count: number;
            };
            access_blob: {};
            sorting: {
                key: string;
                direction: number;
            }[];
            data_sources: null;
        };
        links: {
            self: string;
            search: string;
            full: string;
        };
        meta: null;
    };
    error: null;
    links: null;
    meta: {};
};
//# sourceMappingURL=sampleData.d.ts.map