export type SettingOption = {
    value: string | boolean;
    label: string;
    disabled?: boolean;
};
export type SettingConfig = {
    type: 'radio' | 'checkbox';
    currentValue: string | boolean;
    options: SettingOption[];
};
interface PlotSettingsRowProps {
    title: string;
    setting?: SettingConfig;
    handleChange?: (value: string | boolean) => void;
    children?: React.ReactNode;
    className?: string;
}
export default function PlotSettingsRow({ title, setting, handleChange, children, className, }: PlotSettingsRowProps): import("react/jsx-runtime").JSX.Element;
export {};
//# sourceMappingURL=PlotSettingsRow.d.ts.map