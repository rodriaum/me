export const projects = [
  {
    name: "Zayro",
    development: true,
    description:
      "A platform that helps businesses build their online presence, manage domains and turn visitors into customers.",
    category: "SaaS platform",
    href: "https://zayro.rodriaum.com/pt",
    technologies: ["Next.js", "TypeScript", "Supabase", "Stripe"],
  },
  {
    name: "Viora",
    development: true,
    description:
      "A location-based social experience that brings people and places closer through discovery and real-time interaction.",
    category: "Social & location",
    href: "https://viora.rodriaum.com/",
    technologies: ["React Native", "Spring Boot", "PostgreSQL", "LiveKit"],
  },
  {
    name: "GitHub Readme Activity Graph",
    development: false,
    description:
      "A customizable activity graph that displays GitHub contributions in profile READMEs.",
    category: "Developer tool",
    href: "https://github-act-graph.rodriaum.com/",
    technologies: ["Next.js", "React", "TypeScript"],
  },
  {
    name: "Viora Studio UI",
    development: false,
    description:
      "A shared React component library and design system for building consistent interfaces.",
    category: "UI library",
    href: "https://tpl-viora.rodriaum.com/",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
  },
] as const

export const skillGroups = [
  {
    title: "Languages & frameworks",
    items: ["Java", "Spring", "C#", ".NET", "JavaScript", "TypeScript"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    title: "Exploring",
    items: ["Python", "Go", "Node.js", "React", "Next.js", "Angular", "Lua", "Vite", "React Native"],
  },
  {
    title: "Tools & infrastructure",
    items: ["Git", "Docker", "AWS", "Cloudflare", "Vercel"],
  },
] as const
