"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { useTheme } from "next-themes"
import { ArrowRight, Copy, Download, FolderGit2, Github, Hash, Linkedin, Moon, Search, Sun, TerminalSquare } from "lucide-react"
import { profile, projects, sections } from "@/lib/data"

type Item = { id: string; label: string; group: string; icon: React.ReactNode; hint?: string; action: () => void }

export const openCommandPalette = () => window.dispatchEvent(new Event("open-command-palette"))

export function CommandPalette() {
    const [open, setOpen] = useState(false)
    const [query, setQuery] = useState("")
    const [active, setActive] = useState(0)
    const [toast, setToast] = useState("")
    const inputRef = useRef<HTMLInputElement>(null)
    const { resolvedTheme, setTheme } = useTheme()

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault()
                setOpen((o) => !o)
            } else if (e.key === "Escape") setOpen(false)
        }
        const onOpen = () => setOpen(true)
        window.addEventListener("keydown", onKey)
        window.addEventListener("open-command-palette", onOpen)
        return () => {
            window.removeEventListener("keydown", onKey)
            window.removeEventListener("open-command-palette", onOpen)
        }
    }, [])

    useEffect(() => {
        if (open) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setQuery("")
            setActive(0)
            setTimeout(() => inputRef.current?.focus(), 30)
        }
    }, [open])

    const flash = (msg: string) => {
        setToast(msg)
        setTimeout(() => setToast(""), 1800)
    }

    const items: Item[] = useMemo(() => {
        const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
        return [
            ...sections.map((s) => ({ id: `nav-${s.id}`, label: `Go to ${s.label.toLowerCase()}`, group: "Navigate", icon: s.id === "terminal" ? <TerminalSquare className="h-4 w-4" /> : <Hash className="h-4 w-4" />, action: go(s.id) })),
            ...projects.map((p, i) => ({ id: `proj-${i}`, label: p.title, hint: p.category, group: "Projects", icon: <FolderGit2 className="h-4 w-4" />, action: () => window.open(p.href, "_blank", "noopener,noreferrer") })),
            { id: "copy-email", label: "Copy email address", hint: profile.email, group: "Actions", icon: <Copy className="h-4 w-4" />, action: () => { navigator.clipboard.writeText(profile.email); flash("Email copied to clipboard") } },
            { id: "resume", label: "Download resume", group: "Actions", icon: <Download className="h-4 w-4" />, action: () => window.open(profile.resume, "_blank") },
            { id: "theme", label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`, group: "Actions", icon: resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />, action: () => setTheme(resolvedTheme === "dark" ? "light" : "dark") },
            { id: "github", label: "Open GitHub", hint: "@parvmodi7", group: "Social", icon: <Github className="h-4 w-4" />, action: () => window.open(profile.github, "_blank") },
            { id: "linkedin", label: "Open LinkedIn", group: "Social", icon: <Linkedin className="h-4 w-4" />, action: () => window.open(profile.linkedin, "_blank") },
        ]
    }, [resolvedTheme, setTheme])

    const filtered = items.filter((i) => (i.label + " " + (i.hint ?? "") + " " + i.group).toLowerCase().includes(query.toLowerCase()))
    const groups = [...new Set(filtered.map((i) => i.group))]

    const select = (item?: Item) => {
        if (!item) return
        setOpen(false)
        setTimeout(item.action, 120)
    }

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, filtered.length - 1)) }
        else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)) }
        else if (e.key === "Enter") { e.preventDefault(); select(filtered[active]) }
    }

    return (
        <>
            <AnimatePresence>
                {open && (
                    <motion.div
                        className="fixed inset-0 z-[1500] flex items-start justify-center bg-background/60 px-4 pt-[15vh] backdrop-blur-sm"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setOpen(false)}
                    >
                        <motion.div
                            role="dialog"
                            aria-label="Command palette"
                            className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-popover shadow-2xl shadow-primary/10"
                            initial={{ opacity: 0, scale: 0.96, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: -10 }}
                            transition={{ type: "spring", stiffness: 400, damping: 30 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-3 border-b border-border px-4">
                                <Search className="h-4 w-4 text-muted-foreground" />
                                <input
                                    ref={inputRef}
                                    value={query}
                                    onChange={(e) => { setQuery(e.target.value); setActive(0) }}
                                    onKeyDown={onKeyDown}
                                    placeholder="Type a command or search…"
                                    className="h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                                />
                                <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">ESC</kbd>
                            </div>
                            <div data-lenis-prevent className="max-h-[50vh] overflow-y-auto p-2">
                                {filtered.length === 0 && <p className="px-3 py-8 text-center text-sm text-muted-foreground">No results for “{query}”</p>}
                                {groups.map((g) => (
                                    <div key={g} className="mb-1">
                                        <p className="px-3 pb-1 pt-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{g}</p>
                                        {filtered.filter((i) => i.group === g).map((item) => {
                                            const idx = filtered.indexOf(item)
                                            const isActive = idx === active
                                            return (
                                                <button
                                                    key={item.id}
                                                    onMouseMove={() => setActive(idx)}
                                                    onClick={() => select(item)}
                                                    className="relative flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm"
                                                >
                                                    {isActive && (
                                                        <motion.span layoutId="cmdk-active" className="absolute inset-0 rounded-lg bg-primary/10" transition={{ type: "spring", stiffness: 500, damping: 35 }} />
                                                    )}
                                                    <span className={`relative ${isActive ? "text-primary" : "text-muted-foreground"}`}>{item.icon}</span>
                                                    <span className="relative flex-1 truncate">{item.label}</span>
                                                    {item.hint && <span className="relative hidden truncate text-xs text-muted-foreground sm:block">{item.hint}</span>}
                                                    {isActive && <ArrowRight className="relative h-3.5 w-3.5 text-primary" />}
                                                </button>
                                            )
                                        })}
                                    </div>
                                ))}
                            </div>
                            <div className="flex items-center gap-4 border-t border-border px-4 py-2 font-mono text-[10px] text-muted-foreground">
                                <span>↑↓ navigate</span><span>↵ select</span><span className="ml-auto">⌘K / Ctrl+K</span>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {toast && (
                    <motion.div
                        className="fixed bottom-6 left-1/2 z-[1600] -translate-x-1/2 rounded-full border border-primary/30 bg-popover px-4 py-2 font-mono text-xs text-primary shadow-lg"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                    >
                        ✓ {toast}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
