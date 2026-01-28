'use client';

import { Box, Container, Typography, Grid } from '@mui/material';
import Image from 'next/image';
import styles from '@/styles/common.module.css';

const features = [
    {
        icon: '/symptom-section-quality.png',
        title: 'Quality',
        description: 'Follow Stringent Quality Control Practices',
    },
    {
        icon: '/symptom-section-on-time-service.png',
        title: 'On-Time Services',
        description: 'Sample Collection & Reports',
    },
    {
        icon: '/symptom-section-convenience.png',
        title: 'Convenience',
        description: 'At-Home & In-Lab Services',
    },
    {
        icon: '/symptom-section-availbilty.png',
        title: 'Availability',
        description: '365 days a year',
    },
    {
        icon: '/symptom-section-expert.png',
        title: 'Expert Assistance',
        description: 'On-Demand Report Consultation',
    },
];

const featureCardStyles = {
    bgcolor: 'background.default',
    borderRadius: 1.5,
    boxShadow: '10px 10px 23px 5px #0000000D',
    p: 2.5,
    height: '100%',
    minHeight: 120,
};

const featureTitleStyles = {
    fontSize: '1rem',
    fontWeight: 600,
    color: 'primary.dark',
};

export default function WhyBookSection() {
    return (
        <Box
            component="section"
            className={styles.sectionContainerTinted}
            sx={{ overflow: 'hidden', position: 'relative' }}
        >
            <Container maxWidth={false}>
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', lg: 'row' },
                        alignItems: { xs: 'flex-start', lg: 'center' },
                        gap: { xs: 4, lg: 6 },
                    }}
                >
                    <Box sx={{ flex: 1 }}>
                        <Typography
                            variant="h2"
                            className={styles.sectionTitle}
                            sx={{ fontSize: { xs: '1.5rem', md: '1.75rem' }, mb: 2 }}
                        >
                            Why Book Tests With Us ?
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: '0.95rem',
                                color: 'text.primary',
                                fontWeight: 400,
                                mb: 4,
                                maxWidth: '600px',
                            }}
                        >
                            According to the study presented at the 78th UN General Assembly, Jivo Care's tests are up to 8 times more cost-effective than national treatment coverage.
                        </Typography>

                        <Grid container spacing={2}>
                            {features.slice(0, 3).map((feature, index) => (
                                <Grid size={{ xs: 12, sm: 4 }} key={index}>
                                    <Box sx={featureCardStyles}>
                                        <Box className={styles.flexCenter} sx={{ justifyContent: 'flex-start', gap: 1, mb: 1 }}>
                                            <Image
                                                src={feature.icon}
                                                alt={feature.title}
                                                width={24}
                                                height={24}
                                                style={{ objectFit: 'contain' }}
                                            />
                                            <Typography sx={featureTitleStyles}>
                                                {feature.title}
                                            </Typography>
                                        </Box>
                                        <Typography className={styles.textSecondary} sx={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}

                            {features.slice(3, 5).map((feature, index) => (
                                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index + 3}>
                                    <Box sx={featureCardStyles}>
                                        <Box className={styles.flexCenter} sx={{ justifyContent: 'flex-start', gap: 1, mb: 1 }}>
                                            <Image
                                                src={feature.icon}
                                                alt={feature.title}
                                                width={24}
                                                height={24}
                                                style={{ objectFit: 'contain' }}
                                            />
                                            <Typography sx={featureTitleStyles}>
                                                {feature.title}
                                            </Typography>
                                        </Box>
                                        <Typography className={styles.textSecondary} sx={{ fontSize: '0.875rem', lineHeight: 1.5 }}>
                                            {feature.description}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    <Box
                        sx={{
                            flex: { xs: 'none', lg: '0 0 40%' },
                            display: { xs: 'none', lg: 'flex' },
                            justifyContent: 'center',
                            alignItems: 'center',
                            position: 'relative',
                        }}
                    >
                        <Box
                            sx={{
                                width: 720,
                                height: 720,
                                borderRadius: '50%',
                                bgcolor: 'secondary.main',
                                opacity: 0.6,
                                position: 'absolute',
                                right: '-9%',
                                bottom: '-74%',
                                zIndex: 0,
                            }}
                        />

                        <Box sx={{ position: 'relative', zIndex: 1, width: 350, height: 450 }}>
                            <Image
                                src="/symptom-section-doctor.png"
                                alt="Doctor"
                                fill
                                style={{
                                    objectFit: 'contain',
                                    transform: 'scale(2) translateY(-35px) translateX(-80px)',
                                }}
                            />
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}
