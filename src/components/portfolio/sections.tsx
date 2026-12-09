import { useEffect, useRef, useState } from "react"
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Code2,
  MapPin,
  Terminal,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { colorToHex } from "@/lib/color"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { projects, skillGroups } from "./data"
import { SectionHeading } from "./shared"
import { ScrollReveal } from "./scroll-reveal"

const CONTACT_EMAIL = "contact@e.rodriaum.com"
const GITHUB_PROFILE = "https://github.com/rodriaum"

function HeroProfileCard() {
  const technologies = ["Java", "TypeScript", "C#", "SQL"]

  return (
    <Card className="relative overflow-hidden rounded-2xl border-border bg-card shadow-none">
      <CardHeader className="space-y-5 p-7 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-red-400/80" />
            <span className="size-2.5 rounded-full bg-amber-400/80" />
            <span className="size-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            about.ts
          </span>
        </div>

        <div className="flex size-12 items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground">
          <Terminal className="size-6" />
        </div>

        <div>
          <CardTitle className="text-2xl tracking-tight">
            Rodrigo Ferreira
          </CardTitle>
          <CardDescription className="mt-1">
            Full-stack developer
          </CardDescription>
        </div>
      </CardHeader>

      <CardContent className="px-7 pb-7">
        <div className="mb-5 h-px w-full bg-border" />

        <div className="space-y-3 font-mono text-xs leading-relaxed">
          <p>
            <span className="text-primary">const</span> developer = {"{"}
          </p>
          <p className="pl-4">
            <span className="text-muted-foreground">focus:</span> "building
            products",
          </p>
          <p className="pl-4">
            <span className="text-muted-foreground">mindset:</span> "always
            learning",
          </p>
          <p className="pl-4">
            <span className="text-muted-foreground">coffee:</span> true,
          </p>
          <p>{"}"}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative isolate">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-24 -z-10 h-[780px] bg-[radial-gradient(ellipse_at_50%_-20%,color-mix(in_oklch,var(--primary)_17%,transparent),transparent_65%)]"
      />

      <div className="mx-auto grid min-h-[680px] max-w-6xl items-center gap-14 px-5 pb-24 pt-48 sm:px-8 sm:pt-52 lg:grid-cols-[1.25fr_0.75fr] lg:pb-28 lg:pt-52">
        <div>
          <ScrollReveal blur={14} delay={0.12} distance={12} duration={1.25}>
          <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Hello, I’m <span className="text-primary">Rodrigo</span>.
          </h1>
          </ScrollReveal>

          <ScrollReveal delay={0.24} blur={8}>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            I build digital products and experiences, from the
            first idea to the finest details.
          </p>
          </ScrollReveal>

          <ScrollReveal delay={0.34}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              className="rounded-full px-5"
              onClick={() => {
                window.location.hash = "projects"
              }}
            >
              Explore my Work <ArrowRight data-icon="inline-end" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full px-5"
              onClick={() => {
                window.location.href = `mailto:${CONTACT_EMAIL}`
              }}
            >
              Contact Me
            </Button>
          </div>
          </ScrollReveal>

          <ScrollReveal delay={0.44} distance={8}>
          <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4" />
              Portugal / Italy
            </span>
            <span className="inline-flex items-center gap-2">
              <Code2 className="size-4" />
              Full-stack Developer
            </span>
          </div>
          </ScrollReveal>
        </div>

        <ScrollReveal className="relative mx-auto w-full max-w-sm" delay={0.25} distance={28} blur={12} duration={1.2}>
          <HeroProfileCard />
        </ScrollReveal>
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

export function About() {
  return (
    <section id="about" className="border-y border-border/60 bg-muted/20">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-28">
        <ScrollReveal blur={8}>
          <SectionHeading
            eyebrow="A little about me"
            title="Driven by curiosity. Built through code."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.12} blur={8}>
        <div className="space-y-5 text-base leading-8 text-muted-foreground">
          <p>
            I started my software development journey in 2022–2023, driven by
            curiosity about the systems behind the games I played. That
            curiosity led me to Java, the language behind Minecraft Java
            Edition.
          </p>
          <p>
            Since then, I’ve continued to grow my technical skills with the goal
            of becoming a well-rounded full-stack developer. I’m particularly
            interested in software engineering and cybersecurity.
          </p>
          <p>
            Beyond software development, I’m also interested in hardware,
            networking and information security, especially system protection,
            testing and vulnerability discovery.
          </p>
        </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <ScrollReveal blur={8}>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects in progress."
            description="A selection of products I’m building. Each one brings a different challenge and an opportunity to learn."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.12} distance={10}>
        <Button
          variant="outline"
          className="w-fit rounded-full"
          onClick={() => {
            window.open(GITHUB_PROFILE, "_blank", "noopener,noreferrer")
          }}
        >
          More on GitHub <ArrowUpRight data-icon="inline-end" />
        </Button>
        </ScrollReveal>
      </div>

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.name}
            delay={index * 0.1}
            distance={22}
            blur={10}
            className="h-full"
          >
            <Card
            className="group overflow-hidden rounded-2xl border-border bg-card shadow-none transition-colors duration-200 hover:border-foreground/20"
          >
            <CardHeader className="space-y-3 p-6 pb-3 sm:p-7 sm:pb-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle className="text-xl tracking-tight">
                  {project.name}
                </CardTitle>
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <span className={`size-1.5 rounded-full ${project.development ? "bg-amber-500" : "bg-emerald-500"}`} />
                  {project.development ? "Development" : "Live"}
                </span>
              </div>

              <p className="text-xs text-muted-foreground">
                {project.category}
              </p>
              <CardDescription className="text-sm leading-7 text-muted-foreground">
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 pt-3 sm:p-7 sm:pt-3">
              <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs text-muted-foreground">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="my-6 h-px w-full bg-border" />

              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                Explore project
                <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </CardContent>
          </Card>
          </ScrollReveal>
        ))}
      </div>

    </section>
  )
}

