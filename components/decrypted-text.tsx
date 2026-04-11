"use client"

import { useEffect, useState } from "react"

interface DecryptedTextProps {
    text: string
    speed?: number
    maxIterations?: number
    characters?: string
    className?: string
    as?: React.ElementType
}

export function DecryptedText({
    text,
    speed = 50,
    maxIterations = 4,
    characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*",
    className = "",
    as: Component = "span"
}: DecryptedTextProps) {
    // Start with all characters randomized
    const [displayText, setDisplayText] = useState(() => 
        text.split("").map(c => c === " " ? " " : characters[Math.floor(Math.random() * characters.length)]).join("")
    )

    useEffect(() => {
        let iteration = 0
        let interval: NodeJS.Timeout

        const startDecryption = () => {
            interval = setInterval(() => {
                setDisplayText((_) => {
                    return text
                        .split("")
                        .map((char, index) => {
                            if (char === " ") return " "
                            if (index < Math.floor(iteration)) {
                                return text[index]
                            }
                            return characters[Math.floor(Math.random() * characters.length)]
                        })
                        .join("")
                })

                if (iteration >= text.length) {
                    clearInterval(interval)
                }

                iteration += 1 / maxIterations
            }, speed)
        }

        const timeout = setTimeout(startDecryption, 100)

        return () => {
            clearInterval(interval)
            clearTimeout(timeout)
        }
    }, [text, speed, maxIterations, characters])

    return (
        <Component className={className}>
            {displayText}
        </Component>
    )
}
