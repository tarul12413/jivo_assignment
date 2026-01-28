'use client';

import {
    Card,
    CardContent,
    Box,
    Typography,
    Button,
    Chip,
} from '@mui/material';
import {
    ArrowForward,
    Add,
    AccessTime,
    Science,
    Description,
    KeyboardArrowDown,
} from '@mui/icons-material';
import Image from 'next/image';

interface PackageCardProps {
    title: string;
    testSummary: string;
    moreTestsCount?: number;
    fastingHours?: string;
    totalTests: number;
    reportTime: string;
    price: number;
    originalPrice: number;
    annualPlanPrice?: number;
}

export default function PackageCard({
    title,
    testSummary,
    moreTestsCount,
    fastingHours = '12 Hours',
    totalTests,
    reportTime = '24 Hours',
    price,
    originalPrice,
    annualPlanPrice,
}: PackageCardProps) {
    return (
        <Card
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: '12px',
                border: '1px solid #00323666',
                boxShadow: '2px 4px 12px 0px #0000000D',
                bgcolor: '#fff',
                position: 'relative',
                overflow: 'visible',
                transition: 'all 0.3s ease',
            }}
        >
            {/* Top Badges */}

            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    zIndex: 1,
                    bgcolor: '#1E8281',
                    color: 'white',
                    px: 2,
                    py: 0.5,
                    borderBottomLeftRadius: '12px',
                    borderTopRightRadius: '12px',
                    fontWeight: 500,
                    fontSize: '0.875rem', // ~14px
                }}
            >
                Packages
            </Box>

            <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                {/* Top Badge */}
                <Box sx={{ mb: '5px', alignSelf: 'flex-start' }}>
                    <Chip
                        label="For Male & Female"
                        size="small"
                        sx={{
                            bgcolor: 'rgba(30, 130, 129, 0.1)', // #1E8281 10%
                            color: '#000',
                            fontWeight: 500,
                            fontSize: '0.8125rem', // ~13px
                            height: '24px',
                            borderRadius: '4px',
                        }}
                    />
                </Box>
                {/* Header with Arrow */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 700,
                            // User said 2px bigger. 1rem=16px. 18px = 1.125rem.
                            fontSize: '1.125rem',
                            lineHeight: 1.4,
                            color: '#1a1a1a',
                            pr: 2,
                        }}
                    >
                        {title}
                    </Typography>
                    <ArrowForward sx={{ color: '#1a1a1a', fontSize: 20, mt: 0.5 }} />
                </Box>

                {/* Test Summary */}
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                        fontSize: '0.875rem', // ~14px
                        mb: 2,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                    }}
                >
                    <Box component="span" sx={{ fontWeight: 600, color: '#333' }}>
                        Test included:
                    </Box>{' '}
                    {testSummary}
                    {moreTestsCount && (
                        <Box component="span" sx={{ textDecoration: 'underline', cursor: 'pointer', ml: 0.5, fontWeight: 500 }}>
                            +{moreTestsCount} more
                        </Box>
                    )}
                </Typography>

                {/* Info Icons Row */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2.5 }}>
                    {/* Fasting */}
                    <Box sx={{ display: 'flex', alignItems: 'start', gap: 1 }}>
                        <Box
                            sx={{
                                width: 30,
                                height: 30,
                                borderRadius: '50%',
                                bgcolor: '#6AAF50',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}
                        >
                            <Image
                                src="/fasting.png"
                                alt=""
                                width={16}
                                height={16}
                                style={{ objectFit: 'contain' }}
                            />
                        </Box>
                        <Box>
                            <Typography variant="caption" display="block" sx={{ lineHeight: 1, mb: 0.2, fontSize: '0.75rem', color: '#666' }}>
                                Fasting Required
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#333' }}>
                                {fastingHours}
                            </Typography>
                        </Box>
                    </Box>

                    {/* Tests */}
                    <Box sx={{ display: 'flex', alignItems: 'start', gap: 1 }}>
                        <Box
                            sx={{
                                width: 30,
                                height: 30,
                                borderRadius: '50%',
                                bgcolor: '#6AAF50',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}
                        >
                            <Image
                                src="/test-include.png"
                                alt=""
                                width={16}
                                height={16}
                                style={{ objectFit: 'contain' }}
                            />
                        </Box>
                        <Box>
                            <Typography variant="caption" display="block" sx={{ lineHeight: 1, mb: 0.2, fontSize: '0.75rem', color: '#666' }}>
                                Test includes
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#333' }}>
                                {totalTests} Tests <KeyboardArrowDown sx={{ fontSize: 14, verticalAlign: 'middle' }} />
                            </Typography>
                        </Box>
                    </Box>

                    {/* Reports */}
                    <Box sx={{ display: 'flex', alignItems: 'start', gap: 1 }}>
                        <Box
                            sx={{
                                width: 30,
                                height: 30,
                                borderRadius: '50%',
                                bgcolor: '#6AAF50',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                            }}
                        >
                            <Image
                                src="/card-report.png"
                                alt=""
                                width={16}
                                height={16}
                                style={{ objectFit: 'contain' }}
                            />
                        </Box>
                        <Box>
                            <Typography variant="caption" display="block" sx={{ lineHeight: 1, mb: 0.2, fontSize: '0.75rem', color: '#666' }}>
                                Reports within
                            </Typography>
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#333' }}>
                                {reportTime}
                            </Typography>
                        </Box>
                    </Box>
                </Box>

                {/* Price Section */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 1 }}>
                    <Box>
                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                            <Typography variant="h5" sx={{ fontWeight: 700, color: '#1a1a1a', fontSize: '1.625rem' }}>
                                ₹{price}
                            </Typography>
                            <Typography
                                variant="body1" // body2 is 0.875, body1 is 1rem.
                                sx={{
                                    textDecoration: 'line-through',
                                    color: '#FF0000', // Red for crossed price
                                    fontWeight: 500,
                                }}
                            >
                                ₹{originalPrice}
                            </Typography>
                        </Box>
                        {annualPlanPrice && (
                            <Typography variant="caption" color="text.secondary" sx={{ fontSize: '0.825rem' }}>
                                Or Pay ₹ {annualPlanPrice} with taking Annual plan.
                            </Typography>
                        )}
                    </Box>

                    {/* Member Dropdown */}
                    <Button
                        variant="outlined"
                        endIcon={<KeyboardArrowDown />}
                        sx={{
                            borderColor: '#003236',
                            color: '#003236',
                            borderWidth: '1px',
                            px: 1.5,
                            py: 0.5,
                            height: 32,
                            fontSize: '0.875rem',
                            textTransform: 'none',
                            borderRadius: '6px',
                        }}
                    >
                        1 Member
                    </Button>
                </Box>

                {/* Add on bar */}
                <Box
                    sx={{
                        background: 'linear-gradient(90deg, rgba(255, 150, 150, 0.3) 0%, rgba(106, 175, 80, 0.3) 100%)',
                        color: '#444',
                        py: 0.5,
                        px: 1,
                        borderRadius: '14px',
                        fontSize: '0.825rem',
                        textAlign: 'center',
                        fontWeight: 500,
                        mb: 2,
                    }}
                >
                    + Add 1 more to Pay ₹ {annualPlanPrice || price - 100}/person
                </Box>

            </CardContent>

            {/* Action Buttons */}
            <Box
                sx={{
                    display: 'flex',
                    gap: 2,
                    mt: 'auto',
                    bgcolor: 'rgba(30, 130, 129, 0.1)', // #1E82811A
                    px: 2.5,
                    py: 2,
                    // Match card border radius
                    borderBottomRightRadius: '12px',
                    borderBottomLeftRadius: '12px',
                }}
            >
                <Button
                    variant="outlined"
                    fullWidth
                    endIcon={<Add />}
                    sx={{
                        bgcolor: '#FFFFFF',
                        borderColor: '#003236',
                        color: '#003236',
                        textTransform: 'none',
                        fontWeight: 600,
                        borderRadius: '6px',
                        '&:hover': {
                            borderColor: '#003236',
                            bgcolor: '#f5f5f5',
                        },
                    }}
                >
                    Add to Cart
                </Button>
                <Button
                    variant="contained"
                    fullWidth
                    endIcon={<ArrowForward />}
                    sx={{
                        bgcolor: '#003236',
                        color: 'white',
                        textTransform: 'none',
                        fontWeight: 600,
                        borderRadius: '6px',
                        '&:hover': {
                            bgcolor: '#002528',
                        },
                    }}
                >
                    Book Now
                </Button>
            </Box>

        </Card>
    );
}
