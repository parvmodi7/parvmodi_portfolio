"use client"

import { ProjectCard } from "@/components/project-card"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ScrambleText } from "@/components/scramble-text"
import { projects } from "@/lib/data"

export function Works() {
    return (
        <section id="work" className="border-b border-border/40 py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <ScrollReveal animation="fade-right">
                    <div className="mb-12 sm:mb-16 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">01 — Selected work</span>
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter">
                                <ScrambleText text="PROJECTS" />
                            </h2>
                        </div>
                        <p className="max-w-sm text-sm text-muted-foreground md:text-right">
                            Products I&apos;ve designed, built and deployed — ed-tech platforms, AI dashboards and business systems. All live.
                        </p>
                    </div>
                </ScrollReveal>

                <div className="grid gap-x-8 gap-y-14 sm:gap-y-20 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <ScrollReveal key={project.title} delay={0.05 + (index % 2) * 0.12} className={index % 2 === 1 ? "md:mt-24" : ""}>
                            <ProjectCard index={index} {...project} />
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
