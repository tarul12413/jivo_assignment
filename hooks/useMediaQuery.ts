import { useState, useEffect } from 'react';
import { isClient } from '@/utils';

type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const breakpoints: Record<Breakpoint, number> = {
    xs: 0,
    sm: 600,
    md: 900,
    lg: 1200,
    xl: 1536,
};

export function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(false);

    useEffect(() => {
        if (!isClient()) return;

        const mediaQuery = window.matchMedia(query);
        setMatches(mediaQuery.matches);

        const handler = (event: MediaQueryListEvent) => {
            setMatches(event.matches);
        };

        mediaQuery.addEventListener('change', handler);
        return () => mediaQuery.removeEventListener('change', handler);
    }, [query]);

    return matches;
}

export function useIsMobile(): boolean {
    return useMediaQuery(`(max-width: ${breakpoints.md - 1}px)`);
}

export function useIsDesktop(): boolean {
    return useMediaQuery(`(min-width: ${breakpoints.md}px)`);
}

export function useBreakpoint(): Breakpoint {
    const isXl = useMediaQuery(`(min-width: ${breakpoints.xl}px)`);
    const isLg = useMediaQuery(`(min-width: ${breakpoints.lg}px)`);
    const isMd = useMediaQuery(`(min-width: ${breakpoints.md}px)`);
    const isSm = useMediaQuery(`(min-width: ${breakpoints.sm}px)`);

    if (isXl) return 'xl';
    if (isLg) return 'lg';
    if (isMd) return 'md';
    if (isSm) return 'sm';
    return 'xs';
}
