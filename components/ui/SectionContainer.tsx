'use client';

import { Box, Container } from '@mui/material';
import { ReactNode } from 'react';

interface SectionContainerProps {
    children: ReactNode;
    bgcolor?: string;
    py?: { xs: number; md: number };
    id?: string;
}

export default function SectionContainer({
    children,
    bgcolor = 'background.default',
    py = { xs: 5, md: 8 },
    id,
}: SectionContainerProps) {
    return (
        <Box
            component="section"
            id={id}
            sx={{
                bgcolor,
                py,
            }}
        >
            <Container maxWidth={false}>
                {children}
            </Container>
        </Box>
    );
}
