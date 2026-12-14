"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

/**
 * Cursor-following glow + custom cursor.
 * Everything moves via `transform` only (GPU-composited, no repaints),
 * and mouse position lives in motion values, so React never re-renders on mousemove.
 */
export function AwwwardsEffects() {
    const [enabled, setEnabled] = useState(false)
    const [hovering, setHovering] = useState(false)
    const [label, setLabel] = useState("")

    const x = useMotionValue(-200)
    const y = useMotionValue(-200)
    const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.4 })
    const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.4 })
    const glowX = useSpring(x, { stiffness: 50, damping: 20 })
    const glowY = useSpring(y, { stiffness: 50, damping: 20 })

    useEffect(() => {
        const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (!fine || reduced) return
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setEnabled(true)
        document.documentElement.classList.add("has-custom-cursor")

        let lastEl: Element | null = null
        const onMove = (e: MouseEvent) => {
            x.set(e.clientX)
            y.set(e.clientY)
        }
        const onOver = (e: MouseEvent) => {
            const el = (e.target as HTMLElement).closest<HTMLElement>("a, button, [role='button'], [role='link'], [data-hover-text], input, textarea")
            if (el === lastEl) return
            lastEl = el
            setHovering(!!el)
            setLabel(el?.getAttribute("data-hover-text") ?? "")
        }

        window.addEventListener("mousemove", onMove, { passive: true })
        window.addEventListener("mouseover", onOver, { passive: true })
        return () => {
            document.documentElement.classList.remove("has-custom-cursor")
            window.removeEventListener("mousemove", onMove)
            window.removeEventListener("mouseover", onOver)
        }
    }, [x, y])

    if (!enabled) return null

    const ringScale = label ? 2 : hovering ? 1.5 : 1

    return (
        <>
            {/* Ambient glow: a fixed-size blurred circle moved with transform */}
            <motion.div
                aria-hidden
                className="pointer-events-none fixed left-0 top-0 z-0 h-[500px] w-[500px] -ml-[250px] -mt-[250px] rounded-full opacity-[0.10] blur-[100px] will-change-transform"
                style={{ x: glowX, y: glowY, background: "var(--primary)" }}
            />

            <motion.div
                aria-hidden
                className="pointer-events-none fixed left-0 top-0 z-[1000] -ml-1 -mt-1 h-2 w-2 rounded-full bg-primary will-change-transform"
                style={{ x, y }}
                animate={{ scale: hovering ? 0 : 1 }}
                transition={{ duration: 0.15 }}
            />
            <motion.div
                aria-hidden
                className="pointer-events-none fixed left-0 top-0 z-[1000] -ml-[18px] -mt-[18px] h-9 w-9 will-change-transform"
                style={{ x: ringX, y: ringY }}
            >
                <motion.div
                    className="flex h-full w-full items-center justify-center rounded-full border border-foreground/30"
                    animate={{
                        scale: ringScale,
                        borderColor: hovering ? "var(--primary)" : "color-mix(in oklch, var(--foreground) 30%, transparent)",
                        backgroundColor: hovering ? "color-mix(in oklch, var(--primary) 12%, transparent)" : "color-mix(in oklch, var(--primary) 0%, transparent)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                >
                    {label && (
                        <span className="font-mono text-[6px] font-bold uppercase tracking-wider text-primary">{label}</span>
                    )}
                </motion.div>
            </motion.div>
        </>
    )
}
