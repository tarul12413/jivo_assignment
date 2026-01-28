export interface ServiceTab {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
    heroTitle: string;
    heroSubtitle: string;
    heroDescription: string;
    searchPlaceholder: string;
}

export const serviceTabs: ServiceTab[] = [
    {
        id: 'consult',
        title: 'Consult Specialist',
        subtitle: 'Connect with healthcare experts',
        icon: '/banner-consult-tab.png',
        heroTitle: 'Specialist Consultation',
        heroSubtitle: 'Book your next',
        heroDescription: 'Connect with top healthcare specialists across India. Get expert consultations from the comfort of your home.',
        searchPlaceholder: 'Search specialists, doctors, clinics...',
    },
    {
        id: 'lab-test',
        title: 'Lab Test',
        subtitle: 'Convenient home sample collection',
        icon: '/banner-lab-test.png',
        heroTitle: 'Lab Test Appointment',
        heroSubtitle: 'Book your next',
        heroDescription: 'Search top-rated diagnostic labs across India, book instantly, and get your tests done with trusted health professionals.',
        searchPlaceholder: 'Diabetes Test, Full Body Checkup',
    },
    {
        id: 'medicines',
        title: 'Buy Medicines',
        subtitle: 'Fast and secure medicine delivery',
        icon: '/banner-buy-medacine.png',
        heroTitle: 'Medicine Delivery',
        heroSubtitle: 'Order your',
        heroDescription: 'Get genuine medicines delivered to your doorstep. Fast, reliable, and secure delivery across India.',
        searchPlaceholder: 'Search medicines, health products...',
    },
    {
        id: 'ambulance',
        title: 'Ambulance Services',
        subtitle: 'Reliable 24/7 emergency support',
        icon: '/banner-ambulance.png',
        heroTitle: 'Ambulance Service',
        heroSubtitle: 'Book emergency',
        heroDescription: 'Get 24/7 emergency ambulance services. Quick response times and professional medical support.',
        searchPlaceholder: 'Enter your location...',
    },
    {
        id: 'insurance',
        title: 'Health Insurance',
        subtitle: 'Cost-effective health coverage',
        icon: '/banner-Health.png',
        heroTitle: 'Health Insurance',
        heroSubtitle: 'Get your',
        heroDescription: "Find the best health insurance plans. Compare, choose, and secure your family's health today.",
        searchPlaceholder: 'Compare insurance plans...',
    },
];

export interface HeroBenefit {
    icon: string;
    text: string;
}

export const heroBenefits: HeroBenefit[] = [
    {
        icon: '/header_sample_collection.png',
        text: 'Free Sample Collection within 60 Mins of Booking*',
    },
    {
        icon: '/header_reports.png',
        text: 'Smart Reports with Real-Time Updates',
    },
    {
        icon: '/header_consulting.png',
        text: 'Free Report Counselling',
    },
];
