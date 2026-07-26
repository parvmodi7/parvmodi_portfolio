import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { Works } from "@/components/works"
import { About } from "@/components/about"
import { TechStack } from "@/components/tech-stack"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Ticker } from "@/components/ticker"

const tickerSkills = [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
    "Redux",
    "PostgreSQL",
    "MySQL",
    "Java",
    "REST APIs",
    "Git",
    "WebSocket",
    "JWT Auth",
]

const tickerRoles = [
    "Full-Stack Developer",
    "UI/UX Enthusiast",
    "API Architect",
    "Problem Solver",
    "Clean Code Advocate",
    "Performance Optimizer",
    "React Specialist",
    "MERN Stack Dev",
]

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col font-sans selection:bg-primary/20 selection:text-foreground">
      <Navbar />
      <Hero />
      <Ticker
        items={tickerSkills}
        direction="left"
        speed={25}
        separator="◆"
        className="py-5 sm:py-6 border-b border-border/40 bg-muted/20"
      />
      <Works />
      <About />
      <Experience />
      <TechStack />
      <Ticker
        items={tickerRoles}
        direction="right"
        speed={20}
        separator="●"
        className="py-5 sm:py-6 border-y border-border/40 bg-muted/20"
      />
      <Contact />
    </main>
  );
}
