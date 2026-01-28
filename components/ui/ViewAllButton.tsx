'use client';

import { Button } from '@mui/material';
import Image from 'next/image';

interface ViewAllButtonProps {
    onClick?: () => void;
    sx?: any;
}

export default function ViewAllButton({ onClick, sx }: ViewAllButtonProps) {
    return (
        <Button
            variant="outlined"
            onClick={onClick}
            endIcon={
                <Image
                    src="/signup_icon.png"
                    alt=""
                    width={14}
                    height={14}
                    style={{ objectFit: 'contain' }}
                />
            }
            sx={{
                border: '1px solid #003236',
                color: '#003236',
                borderRadius: '6px',
                px: 2,
                py: 0.75,
                fontWeight: 500,
                fontSize: '0.875rem',
                textTransform: 'none',
                whiteSpace: 'nowrap',
                '&:hover': {
                    border: '1px solid #003236',
                    bgcolor: 'rgba(0, 50, 54, 0.05)',
                },
                ...sx,
            }}
        >
            View All
        </Button>
    );
}
