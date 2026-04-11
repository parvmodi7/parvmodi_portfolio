"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function AwwwardsEffects() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Only show custom cursor on non-touch devices
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            setIsVisible(true)
        }

        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }
        
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            // Trigger hover state if the target or its parent is an interactive element
            if (
                target.tagName.toLowerCase() === 'a' || 
                target.tagName.toLowerCase() === 'button' || 
                target.closest('a') || 
                target.closest('button') ||
                target.classList.contains('group') // Cards usually have 'group' class
            ) {
                setIsHovering(true)
            } else {
                setIsHovering(false)
            }
        }

        window.addEventListener("mousemove", updateMousePosition)
        window.addEventListener("mouseover", handleMouseOver)

        return () => {
            window.removeEventListener("mousemove", updateMousePosition)
            window.removeEventListener("mouseover", handleMouseOver)
        }
    }, [])

    return (
        <>
            {/* 1. Subtle High-End Grain Overlay */}
            <div className="pointer-events-none fixed inset-0 z-[999] h-full w-full opacity-[0.035] mix-blend-overlay">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
                    <filter id="noiseFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                </svg>
            </div>

            {/* 2. Custom Magnetic Mouse Cursor */}
            <AnimatePresence>
                {isVisible && (
                    <>
                        {/* Inner Dot */}
                        <motion.div
                            className="pointer-events-none fixed top-0 left-0 w-2 h-2 bg-foreground rounded-full z-[1000] mix-blend-difference hidden md:block"
                            animate={{
                                x: mousePosition.x - 4, // Center the 8px dot
                                y: mousePosition.y - 4,
                                scale: isHovering ? 0 : 1,
                                opacity: isHovering ? 0 : 1
                            }}
                            transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
                        />
                        
                        {/* Outer Ring */}
                        <motion.div
                            className="pointer-events-none fixed top-0 left-0 w-10 h-10 border-[1.5px] border-foreground rounded-full z-[1000] mix-blend-difference hidden md:block backdrop-grayscale"
                            animate={{
                                x: mousePosition.x - 20, // Center the 40px ring
                                y: mousePosition.y - 20,
                                scale: isHovering ? 1.5 : 1,
                                backgroundColor: isHovering ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0)",
                            }}
                            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.5 }}
                        />
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
