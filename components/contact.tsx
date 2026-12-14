"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Copy, Check, ArrowUp } from "lucide-react"
import { motion } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { Magnetic } from "@/components/magnetic"
import { profile } from "@/lib/data"

function useIST() {
    const [t, setT] = useState("")
    useEffect(() => {
        const f = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date())
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setT(f())
        const i = setInterval(() => setT(f()), 30000)
        return () => clearInterval(i)
    }, [])
    return t
}

export function Contact() {
    const [copied, setCopied] = useState(false)
    const time = useIST()

    const copy = () => {
        navigator.clipboard.writeText(profile.email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2200)
    }

    const socials = [
        { label: "GitHub", href: profile.github, sub: "@parvmodi7" },
        { label: "LinkedIn", href: profile.linkedin, sub: "in/parvmodi7" },
        { label: "Email", href: `mailto:${profile.email}`, sub: profile.email },
        { label: "Resume", href: profile.resume, sub: "PDF download" },
    ]

    return (
        <section id="contact" className="relative overflow-hidden pt-16 sm:pt-20 md:pt-32 pb-8">
            <div className="absolute inset-0 bg-dot-grid opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] -z-10" />
            <div className="absolute left-1/2 top-1/3 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-primary/[0.06] blur-[140px] -z-10" />

            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <ScrollReveal animation="fade-up">
                    <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-6 block">06 — What&apos;s next?</span>
                </ScrollReveal>
                <ScrollReveal animation="fade-up" delay={0.05}>
                    <h2 className="text-5xl sm:text-6xl md:text-8xl lg:text-[9rem] font-black tracking-tighter leading-[0.9]">
                        Let&apos;s build
                        <br />
                        <span className="text-primary">something.</span>
                    </h2>
                </ScrollReveal>
                <ScrollReveal animation="fade-up" delay={0.1}>
                    <p className="mt-8 max-w-xl text-muted-foreground text-lg leading-relaxed">
                        I&apos;m open to full-time roles and freelance projects. Whether you have a product in mind or just want to talk shop, my inbox is open.
                    </p>
                </ScrollReveal>

                <ScrollReveal animation="fade-up" delay={0.15}>
                    <div className="mt-10 flex flex-wrap items-center gap-4">
                        <Magnetic>
                            <a
                                href={`mailto:${profile.email}`}
                                data-hover-text="SAY HI"
                                className="group relative inline-flex h-14 items-center gap-3 overflow-hidden rounded-full bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-xl shadow-primary/20"
                            >
                                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                                <span className="relative">{profile.email}</span>
                                <ArrowUpRight className="relative h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </a>
                        </Magnetic>
                        <button
                            onClick={copy}
                            data-hover-text="COPY"
                            className="inline-flex h-14 items-center gap-2 rounded-full border border-border px-6 font-mono text-sm hover:border-primary/50 transition-colors"
                        >
                            <motion.span key={String(copied)} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                                {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
                            </motion.span>
                            {copied ? "Copied!" : "Copy email"}
                        </button>
                    </div>
                </ScrollReveal>

                <div className="mt-20 sm:mt-28 grid grid-cols-2 md:grid-cols-4 border-t border-border/60">
                    {socials.map((s, i) => (
                        <ScrollReveal key={s.label} animation="fade-up" delay={i * 0.05}>
                            <a
                                href={s.href}
                                target={s.href.startsWith("http") ? "_blank" : undefined}
                                rel="noreferrer"
                                className="group flex items-start justify-between gap-2 border-b md:border-b-0 border-border/60 py-6 pr-4"
                            >
                                <div className="min-w-0">
                                    <p className="font-semibold group-hover:text-primary transition-colors">{s.label}</p>
                                    <p className="truncate font-mono text-xs text-muted-foreground">{s.sub}</p>
                                </div>
                                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                            </a>
                        </ScrollReveal>
                    ))}
                </div>

                <footer className="mt-10 flex flex-col gap-4 border-t border-border/60 pt-6 font-mono text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
                    <p>© {new Date().getFullYear()} Parv Modi · Designed &amp; built from scratch with Next.js, Tailwind &amp; Framer Motion</p>
                    <div className="flex items-center gap-5">
                        <span>Bhopal {time && `· ${time} IST`}</span>
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                            className="group inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                        >
                            Back to top
                            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                        </button>
                    </div>
                </footer>
            </div>
        </section>
    )
}
