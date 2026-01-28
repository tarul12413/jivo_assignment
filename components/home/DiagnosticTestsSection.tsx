'use client';

import { Box, Container, Typography } from '@mui/material';
import Image from 'next/image';
import { ViewAllButton } from '@/components/ui';
import { useRef, useState } from 'react';

const diagnosticTests = [
    { title: 'Covid 19', image: '/covid.png' },
    { title: 'Pregnancy', image: '/pregnancy.png' },
    { title: 'Diabetes', image: '/Diabeties.png' },
    { title: 'Vitamin', image: '/vitamin.png' },
    { title: 'Blood', image: '/blood.png' },
    { title: 'Liver', image: '/blood.png' },
    { title: 'Heart', image: '/blood.png' },
    { title: 'Kidney', image: '/vitamin.png' },
    { title: 'Thyroid', image: '/covid.png' },
    { title: 'Full Body', image: '/Diabeties.png' },
    { title: 'Cancer', image: '/covid.png' },
    { title: 'Fever', image: '/pregnancy.png' },
    { title: 'Bone Health', image: '/vitamin.png' },
    { title: 'Screening', image: '/blood.png' },
];

export default function DiagnosticTestsSection() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!scrollRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !scrollRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 2;
        scrollRef.current.scrollLeft = scrollLeft - walk;
    };

    return (
        <Box component="section" sx={{ py: { xs: 5, md: 7 }, bgcolor: 'white', overflow: 'hidden' }}>
            <Container maxWidth={false}>
                <Box
                    sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexDirection: { xs: 'column', md: 'row' },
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
                            Advanced Diagnostic Tests for Your Body's Vital Organs
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: '1rem',
                                color: 'text.secondary',
                                fontWeight: 400,
                            }}
                        >
                            Explore our comprehensive range of diagnostic tests tailored for vital body organs.
                        </Typography>
                    </Box>
                    <ViewAllButton />
                </Box>

                <Box
                    ref={scrollRef}
                    onMouseDown={handleMouseDown}
                    onMouseLeave={handleMouseLeave}
                    onMouseUp={handleMouseUp}
                    onMouseMove={handleMouseMove}
                    sx={{
                        display: 'flex',
                        gap: 3,
                        overflowX: 'auto',
                        pb: 2,
                        // Right bleed effect styling
                        mr: { xs: -2, md: -3 }, // Extends past container padding on right
                        pr: { xs: 2, md: 3 },   // Adds padding on right so last item isn't flush with edge
                        pl: 1, // Small left padding to prevent shadow clipping on first item

                        cursor: isDragging ? 'grabbing' : 'grab',
                        scrollBehavior: isDragging ? 'auto' : 'smooth',
                        '&::-webkit-scrollbar': { display: 'none' },
                        scrollbarWidth: 'none',
                        userSelect: 'none',
                    }}
                >
                    {diagnosticTests.map((test, index) => (
                        <Box
                            key={index}
                            sx={{
                                flex: '0 0 auto',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                gap: 2,
                                cursor: isDragging ? 'grabbing' : 'pointer',
                                pointerEvents: isDragging ? 'none' : 'auto',
                            }}
                        >
                            <Box
                                sx={{
                                    width: '170px',
                                    height: '170px',
                                    bgcolor: '#D0E5E5',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    transition: 'transform 0.2s ease',
                                    '&:hover': {
                                        transform: 'translateY(-5px)',
                                        bgcolor: '#C2DFDF',
                                    },
                                }}
                            >
                                <Box
                                    sx={{
                                        width: '100px',
                                        height: '100px',
                                        position: 'relative'
                                    }}
                                >
                                    <Image
                                        src={test.image}
                                        alt={test.title}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                    />
                                </Box>
                            </Box>
                            <Typography
                                sx={{
                                    fontSize: '1.1rem',
                                    fontWeight: 600,
                                    color: '#1a1a1a',
                                    textAlign: 'center',
                                }}
                            >
                                {test.title}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}
