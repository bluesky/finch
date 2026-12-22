import { useTiledClient } from '@/api/tiled';
import type { TiledSearchItem, TiledStructures } from './types';
import { generateSearchPath } from './utils';

/**
 * The path to request an item at, relative to the client's initial path.
 *
 * An item's `ancestors` start at the server root, and the client adds its initial path to every
 * request, so the initial path is dropped from the ancestors here; otherwise it would appear in the
 * URL twice.
 * @param item - The item to address
 * @returns The item's path, ready to pass to a Tiled query hook
 */
export function useTiledItemPath(item: TiledSearchItem<TiledStructures>): string {
    const { client } = useTiledClient();
    const initialPath = typeof client.getInitialPath === 'function' ? client.getInitialPath() : '';
    return generateSearchPath(item, undefined, initialPath);
}
