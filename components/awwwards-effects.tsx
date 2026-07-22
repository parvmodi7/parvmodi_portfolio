"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function AwwwardsEffects() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
    const [isHovering, setIsHovering] = useState(false)
    const [hoverText, setHoverText] = useState("")
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
            setIsVisible(true)
        }

        const updateMousePosition = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY })
        }
        
        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            const link = target.closest('a') || target.closest('button') || target.closest('.group')
            
            if (link) {
                setIsHovering(true)
                const dataHover = link.getAttribute('data-hover-text') || (link.tagName.toLowerCase() === 'a' ? 'VIEW' : '')
                setHoverText(dataHover)
            } else {
                setIsHovering(false)
                setHoverText("")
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
            {/* 1. Mouse Ambient Spotlight Glow */}
            {isVisible && (
                <div 
                    className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 hidden md:block"
                    style={{
                        background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 241, 0.06), transparent 80%)`
                    }}
                />
            )}

            {/* 2. High-End Film Grain Overlay */}
            <div className="pointer-events-none fixed inset-0 z-[999] h-full w-full opacity-[0.03] mix-blend-overlay">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
                    <filter id="noiseFilter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
                    </filter>
                    <rect width="100%" height="100%" filter="url(#noiseFilter)" />
                </svg>
            </div>

            {/* 3. Custom Magnetic Mouse Cursor */}
            <AnimatePresence>
                {isVisible && (
                    <>
                        {/* Inner Precision Dot */}
                        <motion.div
                            className="pointer-events-none fixed top-0 left-0 w-2.5 h-2.5 bg-primary rounded-full z-[1000] mix-blend-difference hidden md:block"
                            animate={{
                                x: mousePosition.x - 5,
                                y: mousePosition.y - 5,
                                scale: isHovering ? 0 : 1,
                                opacity: isHovering ? 0 : 1
                            }}
                            transition={{ type: "tween", ease: "backOut", duration: 0.1 }}
                        />
                        
                        {/* Outer Magnetic Ring */}
                        <motion.div
                            className="pointer-events-none fixed top-0 left-0 w-10 h-10 border border-primary/80 rounded-full z-[1000] hidden md:flex items-center justify-center backdrop-blur-[1px]"
                            animate={{
                                x: mousePosition.x - 20,
                                y: mousePosition.y - 20,
                                scale: isHovering ? 1.8 : 1,
                                backgroundColor: isHovering ? "rgba(99, 102, 241, 0.15)" : "rgba(255, 255, 255, 0)",
                                borderColor: isHovering ? "rgba(99, 102, 241, 0.6)" : "rgba(150, 150, 150, 0.4)",
                            }}
                            transition={{ type: "spring", stiffness: 220, damping: 18, mass: 0.4 }}
                        >
                            {hoverText && (
                                <span className="text-[9px] font-mono font-bold tracking-tighter text-primary uppercase animate-in fade-in">
                                    {hoverText}
                                </span>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}

