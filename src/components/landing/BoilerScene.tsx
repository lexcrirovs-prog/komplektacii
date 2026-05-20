"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function BoilerScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cleanup: (() => void) | undefined
    let cancelled = false
    let frame = 0

    const start = window.setTimeout(async () => {
      const THREE = await import("three")
      if (cancelled) return

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100)
      const group = new THREE.Group()

      camera.position.set(0, 0.4, 6.5)
      scene.add(group)

      const bodyMaterial = new THREE.MeshStandardMaterial({
        color: "#D7DEE8",
        metalness: 0.72,
        roughness: 0.28,
      })
      const darkMaterial = new THREE.MeshStandardMaterial({
        color: "#111827",
        metalness: 0.62,
        roughness: 0.34,
      })
      const orangeMaterial = new THREE.MeshStandardMaterial({
        color: "#FF6B35",
        emissive: "#4A1608",
        metalness: 0.18,
        roughness: 0.38,
      })

      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 3.35, 64), bodyMaterial)
      shell.rotation.z = Math.PI / 2
      group.add(shell)

      const front = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.16, 64), darkMaterial)
      front.rotation.z = Math.PI / 2
      front.position.x = -1.74
      group.add(front)

      const rear = front.clone()
      rear.position.x = 1.74
      group.add(rear)

      const fireDoor = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.19, 40), orangeMaterial)
      fireDoor.rotation.z = Math.PI / 2
      fireDoor.position.x = -1.86
      group.add(fireDoor)

      const pipeMaterial = new THREE.MeshStandardMaterial({
        color: "#9FB0C2",
        metalness: 0.8,
        roughness: 0.22,
      })

      const topPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.15, 24), pipeMaterial)
      topPipe.position.set(0.25, 1.1, 0)
      topPipe.rotation.z = Math.PI / 2
      group.add(topPipe)

      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 1.35, 28), darkMaterial)
      stack.position.set(1.15, 1.35, 0)
      group.add(stack)

      const rail = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.05, 0.05), orangeMaterial)
      rail.position.set(0.1, 1.48, 0.76)
      group.add(rail)

      const feet = [-0.9, 0.9].map((x) => {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.76), darkMaterial)
        foot.position.set(x, -1, 0)
        return foot
      })
      feet.forEach((foot) => group.add(foot))

      const gauge = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.018, 12, 32), orangeMaterial)
      gauge.position.set(-0.65, 1.1, 0.72)
      group.add(gauge)

      const grid = new THREE.GridHelper(5.5, 18, "#343FCF", "#343FCF")
      const gridMaterial = grid.material as import("three").Material & {
        opacity: number
        transparent: boolean
      }
      grid.position.y = -1.22
      gridMaterial.opacity = 0.22
      gridMaterial.transparent = true
      group.add(grid)

      scene.add(new THREE.AmbientLight("#ffffff", 0.55))
      const key = new THREE.DirectionalLight("#ffffff", 2.1)
      key.position.set(3, 4, 5)
      scene.add(key)
      const rim = new THREE.PointLight("#FF6B35", 4, 8)
      rim.position.set(-2.4, 1.5, 2.2)
      scene.add(rim)

      const resize = () => {
        const box = canvas.getBoundingClientRect()
        const width = Math.max(1, Math.floor(box.width))
        const height = Math.max(1, Math.floor(box.height))
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }

      const animate = () => {
        frame = requestAnimationFrame(animate)
        group.rotation.y = Math.sin(Date.now() * 0.00045) * 0.18
        group.rotation.x = Math.sin(Date.now() * 0.0003) * 0.035
        renderer.render(scene, camera)
      }

      resize()
      animate()
      window.addEventListener("resize", resize)

      cleanup = () => {
        window.removeEventListener("resize", resize)
        cancelAnimationFrame(frame)
        renderer.dispose()
        scene.traverse((object) => {
          if (object instanceof THREE.Mesh) {
            object.geometry.dispose()
            const material = object.material
            if (Array.isArray(material)) material.forEach((item) => item.dispose())
            else material.dispose()
          }
        })
      }
    }, 800)

    return () => {
      cancelled = true
      window.clearTimeout(start)
      cleanup?.()
    }
  }, [])

  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-white/10 bg-[#101318] shadow-2xl shadow-black/40 md:min-h-[520px]">
      <Image
        src="/komplcld1/images/brand/hero-boiler.jpg"
        alt="Паровой котёл Premium на производстве"
        fill
        priority
        className="object-cover opacity-[0.24]"
        sizes="(min-width: 1024px) 50vw, 100vw"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_36%_24%,rgba(255,107,53,0.22),transparent_34%),linear-gradient(135deg,rgba(26,26,26,0.24),rgba(26,26,26,0.86))]" />
      <canvas ref={canvasRef} aria-label="3D модель промышленного парового котла" className="absolute inset-0 size-full" />
      <div className="absolute bottom-4 left-4 right-4 grid gap-2 rounded-lg border border-white/10 bg-black/40 p-4 backdrop-blur-md sm:grid-cols-3">
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Стабильность</p>
          <p className="mt-1 text-lg font-semibold text-white">до 0,2 кг/см²</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Экономия газа</p>
          <p className="mt-1 text-lg font-semibold text-white">1-3%</p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.16em] text-white/45">Сброс стоков</p>
          <p className="mt-1 text-lg font-semibold text-white">≤ 40 °C</p>
        </div>
      </div>
    </div>
  )
}
