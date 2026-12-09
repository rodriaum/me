import { Header } from "@/components/portfolio/header"
import { Footer } from "@/components/portfolio/footer"
import {
  About,
  Contact,
  GitHubActivity,
  Hero,
  Projects,
  Skills,
} from "@/components/portfolio/sections"

export function App() {
  return (
    <div className="min-h-svh bg-background text-foreground">
      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <GitHubActivity />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App
