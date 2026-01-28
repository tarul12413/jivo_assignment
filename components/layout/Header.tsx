'use client';

import {
    AppBar,
    Toolbar,
    Box,
    Button,
    IconButton,
    Container,
    Drawer,
    List,
    ListItem,
    ListItemText,
    useMediaQuery,
    useTheme,
} from '@mui/material';
import {
    Menu as MenuIcon,
    Close,
} from '@mui/icons-material';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Logo from './Logo';
import LocationSelector from './LocationSelector';
import NavMenu from './NavMenu';

export default function Header() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'), { noSsr: true });
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const mobileNavItems = [
        { label: 'Offerings', href: '/offerings' },
        { label: 'Health Insurance', href: '/health-insurance' },
        { label: 'Wellness Calculators', href: '/wellness-calculators' },
    ];

    const drawer = (
        <Box sx={{ width: 280, pt: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', px: 2, mb: 2 }}>
                <IconButton onClick={handleDrawerToggle}>
                    <Close />
                </IconButton>
            </Box>
            <List>
                {mobileNavItems.map((item) => (
                    <Link key={item.label} href={item.href} passHref style={{ textDecoration: 'none', color: 'inherit' }}>
                        <ListItem component="button" sx={{ py: 1.5 }}>
                            <ListItemText primary={item.label} />
                        </ListItem>
                    </Link>
                ))}
            </List>
            <Box sx={{ px: 2, mt: 2 }}>
                <Button
                    variant="contained"
                    fullWidth
                    endIcon={
                        <Image
                            src="/signup_icon.png"
                            alt=""
                            width={16}
                            height={16}
                            style={{ objectFit: 'contain' }}
                        />
                    }
                    sx={{
                        bgcolor: 'white',
                        color: '#003236',
                        fontWeight: 600,
                        '&:hover': { bgcolor: 'grey.100' },
                    }}
                >
                    Sign Up
                </Button>
            </Box>
        </Box>
    );

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                backgroundColor: isScrolled ? '#074848' : 'transparent',
                transition: 'background-color 0.3s ease',
                zIndex: theme.zIndex.appBar,
                top: 0,
                left: 0,
                right: 0,
            }}
        >
            <Container maxWidth={false}>
                <Toolbar
                    disableGutters
                    sx={{
                        height: 72,
                        minHeight: '72px !important',
                        px: { xs: 1, md: 2 },
                    }}
                >
                    <Logo />

                    {!isMobile && (
                        <Box sx={{ ml: 3 }}>
                            <LocationSelector />
                        </Box>
                    )}

                    <Box sx={{ flexGrow: 1 }} />

                    {!isMobile && <NavMenu />}

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 2 }}>
                        {/* Shopping Cart */}
                        <Box
                            sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                bgcolor: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                '&:hover': {
                                    bgcolor: 'grey.100',
                                },
                            }}
                        >
                            <Image
                                src="/header-shopping-cart.png"
                                alt="Cart"
                                width={20}
                                height={20}
                                style={{ objectFit: 'contain' }}
                            />
                        </Box>

                        {!isMobile && (
                            <Button
                                variant="contained"
                                endIcon={
                                    <Image
                                        src="/signup_icon.png"
                                        alt=""
                                        width={16}
                                        height={16}
                                        style={{ objectFit: 'contain' }}
                                    />
                                }
                                sx={{
                                    bgcolor: 'white',
                                    color: '#003236',
                                    fontWeight: 600,
                                    fontSize: '0.875rem',
                                    px: 2,
                                    py: 0.875,
                                    borderRadius: '5px',
                                    boxShadow: 'none',
                                    '&:hover': {
                                        bgcolor: 'grey.50',
                                        boxShadow: 'none',
                                    },
                                }}
                            >
                                Sign Up
                            </Button>
                        )}

                        {isMobile && (
                            <IconButton
                                color="inherit"
                                aria-label="open drawer"
                                edge="end"
                                onClick={handleDrawerToggle}
                                sx={{ color: 'white' }}
                            >
                                <MenuIcon />
                            </IconButton>
                        )}
                    </Box>
                </Toolbar>
            </Container>

            <Drawer
                variant="temporary"
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 280 },
                }}
            >
                {drawer}
            </Drawer>
        </AppBar>
    );
}
