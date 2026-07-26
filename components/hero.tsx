"use client"

import { useState, useCallback } from "react"
import { ArrowRight, Github, Linkedin, Mail, Download } from "lucide-react"
import { DecryptedText } from "./decrypted-text"
import { Typewriter } from "./typewriter"
import { motion } from "framer-motion"

export function Hero() {
    const [isFlipped, setIsFlipped] = useState(false)

    const handleTap = useCallback(() => {
        setIsFlipped((prev) => !prev)
    }, [])

    return (
        <section className="min-h-[90vh] min-h-[svh] flex items-center justify-center bg-background relative overflow-hidden">
            {/* Refined gradient background */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background -z-10" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/[0.03] via-transparent to-transparent -z-10" />

            {/* Subtle grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px)] bg-[size:60px_60px] opacity-[0.15] -z-10" />

            <div className="container px-5 sm:px-6 md:px-8 mx-auto">
                <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-0 items-center">

                    <div className="flex flex-col space-y-6 sm:space-y-8 lg:order-1 order-2 lg:pr-16 lg:border-r lg:border-border/50">
                        <div className="space-y-4 sm:space-y-5">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.1 }}
                                className="flex items-center gap-2"
                            >
                                <span className="relative flex h-2.5 w-2.5">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                                </span>
                                <span className="text-xs font-mono tracking-wider text-muted-foreground uppercase">
                                    Available for work
                                </span>
                            </motion.div>

                            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-foreground leading-[1.05]">
                                <DecryptedText text="PARV" /> <br className="hidden md:block" /> <DecryptedText text="MODI" />
                            </h1>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                                className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-[600px] leading-relaxed"
                            >
                                <span className="text-foreground font-semibold">I build </span>
                                <Typewriter
                                    strings={[
                                        "scalable web applications",
                                        "modern digital experiences",
                                        "robust full-stack solutions",
                                        "clean & maintainable code",
                                        "performant user interfaces",
                                    ]}
                                    typeSpeed={60}
                                    deleteSpeed={35}
                                    pauseDuration={2200}
                                />
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.7 }}
                            className="flex flex-wrap gap-3 sm:gap-4"
                        >
                            <a
                                href="/resume.pdf"
                                download="Parv_Modi_Resume.pdf"
                                className="relative inline-flex items-center justify-center h-11 sm:h-12 px-6 sm:px-8 rounded-full bg-primary text-primary-foreground font-medium overflow-hidden group transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                            >
                                <span className="absolute left-1/2 bottom-0 w-[200%] aspect-square -translate-x-1/2 translate-y-full rounded-full bg-primary-foreground/10 transition-transform duration-500 ease-in-out group-hover:translate-y-[10%]"></span>
                                <span className="relative z-10 flex items-center gap-2">
                                    <Download className="h-4 w-4" />
                                    Resume
                                </span>
                            </a>

                            <a
                                href="#contact"
                                className="relative inline-flex items-center justify-center h-11 sm:h-12 px-6 sm:px-8 rounded-full border border-border bg-background font-medium overflow-hidden group transition-all duration-300 hover:scale-105 hover:border-primary/50 text-foreground hover:shadow-lg hover:shadow-primary/5"
                            >
                                <span className="absolute left-1/2 bottom-0 w-[200%] aspect-square -translate-x-1/2 translate-y-full rounded-full bg-primary/10 transition-transform duration-700 ease-in-out group-hover:translate-y-[10%]"></span>
                                <span className="relative z-10 flex items-center gap-2">
                                    Contact Me
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </span>
                            </a>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.9 }}
                            className="flex items-center gap-4 sm:gap-5 text-muted-foreground"
                        >
                            <a href="https://github.com/parvmodi7" target="_blank" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-muted/50 hover:text-foreground transition-colors duration-300 hover:scale-110 text-muted-foreground">
                                <Github className="h-5 w-5" />
                                <span className="sr-only">GitHub</span>
                            </a>
                            <a href="https://www.linkedin.com/in/parvmodi7" target="_blank" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-muted/50 hover:text-foreground transition-colors duration-300 hover:scale-110 text-muted-foreground">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </a>
                            <a href="mailto:parvmodi11@gmail.com" className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-muted/50 hover:text-foreground transition-colors duration-300 hover:scale-110 text-muted-foreground">
                                <Mail className="h-5 w-5" />
                                <span className="sr-only">Email</span>
                            </a>
                        </motion.div>
                    </div>

                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="lg:order-2 order-1 flex justify-center lg:justify-end relative lg:pl-16"
                    >
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-primary/[0.06] blur-[80px] -z-10" />

                        <div className="relative w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] md:w-[420px] md:h-[420px] group [perspective:1000px]">
                            {/* Flip container — hover on desktop, tap on mobile */}
                            <div
                                className={`w-full h-full relative transition-all duration-700 [transform-style:preserve-3d] ${
                                    isFlipped
                                        ? "[transform:rotateY(180deg)]"
                                        : "group-hover:[transform:rotateY(180deg)]"
                                }`}
                                onClick={handleTap}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") handleTap() }}
                                aria-label="Flip card to see more info"
                            >
                                {/* Front Side */}
                                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl overflow-hidden cursor-pointer">
                                    <img
                                        src="parv.png"
                                        alt="Parv Modi"
                                        className="w-full h-full object-cover shadow-2xl border border-border/30"
                                    />
                                    {/* Desktop: Hover me */}
                                    <div className="absolute inset-0 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none md:flex hidden">
                                        <span className="text-xs font-mono tracking-wider text-white/80 bg-black/40 backdrop-blur-sm px-4 py-1.5 rounded-full">
                                            Hover me
                                        </span>
                                    </div>
                                    {/* Mobile: Tap me */}
                                    <div className="absolute inset-0 flex items-end justify-center pb-6 md:hidden pointer-events-none">
                                        <span className={`text-xs font-mono tracking-wider text-white/80 bg-black/40 backdrop-blur-sm px-4 py-1.5 rounded-full transition-opacity duration-300 ${isFlipped ? "opacity-0" : "opacity-100"}`}>
                                            Tap me
                                        </span>
                                    </div>
                                </div>
                                {/* Back Side */}
                                <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl [transform:rotateY(180deg)] bg-card border border-border/30 shadow-2xl flex flex-col items-center justify-center p-5 sm:p-6 md:p-8 text-center text-card-foreground cursor-pointer">
                                    <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-2 sm:mb-3 tracking-tight">Parv Modi</h3>
                                    <p className="text-xs sm:text-sm md:text-base text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
                                        Full-Stack Developer turning ideas into elegant, interactive digital experiences.
                                    </p>
                                    <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                                        {["React", "Next.js", "TypeScript", "Tailwind"].map((tag) => (
                                            <span key={tag} className="px-2.5 sm:px-3 py-0.5 sm:py-1 bg-primary/10 text-primary text-[10px] sm:text-xs font-medium rounded-full border border-primary/20">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {/* Mobile: Tap back hint */}
                                    <span className="mt-6 text-xs font-mono tracking-wider text-muted-foreground md:hidden">
                                        Tap to flip back
                                    </span>
                                </div>
                            </div>
                            {/* Floating Card */}
                            <div className="absolute -bottom-2 -left-4 sm:-left-8 bg-card border border-border/50 text-card-foreground p-3 sm:p-4 rounded-xl shadow-xl hidden md:block animate-in fade-in slide-in-from-bottom-10 duration-1000 z-10 transition-all duration-500 group-hover:-translate-y-3 group-hover:shadow-2xl">
                                <p className="font-bold text-base sm:text-lg">1+ Years</p>
                                <p className="text-sm text-muted-foreground">Experience</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
