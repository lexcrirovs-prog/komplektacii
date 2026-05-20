"use client"

import { useEffect } from "react"

export function ClientEffects() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (media.matches) return

    let cleanup: (() => void) | undefined
    let cancelled = false
    let frame = 0

    const start = window.setTimeout(async () => {
      const [{ default: Lenis }, gsapModule, scrollModule] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ])

      if (cancelled) return

      const gsap = gsapModule.gsap ?? gsapModule.default
      const { ScrollTrigger } = scrollModule
      const lenis = new Lenis({
        lerp: 0.09,
        wheelMultiplier: 0.9,
      })

      const raf = (time: number) => {
        lenis.raf(time)
        frame = requestAnimationFrame(raf)
      }
      frame = requestAnimationFrame(raf)

      gsap.registerPlugin(ScrollTrigger)
      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-animate]").forEach((element) => {
          gsap.fromTo(
            element,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 82%",
                once: true,
              },
            }
          )
        })
      })

      cleanup = () => {
        cancelAnimationFrame(frame)
        ctx.revert()
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
        lenis.destroy()
      }
    }, 500)

    return () => {
      cancelled = true
      window.clearTimeout(start)
      cleanup?.()
    }
  }, [])

  return null
}
