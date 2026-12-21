import { PreviewSize, TiledSearchItem, TiledStructures, ArrayStructure, TableStructure, AwkwardStructure, SparseStructure, ContainerStructure } from './types';
type TiledRowPreviewProps = {
    selectedContainerForPreview: TiledSearchItem<ContainerStructure> | null;
    previewItem: TiledSearchItem<ArrayStructure> | TiledSearchItem<TableStructure> | TiledSearchItem<AwkwardStructure> | TiledSearchItem<SparseStructure> | null;
    previewSize: PreviewSize;
    handleSelectClick?: (item: TiledSearchItem<TiledStructures>, currentSlice?: number[]) => void;
    url?: string;
    scrollContainerRef: React.RefObject<HTMLDivElement>;
};
export default function TiledRowPreview({ selectedContainerForPreview, previewItem, previewSize, handleSelectClick, url, scrollContainerRef, }: TiledRowPreviewProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=TiledRowPreview.d.ts.map