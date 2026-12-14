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
        // skip on modest devices, where the animation would compete with scrolling
        const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
        if ((nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 3 || nav.connection?.saveData) return
        const ctx = canvas.getContext('2d')
        if (!ctx) return

        let width = 0, height = 0, frame = 0, last = 0, visible = true
        let flakes: Flake[] = []

        // one pre-drawn flake, stamped with drawImage (much cheaper than arc + fill per flake)
        const SPRITE = 16
        const sprite = document.createElement('canvas')
        sprite.width = sprite.height = SPRITE
        const sctx = sprite.getContext('2d')
        if (sctx) {
            sctx.fillStyle = '#fff'
            sctx.beginPath()
            sctx.arc(SPRITE / 2, SPRITE / 2, SPRITE / 2, 0, Math.PI * 2)
            sctx.fill()
        }
        const FRAME_MS = 1000 / 30 // 30 images/s suffit pour de la neige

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
            // flakes are soft dots: drawing at 1x keeps the canvas light on retina screens
            const w = canvas.clientWidth
            const h = canvas.clientHeight
            if (w === width && Math.abs(h - height) < 120 && flakes.length) {
                // mobile address bar showing/hiding: keep the flakes, just resize
                height = h
                canvas.height = h
                return
            }
            width = w
            height = h
            canvas.width = width
            canvas.height = height
            const count = Math.round(Math.min(70, (width * height) / 16000) * density)
            flakes = Array.from({ length: count }, () => makeFlake(true))
        }

        const draw = (now: number) => {
            frame = requestAnimationFrame(draw)
            if (now - last < FRAME_MS - 2) return
            const dt = Math.min((now - last) / 1000, 0.1)
            last = now
            ctx.clearRect(0, 0, width, height)
            for (const f of flakes) {
                f.y += f.vy * dt
                f.phase += dt * 0.8
                const x = f.x + Math.sin(f.phase) * f.sway
                if (f.y - f.r > height) Object.assign(f, makeFlake(false))
                ctx.globalAlpha = f.alpha
                ctx.drawImage(sprite, x - f.r, f.y - f.r, f.r * 2, f.r * 2)
            }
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
