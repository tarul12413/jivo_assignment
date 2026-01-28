'use client';

import { Box, Container } from '@mui/material';
import Image from 'next/image';
import { useState } from 'react';
import ServiceTabs from './ServiceTabs';
import HeroSearch from './HeroSearch';
import HeroBenefits from './HeroBenefits';

export default function HeroSection() {
    const [activeTab, setActiveTab] = useState('lab-test');

    return (
        <Box
            sx={{
                position: 'relative',
                overflow: 'hidden',
                minHeight: { xs: 'auto', md: 'calc(100vh - 72px)' },
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'transparent',
            }}
        >
            {/* Background Image Pattern - Overlay */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    opacity: 0.15,
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            >
                <Image
                    src="/051a9cfc69e537f4863a9803e1335c9647859172.png"
                    alt=""
                    fill
                    style={{ objectFit: 'cover' }}
                />
            </Box>

            <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', pt: 4 }}>
                {/* Top Service Cards */}
                <Box sx={{ mb: 6, width: '100%' }}>
                    <ServiceTabs activeTab={activeTab} onTabChange={setActiveTab} />
                </Box>

                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: { xs: 'center', lg: 'flex-start' },
                        flex: 1,
                        position: 'relative',
                        pb: 8,
                        width: '100%',
                    }}
                >
                    {/* Hand Image */}
                    <Box
                        sx={{
                            position: 'absolute',
                            right: '-337px',
                            top: '20px',
                            width: '450px',
                            height: '367px',
                            pointerEvents: 'none',
                            zIndex: 0,
                            display: { xs: 'none', lg: 'block' },
                            transform: 'rotate(-5deg)',
                        }}
                    >
                        <Image
                            src="/banner-hand-image.png"
                            alt="Pointing Hand"
                            fill
                            style={{
                                objectFit: 'contain',
                            }}
                        />
                    </Box>

                    {/* Main Content Area */}
                    <Box sx={{ position: 'relative', zIndex: 1, width: '100%' }}>
                        <HeroSearch activeTab={activeTab} />
                        <HeroBenefits />
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
