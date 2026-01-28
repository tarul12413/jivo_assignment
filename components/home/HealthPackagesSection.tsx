'use client';

import { Box, Container, Typography } from '@mui/material';
import { PackageCard, ViewAllButton } from '@/components/ui';
import { useRef, useState, useEffect } from 'react';
import { ArrowForward } from '@mui/icons-material';

interface HealthPackagesSectionProps {
    title?: string;
    subtitle?: string;
    bgcolor?: string;
}

const healthPackages = [
    {
        title: 'Fit India Full Body Checkup With Vitamin Screening with Free Heart Test (HsCRP)',
        testSummary: 'Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count...',
        moreTestsCount: 88,
        fastingHours: '12 Hours',
        totalTests: 93,
        reportTime: '24 Hours',
        price: 1050,
        originalPrice: 7600,
        annualPlanPrice: 950,
    },
    {
        title: 'Fit India Full Body Checkup With Vitamin Screening with Free Heart Test (HsCRP)',
        testSummary: 'Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count...',
        moreTestsCount: 88,
        fastingHours: '12 Hours',
        totalTests: 93,
        reportTime: '24 Hours',
        price: 1050,
        originalPrice: 7600,
        annualPlanPrice: 950,
    },
    {
        title: 'Fit India Full Body Checkup With Vitamin Screening with Free Heart Test (HsCRP)',
        testSummary: 'Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count...',
        moreTestsCount: 88,
        fastingHours: '12 Hours',
        totalTests: 93,
        reportTime: '24 Hours',
        price: 1050,
        originalPrice: 7600,
        annualPlanPrice: 950,
    },
    {
        title: 'Fit India Full Body Checkup With Vitamin Screening with Free Heart Test (HsCRP)',
        testSummary: 'Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count...',
        moreTestsCount: 88,
        fastingHours: '12 Hours',
        totalTests: 93,
        reportTime: '24 Hours',
        price: 1050,
        originalPrice: 7600,
        annualPlanPrice: 950,
    },
    {
        title: 'Fit India Full Body Checkup With Vitamin Screening with Free Heart Test (HsCRP)',
        testSummary: 'Random Blood Sugar, Liver Function Test, Urine Routine & Microscopy Extended, Complete Blood Count...',
        moreTestsCount: 88,
        fastingHours: '12 Hours',
        totalTests: 93,
        reportTime: '24 Hours',
        price: 1050,
        originalPrice: 7600,
        annualPlanPrice: 950,
    },
];

export default function HealthPackagesSection({
    title = 'Top Booked Health Checkup Packages',
    subtitle = 'Chosen by Doctors, Trusted by Patients',
    bgcolor = 'background.default',
}: HealthPackagesSectionProps) {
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
            const scrollAmount = 580;
            scrollContainerRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <Box
            component="section"
            sx={{
                bgcolor: bgcolor,
                py: { xs: 5, md: 7 },
            }}
        >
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
                            {title}
                        </Typography>
                        {subtitle && (
                            <Typography
                                sx={{
                                    fontSize: '1rem',
                                    color: 'text.secondary',
                                    fontWeight: 400,
                                }}
                            >
                                {subtitle}
                            </Typography>
                        )}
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
                            sx={{
                                position: 'absolute',
                                left: { xs: 10, md: 50 },
                                top: '50%',
                                transform: 'translateY(-50%) translateX(-50%)',
                                zIndex: 2,
                                display: { xs: 'none', md: 'flex' },
                            }}
                        >
                            <Box
                                component="button"
                                onClick={() => scroll('left')}
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '50%',
                                    bgcolor: 'white',
                                    border: '1px solid #E0E0E0',
                                    boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    '&:hover': {
                                        bgcolor: '#f5f5f5',
                                        transform: 'scale(1.05)',
                                    },
                                }}
                            >
                                <ArrowForward sx={{ transform: 'rotate(180deg)', color: '#003236' }} />
                            </Box>
                        </Box>
                    )}

                    <Box
                        ref={scrollContainerRef}
                        id="health-packages-scroll"
                        sx={{
                            display: 'flex',
                            gap: 3,
                            overflowX: 'auto',
                            pb: 3,
                            scrollBehavior: 'smooth',
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                            scrollbarWidth: 'none',
                            pl: { xs: 2.5, md: '50px' },
                            pr: { xs: 2.5, md: '50px' },
                        }}
                    >
                        {healthPackages.map((pkg, index) => (
                            <Box
                                key={index}
                                sx={{
                                    minWidth: '555px',
                                    maxWidth: '555px',
                                    height: '500px',
                                    flex: '0 0 auto',
                                }}
                            >
                                <PackageCard {...pkg} />
                            </Box>
                        ))}
                    </Box>

                    {showRightArrow && (
                        <Box
                            sx={{
                                position: 'absolute',
                                right: 0,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 2,
                                display: { xs: 'none', md: 'flex' },
                            }}
                        >
                            <Box
                                component="button"
                                onClick={() => scroll('right')}
                                sx={{
                                    width: 48,
                                    height: 48,
                                    borderRadius: '50%',
                                    bgcolor: 'white',
                                    border: '1px solid #E0E0E0',
                                    boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    transition: 'all 0.2s',
                                    mr: 1,
                                    '&:hover': {
                                        bgcolor: '#f5f5f5',
                                        transform: 'scale(1.05)',
                                    },
                                }}
                            >
                                <ArrowForward sx={{ color: '#003236' }} />
                            </Box>
                        </Box>
                    )}
                </Box>
            </Container>
        </Box>
    );
}
