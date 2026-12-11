export interface NavItem {
  label: string;
  href: string;
}

export const MAIN_NAVIGATION: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "MiniPoshan", href: "/miniposhan" },
  { label: "Our Philosophy", href: "/our-philosophy" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_PRODUCT_LINKS: NavItem[] = [
  { label: "Meet MiniPoshan", href: "/miniposhan" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Preparation Guide", href: "/preparation-guide" },
  { label: "Our Philosophy", href: "/our-philosophy" },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/our-story" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

export const FOOTER_LEGAL_LINKS: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export const SOCIAL_LINKS = {
  instagram: {
    label: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/",
    handle: process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "@nawmnawmfoods",
  },
};
