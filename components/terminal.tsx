"use client"

import { ReactNode, useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { useInView } from "framer-motion"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ScrambleText } from "@/components/scramble-text"
import { profile, projects, skills } from "@/lib/data"

type Line = { id: number; node: ReactNode }

const COMMANDS = ["help", "whoami", "about", "skills", "projects", "open", "experience", "contact", "social", "resume", "theme", "neofetch", "ls", "date", "echo", "history", "clear", "sudo"] as const

const Accent = ({ children }: { children: ReactNode }) => <span className="text-primary">{children}</span>
const Dim = ({ children }: { children: ReactNode }) => <span className="text-muted-foreground dark:text-foreground/55">{children}</span>

function Ascii() {
    return (
        <pre className="text-primary leading-tight text-[10px] sm:text-xs">{String.raw`
 ____   _    ______     __
|  _ \ / \  |  _ \ \   / /
| |_) / _ \ | |_) \ \ / /
|  __/ ___ \|  _ < \ V /
|_| /_/   \_\_| \_\ \_/
`}</pre>
    )
}

export function Terminal() {
    const { setTheme, resolvedTheme } = useTheme()
    const [lines, setLines] = useState<Line[]>([])
    const [input, setInput] = useState("")
    const [history, setHistory] = useState<string[]>([])
    const [hIndex, setHIndex] = useState(-1)
    const idRef = useRef(0)
    const scrollRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)
    const sectionRef = useRef<HTMLDivElement>(null)
    const inView = useInView(sectionRef, { once: true, margin: "-20%" })
    const booted = useRef(false)

    const push = (...nodes: ReactNode[]) =>
        setLines((prev) => [...prev, ...nodes.map((node) => ({ id: idRef.current++, node }))])

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
    }, [lines])

    // Auto-run a welcome command when it first scrolls into view
    useEffect(() => {
        if (!inView || booted.current) return
        booted.current = true
        const demo = "neofetch"
        let i = 0
        const t = setInterval(() => {
            i++
            setInput(demo.slice(0, i))
            if (i === demo.length) {
                clearInterval(t)
                setTimeout(() => {
                    run(demo)
                    setInput("")
                    push(<Dim>Type <Accent>help</Accent> to see what else I can do. Try <Accent>Tab</Accent> to autocomplete and <Accent>↑/↓</Accent> for history.</Dim>)
                }, 350)
            }
        }, 90)
        return () => clearInterval(t)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView])

    const run = (raw: string) => {
        const cmdline = raw.trim()
        push(
            <span>
                <Accent>visitor@parv</Accent>
                <Dim>:~$ </Dim>
                {cmdline}
            </span>
        )
        if (!cmdline) return
        setHistory((h) => [cmdline, ...h])
        setHIndex(-1)
        const [cmd, ...args] = cmdline.split(/\s+/)

        switch (cmd.toLowerCase()) {
            case "help":
                push(
                    <div className="grid grid-cols-[110px_1fr] gap-x-4 gap-y-0.5">
                        {[
                            ["whoami", "who is Parv?"],
                            ["about", "short bio"],
                            ["skills", "tech I work with"],
                            ["projects", "list my projects"],
                            ["open <n>", "open project n in a new tab"],
                            ["experience", "where I've worked"],
                            ["contact", "how to reach me"],
                            ["social", "GitHub & LinkedIn"],
                            ["resume", "download my resume"],
                            ["theme <d|l>", "switch dark / light"],
                            ["neofetch", "system info"],
                            ["clear", "clear the screen"],
                        ].map(([c, d]) => (
                            <div key={c} className="contents">
                                <Accent>{c}</Accent>
                                <Dim>{d}</Dim>
                            </div>
                        ))}
                    </div>
                )
                break
            case "whoami":
                push(<span>{profile.name} — {profile.role} · {profile.experience} building production web apps.</span>)
                break
            case "about":
                push(
                    <span>
                        MERN developer who cares about clean architecture, API design and performance. Currently focused on TypeScript-first frontends, secure auth flows and real-time features with WebSockets/WebRTC.
                    </span>
                )
                break
            case "skills":
                push(
                    <div className="space-y-0.5">
                        {Object.entries(skills).map(([k, v]) => (
                            <div key={k}>
                                <Accent>{k.padEnd(9, " ")}</Accent> <Dim>→</Dim> {v.join(", ")}
                            </div>
                        ))}
                    </div>
                )
                break
            case "ls":
            case "projects":
                push(
                    <div className="space-y-0.5">
                        {projects.map((p, i) => (
                            <div key={p.title}>
                                <Dim>[{i + 1}]</Dim> <Accent>{p.title.toLowerCase().replace(/\s+/g, "-")}</Accent> <Dim>— {p.category} ({p.year})</Dim>
                            </div>
                        ))}
                        <Dim>Run `open 1` to launch one.</Dim>
                    </div>
                )
                break
            case "open": {
                const n = Number(args[0])
                const p = projects[n - 1]
                if (!p) {
                    push(<span className="text-destructive-foreground">open: expected a number between 1 and {projects.length}</span>)
                } else {
                    push(<Dim>Opening {p.title} → {p.href}</Dim>)
                    window.open(p.href, "_blank", "noopener,noreferrer")
                }
                break
            }
            case "experience":
                push(
                    <span>
                        <Accent>Eulogik</Accent> — MERN Stack Developer <Dim>(Oct 2025 – Jul 2026)</Dim>
                    </span>
                )
                break
            case "contact":
                push(
                    <span>
                        email: <a className="underline decoration-primary/50 hover:text-primary" href={`mailto:${profile.email}`}>{profile.email}</a>
                        <Dim> · {profile.location}</Dim>
                    </span>
                )
                break
            case "social":
                push(
                    <div>
                        <div>github   → <a className="hover:text-primary underline decoration-primary/40" href={profile.github} target="_blank" rel="noreferrer">{profile.github}</a></div>
                        <div>linkedin → <a className="hover:text-primary underline decoration-primary/40" href={profile.linkedin} target="_blank" rel="noreferrer">{profile.linkedin}</a></div>
                    </div>
                )
                break
            case "resume":
                push(<Dim>Downloading resume…</Dim>)
                window.open(profile.resume, "_blank")
                break
            case "theme": {
                const a = (args[0] || "").toLowerCase()
                const next = a.startsWith("d") ? "dark" : a.startsWith("l") ? "light" : resolvedTheme === "dark" ? "light" : "dark"
                setTheme(next)
                push(<Dim>theme set to {next}</Dim>)
                break
            }
            case "neofetch":
                push(
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-8">
                        <Ascii />
                        <div className="space-y-0.5">
                            <div><Accent>visitor</Accent>@<Accent>parv.dev</Accent></div>
                            <Dim>-----------------</Dim>
                            <div><Accent>Name</Accent>: {profile.name}</div>
                            <div><Accent>Role</Accent>: {profile.role}</div>
                            <div><Accent>Uptime</Accent>: {profile.experience} professional</div>
                            <div><Accent>Stack</Accent>: MongoDB · Express · React · Node</div>
                            <div><Accent>Shell</Accent>: TypeScript</div>
                            <div><Accent>Location</Accent>: Bhopal, IN</div>
                            <div className="flex gap-1 pt-1">
                                {["bg-red-500", "bg-yellow-500", "bg-green-500", "bg-cyan-500", "bg-blue-500", "bg-purple-500"].map((c) => (
                                    <span key={c} className={`h-3 w-5 ${c}`} />
                                ))}
                            </div>
                        </div>
                    </div>
                )
                break
            case "date":
                push(<span>{new Date().toString()}</span>)
                break
            case "echo":
                push(<span>{args.join(" ")}</span>)
                break
            case "history":
                push(<Dim>{[cmdline, ...history].slice().reverse().map((h, i) => `${i + 1}  ${h}`).join("\n")}</Dim>)
                break
            case "clear":
                setLines([])
                break
            case "sudo":
                if (args.join(" ").toLowerCase().includes("hire")) {
                    push(<Accent>[sudo] permission granted ✓ — great choice. Reach me at {profile.email}</Accent>)
                } else {
                    push(<span className="text-destructive-foreground">visitor is not in the sudoers file. This incident will be reported. (try `sudo hire-parv`)</span>)
                }
                break
            default:
                push(<span>command not found: {cmd}. Type <Accent>help</Accent>.</span>)
        }
    }

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            run(input)
            setInput("")
        } else if (e.key === "ArrowUp") {
            e.preventDefault()
            const n = Math.min(hIndex + 1, history.length - 1)
            if (history[n] !== undefined) { setHIndex(n); setInput(history[n]) }
        } else if (e.key === "ArrowDown") {
            e.preventDefault()
            const n = hIndex - 1
            setHIndex(Math.max(n, -1))
            setInput(n >= 0 ? history[n] : "")
        } else if (e.key === "Tab") {
            e.preventDefault()
            const match = COMMANDS.filter((c) => c.startsWith(input.toLowerCase()))
            if (match.length === 1) setInput(match[0] + " ")
            else if (match.length > 1) push(<Dim>{match.join("  ")}</Dim>)
        } else if (e.key === "l" && e.ctrlKey) {
            e.preventDefault()
            setLines([])
        }
    }

    return (
        <section id="terminal" className="border-b border-border/40 py-14 sm:py-16 md:py-28 relative">
            <div className="container mx-auto px-5 sm:px-6 md:px-8" ref={sectionRef}>
                <ScrollReveal animation="fade-right">
                    <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">05 — Interactive shell</span>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter mb-4">
                        <ScrambleText text="TALK TO MY CLI" />
                    </h2>
                    <p className="text-muted-foreground mb-10 sm:mb-12 max-w-xl">
                        Prefer the command line? Explore my work the developer way. Type <code className="font-mono text-primary">help</code> to start.
                    </p>
                </ScrollReveal>

                <ScrollReveal animation="zoom-in" delay={0.1}>
                    <div
                        className="glow-border rounded-xl border border-border/60 bg-card shadow-2xl shadow-primary/5 overflow-hidden dark:border-primary/25 dark:bg-[oklch(0.19_0.022_160)] dark:shadow-[0_0_0_1px_color-mix(in_oklch,var(--primary)_8%,transparent),0_30px_80px_-20px_color-mix(in_oklch,var(--primary)_25%,transparent)]"
                        onClick={() => inputRef.current?.focus({ preventScroll: true })}
                    >
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/60 bg-muted/40 dark:border-primary/15 dark:bg-[oklch(0.235_0.024_160)]">
                            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                            <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                            <span className="ml-3 font-mono text-xs text-muted-foreground dark:text-foreground/60">visitor@parv: ~ — zsh</span>
                        </div>
                        <div
                            ref={scrollRef}
                            data-lenis-prevent
                            className="h-[380px] sm:h-[420px] overflow-y-auto p-4 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed whitespace-pre-wrap dark:text-foreground/90"
                        >
                            <Dim>Last login: {"today"} on ttys001</Dim>
                            {lines.map((l) => (
                                <div key={l.id} className="mt-1 animate-in fade-in slide-in-from-bottom-1 duration-300">{l.node}</div>
                            ))}
                            <div className="relative mt-1 flex items-center">
                                <Accent>visitor@parv</Accent>
                                <Dim>:~$&nbsp;</Dim>
                                <span>{input}</span>
                                <span className="caret" />
                                <input
                                    ref={inputRef}
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyDown={onKeyDown}
                                    className="absolute opacity-0 w-px h-px"
                                    aria-label="Terminal input"
                                    autoComplete="off"
                                    autoCapitalize="off"
                                    spellCheck={false}
                                />
                            </div>
                        </div>
                    </div>
                </ScrollReveal>
            </div>
        </section>
    )
}
