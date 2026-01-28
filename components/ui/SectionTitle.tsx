'use client';

import { Box, Typography, Button } from '@mui/material';
import { ArrowOutward } from '@mui/icons-material';

interface SectionTitleProps {
    title: string;
    subtitle?: string;
    viewAllLink?: string;
    align?: 'left' | 'center';
}

export default function SectionTitle({
    title,
    subtitle,
    viewAllLink,
    align = 'left',
}: SectionTitleProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: align === 'center' ? 'column' : { xs: 'column', sm: 'row' },
                justifyContent: align === 'center' ? 'center' : 'space-between',
                alignItems: align === 'center' ? 'center' : { xs: 'flex-start', sm: 'center' },
                mb: 4,
                gap: 2,
            }}
        >
            <Box sx={{ textAlign: align }}>
                <Typography
                    variant="h2"
                    sx={{
                        color: 'primary.dark',
                        fontSize: { xs: '1.375rem', md: '1.75rem' },
                        fontWeight: 700,
                        lineHeight: 1.3,
                        mb: subtitle ? 1 : 0,
                    }}
                >
                    {title}
                </Typography>
                {subtitle && (
                    <Typography
                        variant="body1"
                        sx={{
                            color: 'text.secondary',
                            fontSize: '0.9rem',
                        }}
                    >
                        {subtitle}
                    </Typography>
                )}
            </Box>
            {viewAllLink && (
                <Button
                    href={viewAllLink}
                    variant="outlined"
                    endIcon={<ArrowOutward sx={{ fontSize: 16 }} />}
                    sx={{
                        color: 'text.primary',
                        borderColor: 'divider',
                        borderRadius: 2,
                        px: 2,
                        py: 0.75,
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        textTransform: 'none',
                        whiteSpace: 'nowrap',
                        '&:hover': {
                            borderColor: 'primary.main',
                            bgcolor: 'primary.light',
                            color: 'primary.main',
                        },
                    }}
                >
                    View All
                </Button>
            )}
        </Box>
    );
}
