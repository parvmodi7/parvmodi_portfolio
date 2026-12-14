"use client"

import { useEffect, useRef, useState } from "react"
import { useInView } from "framer-motion"

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]=+*#_01"

/**
 * Text that scrambles into place when it scrolls into view,
 * and re-scrambles on hover.
 */
export function ScrambleText({
    text,
    className = "",
    duration = 700,
}: {
    text: string
    className?: string
    duration?: number
}) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true, margin: "-10%" })
    const [out, setOut] = useState(text)
    const rafRef = useRef(0)

    const run = () => {
        cancelAnimationFrame(rafRef.current)
        const start = performance.now()
        const step = (t: number) => {
            const p = Math.min(1, (t - start) / duration)
            const revealed = Math.floor(p * text.length)
            setOut(
                text
                    .split("")
                    .map((c, i) =>
                        c === " " || i < revealed ? c : CHARS[Math.floor(Math.random() * CHARS.length)]
                    )
                    .join("")
            )
            if (p < 1) rafRef.current = requestAnimationFrame(step)
        }
        rafRef.current = requestAnimationFrame(step)
    }

    useEffect(() => {
        if (inView) run()
        return () => cancelAnimationFrame(rafRef.current)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView])

    return (
        <span ref={ref} className={className} onMouseEnter={run} aria-label={text}>
            <span aria-hidden>{out}</span>
        </span>
    )
}
