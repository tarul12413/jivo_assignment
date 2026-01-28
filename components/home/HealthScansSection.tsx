'use client';

import { Box, Container, Typography, Button, IconButton } from '@mui/material';
import { ViewAllButton } from '@/components/ui';
import { Add, ArrowForward } from '@mui/icons-material';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

const scans = [
    {
        title: 'Intolerance Test Pro',
        elements: 45,
        price: 1050,
        originalPrice: 7600,
        image: '/intorlence_test_report.png',
        bgColor: '#1E82811A',
        iconBg: '#FFFFFF',
    },
    {
        title: 'Micronutrient Analysis',
        elements: 45,
        price: 1050,
        originalPrice: 7600,
        image: '/micronutrient_test_report.png',
        bgColor: '#FF969633',
        iconBg: '#FFFFFF',
    },
    {
        title: 'Intolerance Test Pro',
        elements: 45,
        price: 1050,
        originalPrice: 7600,
        image: '/intorlence_test_report.png',
        bgColor: '#1E82811A',
        iconBg: '#FFFFFF',
    },
    {
        title: 'Micronutrient Analysis',
        elements: 45,
        price: 1050,
        originalPrice: 7600,
        image: '/micronutrient_test_report.png',
        bgColor: '#FF969633',
        iconBg: '#FFFFFF',
    },
];

interface ScanCardProps {
    title: string;
    elements: number;
    price: number;
    originalPrice: number;
    image: string;
    bgColor: string;
    iconBg: string;
}

function ScanCard({ title, elements, price, originalPrice, image, bgColor, iconBg }: ScanCardProps) {
    return (
        <Box
            sx={{
                bgcolor: bgColor,
                borderRadius: '16px',
                p: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                height: '320px',
                minWidth: '640px',
                maxWidth: '640px',
                position: 'relative',
            }}
        >
            <Box
                sx={{
                    width: 180,
                    height: 210,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                }}
            >
                <Image
                    src={image}
                    alt={title}
                    width={180}
                    height={210}
                    style={{ objectFit: 'contain' }}
                />
            </Box>

            <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 1, fontSize: '1.5rem' }}>
                    {title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3, fontSize: '1.1rem' }}>
                    Test includes <Box component="span" sx={{ fontWeight: 700, color: '#000' }}>{elements} elements</Box>
                </Typography>

                <Typography variant="body2" display="block" color="text.secondary" sx={{ fontSize: '1rem', mb: 0.5 }}>
                    Starting from price
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
                        <Typography variant="h4" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
                            ₹{price}
                        </Typography>
                        <Typography
                            variant="body1"
                            sx={{
                                textDecoration: 'line-through',
                                color: '#FF0000',
                                fontWeight: 500,
                                fontSize: '1.1rem'
                            }}
                        >
                            ₹{originalPrice}
                        </Typography>
                    </Box>

                    <Box
                        component="button"
                        sx={{
                            width: 48,
                            height: 48,
                            bgcolor: '#003236',
                            borderRadius: '8px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            border: 'none',
                            cursor: 'pointer',
                            '&:hover': {
                                bgcolor: '#004d52',
                            },
                        }}
                    >
                        <Add sx={{ fontSize: 28 }} />
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}

export default function HealthScansSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
        }
    };

    useEffect(() => {
        const container = scrollContainerRef.current;
        if (container) {
            container.addEventListener('scroll', checkScroll);
            checkScroll();
            window.addEventListener('resize', checkScroll);
        }
        return () => {
            if (container) {
                container.removeEventListener('scroll', checkScroll);
            }
            window.removeEventListener('resize', checkScroll);
        };
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollContainerRef.current) {
            const scrollAmount = 670;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <Box component="section" sx={{ py: 6, bgcolor: 'white' }}>
            <Container maxWidth={false}>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'flex-start' },
                        flexDirection: { xs: 'column', sm: 'row' },
                        mb: 4,
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography
                            variant="h2"
                            sx={{
                                fontSize: { xs: '1.5rem', md: '2rem' },
                                fontWeight: 700,
                                color: '#003236',
                                mb: 1,
                            }}
                        >
                            Health Scans & Imaging Tests
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '1rem',
                                color: 'text.secondary',
                                fontWeight: 400,
                            }}
                        >
                            India's First She-Centric Diagnostic Platform
                        </Typography>
                    </Box>
                    <ViewAllButton />
                </Box>

                <Box
                    sx={{
                        position: 'relative',
                        mx: { xs: -2, md: '-50px' },
                        px: 0,
                    }}
                >
                    {showLeftArrow && (
                        <Box
                            component="button"
                            onClick={() => scroll('left')}
                            sx={{
                                position: 'absolute',
                                left: { xs: 10, md: 50 },
                                top: '50%',
                                transform: 'translateY(-50%) translateX(-50%)',
                                zIndex: 2,
                                width: 48,
                                height: 48,
                                borderRadius: '50%',
                                bgcolor: 'white',
                                border: '1px solid #E0E0E0',
                                boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                                display: { xs: 'none', md: 'flex' },
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                '&:hover': { bgcolor: '#f5f5f5', transform: 'translateY(-50%) translateX(-50%) scale(1.05)' },
                            }}
                        >
                            <ArrowForward sx={{ transform: 'rotate(180deg)', color: '#003236' }} />
                        </Box>
                    )}

                    <Box
                        ref={scrollContainerRef}
                        sx={{
                            display: 'flex',
                            gap: 3,
                            overflowX: 'auto',
                            pb: 2,
                            scrollBehavior: 'smooth',
                            '&::-webkit-scrollbar': { display: 'none' },
                            scrollbarWidth: 'none',
                            pl: { xs: 2.5, md: '50px' },
                            pr: { xs: 2.5, md: '50px' },
                        }}
                    >
                        {scans.map((scan, index) => (
                            <Box key={index} sx={{ flex: '0 0 auto' }}>
                                <ScanCard {...scan} />
                            </Box>
                        ))}
                    </Box>

                    {showRightArrow && (
                        <Box
                            component="button"
                            onClick={() => scroll('right')}
                            sx={{
                                position: 'absolute',
                                right: 0,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 2,
                                width: 48,
                                height: 48,
                                borderRadius: '50%',
                                bgcolor: 'white',
                                border: '1px solid #E0E0E0',
                                boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                                display: { xs: 'none', md: 'flex' },
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                mr: 1,
                                '&:hover': { bgcolor: '#f5f5f5', transform: 'translateY(-50%) scale(1.05)' },
                            }}
                        >
                            <ArrowForward sx={{ color: '#003236' }} />
                        </Box>
                    )}
                </Box>
            </Container>
        </Box>
    );
}
