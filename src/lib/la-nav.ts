export type NavChild = { label: string; to: string; params?: Record<string, string> };
export type NavItem = { label: string; to: string; children?: NavChild[] };

/** Editable navigation. `dropdown` decides which live list feeds the submenu. */
export type NavConfig = {
  label: string;
  to: string;
  dropdown: "none" | "divisions" | "sectors" | "articles";
  show: boolean;
};

export const NAV_CONFIG: NavConfig[] = [
  { label: "About", to: "/about", dropdown: "none", show: true },
  { label: "Divisions", to: "/divisions", dropdown: "divisions", show: true },
  { label: "Opportunities", to: "/industries", dropdown: "sectors", show: true },
  { label: "News", to: "/insights", dropdown: "articles", show: true },
  { label: "Contact", to: "/contact", dropdown: "none", show: true },
];

export type FooterLink = { label: string; to: string; show: boolean };
export const FOOTER_LINKS: FooterLink[] = [
  { label: "Home", to: "/", show: true },
  { label: "About", to: "/about", show: true },
  { label: "Our Divisions", to: "/divisions", show: true },
  { label: "Opportunities", to: "/industries", show: true },
  { label: "News & Articles", to: "/insights", show: true },
  { label: "Contact", to: "/contact", show: true },
];

export const PILLARS = [
  { title: "Business Services", body: "Practical services that help organisations operate and grow across Africa and internationally." },
  { title: "Digital Solutions", body: "Websites, platforms and digital tools for businesses, developers and agencies." },
  { title: "Technology", body: "Software and infrastructure built for how African businesses work." },
  { title: "Brokerage", body: "Connecting buyers, sellers, partners and opportunities." },
];

export const STATS = [
  { label: "Business divisions", value: "5" },
  { label: "Core focus areas", value: "4" },
  { label: "Regions of focus: Africa & international", value: "2" },
];

export type Testimonial = { quote: string; name: string; role: string; featured: boolean; published: boolean };
/** No testimonials are invented. Add real ones from the dashboard. */
export const TESTIMONIALS: Testimonial[] = [];
