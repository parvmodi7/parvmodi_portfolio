"use client"

import { useEffect, useRef, useState } from "react"
import { animate, useInView } from "framer-motion"

export function Counter({ to, decimals = 0, suffix = "" }: { to: number; decimals?: number; suffix?: string }) {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true })
    const [val, setVal] = useState(0)
    useEffect(() => {
        if (!inView) return
        const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setVal })
        return () => c.stop()
    }, [inView, to])
    return <span ref={ref} className="tabular-nums">{val.toFixed(decimals)}{suffix}</span>
}
