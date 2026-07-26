"use client"

import { Badge } from "@/components/ui/badge"
import { ScrollReveal } from "@/components/scroll-reveal"

const experiences = [
    {
        role: "MERN STACK DEVELOPER",
        company: "Eulogik",
        period: "Oct 2025 - Jul 2026",
        description: "Develop and maintain full-stack web applications using the MERN stack, design and integrate RESTful APIs, optimize performance through refactoring and code reviews, and collaborate in agile sprints with cross-functional teams.",
    },
]

export function Experience() {
    return (
        <section id="experience" className="border-b border-border/40 py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <ScrollReveal animation="fade-right">
                    <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">Where I&apos;ve worked</span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-10 sm:mb-14">EXPERIENCE</h2>
                </ScrollReveal>

                <div className="divide-y divide-border/40 border-t border-border/40">
                    {experiences.map((item, index) => (
                        <ScrollReveal key={item.company} delay={index * 0.1}>
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 md:gap-8 py-7 sm:py-8 md:py-12 group hover:bg-muted/20 transition-colors duration-300 px-3 sm:px-4 md:px-6 rounded-lg">
                                <div className="md:col-span-4">
                                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold uppercase mb-1">{item.role}</h3>
                                    <p className="text-muted-foreground font-mono text-sm">{item.company}</p>
                                </div>
                                <div className="md:col-span-6">
                                    <p className="text-base leading-relaxed text-muted-foreground">{item.description}</p>
                                </div>
                                <div className="md:col-span-3 flex md:justify-end items-start md:items-center">
                                    <Badge variant="outline" className="rounded-full px-3 py-1 text-xs font-mono border-border/50 whitespace-nowrap shrink-0">
                                        [{item.period}]
                                    </Badge>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
