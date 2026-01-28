'use client';

import { Box, Typography } from '@mui/material';
import Image from 'next/image';

const services = [
    {
        id: 'consult',
        label: 'Consult Specialist',
        subLabel: 'Connect with healthcare experts',
        icon: '/banner-consult-tab.png'
    },
    {
        id: 'lab-test',
        label: 'Lab Test',
        subLabel: 'Convenient home sample collection',
        icon: '/banner-lab-test.png',
        active: true
    },
    {
        id: 'medicines',
        label: 'Buy Medicines',
        subLabel: 'Fast and secure medicine delivery',
        icon: '/banner-buy-medacine.png'
    },
    {
        id: 'ambulance',
        label: 'Ambulance Services',
        subLabel: 'Reliable 24/7 emergency support',
        icon: '/banner-ambulance.png'
    },
    {
        id: 'insurance',
        label: 'Health Insurance',
        subLabel: 'Cost-effective health coverage',
        icon: '/banner-Health.png'
    },
];

interface ServiceTabsProps {
    activeTab: string;
    onTabChange: (id: string) => void;
}

export default function ServiceTabs({ activeTab, onTabChange }: ServiceTabsProps) {
    return (
        <Box
            sx={{
                display: 'flex',
                gap: '20px',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                width: '100%',
            }}
        >
            {services.map((service) => (
                <Box
                    key={service.id}
                    onClick={() => onTabChange(service.id)}
                    sx={{
                        flex: '1 1 180px',
                        height: '110px',
                        bgcolor: '#003236',
                        borderRadius: '8px',
                        boxShadow: '1px 2px 10px 0px #FFFFFF0F',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        p: 1.5,
                        position: 'relative',
                        borderBottom: activeTab === service.id ? '4px solid #A4CCA0' : 'none',
                        opacity: activeTab === service.id ? 1 : 0.7,
                        transition: 'all 0.2s',
                        '&:hover': {
                            opacity: 1,
                        },
                    }}
                >
                    <Box sx={{ mb: 1, position: 'relative', width: 32, height: 32 }}>
                        <Image
                            src={service.icon}
                            alt={service.label}
                            width={32}
                            height={32}
                            style={{ objectFit: 'contain' }}
                        />
                    </Box>
                    <Typography
                        variant="subtitle1"
                        sx={{
                            color: 'white',
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            textAlign: 'center',
                            lineHeight: 1.2,
                            mb: 0.5
                        }}
                    >
                        {service.label}
                    </Typography>
                    <Typography
                        variant="caption"
                        sx={{
                            color: 'rgba(255,255,255,0.7)',
                            fontSize: '0.65rem',
                            textAlign: 'center',
                            lineHeight: 1.2
                        }}
                    >
                        {service.subLabel}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}
