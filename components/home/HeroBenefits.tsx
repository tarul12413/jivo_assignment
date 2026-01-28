'use client';

import { Box, Typography } from '@mui/material';
import Image from 'next/image';

const benefits = [
    {
        title: 'Free Sample Collection within 60 Mins of Booking*',
        image: '/header_sample_collection.png'
    },
    {
        title: 'Smart Reports with Real-Time Updates',
        image: '/header_reports.png'
    },
    {
        title: 'Free Report Counselling',
        image: '/header_consulting.png'
    },
];

export default function HeroBenefits() {
    return (
        <Box sx={{ display: 'flex', gap: 6, mt: 6, flexWrap: 'wrap' }}>
            {benefits.map((benefit, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                        sx={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '5px',
                            bgcolor: '#A4CCA0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            opacity: 1,
                        }}
                    >
                        <Image
                            src={benefit.image}
                            alt=""
                            width={32} // Assuming icon size inside the 60px box
                            height={32}
                            style={{ objectFit: 'contain' }}
                        />
                    </Box>
                    <Typography
                        sx={{
                            fontWeight: 400,
                            color: 'white',
                            fontSize: '20px',
                            lineHeight: '100%',
                            letterSpacing: '0%',
                            maxWidth: '250px' // Limiting width for readability if needed
                        }}
                    >
                        {benefit.title}
                    </Typography>
                </Box>
            ))}
        </Box>
    );
}
