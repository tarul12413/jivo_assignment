export interface NavItem {
    label: string;
    href: string;
    hasDropdown?: boolean;
    children?: NavItem[];
}

export interface FooterLinkGroup {
    title: string;
    links: FooterLink[];
}

export interface FooterLink {
    label: string;
    href: string;
}

export interface BreadcrumbItem {
    label: string;
    href?: string;
    isActive?: boolean;
}

export interface SocialLink {
    platform: 'facebook' | 'twitter' | 'instagram' | 'linkedin' | 'youtube';
    href: string;
    icon: React.ReactNode;
    bgColor: string;
}
