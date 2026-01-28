'use client';

import { Box, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface CategoryCircleProps {
    icon: ReactNode;
    label: string;
    bgColor?: string;
    onClick?: () => void;
}

export default function CategoryCircle({
    icon,
    label,
    bgColor = 'primary.light',
    onClick,
}: CategoryCircleProps) {
    return (
        <Box
            onClick={onClick}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1.5,
                cursor: onClick ? 'pointer' : 'default',
                transition: 'transform 0.2s ease',
                '&:hover': onClick ? {
                    transform: 'translateY(-4px)',
                } : {},
            }}
        >
            <Box
                sx={{
                    width: { xs: 64, md: 80 },
                    height: { xs: 64, md: 80 },
                    borderRadius: '50%',
                    bgcolor: bgColor,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: { xs: 28, md: 36 },
                    color: 'primary.main',
                    boxShadow: '0px 4px 12px rgba(0, 123, 122, 0.15)',
                }}
            >
                {icon}
            </Box>
            <Typography
                variant="body2"
                sx={{
                    color: 'text.primary',
                    fontWeight: 500,
                    textAlign: 'center',
                    maxWidth: 100,
                }}
            >
                {label}
            </Typography>
        </Box>
    );
}
