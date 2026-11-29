export type HeroSlide = {
  image: string;
  alt: string;
  eyebrow: string;
  headline: string;
  sub: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
  published: boolean;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    image:
      "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=2000&q=80",
    alt: "A team in a working session",
    eyebrow: "LOOK AFRICA GROUP LIMITED",
    headline: "A Diversified African Business And Technology Group.",
    sub: "Business services, digital solutions, technology and brokerage, creating opportunity across Africa and internationally.",
    primary: { label: "Explore Our Divisions", to: "/divisions" },
    secondary: { label: "Get In Touch", to: "/contact" },
    published: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2000&q=80",
    alt: "A business meeting",
    eyebrow: "Our ecosystem",
    headline: "Five Businesses. One Group. One Ambition.",
    sub: "Lead Hunter, Hosting, Search, Leev Cel SME OS and Hukan SEO Auditor, working together under the LOOK AFRICA name.",
    primary: { label: "Meet The Divisions", to: "/divisions" },
    secondary: { label: "About The Group", to: "/about" },
    published: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2000&q=80",
    alt: "A team collaborating",
    eyebrow: "Technology & digital solutions",
    headline: "Technology Built For How Africa Does Business.",
    sub: "Software, hosting and digital tools designed for businesses, developers and agencies.",
    primary: { label: "What We Offer", to: "/divisions" },
    secondary: { label: "Business Enquiries", to: "/contact" },
    published: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=2000&q=80",
    alt: "Colleagues reviewing plans",
    eyebrow: "Africa and beyond",
    headline: "Opportunities Across Africa And Internationally.",
    sub: "We connect businesses, partners and opportunities with a long-term view.",
    primary: { label: "View Opportunities", to: "/industries" },
    secondary: { label: "Talk To Us", to: "/contact" },
    published: true,
  },
];
