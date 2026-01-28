'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import Link from 'next/link';
import { ArrowBack } from '@mui/icons-material';

interface ComingSoonProps {
    title: string;
    description?: string;
}

export default function ComingSoon({
    title,
    description = "We are working hard to bring this feature to you. Please check back later!"
}: ComingSoonProps) {
    return (
        <Box
            sx={{
                minHeight: '80vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(180deg, #F0F8F8 0%, #FFFFFF 100%)',
                pt: 12, // Account for fixed header
                pb: 8
            }}
        >
            <Container maxWidth="md" sx={{ textAlign: 'center' }}>
                <Box
                    sx={{
                        mb: 4,
                        display: 'inline-flex',
                        p: 3,
                        borderRadius: '50%',
                        bgcolor: 'rgba(30, 130, 129, 0.1)'
                    }}
                >
                    <Box
                        sx={{
                            width: 60,
                            height: 60,
                            bgcolor: '#1E8281',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '2rem',
                            fontWeight: 'bold'
                        }}
                    >
                        🚀
                    </Box>
                </Box>

                <Typography variant="h2" sx={{ fontWeight: 700, color: '#003236', mb: 2 }}>
                    {title}
                </Typography>

                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 600,
                        color: '#1E8281',
                        mb: 3,
                        fontSize: { xs: '1.5rem', md: '2rem' }
                    }}
                >
                    Coming Soon
                </Typography>

                <Typography variant="body1" color="text.secondary" sx={{ mb: 6, fontSize: '1.1rem', maxWidth: 600, mx: 'auto' }}>
                    {description}
                </Typography>

                <Link href="/" passHref style={{ textDecoration: 'none' }}>
                    <Button
                        variant="contained"
                        startIcon={<ArrowBack />}
                        sx={{
                            bgcolor: '#003236',
                            color: 'white',
                            px: 4,
                            py: 1.5,
                            borderRadius: '50px',
                            '&:hover': {
                                bgcolor: '#074848'
                            }
                        }}
                    >
                        Back to Home
                    </Button>
                </Link>
            </Container>
        </Box>
    );
}
