export type Author = {
  slug: string;
  name: string;
  role: string;
  shortBio: string;
  bio: string[];
  expertise: string[];
  location: string;
  joined: string;
  initials: string;
  /** Tailwind gradient classes used for the initials avatar. */
  accent: string;
};

export const authors: Author[] = [
  {
    slug: "praveen-nath",
    name: "Praveen Nath",
    role: "Founder & Administrator",
    shortBio:
      "Builds and maintains the TechSawai calculators, checks the formulas and writes the construction guides.",
    bio: [
      "Praveen Nath is the founder and administrator of TechSawai. He designs and maintains the calculator suite, checks each formula against published references, and writes most of the construction and hobby guides published here.",
      "His work focuses on making estimating maths explicit: every calculator shows the formula it uses, a worked example, and the assumptions behind waste allowances and rounding. When a reader reports a wrong result, he reproduces it by hand before changing the code.",
      "Praveen is based in Bikaner, Rajasthan, India. He is not a licensed contractor or structural engineer, and the guides are written for planning and budgeting rather than structural design.",
    ],
    expertise: ["Construction estimating", "Calculator design", "Web development", "Technical writing"],
    location: "Bikaner, Rajasthan, India",
    joined: "2026",
    initials: "PN",
    accent: "from-brand-500 to-teal-700",
  },
  {
    slug: "swati-sain",
    name: "Swati Sain",
    role: "Content Editor & Reviewer",
    shortBio:
      "Edits and fact-checks the TechSawai guides, with a focus on plain language and everyday craft projects.",
    bio: [
      "Swati Sain edits and reviews the guides and calculator explanations on TechSawai. She checks that each article answers the question it promises, that the steps are in a sensible order, and that the language stays plain enough to use while you are measuring or shopping.",
      "She also reviews the hobby and craft calculators, including yarn, candle, fabric and baking tools, where small unit mistakes are common and expensive.",
      "Swati is based in India. She works with the founder to correct reader reports and to keep the published and updated dates honest when a page changes.",
    ],
    expertise: ["Content editing", "Fact-checking", "Craft & hobby projects", "Plain-language writing"],
    location: "India",
    joined: "2026",
    initials: "SS",
    accent: "from-amber-500 to-rose-600",
  },
];

export const authorBySlug = (slug: string) => authors.find((author) => author.slug === slug);
