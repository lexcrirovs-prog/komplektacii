"use client"

import { useEffect, useRef } from "react"

import { sitePath } from "@/lib/site-path"

export function BoilerScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let cleanup: (() => void) | undefined
    let cancelled = false
    let frame = 0

    const start = window.setTimeout(async () => {
      const [THREE, loaderModule] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
      ])
      if (cancelled) return

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
      const group = new THREE.Group()
      const loader = new loaderModule.GLTFLoader()

      camera.position.set(4.6, 2.35, 7.2)
      camera.lookAt(0, -0.1, 0)
      scene.add(group)

      const chrome = new THREE.MeshStandardMaterial({
        color: "#D8E0EA",
        metalness: 0.78,
        roughness: 0.22,
      })
      const boilerMaterial = new THREE.MeshPhongMaterial({
        color: "#AEB7C1",
        shininess: 82,
        specular: "#6F7884",
      })
      const dark = new THREE.MeshStandardMaterial({
        color: "#070A0F",
        metalness: 0.68,
        roughness: 0.28,
      })
      const orange = new THREE.MeshStandardMaterial({
        color: "#FF6B35",
        emissive: "#6A1F0A",
        emissiveIntensity: 0.4,
        metalness: 0.22,
        roughness: 0.28,
      })
      const blue = new THREE.MeshStandardMaterial({
        color: "#343FCF",
        emissive: "#12166A",
        emissiveIntensity: 0.3,
        metalness: 0.2,
        roughness: 0.38,
      })

      const load = (name: string) =>
        new Promise<import("three").Object3D>((resolve, reject) => {
          loader.load(sitePath(`/models/${name}.glb`), (gltf) => resolve(gltf.scene), undefined, reject)
        })

      const fitModel = (
        object: import("three").Object3D,
        target: [number, number, number],
        scale: number,
        rotation: [number, number, number] = [0, 0, 0]
      ) => {
        object.position.set(0, 0, 0)
        object.rotation.set(...rotation)
        object.scale.setScalar(scale)
        object.updateMatrixWorld(true)
        const box = new THREE.Box3().setFromObject(object)
        const center = box.getCenter(new THREE.Vector3())
        object.position.set(target[0] - center.x, target[1] - center.y, target[2] - center.z)
      }

      const boiler = await load("boiler")
      if (cancelled) return
      fitModel(boiler, [-0.18, -0.32, 0], 0.00078)
      boiler.traverse((child) => {
        const mesh = child as import("three").Mesh
        if (!mesh.isMesh) return
        mesh.material = boilerMaterial
        mesh.castShadow = true
        mesh.receiveShadow = true
      })
      group.add(boiler)

      const addPipe = (length: number, radius: number, position: [number, number, number], rotation: [number, number, number], material = chrome) => {
        const pipe = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 32), material)
        pipe.position.set(...position)
        pipe.rotation.set(...rotation)
        group.add(pipe)
      }

      addPipe(3.15, 0.044, [0.15, 0.9, 0.05], [0, 0, Math.PI / 2], orange)
      addPipe(1.2, 0.035, [-1.7, 0.18, 0.12], [0, 0, Math.PI / 2])
      addPipe(0.86, 0.032, [1.82, -0.24, 0.64], [Math.PI / 2, 0, 0], blue)

      const deaerator = await load("deaerator")
      if (!cancelled) {
        fitModel(deaerator, [-2.35, -0.62, -0.12], 0.00062, [0, 0.15, 0])
        deaerator.traverse((child) => {
          const mesh = child as import("three").Mesh
          if (!mesh.isMesh) return
          mesh.material = chrome
        })
        group.add(deaerator)
      }

      const fv = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.74, 36), chrome)
      fv.position.set(2.05, -0.22, -0.22)
      fv.rotation.z = Math.PI / 2
      group.add(fv)

      const bdv = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.78, 40), dark)
      bdv.position.set(2.45, -0.84, 0.62)
      group.add(bdv)

      const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.9, 0.18), blue)
      cabinet.position.set(1.92, -0.54, -0.94)
      group.add(cabinet)

      ;[
        [-0.62, 0.9, 0.82],
        [0.2, 1.05, 0.84],
        [0.88, 0.76, 0.84],
      ].forEach(([x, y, z]) => {
        const sensor = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 12, 32), orange)
        sensor.position.set(x, y, z)
        group.add(sensor)
      })

      const grid = new THREE.GridHelper(8, 26, "#343FCF", "#1B256E")
      const gridMaterial = grid.material as import("three").Material & { opacity: number; transparent: boolean }
      grid.position.y = -1.2
      gridMaterial.opacity = 0.32
      gridMaterial.transparent = true
      group.add(grid)

      scene.add(new THREE.AmbientLight("#DCEBFF", 1.05))
      const key = new THREE.DirectionalLight("#FFFFFF", 4.4)
      key.position.set(4, 6, 4)
      scene.add(key)
      const heat = new THREE.PointLight("#FF6B35", 8, 8)
      heat.position.set(-2.2, 1.25, 2.35)
      scene.add(heat)
      const rim = new THREE.DirectionalLight("#6D78FF", 1.7)
      rim.position.set(-4, 3, -5)
      scene.add(rim)

      const resize = () => {
        const box = canvas.getBoundingClientRect()
        const width = Math.max(1, Math.floor(box.width))
        const height = Math.max(1, Math.floor(box.height))
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7))
        renderer.setSize(width, height, false)
        camera.aspect = width / height
        camera.updateProjectionMatrix()
      }

      const animate = () => {
        frame = requestAnimationFrame(animate)
        group.rotation.y = Math.sin(Date.now() * 0.00036) * 0.13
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
          const mesh = object as import("three").Mesh
          if (!mesh.isMesh) return
          mesh.geometry?.dispose()
          const material = mesh.material
          if (Array.isArray(material)) material.forEach((item) => item.dispose())
          else material?.dispose()
        })
      }
    }, 400)

    return () => {
      cancelled = true
      window.clearTimeout(start)
      cleanup?.()
    }
  }, [])

  return (
    <div className="relative min-h-[420px] overflow-hidden md:min-h-[620px]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_48%_28%,rgba(255,107,53,0.24),transparent_30%),radial-gradient(circle_at_72%_18%,rgba(52,63,207,0.24),transparent_34%)]" />
      <div className="absolute inset-x-6 bottom-10 top-8 rounded-[40px] border border-white/8 bg-white/[0.02] blur-[1px]" />
      <canvas ref={canvasRef} aria-label="3D модель парового котла Premium S повышенной заводской готовности" className="absolute inset-0 size-full" />
      <div className="absolute bottom-5 left-5 right-5 grid gap-2 rounded-2xl border border-white/10 bg-black/38 p-4 backdrop-blur-md sm:grid-cols-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">стабильность</p>
          <p className="mt-1 text-base font-semibold text-white">до 0,2 кг/см²</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">экономия газа</p>
          <p className="mt-1 text-base font-semibold text-white">1-3%</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">стоки</p>
          <p className="mt-1 text-base font-semibold text-white">≤ 40 °C</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">готовность</p>
          <p className="mt-1 text-base font-semibold text-white">заводская</p>
        </div>
      </div>
    </div>
  )
}
