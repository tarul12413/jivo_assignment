export interface HealthPackage {
    id: string;
    name: string;
    description: string;
    price: number;
    originalPrice: number;
    discount: number;
    testsIncluded: number;
    category: HealthPackageCategory;
    popularTests?: string[];
    isPopular?: boolean;
    isFeatured?: boolean;
}

export type HealthPackageCategory =
    | 'full-body'
    | 'diabetes'
    | 'heart'
    | 'liver'
    | 'kidney'
    | 'thyroid'
    | 'vitamin'
    | 'women'
    | 'men'
    | 'senior';

export interface DiagnosticTest {
    id: string;
    name: string;
    icon: string;
    category: string;
    price?: number;
    description?: string;
}

export interface LabProfile {
    id: string;
    name: string;
    tests: string[];
    price: number;
    description?: string;
}

export interface AgeProfile {
    label: string;
    image: string;
    bgColor: string;
    ageRange: {
        min: number;
        max: number | null;
    };
}

export interface HealthStat {
    label: string;
    value: string;
    icon: string;
    description?: string;
}
