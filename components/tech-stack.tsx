"use client"

import { ScrollReveal } from "./scroll-reveal"
import { Atom, Server, Database, Code2, Palette, FileCode, Box, Coffee, Blocks, Layers, Zap } from "lucide-react"

const technologies = [
    { name: "React", icon: Atom },
    { name: "Node.js", icon: Server },
    { name: "Express.js", icon: Blocks },
    { name: "MongoDB", icon: Database },
    { name: "TypeScript", icon: Code2 },
    { name: "Tailwind CSS", icon: Palette },
    { name: "JavaScript", icon: FileCode },
    { name: "Redux", icon: Box },
    { name: "MySQL", icon: Database },
    { name: "PostgreSQL", icon: Layers },
    { name: "Java", icon: Coffee },
    { name: "Next.js", icon: Zap } // Added to make an even 12 grid if needed, or keep 11
]

export function TechStack() {
    return (
        <section id="tech-stack" className="py-20 md:py-32 relative overflow-hidden">
            {/* Subtle floating background ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-10" />
            
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center mb-16 md:mb-20 text-center">
                    <ScrollReveal animation="fade-up">
                        <span className="text-sm font-mono tracking-widest text-primary uppercase mb-4 block">| Tech Arsenal |</span>
                        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4">Technologies</h2>
                        <p className="text-muted-foreground text-sm md:text-base max-w-[600px] mx-auto">
                            The tools and frameworks I use to craft exceptional digital experiences.
                        </p>
                    </ScrollReveal>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                    {technologies.map((tech, index) => (
                        <ScrollReveal 
                            key={tech.name} 
                            delay={index * 0.05} 
                            animation="fade-up"
                        >
                            <div className="group relative flex flex-col items-center justify-center p-8 h-36 md:h-44 rounded-2xl border border-border/40 bg-card/30 backdrop-blur-sm overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] hover:border-primary/30 hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.15)] dark:hover:shadow-[0_0_30px_-5px_rgba(99,102,241,0.2)]">
                                {/* Subtle inner gradient that reveals on hover */}
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                
                                <tech.icon className="w-8 h-8 md:w-10 md:h-10 mb-5 text-muted-foreground group-hover:text-primary transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 relative z-10" />
                                
                                <span className="text-sm md:text-base font-semibold tracking-wide text-foreground/80 group-hover:text-foreground transition-colors duration-300 relative z-10">
                                    {tech.name}
                                </span>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