export function GitHubActivity() {
  const graphRef = useRef<HTMLDivElement>(null)
  const [graphUrl, setGraphUrl] = useState("")
  const [days, setDays] = useState("31")

  useEffect(() => {
    const updateGraphColors = () => {
      const container = graphRef.current
      if (!container) return

      const background = colorToHex(getComputedStyle(container).backgroundColor)
      const foreground = colorToHex(getComputedStyle(container).color)
      const chart = container.querySelector<HTMLElement>("[data-chart-color]")
      if (!chart) return
      const chartColor = colorToHex(getComputedStyle(chart).color)
      if (!background || !foreground || !chartColor) return

      const params = new URLSearchParams({
        username: "rodriaum",
        days,
        type: "gradient",
        area: "true",
        grid: "false",
        show_point: "false",
        hide_title: "false",
        hide_y_axis: "false",
        hide_border: "true",
        radius: "5",
        custom_title: "My Github Contribution Graph",
        bg_color: background,
        title_color: foreground,
        color: foreground,
        area_color: chartColor,
        line: chartColor,
        point: chartColor,
      })
      setGraphUrl(`https://github-act-graph.rodriaum.com/graph?${params}`)
    }

    updateGraphColors()
    const observer = new MutationObserver(updateGraphColors)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] })
    return () => observer.disconnect()
  }, [days])

  return (
    <section id="github-activity" className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <ScrollReveal blur={8}>
        <SectionHeading
          eyebrow="GitHub activity"
          title="Contributions over time."
          description="A look at my recent GitHub activity."
        />
      </ScrollReveal>

      <ScrollReveal className="mt-12" blur={8}>
        <Tabs value={days} onValueChange={setDays}>
          <TabsList aria-label="GitHub activity period">
            <TabsTrigger value="31">31 days</TabsTrigger>
            <TabsTrigger value="60">60 days</TabsTrigger>
            <TabsTrigger value="90">90 days</TabsTrigger>
          </TabsList>
          <TabsContent value={days}>
            <div ref={graphRef} className="bg-background text-foreground">
              <span data-chart-color aria-hidden="true" className="hidden text-chart-3" />
              {graphUrl && (
                <img
                  src={graphUrl}
                  alt={`Rodrigo's GitHub contribution activity over the last ${days} days`}
                  loading="lazy"
                  className="h-auto w-full rounded-xl"
                />
              )}
            </div>
          </TabsContent>
        </Tabs>
      </ScrollReveal>
    </section>
  )
}

export function Skills() {
  return (
    <section id="skills" className="border-y border-border/60 bg-muted/20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <ScrollReveal blur={8}>
          <SectionHeading
            eyebrow="What I work with"
            title="Tools for turning ideas into reality."
            description="Technologies I currently work with, alongside others I’m exploring to keep expanding my skill set."
          />
        </ScrollReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, index) => (
            <ScrollReveal
              key={group.title}
              delay={index * 0.08}
              distance={18}
              blur={7}
              className="h-full"
            >
              <Card
              className="rounded-xl border-border bg-card shadow-none transition-colors hover:border-foreground/20"
            >
              <CardHeader className="p-6 pb-3">
                <CardTitle className="text-base">{group.title}</CardTitle>
              </CardHeader>

              <CardContent className="flex flex-wrap gap-x-3 gap-y-2 p-6 pt-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </CardContent>
            </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,color-mix(in_oklch,var(--primary)_14%,transparent),transparent_60%)]"
      />

      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 lg:py-32">
        <ScrollReveal blur={12} distance={12}>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Have a project in mind?
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-6xl">
          Let&apos;s build something great.
        </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.12} blur={8}>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-muted-foreground">
          I’m always happy to meet new people, exchange ideas and explore
          interesting opportunities. Let’s talk.
        </p>
        </ScrollReveal>

        <ScrollReveal delay={0.22}>
          <Button
          size="lg"
          className="mt-9 rounded-full px-6"
          onClick={() => {
            window.location.href = `mailto:${CONTACT_EMAIL}`
          }}
        >
          Say Hello
        </Button>
        </ScrollReveal>
      </div>
    </section>
  )
}
