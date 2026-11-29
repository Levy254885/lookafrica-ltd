/** "What we offer" list on the homepage (technology, digital solutions, services, brokerage). */
export type SolutionItem = {
  label: string;
  code: string;
  desc: string;
  category: string;
  image: string;
  link: string;
  published: boolean;
};

export const SOLUTIONS: SolutionItem[] = [
  {
    label: "Business services",
    code: "Business Services",
    desc: "Practical services that help organisations operate and grow across African markets.",
    category: "Services",
    image: "",
    link: "/industries",
    published: true,
  },
  {
    label: "Digital solutions",
    code: "Digital Solutions",
    desc: "Websites, platforms and digital tools that help organisations compete online.",
    category: "Digital",
    image: "",
    link: "/divisions",
    published: true,
  },
  {
    label: "Technology",
    code: "Technology & Software",
    desc: "Software and infrastructure, from SME management to hosting and deployment.",
    category: "Technology",
    image: "",
    link: "/divisions",
    published: true,
  },
  {
    label: "Brokerage",
    code: "Brokerage",
    desc: "Connecting buyers, sellers, partners and opportunities with credibility.",
    category: "Brokerage",
    image: "",
    link: "/contact",
    published: true,
  },
];
