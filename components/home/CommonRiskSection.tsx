'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import { ViewAllButton } from '@/components/ui';
import { ArrowForward } from '@mui/icons-material';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';

const riskAreas = [
    {
        title: 'Allergy',
        description: 'Allergies occur when your immune system reacts to a foreign substance — such as pollen, bee venom or pet dander.',
        image: '/allergy.jpg',
    },
    {
        title: 'STD',
        description: 'Sexually transmitted infections (STIs), also known as STDs, are those infections that spread from one person to another through sexual contact.',
        image: '/std.jpg',
    },
    {
        title: 'Acidity',
        description: 'Acid reflux is a common condition that features a burning pain, known as heartburn, in the lower chest area.',
        image: '/acidity.jpg',
    },
    {
        title: 'Obesity',
        description: "Obesity is a complex disease involving an excessive amount of body fat. Obesity isn't just a cosmetic concern.",
        image: '/obesity.jpg',
    },
    {
        title: 'Fever',
        description: 'A fever is a temporary increase in your body temperature, often due to an illness. Having a fever is a sign that something is going on in your body.',
        image: '/Fever.jpg',
    },
    {
        title: 'Diabetes',
        description: 'Diabetes is a chronic (long-lasting) health condition that affects how your body turns food into energy.',
        image: '/Diabeties.png',
    },
];

interface RiskCardProps {
    title: string;
    description: string;
    image: string;
}

function RiskCard({ title, description, image }: RiskCardProps) {
    return (
        <Box
            sx={{
                borderRadius: '15px',
                overflow: 'hidden',
                position: 'relative',
                height: '390px',
                width: '340px',
                minWidth: '340px',
                cursor: 'pointer',
                group: 'true',
                '&:hover .risk-overlay': {
                    height: '286px',
                    background: 'linear-gradient(180deg, rgba(0, 50, 54, 0.05) 0%, rgba(0, 50, 54, 0.469866) 39.42%, rgba(0, 50, 54, 0.7625) 53.85%, #003236 100%)',
                },
                '&:hover .risk-desc': {
                    opacity: 1,
                    height: 'auto',
                    mt: 1,
                },
                '&:hover .risk-title': {
                    transform: 'translateY(-10px)',
                },
            }}
        >

            <Box sx={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                <Box
                    sx={{
                        width: '100%',
                        height: '100%',
                        bgcolor: '#ccc',
                    }}
                >
                    <Image
                        src={image}
                        alt={title}
                        fill
                        style={{ objectFit: 'cover' }}
                    />
                </Box>
            </Box>


            <Box
                className="risk-overlay"
                sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '340px',
                    height: '169px',
                    background: 'linear-gradient(180deg, rgba(0, 50, 54, 0.05) 0%, rgba(0, 50, 54, 0.7625) 53.85%, #003236 100%)',
                    zIndex: 1,
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: 3,
                    borderBottomLeftRadius: '15px',
                    borderBottomRightRadius: '15px',
                }}
            >

                <Typography
                    className="risk-title"
                    variant="h6"
                    sx={{
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '1.25rem',
                        mb: 1,
                        textAlign: 'center',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        zIndex: 2,
                    }}
                >
                    {title}
                </Typography>


                <Typography
                    className="risk-desc"
                    variant="body2"
                    sx={{
                        color: 'rgba(255,255,255,0.9)',
                        fontSize: '0.875rem',
                        mb: 2,
                        textAlign: 'center',
                        opacity: 0,
                        height: 0,
                        overflow: 'hidden',
                        transition: 'all 0.3s ease',
                        lineHeight: 1.4,
                    }}
                >
                    {description}
                </Typography>


                <Button
                    variant="contained"
                    endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                    sx={{
                        bgcolor: 'white',
                        color: '#003236',
                        textTransform: 'none',
                        fontWeight: 600,
                        borderRadius: '5px',
                        py: 1,
                        width: '100%',
                        fontSize: '0.875rem',
                        '&:hover': {
                            bgcolor: '#f0f0f0',
                        },
                    }}
                >
                    View Tests
                </Button>
            </Box>
        </Box>
    );
}

export default function CommonRiskSection() {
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
            const scrollAmount = 390;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <Box component="section" sx={{ py: 6, bgcolor: 'rgba(30, 130, 129, 0.1)' }}>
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
                            Common Risk Area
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


                <Box sx={{ position: 'relative', mx: { xs: -2, md: '-50px' } }}>

                    {showLeftArrow && (
                        <Box
                            component="button"
                            onClick={() => scroll('left')}
                            sx={{
                                position: 'absolute',
                                left: { xs: 10, md: 50 },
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
                                ml: 1,
                                '&:hover': { bgcolor: '#f5f5f5', transform: 'translateY(-50%) scale(1.05)' },
                            }}
                        >
                            <ArrowForward sx={{ transform: 'rotate(180deg)', color: '#003236' }} />
                        </Box>
                    )}

                    <Box
                        ref={scrollContainerRef}
                        sx={{
                            display: 'flex',
                            gap: '50px',
                            overflowX: 'auto',
                            pb: 2,
                            scrollBehavior: 'smooth',
                            '&::-webkit-scrollbar': { display: 'none' },
                            scrollbarWidth: 'none',
                            pl: { xs: 2.5, md: '50px' },
                            pr: { xs: 2.5, md: '50px' },
                        }}
                    >
                        {riskAreas.map((area, index) => (
                            <Box key={index} sx={{ flex: '0 0 auto' }}>
                                <RiskCard {...area} />
                            </Box>
                        ))}
                    </Box>


                    {showRightArrow && (
                        <Box
                            component="button"
                            onClick={() => scroll('right')}
                            sx={{
                                position: 'absolute',
                                right: { xs: 10, md: 50 },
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
