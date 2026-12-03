export const projects = [
  {
    name: "Zayro",
    status: "In development",
    description:
      "A platform that helps businesses build their online presence, manage domains and turn visitors into customers.",
    category: "SaaS platform",
    href: "https://zayro.rodriaum.com/pt",
    image: "/projects/zayro.webp",
    technologies: ["Next.js", "TypeScript", "Supabase", "Stripe"],
  },
  {
    name: "Viora",
    status: "In development",
    description:
      "A location-based social experience that brings people and places closer through discovery and real-time interaction.",
    category: "Social & location",
    href: "https://viora.rodriaum.com/",
    image: "/projects/viora.webp",
    technologies: ["React Native", "Spring Boot", "PostgreSQL", "LiveKit"],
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
    items: ["Python", "Go", "Node.js", "React", "Next.js", "Angular", "Lua"],
  },
  {
    title: "Tools & infrastructure",
    items: ["Git", "Docker", "AWS", "Cloudflare", "Vercel"],
  },
] as const
