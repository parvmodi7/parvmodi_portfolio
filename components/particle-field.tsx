"use client"

import { useEffect, useRef } from "react"

/**
 * Constellation network on a canvas. Nodes drift, link when close,
 * and are gently pushed away from the cursor. Pauses when off-screen.
 */
export function ParticleField({ className = "" }: { className?: string }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        let w = 0, h = 0, dpr = 1
        let raf = 0
        let running = true
        const mouse = { x: -9999, y: -9999 }
        type P = { x: number; y: number; vx: number; vy: number; r: number }
        let pts: P[] = []

        const readColor = () => {
            const probe = document.createElement("span")
            probe.style.color = "var(--primary)"
            document.body.appendChild(probe)
            const c = getComputedStyle(probe).color
            probe.remove()
            return c
        }
        let color = readColor()

        const resize = () => {
            const rect = canvas.getBoundingClientRect()
            dpr = Math.min(window.devicePixelRatio || 1, 2)
            w = rect.width
            h = rect.height
            canvas.width = w * dpr
            canvas.height = h * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            const count = Math.min(50, Math.floor((w * h) / 24000))
            pts = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                r: Math.random() * 1.4 + 0.6,
            }))
        }

        const draw = () => {
            ctx.clearRect(0, 0, w, h)
            ctx.fillStyle = color
            ctx.strokeStyle = color
            ctx.lineWidth = 0.7
            const linkDist = 120
            const linkDist2 = linkDist * linkDist
            for (const p of pts) {
                if (!reduced) {
                    const dx = p.x - mouse.x
                    const dy = p.y - mouse.y
                    const d2 = dx * dx + dy * dy
                    if (d2 < 140 * 140) {
                        const f = (1 - Math.sqrt(d2) / 140) * 0.6
                        p.x += (dx / (Math.sqrt(d2) || 1)) * f
                        p.y += (dy / (Math.sqrt(d2) || 1)) * f
                    }
                    p.x += p.vx
                    p.y += p.vy
                    if (p.x < 0 || p.x > w) p.vx *= -1
                    if (p.y < 0 || p.y > h) p.vy *= -1
                }
                ctx.globalAlpha = 0.55
                ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2)
            }
            for (let i = 0; i < pts.length; i++) {
                for (let j = i + 1; j < pts.length; j++) {
                    const a = pts[i], b = pts[j]
                    const dx = a.x - b.x, dy = a.y - b.y
                    const d2 = dx * dx + dy * dy
                    if (d2 < linkDist2) {
                        ctx.globalAlpha = (1 - Math.sqrt(d2) / linkDist) * 0.22
                        ctx.beginPath()
                        ctx.moveTo(a.x, a.y)
                        ctx.lineTo(b.x, b.y)
                        ctx.stroke()
                    }
                }
                // link to cursor
                const a = pts[i]
                const md = Math.hypot(a.x - mouse.x, a.y - mouse.y)
                if (md < 170) {
                    ctx.globalAlpha = (1 - md / 170) * 0.45
                    ctx.beginPath()
                    ctx.moveTo(a.x, a.y)
                    ctx.lineTo(mouse.x, mouse.y)
                    ctx.stroke()
                }
            }
            ctx.globalAlpha = 1
            if (running && !reduced) raf = requestAnimationFrame(draw)
        }

        let rect = canvas.getBoundingClientRect()
        const onMove = (e: MouseEvent) => {
            mouse.x = e.clientX - rect.left
            mouse.y = e.clientY - rect.top
        }
        const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }

        const io = new IntersectionObserver(([entry]) => {
            const was = running
            running = entry.isIntersecting
            if (running && !was) raf = requestAnimationFrame(draw)
        })
        io.observe(canvas)

        // re-read color when theme class changes
        const mo = new MutationObserver(() => { color = readColor(); if (reduced) draw() })
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })

        resize()
        rect = canvas.getBoundingClientRect()
        const onScroll = () => { rect = canvas.getBoundingClientRect() }
        window.addEventListener("scroll", onScroll, { passive: true })
        draw()
        window.addEventListener("resize", resize)
        window.addEventListener("mousemove", onMove, { passive: true })
        document.addEventListener("mouseleave", onLeave)
        return () => {
            cancelAnimationFrame(raf)
            io.disconnect()
            mo.disconnect()
            window.removeEventListener("resize", resize)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("mousemove", onMove)
            document.removeEventListener("mouseleave", onLeave)
        }
    }, [])

    return <canvas ref={canvasRef} aria-hidden className={`pointer-events-none ${className}`} />
}
