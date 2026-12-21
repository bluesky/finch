import { TiledSearchItem, ArrayStructure } from './types';
type PreviewNDArrayProps = {
    arrayItem: TiledSearchItem<ArrayStructure>;
    /** Not used for requests: the client (and its base URL) comes from TiledApiProvider. */
    url?: string;
    isFullWidth?: boolean;
    handleSelectClick?: (item: TiledSearchItem<ArrayStructure>, currentSlice: number[]) => void;
};
export default function PreviewNDArray({ arrayItem, isFullWidth, handleSelectClick, }: PreviewNDArrayProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=PreviewNDArray.d.ts.map