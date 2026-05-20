"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowRight, Cpu, Droplets, Gauge, RotateCcw, ShieldCheck, Sparkles, Thermometer } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { sitePath } from "@/lib/site-path"
import { cn } from "@/lib/utils"

type PackageKey = "standard" | "comfort" | "comfortPlus"
type AddonKey = "sensors" | "deaerator" | "fv" | "bdv" | "modulation"

const packages: Record<PackageKey, { label: string; tone: string; result: string }> = {
  standard: {
    label: "Стандарт",
    tone: "Базовая заводская готовность",
    result: "для стабильных задач без жесткой полки давления",
  },
  comfort: {
    label: "Комфорт",
    tone: "Оптимальный выбор",
    result: "готов к модуляции, автоматике и расширению",
  },
  comfortPlus: {
    label: "Комфорт Плюс",
    tone: "Минимум риска простоя",
    result: "ПЛК, самодиагностика и готовность к каскаду",
  },
}

const addons: Record<AddonKey, { label: string; short: string; icon: typeof Gauge }> = {
  sensors: { label: "Датчики", short: "давление, уровень, солесодержание", icon: Gauge },
  deaerator: { label: "Деаэратор", short: "O2/CO2, подогрев воды", icon: Droplets },
  fv: { label: "FV", short: "возврат flash-пара", icon: Sparkles },
  bdv: { label: "BDV", short: "стоки до ≤ 40 °C", icon: Thermometer },
  modulation: { label: "Модуляция", short: "ровная подача воды", icon: Cpu },
}

const defaultAddons: AddonKey[] = ["sensors", "deaerator", "bdv"]

type SceneOptions = {
  packageKey: PackageKey
  activeAddons: AddonKey[]
}

