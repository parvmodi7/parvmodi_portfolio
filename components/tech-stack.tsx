"use client"

import { ScrollReveal } from "./scroll-reveal"
import Image from "next/image"
import { ScrambleText } from "./scramble-text"

const technologies = [
    { name: "React", slug: "react", color: "#61DAFB" },
    { name: "Node.js", slug: "nodedotjs", color: "#339933" },
    { name: "Express.js", slug: "express", color: "#000000", darkColor: "#ffffff" },
    { name: "MongoDB", slug: "mongodb", color: "#47A248" },
    { name: "TypeScript", slug: "typescript", color: "#3178C6" },
    { name: "Tailwind CSS", slug: "tailwindcss", color: "#06B6D4" },
    { name: "JavaScript", slug: "javascript", color: "#F7DF1E" },
    { name: "Redux", slug: "redux", color: "#764ABC" },
    { name: "MySQL", slug: "mysql", color: "#4479A1" },
    { name: "PostgreSQL", slug: "postgresql", color: "#4169E1" },
    { name: "Java", slug: "oracle", color: "#F80000", local: "/logos/java.svg" },
    { name: "Next.js", slug: "nextdotjs", color: "#000000", darkColor: "#ffffff" },
]

export function TechStack() {
    return (
        <section id="tech-stack" className="py-16 sm:py-20 md:py-32 relative overflow-hidden border-b border-border/40">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/[0.03] blur-[120px] rounded-full pointer-events-none -z-10" />

            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <div className="flex flex-col items-center justify-center mb-16 md:mb-20 text-center">
                    <ScrollReveal animation="fade-up">
                        <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-4 block">Toolbox</span>
                        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4"><ScrambleText text="TECH STACK" /></h2>
                        <p className="text-muted-foreground text-xs sm:text-sm md:text-base max-w-[500px] mx-auto leading-relaxed">
                            What I reach for day to day — across the frontend, the API layer and the database.
                        </p>
                    </ScrollReveal>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 md:gap-4">
                    {technologies.map((tech, index) => (
                        <ScrollReveal
                            key={tech.name}
                            delay={index * 0.04}
                            animation="fade-up"
                        >
                            <div className="group relative flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 h-24 sm:h-28 md:h-36 rounded-xl border border-border/40 bg-card/30 overflow-hidden transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 glow-border">
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 via-primary/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                {tech.darkColor ? (
                                    <>
                                        <Image
                                            src={tech.local || `https://cdn.simpleicons.org/${tech.slug}/${tech.color.replace('#', '')}`}
                                            alt={tech.name}
                                            width={36}
                                            height={36}
                                            unoptimized
                                            className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 mb-2 sm:mb-3 md:mb-4 transition-transform duration-500 group-hover:scale-110 relative z-10 block dark:hidden"
                                        />
                                        <Image
                                            src={tech.local || `https://cdn.simpleicons.org/${tech.slug}/${tech.darkColor.replace('#', '')}`}
                                            alt={tech.name}
                                            width={36}
                                            height={36}
                                            unoptimized
                                            className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 mb-2 sm:mb-3 md:mb-4 transition-transform duration-500 group-hover:scale-110 relative z-10 hidden dark:block"
                                        />
                                    </>
                                ) : (
                                    <Image
                                        src={tech.local || `https://cdn.simpleicons.org/${tech.slug}/${tech.color.replace('#', '')}`}
                                        alt={tech.name}
                                        width={36}
                                        height={36}
                                        unoptimized
                                        className="w-6 h-6 sm:w-7 sm:h-7 md:w-9 md:h-9 mb-2 sm:mb-3 md:mb-4 transition-transform duration-500 group-hover:scale-110 relative z-10"
                                    />
                                )}

                                <span className="text-xs sm:text-sm md:text-sm font-semibold tracking-wide text-foreground/60 group-hover:text-foreground transition-colors duration-300 relative z-10">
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
