export const APP_CONFIG = {
    name: 'Jivo Care',
    tagline: 'One Platform, Total Care',
    description: 'Your trusted partner for all diagnostic tests and health checkups.',
    version: '1.0.0',

    contact: {
        phone: '+91-1800-XXX-XXXX',
        email: 'support@jivocare.com',
        address: 'Gurgaon, Haryana, India',
    },

    social: {
        instagram: 'https://instagram.com/jivocare',
        twitter: 'https://twitter.com/jivocare',
        linkedin: 'https://linkedin.com/company/jivocare',
        youtube: 'https://youtube.com/jivocare',
    },

    seo: {
        defaultTitle: 'Jivo Care - Lab Tests, Health Checkups & Doctor Consultation',
        titleTemplate: '%s | Jivo Care',
        defaultDescription: 'Book lab tests, health checkups, and doctor consultations online. Free home sample collection in 60 mins.',
    },
} as const;

export const API_CONFIG = {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.jivocare.com',
    timeout: 30000,
    retryAttempts: 3,
} as const;

export const FEATURE_FLAGS = {
    enableChat: false,
    enablePayments: true,
    enableNotifications: true,
    showPromotions: true,
} as const;

export const PAGINATION = {
    defaultPageSize: 10,
    maxPageSize: 50,
} as const;