function ConfiguratorCanvas({ packageKey, activeAddons }: SceneOptions) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let frame = 0
    let disposed = false
    const cleanups: Array<() => void> = []

    const start = async () => {
      const [THREE, loaderModule] = await Promise.all([
        import("three"),
        import("three/examples/jsm/loaders/GLTFLoader.js"),
      ])
      if (disposed) return

      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
      const scene = new THREE.Scene()
      const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100)
      const root = new THREE.Group()
      const loader = new loaderModule.GLTFLoader()

      camera.position.set(4.6, 2.35, 7.4)
      camera.lookAt(0, 0.15, 0)
      scene.add(root)

      const load = (url: string) =>
        new Promise<import("three").Object3D>((resolve, reject) => {
          loader.load(url, (gltf) => resolve(gltf.scene), undefined, reject)
        })

      const setMaterial = (object: import("three").Object3D, color?: string) => {
        object.traverse((child) => {
          const mesh = child as import("three").Mesh
          if (!mesh.isMesh) return
          mesh.castShadow = true
          mesh.receiveShadow = true
          if (color) {
            mesh.material = new THREE.MeshStandardMaterial({
              color,
              metalness: 0.72,
              roughness: 0.26,
            })
          }
        })
      }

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

      const addModel = async (name: string, position: [number, number, number], scale = 0.001, rotation: [number, number, number] = [0, 0, 0], color?: string) => {
        const model = await load(sitePath(`/models/${name}.glb`))
        if (disposed) return
        fitModel(model, position, scale, rotation)
        setMaterial(model, color)
        root.add(model)
      }

      await addModel("boiler", [-0.16, -0.32, 0], 0.00078)

      if (packageKey !== "standard") {
        await addModel("bcv_925", [1.08, -0.18, 0.92], 0.00044, [0, Math.PI / 2, 0], "#AAB3BE")
        await addModel("cp_930", [1.0, 0.03, 0.86], 0.00052, [0, 0, -Math.PI / 2], "#B8C2CC")
      }

      if (packageKey === "comfortPlus" || activeAddons.includes("modulation")) {
        await addModel("bcv_7250", [-1.18, -0.16, 0.92], 0.00034, [0, -Math.PI / 2, 0], "#E7EDF4")
      }

      if (activeAddons.includes("deaerator")) {
        await addModel("deaerator", [-2.45, -0.62, -0.15], 0.00062, [0, 0.2, 0], "#D6DEE7")
      }

      const chrome = new THREE.MeshStandardMaterial({ color: "#CAD3DD", metalness: 0.82, roughness: 0.2 })
      const dark = new THREE.MeshStandardMaterial({ color: "#05070B", metalness: 0.55, roughness: 0.34 })
      const orange = new THREE.MeshStandardMaterial({
        color: "#FF6B35",
        emissive: "#5B1D0C",
        emissiveIntensity: 0.35,
        metalness: 0.22,
        roughness: 0.3,
      })
      const blue = new THREE.MeshStandardMaterial({
        color: "#343FCF",
        emissive: "#11166F",
        emissiveIntensity: 0.26,
        metalness: 0.2,
        roughness: 0.42,
      })

      const pipe = (length: number, radius: number, position: [number, number, number], rotation: [number, number, number], material = chrome) => {
        const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 32), material)
        mesh.position.set(...position)
        mesh.rotation.set(...rotation)
        root.add(mesh)
        return mesh
      }

      pipe(3.15, 0.044, [0.15, 0.9, 0.02], [0, 0, Math.PI / 2], orange)
      pipe(1.2, 0.035, [-1.72, 0.18, -0.1], [0, 0, Math.PI / 2], chrome)
      pipe(0.86, 0.032, [1.78, -0.2, 0.62], [Math.PI / 2, 0, 0], chrome)

      if (activeAddons.includes("fv")) {
        const fv = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.78, 40), chrome)
        fv.position.set(2.05, -0.22, -0.25)
        fv.rotation.z = Math.PI / 2
        root.add(fv)
        pipe(1.1, 0.03, [2.1, 0.36, -0.22], [Math.PI / 2, 0, 0], orange)
      }

      if (activeAddons.includes("bdv")) {
        const bdv = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.82, 42), dark)
        bdv.position.set(2.42, -0.84, 0.62)
        root.add(bdv)
        pipe(0.72, 0.03, [2.16, -0.52, 0.62], [0, 0, Math.PI / 2], blue)
      }

      if (activeAddons.includes("sensors")) {
        ;[
          [-0.7, 0.86, 0.82],
          [0.18, 1.02, 0.84],
          [0.86, 0.74, 0.84],
        ].forEach(([x, y, z]) => {
          const sensor = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.012, 12, 32), orange)
          sensor.position.set(x, y, z)
          root.add(sensor)
        })
      }

      if (packageKey === "comfortPlus") {
        const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.9, 0.18), blue)
        cabinet.position.set(1.92, -0.54, -0.94)
        root.add(cabinet)
      }

      const grid = new THREE.GridHelper(7.5, 24, "#343FCF", "#1B256E")
      const gridMaterial = grid.material as import("three").Material & { opacity: number; transparent: boolean }
      grid.position.y = -1.18
      gridMaterial.opacity = 0.34
      gridMaterial.transparent = true
      root.add(grid)

      const glow = new THREE.PointLight("#FF6B35", 7, 8)
      glow.position.set(-2.4, 1.2, 2.4)
      scene.add(glow)
      scene.add(new THREE.AmbientLight("#EAF2FF", 0.72))
      const key = new THREE.DirectionalLight("#FFFFFF", 3)
      key.position.set(4, 6, 4)
      scene.add(key)
      const rim = new THREE.DirectionalLight("#6F7DFF", 1.5)
      rim.position.set(-4, 2, -5)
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
        root.rotation.y = Math.sin(Date.now() * 0.00042) * 0.16
        renderer.render(scene, camera)
      }

      resize()
      animate()
      window.addEventListener("resize", resize)
      cleanups.push(() => window.removeEventListener("resize", resize))
      cleanups.push(() => {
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
      })
    }

    start()

    return () => {
      disposed = true
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [activeAddons, packageKey])

  return <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-label="3D конфигуратор парового котла повышенной заводской готовности" />
}

