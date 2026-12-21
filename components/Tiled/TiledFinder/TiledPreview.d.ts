import { PreviewSize, TiledSearchItem, TiledStructures, ArrayStructure, TableStructure, AwkwardStructure, SparseStructure, StructuredArrayStructure } from './types';
type TiledPreviewProps = {
    previewItem: TiledSearchItem<ArrayStructure> | TiledSearchItem<TableStructure> | TiledSearchItem<AwkwardStructure> | TiledSearchItem<SparseStructure> | TiledSearchItem<StructuredArrayStructure>;
    previewSize: PreviewSize;
    handleSelectClick?: (item: TiledSearchItem<TiledStructures>, currentSlice?: number[]) => void;
    url?: string;
    scrollContainerRef: React.RefObject<HTMLDivElement>;
};
export default function TiledPreview({ previewItem, handleSelectClick, previewSize, url, scrollContainerRef, ...props }: TiledPreviewProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=TiledPreview.d.ts.map