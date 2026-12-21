import { Breadcrumb } from './types';
type TiledHeaderProps = {
    breadcrumbs?: Breadcrumb[];
    onLeftArrowClick?: () => void;
    onRightArrowClick?: () => void;
    onHomeClick?: () => void;
    imageUrl?: string;
    title?: string;
    secondaryTitle?: string;
    handleExpandClick: () => void;
    isExpanded: boolean;
    showExpandButton?: boolean;
    showSearchBar?: boolean;
    handleSearchId?: (id: string) => void;
    handleSearchMetadata?: (metadata: string) => void;
    handleSearchSpec?: (spec: string) => void;
};
export default function TiledHeader({ breadcrumbs, onLeftArrowClick, onRightArrowClick, onHomeClick, imageUrl, title, secondaryTitle, handleExpandClick, isExpanded, showExpandButton, showSearchBar, handleSearchId, handleSearchMetadata, handleSearchSpec, ...props }: TiledHeaderProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=TiledHeader.d.ts.map