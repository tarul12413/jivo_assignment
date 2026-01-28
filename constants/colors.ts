export const colors = {
    primary: {
        main: '#074848',
        light: '#1E8281',
        dark: '#003236',
        contrast: '#FFFFFF',
    },
    secondary: {
        main: '#A4CCA0',
        light: '#C5E1C3',
        dark: '#7BAA77',
    },
    accent: {
        teal: '#1E8281',
        sage: '#8FC1B5',
        pink: '#FF9696',
        peach: '#FCD7A8',
    },
    background: {
        default: '#FFFFFF',
        paper: '#F8F9FA',
        gradient: 'linear-gradient(359.81deg, #1E8281 0.16%, #074848 99.83%)',
        section: 'rgba(30, 130, 129, 0.1)',
    },
    text: {
        primary: '#003236',
        secondary: '#666666',
        disabled: '#999999',
        inverse: '#FFFFFF',
    },
    status: {
        success: '#4CAF50',
        warning: '#FF9800',
        error: '#F44336',
        info: '#2196F3',
    },
    social: {
        instagram: '#C13584',
        twitter: '#1DA1F2',
        linkedin: '#0077B5',
        youtube: '#FF0000',
        facebook: '#1877F2',
    },
} as const;

export type ColorKey = keyof typeof colors;
