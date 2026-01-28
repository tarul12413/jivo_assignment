export const ROUTES = {
    HOME: '/',
    OFFERINGS: '/offerings',
    HEALTH_INSURANCE: '/health-insurance',
    WELLNESS_CALCULATORS: '/wellness-calculators',
    LAB_TESTS: '/lab-tests',
    HEALTH_PACKAGES: '/health-packages',
    DOCTOR_CONSULTATION: '/doctor-consultation',
    MEDICINES: '/medicines',
    AMBULANCE: '/ambulance',
    ABOUT: '/about',
    CONTACT: '/contact',
    PRIVACY_POLICY: '/privacy-policy',
    TERMS: '/terms',
    CART: '/cart',
    PROFILE: '/profile',
} as const;

export type RouteKey = keyof typeof ROUTES;
export type RoutePath = typeof ROUTES[RouteKey];

export const EXTERNAL_LINKS = {
    SUPPORT: 'https://support.jivocare.com',
    BLOG: 'https://blog.jivocare.com',
    CAREERS: 'https://careers.jivocare.com',
} as const;