export function PremiumConfigurator({ compact = false }: { compact?: boolean }) {
  const [packageKey, setPackageKey] = useState<PackageKey>("comfort")
  const [activeAddons, setActiveAddons] = useState<AddonKey[]>(defaultAddons)
  const selectedPackage = packages[packageKey]

  const resultPrice = useMemo(() => {
    if (packageKey === "standard") return "от 1 864 570 ₽"
    if (packageKey === "comfort") return "от 2 050 000 ₽"
    return "по расчету инженера"
  }, [packageKey])

  const toggleAddon = (key: AddonKey) => {
    setActiveAddons((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key]
    )
  }

  return (
    <section id="configurator" className={cn("relative overflow-hidden bg-[#07080A] text-white", compact ? "" : "px-4 py-20 sm:px-6 lg:px-8")}>
      <div className={cn("mx-auto max-w-7xl", compact ? "" : "grid gap-6")}>
        {!compact ? (
          <div data-animate className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Соберите паровой котел как автомобиль
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/62">
                Выберите комплектацию, датчики, деаэратор, FV, BDV и автоматику. 3D-сцена показывает, как растет заводская готовность узла.
              </p>
            </div>
            <a
              href="#lead"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-[#FF6B35] px-5 text-sm font-semibold text-[#08090B] transition-colors hover:bg-[#ff865c]"
            >
              Получить точный расчет
              <ArrowRight data-icon="inline-end" />
            </a>
          </div>
        ) : null}

        <div data-animate className="grid overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] shadow-2xl shadow-black/50 backdrop-blur-xl lg:grid-cols-[1fr_360px]">
          <div className="relative min-h-[430px] overflow-hidden bg-[radial-gradient(circle_at_50%_8%,rgba(255,107,53,0.28),transparent_30%),linear-gradient(135deg,#0B0E13,#020305_72%)] md:min-h-[560px] lg:h-[720px] lg:self-start">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(52,63,207,0.16)_1px,transparent_1px),linear-gradient(180deg,rgba(52,63,207,0.12)_1px,transparent_1px)] bg-[size:64px_64px] opacity-50" />
            <ConfiguratorCanvas packageKey={packageKey} activeAddons={activeAddons} />
            <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md md:left-6 md:top-6">
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">3D конфигуратор</p>
              <p className="mt-1 text-lg font-semibold">{selectedPackage.label}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPackageKey("comfort")
                setActiveAddons(defaultAddons)
              }}
              className="absolute bottom-4 left-4 inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-black/35 px-4 text-xs font-semibold text-white/70 backdrop-blur-md transition-colors hover:text-white md:bottom-6 md:left-6"
            >
              <RotateCcw data-icon="inline-start" />
              Сбросить
            </button>
          </div>

          <aside className="grid gap-5 border-t border-white/10 bg-[#0D0F13]/92 p-5 lg:border-l lg:border-t-0">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">Комплектация</p>
              <div className="mt-3 grid gap-2">
                {(Object.keys(packages) as PackageKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPackageKey(key)}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition-all",
                      packageKey === key
                        ? "border-[#FF6B35] bg-[#FF6B35] text-[#07080A]"
                        : "border-white/10 bg-white/[0.035] text-white/76 hover:border-white/25"
                    )}
                  >
                    <span className="block text-base font-semibold">{packages[key].label}</span>
                    <span className={cn("mt-1 block text-xs", packageKey === key ? "text-black/62" : "text-white/42")}>
                      {packages[key].result}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">Опции заводской готовности</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {(Object.keys(addons) as AddonKey[]).map((key) => {
                  const Icon = addons[key].icon
                  const active = activeAddons.includes(key)
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleAddon(key)}
                      className={cn(
                        "min-h-[94px] rounded-2xl border p-3 text-left transition-all",
                        active
                          ? "border-[#343FCF] bg-[#343FCF]/24 text-white"
                          : "border-white/10 bg-white/[0.025] text-white/58 hover:text-white"
                      )}
                    >
                      <Icon data-icon="inline-start" />
                      <span className="mt-2 block text-sm font-semibold">{addons[key].label}</span>
                      <span className="mt-1 block text-[11px] leading-4 text-white/42">{addons[key].short}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-black/36 p-5">
              <div className="flex items-center justify-between gap-3">
                <Badge className="bg-white/10 text-white">{selectedPackage.tone}</Badge>
                <ShieldCheck className="text-[#FF6B35]" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold leading-tight">Premium S-1500 12 бар</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">
                {selectedPackage.label}: {selectedPackage.result}. Активные опции:{" "}
                {activeAddons.map((key) => addons[key].label).join(", ") || "без дополнительных опций"}.
              </p>
              <p className="mt-4 text-sm text-white/45">Ориентир по цене</p>
              <p className="mt-1 text-3xl font-semibold">{resultPrice}</p>
              <a
                href="#lead"
                className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#FF6B35] px-4 text-sm font-semibold text-[#07080A] transition-colors hover:bg-[#ff865c]"
              >
                Сохранить конфигурацию
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
