import { TiledSearchItem, TiledStructures, ArrayStructure, Slider } from './types';
export type RGBInfo = {
    autoRGB: boolean;
    canToggleRGB: boolean;
    isRGB: boolean;
    channelFirst: boolean;
};
export declare function detectRGBInfo(arrayItem: TiledSearchItem<ArrayStructure>, userToggledRGB: boolean): RGBInfo;
/**
 * Generates links for a TiledSearchItem, including a default link
 * @param item - The TiledSearchItem to generate links for
 * @param url - Optional base URL to prepend to the generated links
 * @returns An object containing the generated links with an additional 'default' property
 * @example
 * ```typescript
 * const links = generateLinksForCallback(item, 'http://localhost:8000/api/v1');
 * // Returns: { ...item.links, default: 'http://localhost:8000/api/v1/path/to/item' }
 * ```
 */
export declare const generateLinksForCallback: (item: TiledSearchItem<TiledStructures>, url?: string) => {
    self: string;
    full?: string;
    block?: string;
    buffers?: string;
    partition?: string;
    search?: string;
    search_deep?: string;
    default?: string;
};
/**
 * Returns the appropriate icon for a given Tiled structure family
 * @param structureFamily - The structure family type (e.g., 'array', 'table', 'container')
 * @returns The corresponding icon component
 * @example
 * ```typescript
 * const icon = getTiledStructureIcon('array');
 * // Returns: tiledStructureIcons.bracketSquare
 * ```
 */
export declare const getTiledStructureIcon: (item: TiledSearchItem<TiledStructures>) => import("react/jsx-runtime").JSX.Element;
/**
 * Generates the search path for a TiledSearchItem by combining ancestors and item ID
 * @param item - The TiledSearchItem to generate the path for
 * @param extra - Optional additional string to append to the path
 * @returns The complete search path as a string
 * @example
 * ```typescript
 * const path = generateSearchPath(item, '/metadata');
 * // Returns: 'parent/child/item/metadata' or 'item/metadata' if no ancestors
 * ```
 */
export declare const generateSearchPath: (item: TiledSearchItem<TiledStructures>, extra?: string) => string;
/**
 * Mapping of NumPy data type characters to their byte sizes
 * Used for calculating memory usage and data type information
 * @example
 * ```typescript
 * const floatSize = numpyTypeSizesBytes.f; // Returns: 4 (bytes for float32)
 * const doubleSize = numpyTypeSizesBytes.d; // Returns: 8 (bytes for float64)
 * ```
 */
export declare const numpyTypeSizesBytes: Record<string, number>;
/**
 * Opens a URL in a new browser tab with security features enabled
 * @param popoutUrl - The URL to open in the new tab
 * @example
 * ```typescript
 * onPopoutClick('https://example.com');
 * // Opens https://example.com in a new tab
 * ```
 */
export declare const onPopoutClick: (popoutUrl: string) => void;
/**
 * Creates an array of slider configurations based on array dimensions
 * Each slider represents a dimension of a multi-dimensional array, with the last two dimensions typically representing image size
 * @param sliderCount - The number of sliders to create
 * @param shape - Array of dimension sizes for each axis
 * @returns Array of Slider objects with min, max, index, and value properties
 * @example
 * ```typescript
 * const sliders = createSliders(3, [10, 20, 30, 100, 100]);
 * // Returns: [
 * //   { min: 0, max: 9, index: 0, value: 5 },
 * //   { min: 0, max: 19, index: 1, value: 10 },
 * //   { min: 0, max: 29, index: 2, value: 15 }
 * // ]
 * ```
 */
export declare const createSliders: (sliderCount: number, shape: number[]) => Slider[];
/**
 * Retrieves the last search history from local storage
 * @returns The last search path as a string, or undefined if not found
 * @example
 * ```typescript
 * const lastSearch = getLastSearchFromLocalStorage();
 * // Returns: 'parent/child/item' or undefined
 * ```
 */
