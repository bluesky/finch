import { default as React } from '../../../../../node_modules/react';
import { XYChartTheme } from '@visx/xychart';
import { GlyphProps } from '@visx/xychart/lib/types';
import { AnimationTrajectory } from '@visx/react-spring/lib/types';
import { curveLinear, curveStep, curveCardinal } from '@visx/curve';
import { RenderTooltipGlyphProps } from '@visx/xychart/lib/components/Tooltip';
import { default as getAnimatedOrUnanimatedComponents } from './getAnimatedOrUnanimatedComponents';
type DataPoint = Record<string, number>;
type Accessor = (d: DataPoint, index?: number) => number | string;
type SimpleScaleConfig = {
    type: 'band' | 'linear';
    paddingInner?: number;
};
type CustomDomaineScaleConfig = {
    type: 'band' | 'linear';
    domain: [number, number];
    paddingInner?: number;
};
type ProvidedProps = {
    accessors: {
        x: Record<string, Accessor>;
        y: Record<string, Accessor>;
    };
    animationTrajectory?: AnimationTrajectory;
    annotationDataKey: string | null;
    annotationDatum?: DataPoint;
    annotationLabelPosition: {
        dx: number;
        dy: number;
    };
    annotationType?: 'line' | 'circle';
    colorAccessorFactory: (key: string) => (d: DataPoint) => string | null;
    config: {
        x: SimpleScaleConfig | CustomDomaineScaleConfig;
        y: SimpleScaleConfig;
    };
    curve: typeof curveLinear | typeof curveCardinal | typeof curveStep;
    data: DataPoint[];
    editAnnotationLabelPosition: boolean;
    numTicks: number;
    setAnnotationDataIndex: (index: number) => void;
    setAnnotationDataKey: (key: string | null) => void;
    setAnnotationLabelPosition: (position: {
        dx: number;
        dy: number;
    }) => void;
    renderAreaSeries: boolean;
    renderAreaStack: boolean;
    renderBarGroup: boolean;
    renderBarSeries: boolean;
    renderBarStack: boolean;
    renderGlyph: React.FC<GlyphProps<DataPoint>>;
    renderGlyphSeries: boolean;
    enableTooltipGlyph: boolean;
    renderTooltipGlyph: React.FC<RenderTooltipGlyphProps<DataPoint>>;
    renderHorizontally: boolean;
    renderLineSeries: boolean;
    sharedTooltip: boolean;
    showGridColumns: boolean;
    showGridRows: boolean;
    showHorizontalCrosshair: boolean;
    showTooltip: boolean;
    showVerticalCrosshair: boolean;
    snapTooltipToDatumX: boolean;
    snapTooltipToDatumY: boolean;
    stackOffset?: 'wiggle' | 'expand' | 'diverging' | 'silhouette';
    theme: XYChartTheme;
    xAxisOrientation: 'top' | 'bottom';
    yAxisOrientation: 'left' | 'right';
    xAxisLabel: string;
    dataKeys: string[];
} & ReturnType<typeof getAnimatedOrUnanimatedComponents>;
type PlotSettingsProps = {
    children: (props: ProvidedProps) => React.ReactNode;
    data: DataPoint[];
    dataKeys: string[];
    setSelectedDataKeys: React.Dispatch<React.SetStateAction<string[]>>;
    domain?: [number, number];
};
export default function PlotSettings({ children, data, dataKeys, setSelectedDataKeys, domain, }: PlotSettingsProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=PlotSettings.d.ts.map