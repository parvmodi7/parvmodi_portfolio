"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

const lines = [
    { text: "$ npm run portfolio", delay: 0 },
    { text: "> resolving dependencies...", delay: 250 },
    { text: "> compiling components   [react, node, mongo]", delay: 520 },
    { text: "> optimizing assets", delay: 800 },
    { text: "✓ ready in 1.2s — welcome.", delay: 1100, ok: true },
]

/** Terminal-style boot screen shown once per session. */
export function Loader() {
    const [visible, setVisible] = useState(true)
    const [shown, setShown] = useState(0)
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        if (sessionStorage.getItem("booted")) {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setVisible(false)
            return
        }
        document.documentElement.style.overflow = "hidden"
        const timers = lines.map((l, i) => setTimeout(() => setShown(i + 1), l.delay))
        const start = performance.now()
        let raf = 0
        const tick = (t: number) => {
            const p = Math.min(1, (t - start) / 1300)
            setProgress(p)
            if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        const done = setTimeout(() => {
            sessionStorage.setItem("booted", "1")
            setVisible(false)
            document.documentElement.style.overflow = ""
        }, 1650)
        return () => {
            timers.forEach(clearTimeout)
            clearTimeout(done)
            cancelAnimationFrame(raf)
            document.documentElement.style.overflow = ""
        }
    }, [])

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="loader"
                    className="fixed inset-0 z-[2000] flex items-center justify-center bg-background"
                    exit={{ clipPath: "inset(0 0 100% 0)" }}
                    initial={{ clipPath: "inset(0 0 0% 0)" }}
                    transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                >
                    <div className="w-[min(520px,90vw)] font-mono text-xs sm:text-sm">
                        <div className="space-y-1.5 min-h-[140px]">
                            {lines.slice(0, shown).map((l) => (
                                <motion.p
                                    key={l.text}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={l.ok ? "text-primary" : "text-muted-foreground"}
                                >
                                    {l.text}
                                </motion.p>
                            ))}
                            <span className="caret" />
                        </div>
                        <div className="mt-6 flex items-center gap-3">
                            <div className="h-[2px] flex-1 overflow-hidden rounded bg-border">
                                <div className="h-full bg-primary" style={{ width: `${progress * 100}%` }} />
                            </div>
                            <span className="w-10 text-right tabular-nums text-muted-foreground">
                                {Math.round(progress * 100)}%
                            </span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
