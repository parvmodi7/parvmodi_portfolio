"use client"

import { motion } from "framer-motion"
import { useId } from "react"

interface TickerProps {
    items: string[]
    direction?: "left" | "right"
    speed?: number
    className?: string
    separator?: string
}

export function Ticker({
    items,
    direction = "left",
    speed = 25,
    className = "",
    separator = "◆",
}: TickerProps) {
    const id = useId()

    const duplicated = [...items, ...items, ...items, ...items]
    const totalWidth = items.length * 280
    const duration = totalWidth / speed

    const animation =
        direction === "left"
            ? { x: [0, -totalWidth] }
            : { x: [-totalWidth, 0] }

    return (
        <div
            className={`relative overflow-hidden ${className}`}
            style={{
                maskImage:
                    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
        >
            <motion.div
                className="flex items-center gap-0 whitespace-nowrap w-max"
                animate={animation}
                transition={{
                    x: {
                        duration,
                        repeat: Infinity,
                        ease: "linear",
                    },
                }}
                style={{ willChange: "transform" }}
            >
                {duplicated.map((item, i) => (
                    <div key={`${id}-${i}`} className="flex items-center shrink-0">
                        <span className="text-sm sm:text-base md:text-lg font-bold tracking-wide text-foreground/60 hover:text-primary transition-colors duration-300 px-4 sm:px-6 md:px-8 select-none cursor-default">
                            {item}
                        </span>
                        <span className="text-primary/30 text-xs select-none">{separator}</span>
                    </div>
                ))}
            </motion.div>
        </div>
    )
}
