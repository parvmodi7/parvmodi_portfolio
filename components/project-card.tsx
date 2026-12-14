"use client"

import Image from "next/image"
import { useRef } from "react"
import { ArrowUpRight, Github } from "lucide-react"
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion"

interface ProjectCardProps {
    index: number
    title: string
    category: string
    year: string
    image: string
    tags: string[]
    href: string
    github?: string
}

export function ProjectCard({ index, title, category, year, image, tags, href, github }: ProjectCardProps) {
    const ref = useRef<HTMLDivElement>(null)
    const mx = useMotionValue(50)
    const my = useMotionValue(50)
    const rx = useSpring(0, { stiffness: 150, damping: 18 })
    const ry = useSpring(0, { stiffness: 150, damping: 18 })
    const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, color-mix(in oklch, var(--primary) 22%, transparent), transparent 60%)`

    const onMove = (e: React.MouseEvent) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        mx.set(px * 100)
        my.set(py * 100)
        ry.set((px - 0.5) * 6)
        rx.set(-(py - 0.5) * 6)
    }
    const onLeave = () => { rx.set(0); ry.set(0) }
    const open = () => window.open(href, "_blank", "noopener,noreferrer")
    const host = new URL(href).host

    return (
        <div
            onClick={open}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") open() }}
            role="link"
            tabIndex={0}
            data-hover-text="VISIT"
            className="group block [perspective:1200px] outline-none"
        >
            <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-border/60 pb-3">
                <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="truncate text-xl sm:text-2xl md:text-3xl font-bold tracking-tight transition-colors duration-300 group-hover:text-primary">
                        {title}
                    </h3>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">{year}</span>
            </div>

            <motion.div
                ref={ref}
                onMouseMove={onMove}
                onMouseLeave={onLeave}
                style={{ rotateX: rx, rotateY: ry }}
                className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border/60 bg-muted shadow-sm transition-shadow duration-500 group-hover:shadow-2xl group-hover:shadow-primary/10"
            >
                {/* browser chrome */}
                <div className="absolute inset-x-0 top-0 z-20 flex h-8 items-center gap-1.5 border-b border-border/60 bg-background px-3">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                    <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                    <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                    <span className="mx-auto truncate rounded bg-muted px-3 py-0.5 font-mono text-[10px] text-muted-foreground">{host}</span>
                </div>
                <div className="absolute inset-0 top-8">
                    <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                </div>
                <motion.div className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover:opacity-100" style={{ background: spotlight }} />
                <div className="absolute inset-x-0 bottom-0 z-10 flex translate-y-full items-center justify-between bg-gradient-to-t from-black/80 to-transparent p-4 pt-10 transition-transform duration-500 ease-out group-hover:translate-y-0">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" />
                        Live — visit site
                    </span>
                    <span className="rounded-full bg-white/15 p-2"><ArrowUpRight className="h-4 w-4 text-white" /></span>
                </div>
            </motion.div>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <p className="w-full text-sm text-muted-foreground">{category}</p>
                <div className="flex flex-1 flex-wrap gap-1.5">
                    {tags.map((tag) => (
                        <span key={tag} className="rounded-md border border-border/60 bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                            {tag}
                        </span>
                    ))}
                </div>
                {github && (
                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        data-hover-text="CODE"
                        className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
                    >
                        <Github className="h-3.5 w-3.5" />
                        source
                    </a>
                )}
            </div>
        </div>
    )
}
