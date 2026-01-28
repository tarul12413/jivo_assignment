import { Box, Skeleton, Container } from '@mui/material';

interface SectionSkeletonProps {
    height?: number | string;
}

export default function SectionSkeleton({ height = 400 }: SectionSkeletonProps) {
    return (
        <Box component="section" sx={{ py: 6 }}>
            <Container maxWidth={false}>
                <Box sx={{ mb: 4 }}>
                    <Skeleton variant="text" width="40%" height={60} />
                    <Skeleton variant="text" width="60%" height={30} />
                </Box>
                <Skeleton variant="rectangular" width="100%" height={height} sx={{ borderRadius: 2 }} />
            </Container>
        </Box>
    );
}
