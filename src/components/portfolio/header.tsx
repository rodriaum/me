import { useState } from "react"
import {
  ArrowUpRight,
  Menu,
  Moon,
  Sun,
} from "lucide-react"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const navigationLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Activity", href: "#github-activity" },
  { label: "Contact", href: "#contact" },
] as const

const CONTACT_EMAIL = "contact@e.rodriaum.com"

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const isDark = theme === "dark"

  function toggleTheme() {
    setTheme(isDark ? "light" : "dark")
  }

  return (
    <Button
      size="sm"
      variant="outline"
      className="rounded-full"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  )
}

function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <div className="md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger
          render={
            <Button
              type="button"
              aria-label="Open menu"
              variant="outline"
              size="icon"
            >
              <Menu aria-hidden="true" className="size-4" />
            </Button>
          }
        />
        <SheetContent side="right" className="w-[min(88vw,360px)] gap-0">
          <SheetHeader>
            <SheetTitle>
              <a
                href="#home"
                onClick={closeMenu}
                className="font-semibold tracking-tight"
              >
                rodriaum<span className="text-primary">.</span>
              </a>
            </SheetTitle>
          </SheetHeader>

          <nav aria-label="Mobile navigation" className="px-4">
            <div className="flex flex-col gap-1">
              {navigationLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <div className="mt-auto flex flex-col gap-3 border-t p-4">
            <Button
              className="w-full rounded-full"
              onClick={() => {
                closeMenu()
                window.location.href = `mailto:${CONTACT_EMAIL}`
              }}
            >
              Get in touch <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}

export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pb-3 pt-3 sm:px-5 sm:pb-4 sm:pt-5">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-background focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div className="mx-auto max-w-6xl">
        <div className="flex h-[68px] items-center justify-between rounded-2xl border border-border/70 bg-background/75 px-3 shadow-lg shadow-black/[0.03] backdrop-blur-2xl sm:px-4">
          <a
            href="#home"
            aria-label="Rodrigo Ferreira homepage"
            className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight"
          >
            <img
              src="https://github.com/rodriaum.png"
              alt=""
              className="size-9 rounded-xl object-cover"
            />
            <span>
              rodriaum<span className="text-primary">.</span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden flex-1 items-center justify-center md:flex"
          >
            <div className="flex items-center gap-1">
              {navigationLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>

          <div className="hidden shrink-0 items-center gap-2 md:flex">
            <ThemeToggle />
            <Button
              size="sm"
              className="rounded-full"
              onClick={() => {
                window.location.href = `mailto:${CONTACT_EMAIL}`
              }}
            >
              Get in touch <ArrowUpRight data-icon="inline-end" />
            </Button>
          </div>

          <MobileNavigation />
        </div>
      </div>
    </header>
  )
}
