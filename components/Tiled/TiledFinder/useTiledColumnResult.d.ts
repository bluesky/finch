import { TiledSearchConfig } from '../../../api/tiled';
import { TiledSearchResult } from './types';
/**
 * What one column of the browser shows. The browser keeps a list of these, not fetched results; each
 * column reads its own data through Finch's query hooks.
 *
 * - `search` lists a container (optionally filtered) — `useTiledSearchQuery`.
 * - `item` shows a single node looked up by path — `useTiledMetadataQuery`. Used by search-by-id.
 *
 * `revision` changes when the browser wants the column refetched even though its request did not
 * change (the home button, for example), so newly written runs appear.
 */
export type TiledColumnRequest = {
    kind: 'search';
    path: string;
    config: TiledSearchConfig;
    /** The unfiltered top-level listing; its failure means the server is unreachable. */
    isRoot?: boolean;
    revision?: number;
} | {
    kind: 'item';
    path: string;
    revision?: number;
};
export type TiledColumnResult = {
    /** The column's contents, or `undefined` before the first response. */
    result: TiledSearchResult | undefined;
    /** True while there is nothing to show yet, or while a new page/filter replaces old contents. */
    isLoading: boolean;
    /** True only while there is nothing to show yet: the first response has not arrived. */
    isFirstLoad: boolean;
    /** The URL this column reads, without query parameters — for the loading message. */
    requestUrl: string;
    /** Failed attempts so far for the current request. */
    failureCount: number;
};
/**
 * Read one column through Finch's hooks.
 *
 * Both hooks are always called (hooks cannot be conditional) and the one that does not match the
 * request is disabled. A search keeps the previous page on screen while the next loads. A failed
 * single-node lookup shows an empty column, as "no such id" is an expected answer.
 *
 * @param request The column to read.
 * @param onError Called with a failed search's error, e.g. to route a 401 to the login screen.
 */
export declare function useTiledColumnResult(request: TiledColumnRequest, onError?: (error: unknown) => void): TiledColumnResult;
//# sourceMappingURL=useTiledColumnResult.d.ts.map