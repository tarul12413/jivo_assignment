'use client';

import NextImage, { ImageProps as NextImageProps } from 'next/image';
import { useState, memo } from 'react';
import { Box, Skeleton } from '@mui/material';

interface OptimizedImageProps extends Omit<NextImageProps, 'onLoad'> {
    showSkeleton?: boolean;
}

/**
 * Optimized Image component with loading state
 * Wraps next/image with skeleton loading
 */
function OptimizedImageBase({
    src,
    alt,
    width,
    height,
    showSkeleton = true,
    style,
    ...props
}: OptimizedImageProps) {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <Box sx={{ position: 'relative', width, height }}>
            {showSkeleton && isLoading && (
                <Skeleton
                    variant="rounded"
                    width="100%"
                    height="100%"
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        bgcolor: 'rgba(30, 130, 129, 0.1)',
                    }}
                />
            )}
            <NextImage
                src={src}
                alt={alt}
                width={typeof width === 'number' ? width : undefined}
                height={typeof height === 'number' ? height : undefined}
                onLoad={() => setIsLoading(false)}
                style={{
                    opacity: isLoading ? 0 : 1,
                    transition: 'opacity 0.3s ease',
                    ...style,
                }}
                {...props}
            />
        </Box>
    );
}

export const OptimizedImage = memo(OptimizedImageBase);
OptimizedImage.displayName = 'OptimizedImage';
