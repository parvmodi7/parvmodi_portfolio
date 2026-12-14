"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, GitFork, Star } from "lucide-react"
import { ScrollReveal } from "@/components/scroll-reveal"
import { ScrambleText } from "@/components/scramble-text"
import { profile } from "@/lib/data"

const USER = "parvmodi7"

type Repo = {
    id: number
    name: string
    description: string | null
    html_url: string
    language: string | null
    stargazers_count: number
    forks_count: number
    pushed_at: string
    fork: boolean
}
type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }

const langColors: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    HTML: "#e34c26",
    CSS: "#663399",
    Java: "#b07219",
    EJS: "#a91e50",
    Python: "#3572A5",
}

function timeAgo(iso: string) {
    const s = (Date.now() - new Date(iso).getTime()) / 1000
    const units: [number, string][] = [[31536000, "y"], [2592000, "mo"], [86400, "d"], [3600, "h"], [60, "m"]]
    for (const [sec, u] of units) if (s >= sec) return `${Math.floor(s / sec)}${u} ago`
    return "just now"
}

export function GithubActivity() {
    const [repos, setRepos] = useState<Repo[] | null>(null)
    const [user, setUser] = useState<{ public_repos: number; followers: number } | null>(null)
    const [days, setDays] = useState<Day[] | null>(null)
    const [total, setTotal] = useState<number | null>(null)
    const [error, setError] = useState(false)

    useEffect(() => {
        const ctrl = new AbortController()
        const opts = { signal: ctrl.signal }
        Promise.all([
            fetch(`https://api.github.com/users/${USER}/repos?sort=pushed&per_page=100`, opts).then((r) => (r.ok ? r.json() : Promise.reject())),
            fetch(`https://api.github.com/users/${USER}`, opts).then((r) => (r.ok ? r.json() : Promise.reject())),
        ])
            .then(([r, u]) => {
                setRepos((r as Repo[]).filter((x) => !x.fork))
                setUser(u)
            })
            .catch((e) => { if (e?.name !== "AbortError") setError(true) })

        fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, opts)
            .then((r) => (r.ok ? r.json() : Promise.reject()))
            .then((d: { contributions: Day[]; total: Record<string, number> }) => {
                setDays(d.contributions)
                setTotal(Object.values(d.total).reduce((a, b) => a + b, 0))
            })
            .catch(() => {})
        return () => ctrl.abort()
    }, [])

    const languages = useMemo(() => {
        if (!repos) return []
        const counts: Record<string, number> = {}
        repos.forEach((r) => { if (r.language) counts[r.language] = (counts[r.language] || 0) + 1 })
        const sum = Object.values(counts).reduce((a, b) => a + b, 0) || 1
        return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([name, n]) => ({ name, pct: (n / sum) * 100 }))
    }, [repos])

    const weeks = useMemo(() => {
        if (!days) return []
        const out: Day[][] = []
        // pad so first column starts on Sunday
        const pad = new Date(days[0].date).getDay()
        const all = [...Array(pad).fill(null), ...days] as (Day | null)[]
        for (let i = 0; i < all.length; i += 7) out.push(all.slice(i, i + 7) as Day[])
        return out
    }, [days])

    const levelClass = ["bg-muted", "bg-primary/25", "bg-primary/45", "bg-primary/70", "bg-primary"]

    return (
        <section id="github" className="border-b border-border/40 py-14 sm:py-16 md:py-28">
            <div className="container mx-auto px-5 sm:px-6 md:px-8">
                <ScrollReveal animation="fade-right">
                    <div className="mb-10 sm:mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <span className="text-xs font-mono tracking-widest text-primary/70 uppercase mb-3 block">04 — Open source</span>
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tighter">
                                <ScrambleText text="GITHUB ACTIVITY" />
                            </h2>
                        </div>
                        <a href={profile.github} target="_blank" rel="noreferrer" data-hover-text="OPEN" className="group inline-flex items-center gap-2 font-mono text-sm text-muted-foreground hover:text-foreground transition-colors">
                            github.com/{USER}
                            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                    </div>
                </ScrollReveal>

                {/* Stat row */}
                <ScrollReveal animation="fade-up" delay={0.05}>
                    <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-border/50 border border-border/50 rounded-xl overflow-hidden mb-6">
                        {[
                            { k: "Contributions · last year", v: total },
                            { k: "Public repositories", v: user?.public_repos },
                            { k: "Followers", v: user?.followers },
                            { k: "Last push", v: repos?.[0] ? timeAgo(repos[0].pushed_at) : undefined },
                        ].map((s) => (
                            <div key={s.k} className="p-4 sm:p-6 bg-card/40">
                                <p className="text-2xl sm:text-3xl font-bold tabular-nums tracking-tight">
                                    {s.v ?? <span className="inline-block h-7 w-16 animate-pulse rounded bg-muted align-middle" />}
                                </p>
                                <p className="mt-1 font-mono text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground">{s.k}</p>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>

                {/* Contribution graph */}
                {weeks.length > 0 && (
                    <ScrollReveal animation="fade-up" delay={0.1}>
                        <div className="rounded-xl border border-border/50 bg-card/40 p-4 sm:p-6 mb-6">
                            <div className="flex items-center justify-between mb-4">
                                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">Contribution graph</p>
                                <div className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground">
                                    less {levelClass.map((c) => <span key={c} className={`h-2.5 w-2.5 rounded-[2px] ${c}`} />)} more
                                </div>
                            </div>
                            <div data-lenis-prevent className="overflow-x-auto pb-1">
                                <div className="flex gap-[3px] w-max">
                                    {weeks.map((w, wi) => (
                                        <div key={wi} className="flex flex-col gap-[3px]">
                                            {w.map((d, di) =>
                                                d ? (
                                                    <span
                                                        key={d.date}
                                                        title={`${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}`}
                                                        className={`h-[11px] w-[11px] rounded-[2px] ${levelClass[d.level]} hover:ring-1 hover:ring-foreground/60`}
                                                    />
                                                ) : (
                                                    <span key={`pad-${di}`} className="h-[11px] w-[11px]" />
                                                )
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                )}

                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Recent repos */}
                    <div className="lg:col-span-2 grid gap-3 sm:grid-cols-2">
                        {error && (
                            <p className="sm:col-span-2 rounded-xl border border-border/50 p-6 text-sm text-muted-foreground">
                                GitHub&apos;s API rate limit was hit — <a className="text-primary underline" href={profile.github} target="_blank" rel="noreferrer">view the profile directly</a>.
                            </p>
                        )}
                        {!repos && !error &&
                            Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-32 animate-pulse rounded-xl border border-border/50 bg-muted/40" />)}
                        {repos?.slice(0, 4).map((r, i) => (
                            <ScrollReveal key={r.id} animation="fade-up" delay={i * 0.05}>
                                <a
                                    href={r.html_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    data-hover-text="REPO"
                                    className="glow-border group flex h-full flex-col justify-between rounded-xl border border-border/50 bg-card/40 p-5 transition-colors hover:bg-card"
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="truncate font-mono text-sm font-semibold group-hover:text-primary transition-colors">{r.name}</p>
                                            <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                                        </div>
                                        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{r.description || "No description provided."}</p>
                                    </div>
                                    <div className="mt-4 flex items-center gap-4 font-mono text-xs text-muted-foreground">
                                        {r.language && (
                                            <span className="flex items-center gap-1.5">
                                                <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColors[r.language] ?? "var(--primary)" }} />
                                                {r.language}
                                            </span>
                                        )}
                                        <span className="flex items-center gap-1"><Star className="h-3 w-3" />{r.stargazers_count}</span>
                                        <span className="flex items-center gap-1"><GitFork className="h-3 w-3" />{r.forks_count}</span>
                                        <span className="ml-auto">{timeAgo(r.pushed_at)}</span>
                                    </div>
                                </a>
                            </ScrollReveal>
                        ))}
                    </div>

                    {/* Languages */}
                    <ScrollReveal animation="fade-left" delay={0.1}>
                        <div className="h-full rounded-xl border border-border/50 bg-card/40 p-5 sm:p-6">
                            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-5">Languages across repos</p>
                            <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted mb-6">
                                {languages.map((l) => (
                                    <motion.span
                                        key={l.name}
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${l.pct}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                                        style={{ background: langColors[l.name] ?? "var(--primary)" }}
                                    />
                                ))}
                            </div>
                            <ul className="space-y-3">
                                {languages.map((l) => (
                                    <li key={l.name} className="flex items-center justify-between text-sm">
                                        <span className="flex items-center gap-2">
                                            <span className="h-2.5 w-2.5 rounded-full" style={{ background: langColors[l.name] ?? "var(--primary)" }} />
                                            {l.name}
                                        </span>
                                        <span className="font-mono text-xs tabular-nums text-muted-foreground">{l.pct.toFixed(1)}%</span>
                                    </li>
                                ))}
                                {!repos && !error && <li className="h-24 animate-pulse rounded bg-muted/40" />}
                            </ul>
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </section>
    )
}
