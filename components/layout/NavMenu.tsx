'use client';

import { Box, Button } from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import Link from 'next/link';

const navItems = [
    { label: 'Offerings', href: '/offerings', hasDropdown: true },
    { label: 'Health Insurance', href: '/health-insurance', hasDropdown: true },
    { label: 'Wellness Calculators', href: '/wellness-calculators', hasDropdown: true },
];

export default function NavMenu() {
    return (
        <Box
            component="nav"
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
            }}
        >
            {navItems.map((item) => (
                <Link key={item.label} href={item.href} passHref style={{ textDecoration: 'none' }}>
                    <Button
                        endIcon={item.hasDropdown ? <KeyboardArrowDown sx={{ fontSize: 18 }} /> : null}
                        sx={{
                            color: 'white',
                            textTransform: 'none',
                            fontSize: '0.875rem',
                            fontWeight: 500,
                            px: 2,
                            py: 1,
                            '&:hover': {
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            },
                        }}
                    >
                        {item.label}
                    </Button>
                </Link>
            ))}
        </Box>
    );
}
