'use client';

import {
    Box,
    Container,
    Grid,
    Typography,
    Link,
    IconButton,
    Stack,
    Divider,
} from '@mui/material';
import {
    Facebook,
    Twitter,
    Instagram,
    LinkedIn,
    YouTube,
    VerifiedUser,
    Lock,
    AccountBalanceWallet,
} from '@mui/icons-material';
import Image from 'next/image';

const footerLinks = {
    knowUs: [
        'About Us', 'Contact Us', 'Press Coverage', 'Careers', 'Business Partnership', 'Become a Healthier Partner', 'Corporate Governance'
    ],
    policies: [
        'Privacy Policy', 'Terms & Conditions', 'Editorial Policy', 'Return Policy', 'IP Policy', 'Grievance Redressal Policy', 'Fake Jobs & Fraud Disclaimer'
    ],
    services: [
        'Online Doctor Consultation', 'Lab Test Booking', 'Medicine Delivery', 'Ambulance Services', 'Health Insurance Plans', 'BMI & Health Calculator'
    ],
    labTests: [
        'RT PCR Test at Home', 'Book Lab Tests at Home', 'Renal Profile (KFT, RFT Test)', 'Lipid Profile Test', 'Thyroid Profile Test (T3 T4 Tsh Test)', 'Urine Culture Test', 'Complete Blood Count (CBC Test)', 'Liver Function Test (LFT Test)'
    ],
};

const socialLinks = [
    { icon: <Instagram />, href: '#', label: 'Instagram', bg: '#C13584' },
    { icon: <Twitter />, href: '#', label: 'Twitter', bg: '#1DA1F2' },
    { icon: <LinkedIn />, href: '#', label: 'LinkedIn', bg: '#0077B5' },
    { icon: <YouTube />, href: '#', label: 'YouTube', bg: '#FF0000' },
];

const trustBadges = [
    {
        title: 'Reliable',
        icon: VerifiedUser,
        desc: 'All products displayed on Jivo Care are procured from verified and licensed pharmacies. All labs listed on the platform are accredited.',
    },
    {
        title: 'Secure',
        icon: Lock,
        desc: 'Jivo Care uses Secure Sockets Layer (SSL) 128-bit encryption and is Payment Card Industry Data Security Standard (PCI DSS) compliant.',
    },
    {
        title: 'Affordable',
        icon: AccountBalanceWallet,
        desc: 'Find affordable medicine substitutes, save up to 50% on health products, up to 80% off on lab tests and free doctor consultations.',
    },
];

export default function Footer() {
    return (
        <Box
            component="footer"
            sx={{
                bgcolor: '#074848',
                color: 'white',
                pt: 8,
                pb: 4,
                borderTopLeftRadius: { xs: 40, md: 80 },
                borderTopRightRadius: { xs: 40, md: 80 },
                mt: 4,
            }}
        >
            <Container maxWidth="xl" sx={{ px: { xs: 3, md: 8 } }}>

                <Box sx={{ mb: 6 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                        <Image src="/jivocare_logo.png" alt="Jivo Care" width={100} height={100} style={{ objectFit: 'contain' }} />

                    </Box>
                </Box>

                <Grid container spacing={4} sx={{ mb: 8 }} columns={{ xs: 4, sm: 12, md: 10, lg: 10 }}>

                    <Grid size={{ xs: 2, md: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '1.1rem' }}>Know Us</Typography>
                        <Stack spacing={1.5}>
                            {footerLinks.knowUs.map((link) => (
                                <Link key={link} href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    {link}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>


                    <Grid size={{ xs: 2, md: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '1.1rem' }}>Our Policies</Typography>
                        <Stack spacing={1.5}>
                            {footerLinks.policies.map((link) => (
                                <Link key={link} href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    {link}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>


                    <Grid size={{ xs: 2, md: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '1.1rem' }}>Our Services</Typography>
                        <Stack spacing={1.5}>
                            {footerLinks.services.map((link) => (
                                <Link key={link} href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    {link}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>


                    <Grid size={{ xs: 2, md: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '1.1rem' }}>Lab Tests</Typography>
                        <Stack spacing={1.5}>
                            {footerLinks.labTests.map((link) => (
                                <Link key={link} href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', opacity: 0.8, '&:hover': { opacity: 1 } }}>
                                    {link}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>


                    <Grid size={{ xs: 4, md: 2 }}>
                        <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, fontSize: '1.1rem' }}>Connect With Us</Typography>
                        <Typography variant="body2" sx={{ mb: 2, opacity: 0.8 }}>Social Links</Typography>
                        <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
                            {socialLinks.map((social) => (
                                <Box
                                    key={social.label}
                                    component="a"
                                    href={social.href}
                                    sx={{
                                        width: 36,
                                        height: 36,
                                        borderRadius: '8px',
                                        bgcolor: social.bg,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: 'white',
                                        transition: 'transform 0.2s',
                                        '&:hover': { transform: 'scale(1.1)' }
                                    }}
                                >
                                    {social.icon}
                                </Box>
                            ))}
                        </Stack>

                        <Box sx={{ display: 'flex', gap: 1 }}>
                            {[1, 2, 3].map((i) => (
                                <Box key={i} sx={{ width: 50, height: 50, bgcolor: 'white', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>

                                    <VerifiedUser sx={{ color: '#074848', fontSize: 30 }} />
                                </Box>
                            ))}
                        </Box>
                    </Grid>
                </Grid>

                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', mb: 6 }} />


                <Grid container spacing={4} sx={{ mb: 6 }}>
                    {trustBadges.map((badge) => (
                        <Grid size={{ xs: 12, md: 4 }} key={badge.title}>
                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Box sx={{
                                    width: 60,
                                    height: 60,
                                    borderRadius: '12px',
                                    bgcolor: '#8FC1B5',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    color: '#074848'
                                }}>
                                    <badge.icon sx={{ fontSize: 32 }} />
                                </Box>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{badge.title}</Typography>
                                    <Typography variant="caption" sx={{ opacity: 0.8, lineHeight: 1.6 }}>
                                        {badge.desc}
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    ))}
                </Grid>

                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', mb: 4 }} />


                <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', opacity: 0.6, lineHeight: 1.6, maxWidth: '900px', mx: 'auto' }}>
                    The content provided here and elsewhere on the Jivo Care website or mobile app is for general informational purposes only. It is not intended to serve as medical advice, diagnosis, or treatment. Jivo Care does not provide medical services directly. Always consult your healthcare provider for any medical concerns or specific advice regarding your health.
                </Typography>
            </Container>
        </Box>
    );
}
