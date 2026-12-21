import { TiledSearchItem, TiledStructures } from './types';
type TiledContainerProps = {
    url: string | undefined;
    handleSelectClick: (item: TiledSearchItem<TiledStructures>) => void;
    singleColumnMode?: boolean;
    handleExpandClick: () => void;
    isExpanded: boolean;
    apiKey?: string;
    bearerToken?: string;
    initialSearchPath?: string;
    reverseSort?: boolean;
    showPlanName?: boolean;
    showPlanStartTime?: boolean;
    pageLimit?: number;
    reloadLastItemOnStartup?: boolean;
    displayMode?: 'columns' | 'rows';
    /** Called when the server rejects a request with 401. */
    onAuthError?: () => void;
};
export default function TiledContainer({ url, handleSelectClick, singleColumnMode, handleExpandClick, isExpanded, apiKey, bearerToken, reverseSort, showPlanName, showPlanStartTime, pageLimit, reloadLastItemOnStartup, displayMode, onAuthError, }: TiledContainerProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=TiledContainer.d.ts.map