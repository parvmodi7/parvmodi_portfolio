"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Copy, Check, ArrowUp } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"

export function Contact() {
    const [copied, setCopied] = useState(false)

    const handleCopyEmail = () => {
        navigator.clipboard.writeText("parvmodi11@gmail.com")
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
    }

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <section id="contact" className="py-16 sm:py-20 md:py-32 relative bg-muted/10 border-t border-border/40">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.05] blur-[140px] rounded-full pointer-events-none -z-10" />

            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                
                {/* Header */}
                <div className="flex flex-col gap-4 mb-12 sm:mb-16 md:mb-20">
                    <ScrollReveal animation="fade-up">
                        <span className="text-xs font-mono text-primary uppercase tracking-widest block">| GET IN TOUCH |</span>
                    </ScrollReveal>
                    <ScrollReveal animation="fade-up" delay={0.1}>
                        <h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter leading-none text-foreground">
                            LET&apos;S
                            <br />
                            <span className="text-gradient">CONNECT.</span>
                        </h2>
                    </ScrollReveal>
                </div>

                <div className="grid md:grid-cols-12 gap-8 items-start">
                    {/* Left: Email CTA Card */}
                    <ScrollReveal animation="fade-right" delay={0.2} className="md:col-span-7">
                        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border/50 space-y-5 sm:space-y-6">
                            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">DIRECT EMAIL</p>
                            
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                                <a
                                    href="mailto:parvmodi11@gmail.com"
                                    className="text-lg sm:text-xl md:text-2xl font-bold text-foreground hover:text-primary transition-colors duration-300 break-all"
                                >
                                    parvmodi11@gmail.com
                                </a>

                                <button
                                    onClick={handleCopyEmail}
                                    data-hover-text="COPY"
                                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary text-xs font-mono font-bold transition-all duration-300 self-start sm:self-auto border border-primary/20"
                                >
                                    {copied ? (
                                        <>
                                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                                            <span className="text-emerald-500">COPIED!</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="w-3.5 h-3.5" />
                                            <span>COPY EMAIL</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Right: Social Links */}
                    <ScrollReveal animation="fade-left" delay={0.3} className="md:col-span-5">
                        <div className="glass-card p-6 sm:p-8 rounded-2xl border border-border/50 space-y-5 sm:space-y-6">
                            <p className="text-xs font-mono text-muted-foreground uppercase tracking-wider">CONNECT ONLINE</p>
                            
                            <div className="flex flex-col gap-3">
                                {[
                                    { label: "GITHUB", href: "https://github.com/parvmodi7", sub: "@parvmodi7" },
                                    { label: "LINKEDIN", href: "https://linkedin.com/in/parvmodi7", sub: "Parv Modi" },
                                ].map((social) => (
                                    <Link
                                        href={social.href}
                                        key={social.label}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-between p-3 sm:p-3.5 rounded-xl border border-border/40 hover:border-primary/40 hover:bg-card transition-all duration-300 group"
                                    >
                                        <div>
                                            <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">{social.label}</p>
                                            <p className="text-xs font-mono text-muted-foreground">{social.sub}</p>
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>

                {/* Footer Metadata */}
                <ScrollReveal animation="fade-up" delay={0.4}>
                    <div className="mt-12 sm:mt-16 md:mt-24 pt-6 sm:pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-[10px] sm:text-xs text-muted-foreground font-mono uppercase">
                        <p>Bhopal, Madhya Pradesh, India</p>
                        <p>&copy; {new Date().getFullYear()} Parv Modi Portfolio</p>
                        <button
                            onClick={scrollToTop}
                            className="flex items-center gap-1.5 hover:text-primary transition-colors px-3 py-1.5 rounded-full border border-border/40 hover:border-primary/40"
                        >
                            <span>BACK TO TOP</span>
                            <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </ScrollReveal>

            </div>
        </section>
    )
}

