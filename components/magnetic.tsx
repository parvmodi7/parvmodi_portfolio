"use client"

import { ReactNode, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

/** Pulls its child toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
    const ref = useRef<HTMLDivElement>(null)
    const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 })
    const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15, mass: 0.3 })

    const onMove = (e: React.MouseEvent) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const reset = () => { x.set(0); y.set(0) }

    return (
        <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x, y }} className={`inline-block ${className}`}>
            {children}
        </motion.div>
    )
}
