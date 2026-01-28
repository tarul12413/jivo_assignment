'use client';

import { Box, Typography, Button, InputBase, Divider } from '@mui/material';
import { Search } from '@mui/icons-material';
import Image from 'next/image';

interface HeroSearchProps {
    activeTab?: string;
}

const tabTitles: Record<string, string> = {
    'consult': 'Doctor Consultation',
    'lab-test': 'Lab Test Appointment',
    'medicines': 'Medicine Order',
    'ambulance': 'Ambulance Booking',
    'insurance': 'Health Insurance Plan',
};

export default function HeroSearch({ activeTab = 'lab-test' }: HeroSearchProps) {
    const dynamicTitle = tabTitles[activeTab] || 'Lab Test Appointment';

    return (
        <Box sx={{ width: '100%', mt: 4 }}>
            {/* Single Text Block - Full Width container */}
            <Typography
                variant="h1"
                sx={{
                    fontSize: '40px',
                    lineHeight: '60px',
                    fontWeight: 700,
                    color: 'white',
                    mb: 4,
                    width: '100%',
                }}
            >
                Book your next<br />
                {dynamicTitle}
            </Typography>

            <Typography
                variant="body1"
                sx={{
                    color: 'rgba(255,255,255,0.9)',
                    fontSize: '1rem',
                    mb: 4,
                    maxWidth: '100%',
                }}
            >
                Search top-rated diagnostic labs across India, book instantly, and get your tests done with trusted health professionals.
            </Typography>

            {/* Search Bar Container */}
            <Box
                id="hero-search-bar"
                sx={{
                    bgcolor: 'white',
                    p: 1,
                    borderRadius: '12px',
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    alignItems: 'center',
                    boxShadow: '0px 8px 30px rgba(0,0,0,0.2)',
                    height: { md: '80px' },
                    position: 'relative',
                    width: '90%', // Kept as 90% from previous request
                }}
            >
                {/* Exclamation Image - Positioned further right as requested */}
                <Box
                    sx={{
                        position: 'absolute',
                        right: '-50px', // Shifted more right (was -25px)
                        top: '-35px',
                        zIndex: 10,
                        width: '70px',
                        height: '70px',
                    }}
                >
                    <Image
                        src="/searchbar-exclamtion.png"
                        alt="Check"
                        width={70}
                        height={70}
                        style={{ objectFit: 'contain' }}
                    />
                </Box>

                {/* Location Section */}
                <Box sx={{ flex: '0 0 30%', px: 3, width: '100%' }}>
                    <Typography variant="caption" display="block" sx={{ color: '#999', fontSize: '0.75rem', mb: 0.5 }}>
                        Search Location
                    </Typography>
                    <InputBase
                        value="Gurgaon, Haryana"
                        fullWidth
                        sx={{ fontWeight: 700, color: '#003236', fontSize: '1.1rem' }}
                    />
                </Box>

                <Divider orientation="vertical" flexItem sx={{ display: { xs: 'none', md: 'block' }, my: 2 }} />
                <Divider orientation="horizontal" flexItem sx={{ display: { xs: 'block', md: 'none' }, width: '100%', my: 1 }} />

                {/* Search Inputs Section */}
                <Box sx={{ flex: 1, px: 3, width: '100%' }}>
                    <Typography variant="caption" display="block" sx={{ color: '#999', fontSize: '0.75rem', mb: 0.5 }}>
                        Find your Packages/ Tests/ Scans
                    </Typography>
                    <InputBase
                        placeholder="Diabetes Test, Full Body Checkup"
                        fullWidth
                        sx={{
                            fontWeight: 700,
                            color: '#003236',
                            fontSize: '1.1rem',
                            '& input::placeholder': {
                                color: '#1a1a1a',
                                opacity: 1
                            }
                        }}
                    />
                </Box>

                {/* Search Button */}
                <Button
                    variant="contained"
                    sx={{
                        minWidth: '64px',
                        width: '64px',
                        height: '64px',
                        borderRadius: '12px',
                        bgcolor: '#003236',
                        color: 'white',
                        boxShadow: 'none',
                        '&:hover': {
                            bgcolor: '#004d52',
                        },
                        mr: 0.5,
                    }}
                >
                    <Search sx={{ fontSize: 32 }} />
                </Button>
            </Box>
        </Box>
    );
}
