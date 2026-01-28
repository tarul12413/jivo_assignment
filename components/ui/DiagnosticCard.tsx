'use client';

import { Box, Typography } from '@mui/material';
import { ReactNode } from 'react';

interface DiagnosticCardProps {
    icon: ReactNode;
    label: string;
    onClick?: () => void;
}

export default function DiagnosticCard({
    icon,
    label,
    onClick,
}: DiagnosticCardProps) {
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
                    width: { xs: 80, sm: 90, md: 100 },
                    height: { xs: 80, sm: 90, md: 100 },
                    borderRadius: 3,
                    bgcolor: '#E8F5F4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                        boxShadow: '0 4px 16px rgba(0, 128, 128, 0.15)',
                    },
                }}
            >
                <Box sx={{ fontSize: { xs: 36, md: 44 } }}>
                    {icon}
                </Box>
            </Box>

            <Typography
                sx={{
                    color: 'primary.dark',
                    fontWeight: 500,
                    fontSize: { xs: '0.8rem', md: '0.875rem' },
                    textAlign: 'center',
                    maxWidth: 100,
                }}
            >
                {label}
            </Typography>
        </Box>
    );
}
