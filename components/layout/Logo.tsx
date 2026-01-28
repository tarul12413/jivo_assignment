'use client';

import { Box } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';

export default function Logo() {
    return (
        <Link href="/" style={{ textDecoration: 'none' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <Image
                    src="/jivocare_logo.png"
                    alt="Jivo Care"
                    width={140}
                    height={45}
                    style={{ objectFit: 'contain' }}
                    priority
                />
            </Box>
        </Link>
    );
}
