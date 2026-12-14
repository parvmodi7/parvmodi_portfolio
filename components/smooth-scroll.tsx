"use client"

import { useEffect } from "react"
import Lenis from "lenis"

export function SmoothScroll({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const lenis = new Lenis({
            lerp: 0.1,
            smoothWheel: true,
            autoRaf: true,
            anchors: { offset: -64 },
        })
        return () => lenis.destroy()
    }, [])

    return <>{children}</>
}
