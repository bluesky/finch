import { TiledSearchItem, TiledStructures } from './types';
type TiledRowItemProps = {
    item: TiledSearchItem<TiledStructures>;
    displayText: string;
    isSelected: boolean;
    isExpanded?: boolean;
    onClick: () => void;
    depth?: number;
    id?: string;
    handleSelectClick?: (item: TiledSearchItem<TiledStructures>) => void;
    showTooltip?: boolean;
    columnMode?: boolean;
};
export declare function TiledRowItem({ item, displayText, isSelected, isExpanded, onClick, depth, id, handleSelectClick, showTooltip, columnMode, }: TiledRowItemProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=TiledRowItem.d.ts.map