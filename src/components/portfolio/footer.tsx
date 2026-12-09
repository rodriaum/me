import { BriefcaseBusiness, Camera, Code2 } from "lucide-react"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/rodriaum",
    icon: Code2,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rodriaum",
    icon: BriefcaseBusiness,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/rodriaum",
    icon: Camera,
  },
] as const

export function Footer() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-7 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-1">
          <p className="text-muted-foreground">
            © {new Date().getFullYear()} Rodrigo Ferreira. Built with care.
          </p>
          <p className="text-xs text-muted-foreground/70">
            Built with{" "}
            <a
              href="https://github.com/viora-studio/ui-react"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-foreground"
            >
              Viora Studio UI React
            </a>{" "}
            by me.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <Tooltip key={label}>
              <TooltipTrigger
                render={
                  <a
                    aria-label={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                }
              />
              <TooltipContent side="top">{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </div>
    </footer>
  )
}
