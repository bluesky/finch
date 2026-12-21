import { TiledItemLinks } from './types';
export interface OpenTiledRowProps {
    userInputApiKey: string | undefined;
    setIsViewerOpen: (isOpen: boolean) => void;
    buttonModeText: string;
    selectedData: TiledItemLinks | null;
    handleInputChange: (value: string) => void;
    userInputReverseSort: boolean;
    handleReverseSortChange: (reverse: boolean) => void;
    showApiKeyInput?: boolean;
    showReverseSortInput?: boolean;
    showSelectedData?: boolean;
    className?: string;
}
export default function OpenTiledRow({ userInputApiKey, setIsViewerOpen, buttonModeText, selectedData, handleInputChange, userInputReverseSort, handleReverseSortChange, showApiKeyInput, showReverseSortInput, showSelectedData, className, }: OpenTiledRowProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=OpenTiledRow.d.ts.map