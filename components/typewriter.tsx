"use client"

import { useState, useEffect, useCallback } from "react"
import { motion } from "framer-motion"

interface TypewriterProps {
    strings: string[]
    typeSpeed?: number
    deleteSpeed?: number
    pauseDuration?: number
    className?: string
    cursorClassName?: string
}

export function Typewriter({
    strings,
    typeSpeed = 80,
    deleteSpeed = 40,
    pauseDuration = 2000,
    className = "",
    cursorClassName = "",
}: TypewriterProps) {
    const [currentStringIndex, setCurrentStringIndex] = useState(0)
    const [currentText, setCurrentText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)

    const currentString = strings[currentStringIndex]

    const tick = useCallback(() => {
        if (!isDeleting) {
            if (currentText.length < currentString.length) {
                setCurrentText(currentString.slice(0, currentText.length + 1))
            } else {
                setTimeout(() => setIsDeleting(true), pauseDuration)
            }
        } else {
            if (currentText.length > 0) {
                setCurrentText(currentString.slice(0, currentText.length - 1))
            } else {
                setIsDeleting(false)
                setCurrentStringIndex((prev) => (prev + 1) % strings.length)
            }
        }
    }, [currentText, currentString, isDeleting, pauseDuration, strings])

    useEffect(() => {
        const speed = isDeleting ? deleteSpeed : typeSpeed
        const timer = setTimeout(tick, speed)
        return () => clearTimeout(timer)
    }, [tick, isDeleting, deleteSpeed, typeSpeed])

    return (
        <span className={`inline-flex items-center ${className}`}>
            <span className="inline-block">{currentText}</span>
            <motion.span
                className={`inline-block w-[2px] h-[1em] bg-primary ml-0.5 ${cursorClassName}`}
                animate={{ opacity: [1, 0] }}
                transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                }}
                style={{ verticalAlign: "text-bottom" }}
            />
        </span>
    )
}
