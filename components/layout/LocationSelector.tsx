'use client';

import { Box, Typography, Menu, MenuItem } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import Image from 'next/image';
import { useState, MouseEvent } from 'react';

const locations = [
    { city: 'Gurgaon', area: 'Sector-43, Gurgaon, Haryana' },
    { city: 'Delhi', area: 'Connaught Place, New Delhi' },
    { city: 'Mumbai', area: 'Andheri West, Mumbai' },
    { city: 'Bangalore', area: 'Koramangala, Bangalore' },
    { city: 'Hyderabad', area: 'Banjara Hills, Hyderabad' },
    { city: 'Chennai', area: 'T Nagar, Chennai' },
];

export default function LocationSelector() {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedLocation, setSelectedLocation] = useState(locations[0]);
    const open = Boolean(anchorEl);

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleSelect = (location: typeof locations[0]) => {
        setSelectedLocation(location);
        handleClose();
    };

    return (
        <>
            <Box
                onClick={handleClick}
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.5,
                    cursor: 'pointer',
                    px: 1.5,
                    py: 1,
                    borderRadius: 2,
                    '&:hover': {
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    },
                }}
            >
                {/* Location Icon with Circle Background */}
                <Box
                    sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        bgcolor: '#003236',
                        boxShadow: '1px 2px 8px 2px #FFFFFF1A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                    }}
                >
                    <Image
                        src="/location_icon.png"
                        alt="Location"
                        width={20}
                        height={20}
                        style={{ objectFit: 'contain' }}
                    />
                </Box>

                {/* Location Text */}
                <Box sx={{ textAlign: 'left' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Typography
                            sx={{
                                fontSize: '0.875rem',
                                color: 'white',
                                fontWeight: 500,
                            }}
                        >
                            Select Location
                        </Typography>
                        <KeyboardArrowDown
                            sx={{
                                fontSize: 18,
                                color: 'white',
                                transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                                transition: 'transform 0.2s ease',
                            }}
                        />
                    </Box>
                    <Typography
                        sx={{
                            fontSize: '0.75rem',
                            color: 'rgba(255, 255, 255, 0.7)',
                            fontWeight: 400,
                        }}
                    >
                        {selectedLocation.area}
                    </Typography>
                </Box>
            </Box>

            {/* Dropdown Menu */}
            <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                }}
                transformOrigin={{
                    vertical: 'top',
                    horizontal: 'left',
                }}
                sx={{
                    mt: 1,
                    '& .MuiPaper-root': {
                        borderRadius: 2,
                        minWidth: 280,
                        boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.15)',
                    },
                }}
            >
                {locations.map((location) => (
                    <MenuItem
                        key={location.city}
                        onClick={() => handleSelect(location)}
                        selected={selectedLocation.city === location.city}
                        sx={{
                            py: 1.5,
                            px: 2,
                            '&:hover': {
                                bgcolor: 'rgba(7, 72, 72, 0.08)',
                            },
                            '&.Mui-selected': {
                                bgcolor: 'rgba(7, 72, 72, 0.12)',
                                '&:hover': {
                                    bgcolor: 'rgba(7, 72, 72, 0.15)',
                                },
                            },
                        }}
                    >
                        <Box>
                            <Typography
                                sx={{
                                    fontSize: '0.875rem',
                                    fontWeight: 600,
                                    color: 'text.primary',
                                }}
                            >
                                {location.city}
                            </Typography>
                            <Typography
                                sx={{
                                    fontSize: '0.75rem',
                                    color: 'text.secondary',
                                }}
                            >
                                {location.area}
                            </Typography>
                        </Box>
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}
