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
    duration = 0.8
}: ScrollRevealProps) {
    const variants = {
        "fade-up": { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } },
        "fade-left": { initial: { opacity: 0, x: -40 }, animate: { opacity: 1, x: 0 } },
        "fade-right": { initial: { opacity: 0, x: 40 }, animate: { opacity: 1, x: 0 } },
        "zoom-in": { initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 } },
    }

    return (
        <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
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
    intensity?: number // Higher means more movement
}

// For subtle constant floating up/down as you scroll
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
