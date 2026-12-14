"use client"

import { ScrollReveal } from "@/components/scroll-reveal"
import { ScrambleText } from "@/components/scramble-text"
import { Counter } from "@/components/counter"

const stats = [
    { value: 1.5, decimals: 1, suffix: "+", label: "Years in production" },
    { value: 5, suffix: "", label: "Products shipped" },
    { value: 15, suffix: "+", label: "Technologies used" },
]

const principles = [
    { title: "Architecture first", body: "Reusable components, RESTful APIs and MVC patterns — code that the next developer can pick up without a walkthrough." },
    { title: "Performance is a feature", body: "Refactoring, profiling and code reviews to keep apps fast as they grow, not just on launch day." },
    { title: "Ship with the team", body: "Agile sprints with cross-functional teams, from requirements analysis through deployment and maintenance." },
]

export function About() {
    return (
        <section id="about" className="border-b border-border/40 py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <div className="grid gap-10 md:gap-12 lg:grid-cols-[1fr_1.4fr]">
                    <ScrollReveal animation="fade-right">
                        <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">02 — About</span>
                        <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter lg:sticky lg:top-28">
                            <ScrambleText text="ABOUT ME" />
                        </h2>
                    </ScrollReveal>

                    <div className="flex flex-col gap-8">
                        <ScrollReveal animation="fade-up" delay={0.1}>
                            <p className="text-xl sm:text-2xl md:text-3xl font-medium leading-snug tracking-tight">
                                I&apos;m Parv — a MERN stack developer with <span className="text-primary">1.5+ years</span> of professional experience building scalable, production-ready web applications with React, Node.js, Express and MongoDB.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal animation="fade-up" delay={0.15}>
                            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                                I work across the full lifecycle — requirements, API design, implementation, deployment and maintenance. Right now I&apos;m focused on TypeScript-first frontend architecture, secure authentication flows, and real-time features with WebSockets and WebRTC.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.2}>
                            <div className="grid grid-cols-3 border-y border-border/60 divide-x divide-border/60">
                                {stats.map((s) => (
                                    <div key={s.label} className="py-6 px-3 sm:px-6 first:pl-0">
                                        <p className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter">
                                            <Counter to={s.value} decimals={s.decimals} suffix={s.suffix} />
                                        </p>
                                        <p className="mt-1 font-mono text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>

                        <div className="divide-y divide-border/60">
                            {principles.map((p, i) => (
                                <ScrollReveal key={p.title} animation="fade-up" delay={0.05 * i}>
                                    <div className="group grid grid-cols-[3rem_1fr] gap-2 py-5">
                                        <span className="font-mono text-xs text-primary pt-1">/{String(i + 1).padStart(2, "0")}</span>
                                        <div>
                                            <h3 className="font-semibold text-lg transition-transform duration-300 group-hover:translate-x-1">{p.title}</h3>
                                            <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                                        </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
