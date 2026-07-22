"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { ReactNode, useRef } from "react"

interface ScrollRevealProps {
    children: ReactNode
    className?: string
    delay?: number
    animation?: "fade-up" | "fade-left" | "fade-right" | "zoom-in"
    duration?: number
}

export function ScrollReveal({
    children,
    className = "",
    delay = 0,
    animation = "fade-up",
    duration = 0.7
}: ScrollRevealProps) {
    const variants = {
        "fade-up": { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } },
        "fade-left": { initial: { opacity: 0, x: -30 }, animate: { opacity: 1, x: 0 } },
        "fade-right": { initial: { opacity: 0, x: 30 }, animate: { opacity: 1, x: 0 } },
        "zoom-in": { initial: { opacity: 0, scale: 0.95 }, animate: { opacity: 1, scale: 1 } },
    }

    return (
        <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-5%" }}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1]
            }}
            variants={variants[animation]}
            className={className}
        >
            {children}
        </motion.div>
    )
}

interface FloatingElementProps {
    children: ReactNode
    className?: string
    intensity?: number
}

export function FloatingElement({ children, className = "", intensity = 30 }: FloatingElementProps) {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    })

    const y = useTransform(scrollYProgress, [0, 1], [intensity, -intensity])

    return (
        <motion.div ref={ref} style={{ y }} className={className}>
            {children}
        </motion.div>
    )
}
