import type { NavItem, FooterLinkGroup } from '@/types';
import { ROUTES } from '@/constants';

export const navItems: NavItem[] = [
    {
        label: 'Offerings',
        href: ROUTES.OFFERINGS,
        hasDropdown: true,
    },
    {
        label: 'Health Insurance',
        href: ROUTES.HEALTH_INSURANCE,
        hasDropdown: true,
    },
    {
        label: 'Wellness Calculators',
        href: ROUTES.WELLNESS_CALCULATORS,
        hasDropdown: true,
    },
];

export const footerLinkGroups: FooterLinkGroup[] = [
    {
        title: 'Know Us',
        links: [
            { label: 'About Us', href: '/about' },
            { label: 'Contact Us', href: '/contact' },
            { label: 'Press Coverage', href: '/press' },
            { label: 'Careers', href: '/careers' },
            { label: 'Business Partnership', href: '/partnership' },
            { label: 'Become a Healthier Partner', href: '/healthier-partner' },
            { label: 'Corporate Governance', href: '/governance' },
        ],
    },
    {
        title: 'Our Policies',
        links: [
            { label: 'Privacy Policy', href: '/privacy-policy' },
            { label: 'Terms & Conditions', href: '/terms' },
            { label: 'Editorial Policy', href: '/editorial-policy' },
            { label: 'Return Policy', href: '/return-policy' },
            { label: 'IP Policy', href: '/ip-policy' },
            { label: 'Grievance Redressal Policy', href: '/grievance-policy' },
            { label: 'Fake Jobs & Fraud Disclaimer', href: '/fraud-disclaimer' },
        ],
    },
    {
        title: 'Our Services',
        links: [
            { label: 'Online Doctor Consultation', href: '/doctor-consultation' },
            { label: 'Lab Test Booking', href: '/lab-tests' },
            { label: 'Medicine Delivery', href: '/medicines' },
            { label: 'Ambulance Services', href: '/ambulance' },
            { label: 'Health Insurance Plans', href: '/health-insurance' },
            { label: 'BMI & Health Calculator', href: '/wellness-calculators' },
        ],
    },
    {
        title: 'Lab Tests',
        links: [
            { label: 'RT PCR Test at Home', href: '/lab-tests/rt-pcr' },
            { label: 'Book Lab Tests at Home', href: '/lab-tests' },
            { label: 'Renal Profile (KFT, RFT Test)', href: '/lab-tests/renal-profile' },
            { label: 'Lipid Profile Test', href: '/lab-tests/lipid-profile' },
            { label: 'Thyroid Profile Test', href: '/lab-tests/thyroid-profile' },
            { label: 'Urine Culture Test', href: '/lab-tests/urine-culture' },
            { label: 'Complete Blood Count', href: '/lab-tests/cbc' },
            { label: 'Liver Function Test', href: '/lab-tests/lft' },
        ],
    },
];
