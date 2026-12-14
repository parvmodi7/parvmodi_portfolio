"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, Search } from "lucide-react"
import { motion, useMotionValueEvent, useScroll } from "framer-motion"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription, SheetClose } from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { openCommandPalette } from "@/components/command-palette"
import { sections } from "@/lib/data"

export function Navbar() {
    const [active, setActive] = useState<string>("")
    const [hidden, setHidden] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (y) => {
        const prev = scrollY.getPrevious() ?? 0
        const nextHidden = y > prev && y > 300
        const nextScrolled = y > 20
        setHidden((h) => (h === nextHidden ? h : nextHidden))
        setScrolled((s) => (s === nextScrolled ? s : nextScrolled))
    })

    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
            },
            { rootMargin: "-45% 0px -50% 0px" }
        )
        sections.forEach((s) => {
            const el = document.getElementById(s.id)
            if (el) io.observe(el)
        })
        return () => io.disconnect()
    }, [])

    return (
        <motion.header
            animate={{ y: hidden ? "-100%" : "0%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`sticky top-0 z-40 w-full transition-colors duration-300 ${scrolled ? "border-b border-border/50 bg-background/70 backdrop-blur-xl" : "border-b border-transparent"}`}
        >
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link href="/" className="group flex items-center gap-1 font-mono text-base font-semibold tracking-tight">
                    <span className="text-primary transition-transform group-hover:-translate-x-0.5">&lt;</span>
                    <span>parv</span>
                    <span className="text-muted-foreground">.dev</span>
                    <span className="text-primary transition-transform group-hover:translate-x-0.5">/&gt;</span>
                </Link>

                <nav className="hidden lg:flex items-center gap-1">
                    {sections.map((item, i) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`relative px-3.5 py-2 text-xs font-mono tracking-wider transition-colors ${active === item.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                        >
                            {active === item.id && (
                                <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-muted" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
                            )}
                            <span className="relative">
                                <span className="text-primary/70">0{i + 1}.</span> {item.label}
                            </span>
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <button
                        onClick={openCommandPalette}
                        className="hidden md:inline-flex items-center gap-2 h-9 rounded-full border border-border/60 bg-muted/30 pl-3 pr-2 text-xs text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                    >
                        <Search className="h-3.5 w-3.5" />
                        Search
                        <kbd className="rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
                    </button>
                    <ThemeToggle />
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full lg:hidden">
                                <Menu className="h-5 w-5" />
                                <span className="sr-only">Toggle navigation menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[270px]">
                            <VisuallyHidden>
                                <SheetTitle>Menu</SheetTitle>
                                <SheetDescription>Navigation</SheetDescription>
                            </VisuallyHidden>
                            <div className="grid gap-1 py-8">
                                {sections.map((item, i) => (
                                    <SheetClose asChild key={item.id}>
                                        <a href={`#${item.id}`} className="flex items-baseline gap-3 px-4 py-3 rounded-lg text-lg font-semibold hover:bg-muted/50 hover:text-primary transition-colors">
                                            <span className="font-mono text-xs text-primary/70">0{i + 1}</span>
                                            {item.label}
                                        </a>
                                    </SheetClose>
                                ))}
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </motion.header>
    )
}
