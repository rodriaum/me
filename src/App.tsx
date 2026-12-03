import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const projects = [
  {
    name: "Zayro",
    label: "In development",
    description:
      "Uma plataforma para ajudar negócios a criar a sua presença online, gerir domínios e transformar visitantes em clientes.",
    category: "SaaS platform",
    href: "https://zayro.rodriaum.com/pt",
    accent: "from-blue-500/20 via-indigo-500/10 to-transparent",
    mark: "Z",
    technologies: ["Next.js", "TypeScript", "Supabase", "Stripe"],
  },
  {
    name: "Viora",
    label: "In development",
    description:
      "Uma experiência social centrada em localização que aproxima pessoas e lugares através de descoberta e interação em tempo real.",
    category: "Social & location",
    href: "https://viora.rodriaum.com/",
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    mark: "V",
    technologies: ["React Native", "Spring Boot", "PostgreSQL", "LiveKit"],
  },
]

const skills = [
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
]

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  )
}

function Header() {
  const links = [
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
            R
          </span>
          <span>rodriaum</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>

        <Button asChild size="sm" className="rounded-full">
          <a href="mailto:contact@rodriaum.com">
            Get in touch <ArrowUpRight data-icon="inline-end" />
          </a>
        </Button>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] bg-[radial-gradient(ellipse_at_50%_-20%,color-mix(in_oklch,var(--primary)_17%,transparent),transparent_65%)]"
      />
      <div className="mx-auto grid min-h-[680px] max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.25fr_0.75fr] lg:py-28">
        <div>
          <Badge variant="outline" className="rounded-full px-3 py-1 font-medium">
            <span className="mr-2 size-1.5 rounded-full bg-emerald-500" />
            Full-stack developer
          </Badge>

          <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Building digital
            <br />
            things with <span className="text-primary">purpose.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            Olá, sou o Rodrigo. Desenvolvo produtos e experiências digitais,
            desde a primeira ideia até ao último detalhe.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-5">
              <a href="#projects">
                Explore my work <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-5">
              <a href="mailto:contact@rodriaum.com">
                Contact me <Mail data-icon="inline-end" />
              </a>
            </Button>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" /> Portugal / Italy
            </span>
            <span className="inline-flex items-center gap-2">
              <Code2 className="size-4" /> Software engineering
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-5 rounded-[2rem] bg-primary/10 blur-3xl" />
          <Card className="relative overflow-hidden rounded-[2rem] border-border/70 bg-card/85 shadow-2xl shadow-primary/5">
            <CardHeader className="space-y-5 p-7 pb-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-red-400/80" />
                  <span className="size-2.5 rounded-full bg-amber-400/80" />
                  <span className="size-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-muted-foreground">about.ts</span>
              </div>
              <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Terminal className="size-8" />
              </div>
              <div>
                <CardTitle className="text-2xl tracking-tight">Rodrigo Ferreira</CardTitle>
                <CardDescription className="mt-1">Full-stack developer</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="px-7 pb-7">
              <Separator className="mb-5" />
              <div className="space-y-3 font-mono text-xs leading-relaxed">
                <p><span className="text-primary">const</span> developer = {"{"}</p>
                <p className="pl-4"><span className="text-muted-foreground">focus:</span> "building products",</p>
                <p className="pl-4"><span className="text-muted-foreground">mindset:</span> "always learning",</p>
                <p className="pl-4"><span className="text-muted-foreground">coffee:</span> true,</p>
                <p>{"}"}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Java", "TypeScript", "C#", "SQL"].map((item) => (
                  <Badge key={item} variant="secondary" className="rounded-full">
                    {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="absolute -bottom-5 -left-7 hidden items-center gap-2 rounded-2xl border border-border/70 bg-card px-4 py-3 text-xs shadow-lg sm:flex">
            <Sparkles className="size-4 text-primary" />
            <span className="font-medium">Curiosity drives everything</span>
          </div>
        </div>
      </div>
      <a
        href="#about"
        className="mx-auto mb-8 flex w-fit items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        Scroll to discover <ArrowDown className="size-3.5" />
      </a>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="border-y border-border/60 bg-muted/20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <SectionHeading eyebrow="A little about me" title="Driven by curiosity. Built through code." />
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>
            Comecei o meu percurso no desenvolvimento de software entre 2022 e
            2023, movido pela curiosidade de perceber os sistemas por detrás dos
            jogos que utilizava. Foi aí que tive o primeiro contacto com Java,
            a linguagem por detrás do Minecraft Java Edition.
          </p>
          <p>
            Desde então, tenho desenvolvido continuamente as minhas
            competências técnicas com o objetivo de me tornar um programador
            Full Stack completo, com especial interesse em engenharia de
            software e cibersegurança.
          </p>
          <p>
            Para além do desenvolvimento, tenho conhecimentos de hardware,
            redes e segurança informática, com foco na proteção de sistemas,
            deteção de falhas e identificação de vulnerabilidades.
          </p>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects in progress."
          description="Produtos que estou a construir e a desenvolver. Cada um representa um desafio diferente e uma oportunidade para aprender."
        />
        <Button asChild variant="outline" className="w-fit rounded-full">
          <a href="https://github.com/rodriaum" target="_blank" rel="noreferrer">
            More on GitHub <ArrowUpRight data-icon="inline-end" />
          </a>
        </Button>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Card
            key={project.name}
            className="group overflow-hidden rounded-3xl border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
          >
            <div className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${project.accent}`}>
              <div className="absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklch,var(--border)_45%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklch,var(--border)_45%,transparent)_1px,transparent_1px)] bg-size-[28px_28px] opacity-40" />
              <div className="relative flex size-24 items-center justify-center rounded-[1.8rem] border border-white/20 bg-background/75 text-5xl font-semibold tracking-tighter shadow-2xl backdrop-blur-xl transition-transform duration-500 group-hover:scale-105">
                {project.mark}
              </div>
              <div className="absolute left-5 top-5">
                <Badge variant="secondary" className="rounded-full border border-border/50 bg-background/80 backdrop-blur">
                  {project.category}
                </Badge>
              </div>
              <span className="absolute bottom-5 right-5 font-mono text-xs text-muted-foreground">
                0{index + 1} / 02
              </span>
            </div>
            <CardHeader className="space-y-3 p-6 pb-3 sm:p-7 sm:pb-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="text-2xl tracking-tight">{project.name}</CardTitle>
                <Badge variant="outline" className="rounded-full border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
                  <span className="mr-1.5 size-1.5 rounded-full bg-emerald-500" />
                  {project.label}
                </Badge>
              </div>
              <CardDescription className="text-sm leading-7 text-muted-foreground">
                {project.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 pt-3 sm:p-7 sm:pt-3">
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <Badge key={technology} variant="secondary" className="rounded-full font-normal">
                    {technology}
                  </Badge>
                ))}
              </div>
              <Separator className="my-6" />
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                Explore project <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="border-y border-border/60 bg-muted/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <SectionHeading
          eyebrow="What I work with"
          title="Tools for turning ideas into reality."
          description="Tecnologias com que trabalho atualmente e outras que estou a explorar para alargar o meu conhecimento."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {skills.map((group) => (
            <Card key={group.title} className="rounded-2xl border-border/70 bg-card/80">
              <CardHeader className="p-6 pb-3">
                <CardTitle className="text-base">{group.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 p-6 pt-2">
                {group.items.map((skill) => (
                  <Badge key={skill} variant="secondary" className="rounded-full px-3 py-1 font-normal">
                    {skill}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_60%)]" />
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Have a project in mind?</p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Let&apos;s build something great.
        </h2>
        <p className="mx-auto mt-6 max-w-xl leading-7 text-muted-foreground">
          Estou sempre aberto a conhecer novas pessoas, trocar ideias e explorar
          oportunidades interessantes. Vamos conversar.
        </p>
        <Button asChild size="lg" className="mt-9 rounded-full px-6">
          <a href="mailto:contact@rodriaum.com">
            Say hello <Mail data-icon="inline-end" />
          </a>
        </Button>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-muted-foreground">© {new Date().getFullYear()} Rodrigo Ferreira. Built with care.</p>
        <div className="flex items-center gap-4">
          <a aria-label="GitHub" href="https://github.com/rodriaum" target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground"><Github className="size-4" /></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/rodriaum" target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground"><Linkedin className="size-4" /></a>
          <a aria-label="Instagram" href="https://www.instagram.com/rodriaum" target="_blank" rel="noreferrer" className="text-muted-foreground transition-colors hover:text-foreground"><Instagram className="size-4" /></a>
        </div>
      </div>
    </footer>
  )
}

export function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
