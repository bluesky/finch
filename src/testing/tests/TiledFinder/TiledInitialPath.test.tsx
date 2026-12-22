import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import Tiled from '@/components/Tiled/TiledFinder/Tiled';
import { resetDefaultTiledApiClient } from '@/api/tiled';
import { generateSearchPath, getRelativeAncestors } from '@/components/Tiled/TiledFinder/utils';
import type { TiledSearchItem, TiledStructures } from '@/components/Tiled/TiledFinder/types';

// Tiled reports an item's `ancestors` from the server root, and the client adds `initialPath` to every
// request. A path built from the ancestors must drop the initial path, or the request asks for
// `/metadata/D/D/temperature` and gets a 404.

const BASE_URL = 'https://test-server.example.com/api/v1';
const API_PATH = new URL(BASE_URL).pathname;

const container = (id: string, ancestors: string[]) => ({
    id,
    attributes: {
        ancestors,
        structure_family: 'container',
        specs: [],
        metadata: {},
        structure: { contents: null, count: 1 },
        sorting: [{ key: '', direction: 1 }],
        data_sources: null,
    },
    links: {},
    meta: null,
});

const array2d = (id: string, ancestors: string[]) => ({
    id,
    attributes: {
        ancestors,
        structure_family: 'array',
        specs: [],
        metadata: {},
        structure: {
            data_type: { endianness: 'little', kind: 'f', itemsize: 8, dt_units: null },
            chunks: [[10], [10]],
            shape: [10, 10],
            dims: null,
            resizable: false,
        },
        sorting: null,
        data_sources: null,
    },
    links: {},
    meta: null,
});

const listing = (data: unknown[]) => ({
    data,
    error: null,
    links: { self: '', first: '', last: '', next: null, prev: null },
    meta: { count: data.length },
});

const server = setupServer();
/** Every path requested, relative to the API root, e.g. `search/D` or `array/full/D/temperature`. */
let requestedPaths: string[] = [];

beforeEach(() => {
    requestedPaths = [];
    localStorage.clear();
    resetDefaultTiledApiClient();
    global.URL.createObjectURL = vi.fn().mockReturnValue('blob:mock-url');
    global.URL.revokeObjectURL = vi.fn();

    server.listen({ onUnhandledRequest: 'error' });
    server.use(
        http.get(`${BASE_URL}/*`, ({ request }) => {
            const path = decodeURIComponent(new URL(request.url).pathname)
                .slice(API_PATH.length)
                .replace(/^\/+|\/+$/g, '');
            requestedPaths.push(path);

            // The server only has what lives under D: a deeper path, such as D/D/..., is a 404.
            if (path === 'search/D') {
                return HttpResponse.json(
                    listing([container('runs', ['D']), array2d('temperature', ['D'])]),
                );
            }
            if (path === 'search/D/runs') {
                return HttpResponse.json(listing([array2d('pressure', ['D', 'runs'])]));
            }
            if (path === 'array/full/D/temperature' || path === 'array/full/D/runs/pressure') {
                // Only the path matters here. A body would be read as a Blob, which msw cannot
                // build a response from under jsdom.
                return new HttpResponse(null, { status: 204 });
            }
            return new HttpResponse(null, { status: 404 });
        }),
    );
});

afterEach(() => {
    server.resetHandlers();
    server.close();
    localStorage.clear();
    resetDefaultTiledApiClient();
});

const expectNoDoubledInitialPath = () => {
    expect(requestedPaths.filter((path) => path.includes('D/D'))).toEqual([]);
};

describe('Tiled with an initialPath', () => {
    it('requests a clicked array at its path under the initial path, not with it twice', async () => {
        render(<Tiled tiledBaseUrl={BASE_URL} initialPath="D" />);

        fireEvent.click(await screen.findByText('temperature', {}, { timeout: 3000 }));

        await waitFor(() => {
            expect(requestedPaths).toContain('array/full/D/temperature');
        });
        expectNoDoubledInitialPath();
    });

    it('lists a clicked container, and requests its children, without repeating the initial path', async () => {
        render(<Tiled tiledBaseUrl={BASE_URL} initialPath="D" />);

        fireEvent.click(await screen.findByText('runs', {}, { timeout: 3000 }));
        fireEvent.click(await screen.findByText('pressure', {}, { timeout: 3000 }));

        await waitFor(() => {
            expect(requestedPaths).toContain('array/full/D/runs/pressure');
        });
        expect(requestedPaths).toContain('search/D/runs');
        expectNoDoubledInitialPath();
    });

    it('stores the last selection relative to the initial path', async () => {
        render(<Tiled tiledBaseUrl={BASE_URL} initialPath="D" />);

        fireEvent.click(await screen.findByText('runs', {}, { timeout: 3000 }));

        await waitFor(() => {
            expect(localStorage.getItem('lastSearchHistory')).toBe('runs');
        });
    });
});

describe('initial path helpers', () => {
    const item = (ancestors: string[]) =>
        ({
            id: 'temperature',
            attributes: { ancestors },
        }) as unknown as TiledSearchItem<TiledStructures>;

    it('drops the initial path from the front of the ancestors', () => {
        expect(getRelativeAncestors(['D'], 'D')).toEqual([]);
        expect(getRelativeAncestors(['raw', '2024', 'scan'], '/raw/2024/')).toEqual(['scan']);
    });

    it('leaves ancestors alone without an initial path or when they do not start with it', () => {
        expect(getRelativeAncestors(['D', 'runs'], '')).toEqual(['D', 'runs']);
        expect(getRelativeAncestors(['D', 'runs'], undefined)).toEqual(['D', 'runs']);
        expect(getRelativeAncestors(['E', 'runs'], 'D')).toEqual(['E', 'runs']);
        expect(getRelativeAncestors(['D'], 'D/runs')).toEqual(['D']);
    });

    it('builds a request path relative to the initial path', () => {
        expect(generateSearchPath(item(['D']), undefined, 'D')).toBe('temperature');
        expect(generateSearchPath(item(['D', 'runs']), undefined, 'D')).toBe('runs/temperature');
        expect(generateSearchPath(item(['D', 'runs']))).toBe('D/runs/temperature');
    });
});
