import type { AgeProfile } from '@/types';

/**
 * Men's health checkup profiles by age
 */
export const menProfiles: AgeProfile[] = [
    {
        label: 'Under 30 Years',
        image: '/men_under_30.png',
        bgColor: '#CCDDF9',
        ageRange: { min: 18, max: 30 },
    },
    {
        label: '30-45 Years',
        image: '/men_30_40.png',
        bgColor: '#F4E39E',
        ageRange: { min: 30, max: 45 },
    },
    {
        label: '45-60 Years',
        image: '/men_45-50.png',
        bgColor: '#BFDDF3',
        ageRange: { min: 45, max: 60 },
    },
    {
        label: 'Above 60 Years',
        image: '/men_above_60.png',
        bgColor: '#B9D5B0',
        ageRange: { min: 60, max: null },
    },
];

/**
 * Women's health checkup profiles by age
 */
export const womenProfiles: AgeProfile[] = [
    {
        label: 'Under 30 Years',
        image: '/women_under30.png',
        bgColor: '#DED0EB',
        ageRange: { min: 18, max: 30 },
    },
    {
        label: '30-45 Years',
        image: '/women30-40.png',
        bgColor: '#FCD7A8',
        ageRange: { min: 30, max: 45 },
    },
    {
        label: '45-60 Years',
        image: '/women45-60.png',
        bgColor: '#D0DDF7',
        ageRange: { min: 45, max: 60 },
    },
    {
        label: 'Above 60 Years',
        image: '/women_above60.png',
        bgColor: '#C5D6AF',
        ageRange: { min: 60, max: null },
    },
];
