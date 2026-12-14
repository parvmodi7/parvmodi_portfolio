"use client"

import { useState, useCallback, useRef } from "react"
import { ArrowRight, Github, Linkedin, Mail, Download, Command } from "lucide-react"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { DecryptedText } from "./decrypted-text"
import { Typewriter } from "./typewriter"
import { ParticleField } from "./particle-field"
import { Magnetic } from "./magnetic"
import { openCommandPalette } from "./command-palette"
import { profile } from "@/lib/data"

export function Hero() {
    const [isFlipped, setIsFlipped] = useState(false)
    const ref = useRef<HTMLElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 120])
    const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

    // subtle 3D tilt for the portrait
    const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 })
    const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 })
    const onTilt = (e: React.MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect()
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 14)
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
    }
    const resetTilt = () => { rx.set(0); ry.set(0) }

    const handleTap = useCallback(() => setIsFlipped((p) => !p), [])

    return (
        <section ref={ref} className="min-h-[calc(100svh-4rem)] flex flex-col justify-center bg-background relative overflow-hidden">
            {/* Background layers */}
            <div className="absolute inset-0 bg-dot-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] -z-10" />
            <ParticleField className="absolute inset-0 h-full w-full -z-10 opacity-60 hidden md:block" />
            <div className="absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/[0.07] blur-[120px] -z-10" />

            <motion.div style={{ y: contentY, opacity: contentOpacity }} className="w-full max-w-6xl px-5 sm:px-6 md:px-8 mx-auto pt-8 pb-24">
                <div className="grid lg:grid-cols-[1fr_360px] gap-10 lg:gap-14 items-center">
                    <div className="flex flex-col space-y-7 sm:space-y-8 lg:order-1 order-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground"
                        >
                            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-primary">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                                </span>
                                Open to opportunities
                            </span>
                            
                        </motion.div>

                        <div>
                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.2 }}
                                className="font-mono text-sm text-primary mb-3"
                            >
                                {"// hello world, I'm"}
                            </motion.p>
                            <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter text-foreground leading-[0.88]">
                                <DecryptedText text="PARV" className="block" />
                                <span className="block">
                                    <DecryptedText text="MODI" className="text-primary" />
                                    <span className="text-primary">.</span>
                                </span>
                            </h1>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 }}
                            className="space-y-3 max-w-[560px]"
                        >
                            <p className="text-lg sm:text-xl text-foreground font-medium">
                                Full-stack MERN developer. I build{" "}
                                <Typewriter
                                    className="text-primary"
                                    strings={["production web apps.", "REST APIs that scale.", "real-time dashboards.", "TypeScript-first UIs."]}
                                    typeSpeed={55}
                                    deleteSpeed={30}
                                    pauseDuration={2000}
                                />
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                {profile.experience} shipping React, Node.js and MongoDB products — from schema design and auth to the pixel-level details of the interface.
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="flex flex-wrap items-center gap-3 sm:gap-4"
                        >
                            <Magnetic>
                                <a
                                    href="#work"
                                    data-hover-text="GO"
                                    className="relative inline-flex items-center justify-center h-12 px-7 rounded-full bg-primary text-primary-foreground font-medium overflow-hidden group shadow-lg shadow-primary/20"
                                >
                                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                                    <span className="relative flex items-center gap-2">
                                        View my work
                                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                    </span>
                                </a>
                            </Magnetic>
                            <Magnetic>
                                <a
                                    href={profile.resume}
                                    download="Parv_Modi_Resume.pdf"
                                    data-hover-text="PDF"
                                    className="relative inline-flex items-center justify-center h-12 px-7 rounded-full border border-border bg-background font-medium overflow-hidden group hover:border-primary/50"
                                >
                                    <span className="absolute left-1/2 bottom-0 w-[200%] aspect-square -translate-x-1/2 translate-y-full rounded-full bg-primary/10 transition-transform duration-700 ease-out group-hover:translate-y-[10%]" />
                                    <span className="relative flex items-center gap-2">
                                        <Download className="h-4 w-4" />
                                        Resume
                                    </span>
                                </a>
                            </Magnetic>
                            <div className="flex items-center gap-1 text-muted-foreground ml-1">
                                {[
                                    { href: profile.github, icon: Github, label: "GitHub" },
                                    { href: profile.linkedin, icon: Linkedin, label: "LinkedIn" },
                                    { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
                                ].map(({ href, icon: Icon, label }) => (
                                    <Magnetic key={label} strength={0.4}>
                                        <a href={href} target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-muted hover:text-foreground transition-colors">
                                            <Icon className="h-5 w-5" />
                                            <span className="sr-only">{label}</span>
                                        </a>
                                    </Magnetic>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Portrait */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="lg:order-2 order-1 flex justify-center"
                    >
                        <div className="relative w-[260px] h-[320px] sm:w-[300px] sm:h-[370px] lg:w-[340px] lg:h-[420px] [perspective:1000px]" onMouseMove={onTilt} onMouseLeave={resetTilt}>
                            <motion.div style={{ rotateX: rx, rotateY: ry }} className="w-full h-full [transform-style:preserve-3d] group">
                                <div
                                    className={`w-full h-full relative transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? "[transform:rotateY(180deg)]" : "md:group-hover:[transform:rotateY(180deg)]"}`}
                                    onClick={handleTap}
                                    role="button"
                                    tabIndex={0}
                                    data-hover-text="FLIP"
                                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTap() }}
                                    aria-label="Flip card to see more info"
                                >
                                    {/* Front */}
                                    <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden border border-border/50 shadow-2xl">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src="/parv.png" alt="Parv Modi" className="w-full h-full object-cover" />
                                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 flex items-end justify-between font-mono text-[10px] sm:text-xs text-white/80">
                                            <span>parv.png</span>
                                            <span>{"<Developer />"}</span>
                                        </div>
                                    </div>
                                    {/* Back — a code card */}
                                    <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl border border-border/60 bg-card shadow-2xl overflow-hidden flex flex-col">
                                        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/60 bg-muted/40">
                                            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                                            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                                            <span className="ml-2 font-mono text-[10px] text-muted-foreground">parv.ts</span>
                                        </div>
                                        <pre className="flex-1 p-4 sm:p-5 font-mono text-[10px] sm:text-xs md:text-sm leading-relaxed text-left overflow-hidden">
<span className="text-purple-500 dark:text-purple-400">const</span> <span className="text-sky-600 dark:text-sky-400">parv</span> = {"{"}
{"\n"}  role: <span className="text-amber-600 dark:text-amber-300">&quot;Full-Stack Dev&quot;</span>,
{"\n"}  stack: [<span className="text-amber-600 dark:text-amber-300">&quot;Mongo&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;Express&quot;</span>,
{"\n"}          <span className="text-amber-600 dark:text-amber-300">&quot;React&quot;</span>, <span className="text-amber-600 dark:text-amber-300">&quot;Node&quot;</span>],
{"\n"}  loves: <span className="text-amber-600 dark:text-amber-300">&quot;TypeScript&quot;</span>,
{"\n"}  based: <span className="text-amber-600 dark:text-amber-300">&quot;Bhopal, IN&quot;</span>,
{"\n"}  hireable: <span className="text-primary">true</span>,
{"\n"}{"}"}
{"\n\n"}<span className="text-muted-foreground">{"// let's build something"}</span>
                                        </pre>
                                    </div>
                                </div>
                            </motion.div>

                            <div className="absolute -bottom-5 -left-6 sm:-left-10 bg-card border border-border/60 p-3 sm:p-4 rounded-xl shadow-xl hidden md:block [transform:translateZ(40px)]">
                                <p className="font-bold text-lg tabular-nums">1.5+ yrs</p>
                                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Production experience</p>
                            </div>
                            <div className="absolute -top-4 -right-4 sm:-right-8 bg-card border border-border/60 px-3 py-2 rounded-xl shadow-xl hidden md:flex items-center gap-2 font-mono text-xs">
                                <span className="h-2 w-2 rounded-full bg-primary" />5 shipped projects
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.div>

            {/* Bottom bar */}
            <div className="absolute bottom-6 inset-x-0 max-w-6xl mx-auto px-5 sm:px-6 md:px-8 flex items-center justify-between font-mono text-[10px] sm:text-xs text-muted-foreground">
                <button onClick={openCommandPalette} data-hover-text="⌘K" className="hidden sm:inline-flex items-center gap-2 hover:text-foreground transition-colors">
                    Press
                    <kbd className="inline-flex items-center gap-0.5 rounded border border-border bg-muted/50 px-1.5 py-0.5"><Command className="h-3 w-3" />K</kbd>
                    to navigate
                </button>
                <a href="#work" className="inline-flex items-center gap-3 hover:text-foreground transition-colors mx-auto sm:mx-0">
                    Scroll
                    <span className="relative h-8 w-[1px] overflow-hidden bg-border">
                        <motion.span
                            className="absolute left-0 top-0 h-1/2 w-full bg-primary"
                            animate={{ y: ["-100%", "200%"] }}
                            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </span>
                </a>
            </div>
        </section>
    )
}
