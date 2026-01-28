'use client';

import { Box, Container, Typography, Chip } from '@mui/material';
import { PackageCard, ViewAllButton } from '@/components/ui';
import { ArrowForward } from '@mui/icons-material';
import { useRef, useState, useEffect } from 'react';
import styles from '@/styles/common.module.css';

const categories = [
    'All',
    'Pregnancy',
    'Wellness',
    'PCOS/PCOD',
    'Sexual Health',
    'Menstrual Health',
    'Cancer',
    'Infertility',
];

const allPackages = [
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
        category: 'Wellness',
    },
    {
        title: 'Complete Pregnancy Care Package (Trimester 1)',
        testSummary: 'CBC, Blood Group, TSH, Rubella IgG, HIV, HBsAg, VDRL, Urine Routine...',
        moreTestsCount: 12,
        fastingHours: '8-10 Hours',
        totalTests: 45,
        reportTime: '24 Hours',
        price: 2500,
        originalPrice: 4000,
        annualPlanPrice: 2200,
        category: 'Pregnancy',
    },
    {
        title: 'PCOS / PCOD Advanced Screening Profile',
        testSummary: 'FSH, LH, Prolactin, Testosterone Total, Insulin Fasting, TSH, HbA1c...',
        moreTestsCount: 15,
        fastingHours: '10-12 Hours',
        totalTests: 35,
        reportTime: '36 Hours',
        price: 1800,
        originalPrice: 3500,
        annualPlanPrice: 1600,
        category: 'PCOS/PCOD',
    },
    {
        title: 'Comprehensive Sexual Health Screening (Male/Female)',
        testSummary: 'HIV 1&2, VDRL, HBsAg, HCV, Chlamydia, Herpes (HSV) 1&2 IgG/IgM...',
        moreTestsCount: 8,
        fastingHours: 'Not Required',
        totalTests: 12,
        reportTime: '48 Hours',
        price: 3200,
        originalPrice: 5500,
        annualPlanPrice: 2900,
        category: 'Sexual Health',
    },
    {
        title: 'Women Wellness & Cancer Screening (Above 40)',
        testSummary: 'Mammography, Pap Smear, CA-125, CBC, TSH, Lipid Profile, Kidney Function...',
        moreTestsCount: 25,
        fastingHours: '12 Hours',
        totalTests: 60,
        reportTime: '3-4 Days',
        price: 4999,
        originalPrice: 8500,
        annualPlanPrice: 4500,
        category: 'Cancer',
    },
    {
        title: 'Couple Infertility Workup',
        testSummary: 'Semen Analysis, AMH, FSH, LH, TSH, Prolactin, Estradiol, Testosterone...',
        moreTestsCount: 10,
        fastingHours: '10-12 Hours',
        totalTests: 28,
        reportTime: '48 Hours',
        price: 3800,
        originalPrice: 6000,
        annualPlanPrice: 3500,
        category: 'Infertility',
    },
    {
        title: 'Basic Menstrual Health Check',
        testSummary: 'CBC, TSH, Prolactin, Iron Studies, Vitamin B12, Vitamin D...',
        moreTestsCount: 18,
        fastingHours: '10 Hours',
        totalTests: 30,
        reportTime: '24 Hours',
        price: 1299,
        originalPrice: 2500,
        annualPlanPrice: 1100,
        category: 'Menstrual Health',
    },
];

export default function AllHealthPackagesSection() {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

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

    const filteredPackages = activeCategory === 'All'
        ? allPackages
        : allPackages.filter(pkg => pkg.category === activeCategory);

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
        <Box component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: 'white' }}>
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
                                color: 'primary.dark',
                                mb: 1,
                            }}
                        >
                            All Health Packages
                        </Typography>
                        <Typography sx={{ fontSize: '1rem', color: 'text.secondary', fontWeight: 400 }}>
                            India's First She-Centric Diagnostic Platform
                        </Typography>
                    </Box>
                    <ViewAllButton />
                </Box>

                <Box className={styles.hideScrollbar} sx={{ display: 'flex', gap: 1.5, overflowX: 'auto', mb: 4, pb: 1 }}>
                    {categories.map((category) => (
                        <Chip
                            key={category}
                            label={category}
                            onClick={() => setActiveCategory(category)}
                            sx={{
                                bgcolor: activeCategory === category ? 'primary.dark' : 'white',
                                color: activeCategory === category ? 'white' : 'primary.dark',
                                borderRadius: '50px',
                                border: '1px solid',
                                borderColor: 'primary.dark',
                                fontWeight: 500,
                                fontSize: '0.95rem',
                                height: 40,
                                px: 1.5,
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                                '&:hover': {
                                    bgcolor: activeCategory === category ? 'primary.main' : 'rgba(0, 50, 54, 0.05)',
                                },
                            }}
                        />
                    ))}
                </Box>

                <Box sx={{ position: 'relative', mx: { xs: -2, md: '-50px' } }}>
                    {showLeftArrow && (
                        <Box
                            component="button"
                            onClick={() => scroll('left')}
                            className={styles.carouselButton}
                            sx={{
                                position: 'absolute',
                                left: { xs: 10, md: 50 },
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 2,
                                ml: 1,
                            }}
                        >
                            <ArrowForward sx={{ transform: 'rotate(180deg)', color: 'primary.dark' }} />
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
                        {filteredPackages.map((pkg, index) => (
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
                            component="button"
                            onClick={() => scroll('right')}
                            className={styles.carouselButton}
                            sx={{
                                position: 'absolute',
                                right: 0,
                                top: '50%',
                                transform: 'translateY(-50%)',
                                zIndex: 2,
                                mr: 1,
                            }}
                        >
                            <ArrowForward sx={{ color: 'primary.dark' }} />
                        </Box>
                    )}
                </Box>
            </Container>
        </Box>
    );
}
