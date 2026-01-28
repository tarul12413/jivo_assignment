import type { SxProps, Theme } from '@mui/material';

export const sectionStyles = {
    container: {
        py: { xs: 5, md: 7 },
    } as SxProps<Theme>,

    containerTinted: {
        py: { xs: 5, md: 7 },
        bgcolor: 'rgba(30, 130, 129, 0.1)',
    } as SxProps<Theme>,

    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: { xs: 'flex-start', sm: 'flex-start' },
        flexDirection: { xs: 'column', sm: 'row' },
        mb: 4,
        gap: 2,
    } as SxProps<Theme>,

    title: {
        fontSize: { xs: '1.5rem', md: '2rem' },
        fontWeight: 700,
        color: 'primary.dark',
        mb: 1,
    } as SxProps<Theme>,

    subtitle: {
        fontSize: '1rem',
        color: 'text.secondary',
        fontWeight: 400,
    } as SxProps<Theme>,
};

export const carouselStyles = {
    wrapper: {
        position: 'relative',
        mx: { xs: -2, md: '-50px' },
    } as SxProps<Theme>,

    container: {
        display: 'flex',
        gap: 3,
        overflowX: 'auto',
        pb: 2,
        scrollBehavior: 'smooth',
        '&::-webkit-scrollbar': { display: 'none' },
        scrollbarWidth: 'none',
        pl: { xs: 2.5, md: '50px' },
        pr: { xs: 2.5, md: '50px' },
    } as SxProps<Theme>,

    button: {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 2,
        width: 48,
        height: 48,
        borderRadius: '50%',
        bgcolor: 'white',
        border: '1px solid',
        borderColor: 'grey.300',
        boxShadow: '0px 4px 12px rgba(0,0,0,0.1)',
        display: { xs: 'none', md: 'flex' },
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': {
            bgcolor: 'grey.100',
            transform: 'translateY(-50%) scale(1.05)',
        },
    } as SxProps<Theme>,

    buttonLeft: {
        left: { xs: 10, md: 50 },
        ml: 1,
    } as SxProps<Theme>,

    buttonRight: {
        right: 0,
        mr: 1,
    } as SxProps<Theme>,

    item: {
        flex: '0 0 auto',
    } as SxProps<Theme>,
};

export const cardStyles = {
    container: {
        bgcolor: 'white',
        borderRadius: 2,
        overflow: 'hidden',
        boxShadow: '0px 2px 8px rgba(0,0,0,0.08)',
        transition: 'box-shadow 0.2s',
        '&:hover': {
            boxShadow: '0px 4px 16px rgba(0,0,0,0.12)',
        },
    } as SxProps<Theme>,

    header: {
        p: 2,
        pb: 0,
    } as SxProps<Theme>,

    content: {
        p: 2,
    } as SxProps<Theme>,

    footer: {
        p: 2,
        pt: 0,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    } as SxProps<Theme>,
};

export const buttonStyles = {
    primary: {
        bgcolor: 'primary.dark',
        color: 'white',
        border: 'none',
        borderRadius: 1,
        py: 1.5,
        px: 3,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'background-color 0.2s',
        '&:hover': {
            bgcolor: 'primary.main',
        },
    } as SxProps<Theme>,

    outline: {
        bgcolor: 'transparent',
        color: 'primary.dark',
        border: '1px solid',
        borderColor: 'primary.dark',
        borderRadius: 1,
        py: 1.5,
        px: 3,
        fontWeight: 600,
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': {
            bgcolor: 'rgba(0, 50, 54, 0.05)',
        },
    } as SxProps<Theme>,

    icon: {
        width: 48,
        height: 48,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
    } as SxProps<Theme>,
};

export const chipStyles = {
    base: {
        borderRadius: '50px',
        border: '1px solid',
        borderColor: 'primary.dark',
        fontWeight: 500,
        fontSize: '0.95rem',
        height: 40,
        px: 1.5,
        cursor: 'pointer',
        transition: 'all 0.2s',
    } as SxProps<Theme>,

    active: {
        bgcolor: 'primary.dark',
        color: 'white',
    } as SxProps<Theme>,

    inactive: {
        bgcolor: 'white',
        color: 'primary.dark',
        '&:hover': {
            bgcolor: 'rgba(0, 50, 54, 0.05)',
        },
    } as SxProps<Theme>,
};

export const textStyles = {
    price: {
        fontWeight: 700,
        color: 'primary.dark',
    } as SxProps<Theme>,

    strikethrough: {
        textDecoration: 'line-through',
        color: 'error.main',
        fontWeight: 500,
    } as SxProps<Theme>,

    discount: {
        bgcolor: 'success.light',
        color: 'success.dark',
        px: 1,
        py: 0.5,
        borderRadius: 0.5,
        fontSize: '0.75rem',
        fontWeight: 600,
    } as SxProps<Theme>,
};

export const layoutStyles = {
    flexCenter: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    } as SxProps<Theme>,

    flexBetween: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
    } as SxProps<Theme>,

    flexColumn: {
        display: 'flex',
        flexDirection: 'column',
    } as SxProps<Theme>,

    flexStart: {
        display: 'flex',
        alignItems: 'flex-start',
    } as SxProps<Theme>,

    flexWrap: {
        display: 'flex',
        flexWrap: 'wrap',
    } as SxProps<Theme>,
};
