"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ScrambleText } from "@/components/scramble-text"

const experiences = [
    {
        role: "MERN Stack Developer",
        company: "Eulogik",
        period: "Oct 2025 — Jul 2026",
        points: [
            "Developed and maintained full-stack web applications on the MERN stack.",
            "Designed and integrated RESTful APIs consumed by React frontends.",
            "Improved performance through refactoring and regular code reviews.",
            "Collaborated in agile sprints with cross-functional teams.",
        ],
        stack: ["React", "Node.js", "Express", "MongoDB", "REST", "Git"],
    },
]

export function Experience() {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] })
    const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 })

    return (
        <section id="experience" className="border-b border-border/40 py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <ScrollReveal animation="fade-right">
                    <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">03 — Career</span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-12 sm:mb-16">
                        <ScrambleText text="EXPERIENCE" />
                    </h2>
                </ScrollReveal>

                <div ref={ref} className="relative pl-8 sm:pl-12">
                    <div className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-border" />
                    <motion.div style={{ scaleY }} className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px origin-top bg-primary shadow-[0_0_10px_var(--primary)]" />

                    {experiences.map((item) => (
                        <ScrollReveal key={item.company} animation="fade-up">
                            <div className="relative grid gap-6 md:grid-cols-12 pb-4">
                                <span className="absolute -left-8 sm:-left-12 top-1.5 flex h-4 w-4 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-primary/50 bg-background">
                                    <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-primary" />
                                </span>
                                <div className="md:col-span-4">
                                    <p className="font-mono text-xs text-muted-foreground mb-2">{item.period}</p>
                                    <h3 className="text-xl sm:text-2xl font-bold">{item.role}</h3>
                                    <p className="font-mono text-sm text-primary mt-1">@ {item.company}</p>
                                </div>
                                <div className="md:col-span-8">
                                    <ul className="space-y-3">
                                        {item.points.map((p, i) => (
                                            <motion.li
                                                key={p}
                                                initial={{ opacity: 0, x: 16 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}
                                                className="flex gap-3 text-muted-foreground leading-relaxed"
                                            >
                                                <span className="font-mono text-primary select-none">▹</span>
                                                {p}
                                            </motion.li>
                                        ))}
                                    </ul>
                                    <div className="mt-6 flex flex-wrap gap-1.5">
                                        {item.stack.map((s) => (
                                            <span key={s} className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">{s}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    )
}
