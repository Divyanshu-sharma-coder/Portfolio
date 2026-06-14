'use client'

import { Suspense, lazy, useState, useCallback, useEffect, useRef } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  /** If true, the Spline scene will follow the cursor across the entire page */
  globalCursorTrack?: boolean
}

export function SplineScene({ scene, className, globalCursorTrack = false }: SplineSceneProps) {
  const [loaded, setLoaded] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleLoad = useCallback(() => {
    setLoaded(true)
  }, [])

  // Relay global mouse movement into the Spline canvas so the robot follows
  // the cursor no matter where it is on the page.
  useEffect(() => {
    if (!globalCursorTrack || !loaded) return

    const handler = (e: MouseEvent) => {
      const container = containerRef.current
      if (!container) return
      const canvas = container.querySelector('canvas')
      if (!canvas) return

      const rect = canvas.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2

      const vw = window.innerWidth
      const vh = window.innerHeight

      // Use VIEWPORT centre as the reference so the robot tracks cursor
      // direction relative to the screen, not relative to its own corner.
      // This prevents always staring up when the robot sits at the bottom
      const vcx = vw / 2
      const vcy = vh / 2

      // Normalise cursor position relative to viewport centre range minus one to one
      const nx = (e.clientX - vcx) / vcx   // range from left edge to right edge
      const ny = (e.clientY - vcy) / vcy   // range from top edge to bottom edge

      // Smooth easing so small movements are gentle and large ones ramp up
      const clamp = (v: number) => Math.max(-1, Math.min(1, v))
      const ease  = (v: number) => Math.sign(v) * Math.pow(Math.abs(v), 0.65)

      const ex = ease(clamp(nx))
      const ey = ease(clamp(ny))

      // Map back into canvas local coordinates that Spline can process
      const mappedX = cx + ex * (rect.width / 2)
      const mappedY = cy + ey * (rect.height / 2)

      const synth = new PointerEvent('pointermove', {
        clientX: mappedX,
        clientY: mappedY,
        bubbles: true,
        cancelable: true,
      })
      canvas.dispatchEvent(synth)
    }

    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [globalCursorTrack, loaded])

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <span className="spline-loader" />
            <span className="text-xs text-neutral-500 tracking-widest uppercase">Loading 3D</span>
          </div>
        </div>
      }
    >
      <div
        ref={containerRef}
        className={className}
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.6s ease-in-out',
          overflow: 'visible',
        }}
      >
        <Spline
          scene={scene}
          className="w-full h-full"
          onLoad={handleLoad}
        />
      </div>
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4">
            <span className="spline-loader" />
            <span className="text-xs text-neutral-500 tracking-widest uppercase">Loading 3D</span>
          </div>
        </div>
      )}
    </Suspense>
  )
}
