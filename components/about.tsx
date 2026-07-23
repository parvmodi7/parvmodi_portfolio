"use client"

import { Settings } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function About() {
    return (
        <section id="about" className="border-b border-border/40 py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <div className="grid gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2">
                    {/* Left: Title & Visual */}
                    <div className="flex flex-col justify-between">
                        <ScrollReveal animation="fade-right">
                            <div>
                                <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">Get to know me</span>
                                <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-6 sm:mb-8">ABOUT</h2>
                            </div>
                        </ScrollReveal>
                        <Settings className="w-16 h-16 animate-spin-slow text-primary/20 hidden lg:block" style={{ animationDuration: "10s" }} />
                    </div>

                    {/* Right: Content */}
                    <div className="flex flex-col gap-6 lg:max-w-2xl">
                        <ScrollReveal animation="fade-up" delay={0.1}>
                            <h3 className="text-base sm:text-lg md:text-xl md:text-2xl font-medium leading-relaxed text-foreground/90">
                                I&apos;m Parv Modi, a MERN Stack Developer with 1.5+ years of professional experience building scalable, production-ready web applications using React.js, Node.js, Express.js, and MongoDB.
                            </h3>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.2}>
                            <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                                I work across the full software development lifecycle, from requirements analysis to deployment and maintenance, with a strong focus on clean architecture, API design, performance optimization, and maintainable code.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal animation="fade-up" delay={0.3}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
                                <div className="space-y-3 p-5 rounded-xl border border-border/40 bg-card/50 hover:border-primary/20 transition-colors duration-300">
                                    <h4 className="text-xs font-mono text-primary uppercase tracking-wider">[ Methodology ]</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Build with practical engineering standards: reusable components, RESTful APIs, MVC patterns, code reviews, and agile collaboration to deliver reliable and scalable products.
                                    </p>
                                </div>
                                <div className="space-y-3 p-5 rounded-xl border border-border/40 bg-card/50 hover:border-primary/20 transition-colors duration-300">
                                    <h4 className="text-xs font-mono text-primary uppercase tracking-wider">[ Focus ]</h4>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        Currently focused on full-stack MERN development, TypeScript-first frontend architecture, secure authentication flows, and real-time features with WebSockets/WebRTC.
                                    </p>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
                <Settings className="w-12 h-12 animate-spin-slow text-primary/20 lg:hidden mt-12" style={{ animationDuration: "10s" }} />
            </div>
        </section>
    )
}
