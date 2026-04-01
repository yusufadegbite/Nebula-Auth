'use client'
import { useEffect, useRef } from 'react'

export default function ParticleField() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const particles: HTMLDivElement[] = []

    for (let i = 0; i < 25; i++) {
      const p = document.createElement('div')
      p.className = 'particle'
      const size = Math.random() * 3 + 1
      const x = Math.random() * 100
      const duration = Math.random() * 15 + 10
      const delay = Math.random() * 15
      const colors = ['#7c5cfc', '#fc5cf8', '#5cf8fc', '#a78bfa']
      const color = colors[Math.floor(Math.random() * colors.length)]

      p.style.cssText = `
        left: ${x}%;
        width: ${size}px;
        height: ${size}px;
        background: ${color};
        box-shadow: 0 0 ${size * 3}px ${color};
        animation-duration: ${duration}s;
        animation-delay: -${delay}s;
        opacity: 0.6;
      `
      container.appendChild(p)
      particles.push(p)
    }

    return () => particles.forEach(p => p.remove())
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0
      }}
    />
  )
}
