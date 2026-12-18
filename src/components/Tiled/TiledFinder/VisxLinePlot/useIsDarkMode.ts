import { useEffect, useState } from 'react';

const isDarkNow = () =>
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

/**
 * Whether Tailwind's class-based dark mode is on (a `dark` class on `<html>`).
 *
 * Re-renders when that class is added or removed, so canvas/SVG colours that Tailwind classes
 * cannot reach (e.g. the visx chart theme) can follow the rest of the UI.
 */
export default function useIsDarkMode(): boolean {
    const [isDark, setIsDark] = useState(isDarkNow);

    useEffect(() => {
        const observer = new MutationObserver(() => setIsDark(isDarkNow()));
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });
        return () => observer.disconnect();
    }, []);

    return isDark;
}