export declare const getLastSearchFromLocalStorage: () => string | undefined;
/**
 * Writes a search path to local storage based on a TiledSearchItem or clears it with an empty string
 * @param item - The TiledSearchItem to generate a path from, or an empty string to clear storage
 * @returns The generated search path if item is provided, undefined otherwise
 * @example
 * ```typescript
 * const path = writeSearchPathToLocalStorage(item);
 * // Returns: 'parent/child/item' and saves to localStorage
 *
 * writeSearchPathToLocalStorage('');
 * // Clears the search history in localStorage
 * ```
 */
export declare const writeSearchPathToLocalStorage: (item: TiledSearchItem<TiledStructures> | "") => string | undefined;
/**
 * Retrieves the API key from local storage
 * @returns The API key as a string if found and not empty, undefined otherwise
 * @example
 * ```typescript
 * const apiKey = getApiKeyFromLocalStorage();
 * // Returns: 'your-api-key' or undefined if not found/empty
 * ```
 */
export declare const getApiKeyFromLocalStorage: () => string | undefined;
/**
 * Retrieves authentication tokens (refresh and access tokens) from local storage
 * @returns Object containing refreshToken and accessToken if both exist and are non-empty, undefined otherwise
 * @example
 * ```typescript
 * const auth = getAuthFromLocalStorage();
 * if (auth) {
 *   console.log('Access token:', auth.accessToken);
 *   console.log('Refresh token:', auth.refreshToken);
 * }
 * ```
 */
export declare const getAuthFromLocalStorage: () => {
    refreshToken: string;
    accessToken: string;
} | undefined;
/**
 * Removes authentication tokens from local storage
 * Clears both 'tiledRefreshToken' and 'tiledAccessToken' items
 * @example
 * ```typescript
 * clearAuthFromLocalStorage();
 * // Both tokens are now removed from localStorage
 * ```
 */
export declare const clearAuthFromLocalStorage: () => void;
/**
 * Saves authentication tokens to local storage
 * @param refreshToken - The refresh token string to store
 * @param accessToken - The access token string to store
 * @example
 * ```typescript
 * saveAuthToLocalStorage('refresh_token_here', 'access_token_here');
 * // Tokens are now saved to localStorage
 * ```
 */
export declare const saveAuthToLocalStorage: (refreshToken: string, accessToken: string) => void;
/**
 * Calculates optimal step sizes for image downsampling to stay within memory limits
 * Used to reduce image size when requesting PNG data from large arrays
 * @param arrayItem - The TiledSearchItem containing array structure information
 * @param maxBytesAllowed - Optional maximum bytes allowed (defaults to 1MB if not provided)
 * @returns Object containing stepX and stepY values for downsampling
 * @example
 * ```typescript
 * const steps = generateStepsForImagePath(largeArrayItem, 2000000); // 2MB limit
 * // Returns: { stepX: 2, stepY: 2 } for 4x downsampling if needed
 * ```
 */
export declare const generateStepsForImagePath: (arrayItem: TiledSearchItem<ArrayStructure>, maxBytesAllowed?: number) => {
    stepX: number;
    stepY: number;
};
/**
 * Determines if a TiledSearchItem represents a Bluesky run as written by TiledWriter
 * Checks for container structure family and the BlueskyRun spec inside attributes
 * @param item - The TiledSearchItem to check
 * @returns True if the item is a Bluesky run, false otherwise
 * @example
 * ```typescript
 * if (isItemBlueskyRun(item)) {
 *   console.log('This is a Bluesky experimental run');
 *   // Access Bluesky-specific metadata like plan_name, detectors, etc.
 * }
 * ```
 */
export declare const isItemBlueskyRun: (item: TiledSearchItem<TiledStructures>) => boolean;
/**
 * Normalizes and validates a URL
 * @param url - Raw URL that might be malformed
 * @param label - Human-readable name for error messages
 * @returns Cleaned URL or undefined if invalid
 */
export declare function cleanUrl(url: string | undefined, label: string): string | null;
//# sourceMappingURL=utils.d.ts.map