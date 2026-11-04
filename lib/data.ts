// Social Links (not translated)
export const socialLinks = {
  github: "https://github.com/bamkadayat",
  linkedin: "https://www.linkedin.com/in/bam-kadayat",
} as const;

// Company info (not translated)
export const currentCompany = {
  name: "Oblinor",
  url: "https://oblinor.no",
} as const;

// Tech stack per experience entry, keyed by the item's "id" in the dictionaries
export const experienceTech: Record<string, string[]> = {
  zitol: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL"],
};

// Static data (tags, urls, images) that don't need translation
export const worksStaticData = [
  {
    tags: ["React", "TypeScript", "Node.js", "Express", "Prisma", "PostgreSQL"],
    imageUrl: "/images/zitol.gif",
    liveUrl: "https://zitol.no",
    githubUrl: undefined,
  },
  {
    tags: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "Prisma", "Tailwind"],
    imageUrl: "/images/oblinor-equity-hub.gif",
    liveUrl: "https://oblinorequityhub.com",
    githubUrl: undefined,
  },
  {
    tags: ["Vue 3", "Vuex", "Pinia", "Vuetify"],
    imageUrl: "/images/oblinor-admin-portal.gif",
    liveUrl: "https://kontor.oblinor.no",
    githubUrl: undefined,
  },
  {
    tags: ["Vue.js", "TypeScript", "Vuetify", "Vuex", "PHP", "JavaScript", "MySQL", "Figma"],
    imageUrl: "/images/customer-portal.gif",
    liveUrl: undefined,
    githubUrl: undefined,
  },
  {
    tags: ["Vue.js", "TypeScript", "WordPress", "JavaScript", "PHP", "Vuetify", "MySQL", "Figma"],
    imageUrl: "/images/oblinor.gif",
    liveUrl: "https://oblinor.no",
    githubUrl: undefined,
  },
  {
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Prisma", "Next.js", "React", "Tailwind"],
    imageUrl: "/images/reiseklar.gif",
    liveUrl: "https://reiseklar.dev",
    githubUrl: undefined,
  },
  {
    tags: ["Vue.js", "SCSS", "HTML", "Figma"],
    imageUrl: "/images/bbutvikling.gif",
    liveUrl: "https://bbutvikling.no",
    githubUrl: undefined,
  },
  {
    tags: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Figma"],
    imageUrl: "/images/vyver-group.gif",
    liveUrl: "https://vdv-retail.vercel.app",
    githubUrl: undefined,
  },
];
