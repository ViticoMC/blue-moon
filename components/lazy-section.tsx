"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"

interface LazySectionProps {
  id: string
  children: ReactNode
  fallback?: ReactNode
  rootMargin?: string
}

export function LazySection({
  id,
  children,
  fallback = null,
  rootMargin = "800px 0px",
}: LazySectionProps) {
  const ref = useRef<HTMLElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (mounted) return
    const el = ref.current
    if (!el || typeof IntersectionObserver === "undefined") {
      setMounted(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setMounted(true)
            observer.disconnect()
          }
        }
      },
      { rootMargin }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [mounted, rootMargin])

  return (
    <section ref={ref} id={id} className="relative">
      {mounted ? children : fallback}
    </section>
  )
}