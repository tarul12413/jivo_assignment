import type { DiagnosticTest } from '@/types';

export const diagnosticCategories: DiagnosticTest[] = [
    { id: 'covid-19', name: 'Covid 19', icon: '/covid.png', category: 'viral' },
    { id: 'pregnancy', name: 'Pregnancy', icon: '/pregnancy.png', category: 'women' },
    { id: 'diabetes', name: 'Diabetes', icon: '/Diabeties.png', category: 'metabolic' },
    { id: 'vitamin', name: 'Vitamin', icon: '/vitamin.png', category: 'nutrition' },
    { id: 'blood', name: 'Blood', icon: '/blood.png', category: 'general' },
    { id: 'liver', name: 'Liver', icon: '/covid.png', category: 'organ' },
    { id: 'vitamin-2', name: 'Vitamin', icon: '/vitamin.png', category: 'nutrition' },
    { id: 'blood-2', name: 'Blood', icon: '/blood.png', category: 'general' },
];

export interface BookingFeature {
    icon: string;
    title: string;
    description: string;
}

export const bookingFeatures: BookingFeature[] = [
    {
        icon: '/symptom-section-quality.png',
        title: 'Quality',
        description: 'Follow Stringent Quality Control Practices',
    },
    {
        icon: '/symptom-section-on-time-service.png',
        title: 'On-Time Services',
        description: 'Sample Collection & Reports',
    },
    {
        icon: '/symptom-section-convenience.png',
        title: 'Convenience',
        description: 'At-Home & In-Lab Services',
    },
    {
        icon: '/symptom-section-availbilty.png',
        title: 'Availability',
        description: '365 days a year',
    },
    {
        icon: '/symptom-section-expert.png',
        title: 'Expert Assistance',
        description: 'On-Demand Report Consultation',
    },
];

export interface LabStat {
    label: string;
    sub: string;
    icon: string;
}

export const labStats: LabStat[] = [
    { label: '70,00,000+', sub: 'Customers served', icon: '/custmerserved.png' },
    { label: '70,000+', sub: 'Tests Processed Everyday', icon: '/testproceed.png' },
    { label: '220+', sub: 'Cities', icon: '/services.png' },
    { label: '2000+', sub: 'Collection Centres', icon: '/centers.png' },
    { label: '80+', sub: 'World Class In-house Labs', icon: '/inhouselab.png' },
    { label: '1000+', sub: 'Home Collection Experts', icon: '/homecollection.png' },
];
