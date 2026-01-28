export type Maybe<T> = T | null | undefined;

export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string;
    error?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}

export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface ImageAsset {
    src: string;
    alt: string;
    width?: number;
    height?: number;
}

export type Breakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type Status = 'idle' | 'loading' | 'success' | 'error';
