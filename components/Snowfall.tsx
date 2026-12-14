'use client'

import { useEffect, useRef } from 'react'

interface Flake { x: number; y: number; r: number; vy: number; sway: number; phase: number; alpha: number }

/**
 * Light snowfall drawn on a canvas that fills its positioned parent.
 * Off for visitors who ask for reduced motion, paused while off screen or in a hidden tab.
 */
export default function Snowfall({ density = 1 }: { density?: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let width = 0, height = 0, frame = 0, last = 0, visible = true
        let flakes: Flake[] = []

        const makeFlake = (anywhere: boolean): Flake => {
            const r = 0.8 + Math.random() ** 2 * 2.6
            return {
                x: Math.random() * width,
                y: anywhere ? Math.random() * height : -r * 2,
                r,
                // bigger flakes are "closer": they fall faster and read brighter
                vy: 14 + r * 12 + Math.random() * 10,
                sway: 8 + Math.random() * 18,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.45 + (r / 3.4) * 0.5,
            }
        }

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2)
            width = canvas.clientWidth
            height = canvas.clientHeight
            canvas.width = width * dpr
            canvas.height = height * dpr
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
            const count = Math.round(Math.min(110, (width * height) / 11000) * density)
            flakes = Array.from({ length: count }, () => makeFlake(true))
        }

        const draw = (now: number) => {
            const dt = Math.min((now - last) / 1000, 0.05)
            last = now
            ctx.clearRect(0, 0, width, height)
            ctx.fillStyle = '#fff'
            for (const f of flakes) {
                f.y += f.vy * dt
                f.phase += dt * 0.8
                const x = f.x + Math.sin(f.phase) * f.sway
                if (f.y - f.r > height) Object.assign(f, makeFlake(false))
                ctx.globalAlpha = f.alpha
                ctx.beginPath()
                ctx.arc(x, f.y, f.r, 0, Math.PI * 2)
                ctx.fill()
            }
            frame = requestAnimationFrame(draw)
        }

        const start = () => {
            if (frame || !visible || document.hidden) return
            last = performance.now()
            frame = requestAnimationFrame(draw)
        }
        const stop = () => { cancelAnimationFrame(frame); frame = 0 }

        resize()
        start()

        const ro = new ResizeObserver(resize)
        ro.observe(canvas)
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting
            visible ? start() : stop()
        })
        io.observe(canvas)
        const onVisibility = () => (document.hidden ? stop() : start())
        document.addEventListener('visibilitychange', onVisibility)

        return () => {
            stop()
            ro.disconnect()
            io.disconnect()
            document.removeEventListener('visibilitychange', onVisibility)
        }
    }, [density])

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}
        />
    )
}
