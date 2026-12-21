import { Breadcrumb } from './types';
import { useTiledClient } from '@/api/tiled';
import tiledLogo from './tiled-logo.svg';
import { CaretLeft, CaretRight, ArrowsIn, ArrowsOut } from '@phosphor-icons/react';
import TiledSearchBar from './TiledSearchBar';
import { useId } from 'react';
import { Tooltip } from 'react-tooltip';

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
export default function TiledHeader({
    breadcrumbs = [],
    onLeftArrowClick,
    onRightArrowClick,
    onHomeClick,
    imageUrl = tiledLogo,
    title,
    secondaryTitle,
    handleExpandClick,
    isExpanded,
    showExpandButton = true,
    showSearchBar = true,
    handleSearchId,
    handleSearchMetadata,
    handleSearchSpec,
    ...props
}: TiledHeaderProps) {
    // Read at render time from the resolved client (provider or default), so the title follows config
    // set after this module loaded.
    const { client } = useTiledClient();
    // Unique per header so multiple TiledFinders on one page don't share a tooltip.
    const logoTooltipId = `tiled-header-url-${useId()}`;
    const displayedSecondaryTitle =
        secondaryTitle ??
        (typeof client.getBaseUrl === 'function' ? client.getBaseUrl() : undefined);
    type ArrowProps = {
        onClick?: () => void;
        icon: JSX.Element;
    };
    const Arrow = ({ onClick, icon }: ArrowProps) => {
        return (
            <div
                className={`w-6 aspect-square flex-shrink-0 ${onClick ? 'hover:text-slate-400 dark:hover:text-white hover:cursor-pointer text-slate-600 dark:text-slate-200' : 'text-slate-200 dark:text-slate-600'} `}
                onClick={onClick || (() => {})}
            >
                {icon}
            </div>
        );
    };

    return (
        <div className="flex w-full min-h-14 pb-2 pt-2 relative pl-4 " {...props}>
            <div className="flex items-end w-1/4">
                <Arrow onClick={onLeftArrowClick} icon={<CaretLeft className="w-full h-full" />} />
                <Arrow
                    onClick={onRightArrowClick}
                    icon={<CaretRight className="w-full h-full" />}
                />
                <p className="truncate">
                    {' '}
                    {breadcrumbs.length > 0 && breadcrumbs[breadcrumbs.length - 1].label}
                </p>
            </div>

            <div
                data-testid="tiled-header"
                onClick={onHomeClick || (() => {})}
                className="group flex items-center gap-4 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hover:cursor-pointer"
            >
                <img
                    src={imageUrl}
                    className="h-7 w-auto group-hover:opacity-70"
                    alt="Tiled"
                    data-tooltip-id={logoTooltipId}
                    data-tooltip-content={displayedSecondaryTitle}
                />
                {title && (
                    <h2 className="text-sky-900 dark:text-white font-semibold text-lg">{title}</h2>
                )}
                {displayedSecondaryTitle && (
                    <Tooltip
                        id={logoTooltipId}
                        place="bottom"
                        style={{ fontSize: '12px', zIndex: 20 }}
                    />
                )}
            </div>
            <div className="absolute top-0 right-0 mr-3 mt-3 h-10 items-center aspect-square  flex gap-2">
                {showSearchBar && (
                    <TiledSearchBar
                        handleSearchIdClick={handleSearchId}
                        handleSearchMetadataClick={handleSearchMetadata}
                        handleSearchSpecClick={handleSearchSpec}
                    />
                )}
                {showExpandButton && (
                    <div
                        className="h-6 aspect-square text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:cursor-pointer"
                        onClick={handleExpandClick}
                    >
                        {isExpanded ? (
                            <ArrowsIn className="w-full h-full" />
                        ) : (
                            <ArrowsOut className="w-full h-full" />
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
