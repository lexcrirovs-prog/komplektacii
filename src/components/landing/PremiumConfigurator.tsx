"use client"

import { useMemo, useState } from "react"
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Factory,
  FileText,
  Gauge,
  Loader2,
  MapPin,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Thermometer,
  Waves,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { siteObjects } from "@/data/showcase"
import { SITE_BASE_PATH } from "@/lib/site-path"
import { cn } from "@/lib/utils"

export type PackageKey = "standard" | "comfort" | "comfortPlus"
export type AddonKey = "modulation" | "economizer" | "deaerator" | "fv" | "bdv" | "sensors" | "cascade"

type PackageInfo = {
  label: string
  short: string
  tone: string
  color: string
  summary: string
  points: string[]
}

type AddonInfo = {
  label: string
  short: string
  description: string
  result: string
  icon: typeof Gauge
}

const packages: Record<PackageKey, PackageInfo> = {
  standard: {
    label: "Стандарт",
    short: "Базовая релейная автоматика",
    tone: "Надёжный старт для одного котла",
    color: "#6B7A90",
    summary:
      "Подходит для стабильного производства, где допустим разбег давления около 0,5 кг/см² и не планируется каскад.",
    points: [
      "релейный шкаф управления",
      "дискретные датчики уровня",
      "две ступени горелки по реле давления",
      "верхняя и нижняя продувка",
    ],
  },
  comfort: {
    label: "Комфорт",
    short: "ПР200, запас под опции",
    tone: "Гибкость для роста производства",
    color: "#FF6B35",
    summary:
      "Основа для объекта, где важны автоматизация, будущий каскад или стабильность давления через модуляцию питательной воды.",
    points: [
      "программируемое реле",
      "аналоговый датчик давления 4-20 мА",
      "модуляция питательной воды как опция",
      "каскадный шкаф как опция",
    ],
  },
  comfortPlus: {
    label: "Комфорт плюс",
    short: "ПЛК, дисплей, модуляция",
    tone: "Минимум риска простоя",
    color: "#343FCF",
    summary:
      "Комплектация для критичного производства: ПЛК, самодиагностика датчиков и модуляция питательной воды заложены сразу.",
    points: [
      "промышленный ПЛК с дисплеем",
      "аналоговые датчики уровня",
      "самодиагностика аварийных датчиков",
      "готовность к каскаду",
    ],
  },
}

const addons: Record<AddonKey, AddonInfo> = {
  modulation: {
    label: "Модуляция питательной воды",
    short: "Плавная подача вместо цикла вкл/выкл",
    description:
      "Аналоговый датчик уровня и ПИД-регулирование открывают клапан плавно. Насос подаёт воду ровно под текущий расход пара.",
    result: "Разбег давления снижается примерно с 0,5 до 0,2 кг/см².",
    icon: SlidersHorizontal,
  },
  economizer: {
    label: "Экономайзер",
    short: "Возврат тепла дымовых газов",
    description:
      "Экономайзер работает корректно, когда через него есть постоянный проток. Поэтому его выбирают только вместе с модуляцией или в комплектации Комфорт плюс.",
    result: "Повышает КПД котла и снижает тепловые потери дымовых газов.",
    icon: Sparkles,
  },
  deaerator: {
    label: "Деаэратор",
    short: "Удаление O2 и CO2",
    description:
      "Деаэратор удаляет растворённые газы, подогревает питательную воду и создаёт запас воды для устойчивой работы котла.",
    result: "Снижает коррозию котла, экономайзера и питательной линии.",
    icon: Waves,
  },
  fv: {
    label: "FV",
    short: "Сепаратор продувок",
    description:
      "FV принимает непрерывную продувку. После сброса давления часть воды превращается во вторичный flash-пар и возвращает тепло в деаэратор.",
    result: "Возвращает тепло в цикл и уменьшает потери с продувкой.",
    icon: Sparkles,
  },
  bdv: {
    label: "BDV",
    short: "Бак охлаждения стоков",
    description:
      "BDV принимает горячие стоки котельной, смешивает их с холодной водой и снижает температуру сброса до 40 °C и ниже.",
    result: "Защищает персонал, дренаж и канализационную сеть от термоудара.",
    icon: Thermometer,
  },
  sensors: {
    label: "Самодиагностика датчиков",
    short: "Контроль аварийного уровня",
    description:
      "Аварийные датчики уровня проверяются автоматически. Если проверка не проходит, оператор получает сигнал до реальной аварии.",
    result: "Снижает риск скрытого отказа датчика и аварийной остановки.",
    icon: ShieldCheck,
  },
  cascade: {
    label: "Каскадная готовность",
    short: "2-6 котлов в одной логике",
    description:
      "Каскадный шкаф управляет несколькими котлами как одной системой, видит давление в общем коллекторе и состояние главной паровой задвижки.",
    result: "Позволяет расширять котельную без смены базовой архитектуры.",
    icon: Gauge,
  },
}

const boilerModels = [
  "Premium S-500 8 бар",
  "Premium S-1000 8 бар",
  "Premium S-1500 8 бар",
  "Premium S-2000 8 бар",
  "Premium S-3000 12 бар",
  "Premium S-5000 12 бар",
]

const typeLabels = {
  steam: "Паровой объект",
  water: "Водогрейный объект",
  deaerator: "Деаэратор",
  mixed: "Комплексная поставка",
}

function getUtm() {
  if (typeof window === "undefined") return {}

  return Array.from(new URLSearchParams(window.location.search).entries()).reduce<Record<string, string>>(
    (acc, [key, value]) => {
      if (key.startsWith("utm_")) acc[key] = value
      return acc
    },
    {}
  )
}

function pointToPosition([lat, lng]: [number, number]) {
  const x = ((lng - 25) / 58) * 100
  const y = 100 - ((lat - 43) / 22) * 100

  return {
    left: `${Math.min(92, Math.max(6, x))}%`,
    top: `${Math.min(86, Math.max(10, y))}%`,
  }
}

function packageTone(packageKey: PackageKey | null) {
  if (!packageKey) return "border-white/10 bg-white/[0.035]"

  return "border-white/12 bg-white/[0.045]"
}

export function PremiumConfigurator() {
  const [packageKey, setPackageKey] = useState<PackageKey | null>(null)
  const [activeAddons, setActiveAddons] = useState<AddonKey[]>(["deaerator", "bdv"])
  const [model, setModel] = useState(boilerModels[2])
  const [activeObjectId, setActiveObjectId] = useState(siteObjects[0].id)
  const [mapVisible, setMapVisible] = useState(false)
  const [form, setForm] = useState({ name: "", phone: "", email: "", company: "", message: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [error, setError] = useState("")

  const selectedPackage = packageKey ? packages[packageKey] : null
  const selectedAddons = useMemo(() => {
    if (packageKey === "comfortPlus" && !activeAddons.includes("modulation")) {
      return ["modulation", ...activeAddons] as AddonKey[]
    }

    return activeAddons
  }, [activeAddons, packageKey])
  const activeObject = siteObjects.find((item) => item.id === activeObjectId) ?? siteObjects[0]

  const canUseModulation = packageKey === "comfort" || packageKey === "comfortPlus"
  const canUseEconomizer =
    packageKey === "comfortPlus" || (packageKey === "comfort" && selectedAddons.includes("modulation"))

  const selectPackage = (key: PackageKey) => {
    setPackageKey(key)
    setActiveAddons((current) => {
      let next = current

      if (key === "standard") {
        next = next.filter((item) => item !== "modulation" && item !== "economizer" && item !== "cascade")
      }

      if (key === "comfort") {
        next = next.filter((item) => item !== "sensors" || current.includes("sensors"))
        if (!next.includes("modulation")) next = next.filter((item) => item !== "economizer")
      }

      if (key === "comfortPlus") {
        next = Array.from(new Set([...next, "modulation", "sensors", "cascade"]))
      }

      return next
    })
  }

  const toggleAddon = (key: AddonKey) => {
    if (key === "modulation" && !canUseModulation) return
    if (key === "modulation" && packageKey === "comfortPlus") return
    if (key === "economizer" && !canUseEconomizer) return

    setActiveAddons((current) => {
      const exists = current.includes(key)
      const next = exists ? current.filter((item) => item !== key) : [...current, key]

      if (key === "modulation" && exists) {
        return next.filter((item) => item !== "economizer")
      }

      return next
    })
  }

  const scrollToLead = () => {
    document.getElementById("lead")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const offerSummary = {
    package: selectedPackage?.label ?? "Комплектация не выбрана",
    model,
    addons: selectedAddons.map((key) => addons[key].label),
  }

  const openPrintableOffer = () => {
    setError("")

    if (!packageKey) {
      setError("Выберите комплектацию перед формированием КП.")
      setStatus("error")
      document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth", block: "start" })
      return
    }

    const doc = window.open("", "_blank", "width=820,height=920")
    if (!doc) return

    const addonsList = offerSummary.addons.length
      ? offerSummary.addons.map((item) => `<li>${item}</li>`).join("")
      : "<li>Без дополнительных опций</li>"

    doc.document.write(`
      <!doctype html>
      <html lang="ru">
        <head>
          <meta charset="utf-8" />
          <title>КП по комплектации Premium S</title>
          <style>
            body { font-family: Arial, sans-serif; color: #1a1a1a; margin: 40px; line-height: 1.5; }
            h1 { font-size: 28px; margin: 0 0 12px; }
            h2 { font-size: 18px; margin: 28px 0 10px; }
            .muted { color: #666; }
            .box { border: 1px solid #ddd; border-radius: 10px; padding: 18px; margin-top: 16px; }
            li { margin: 6px 0; }
            @media print { button { display: none; } body { margin: 24px; } }
          </style>
        </head>
        <body>
          <h1>Коммерческое предложение: комплект Premium S</h1>
          <p class="muted">Мы продаем готовый комплект, а не готовый блок: котел, автоматика и выбранные узлы согласованы как единая система.</p>
          <div class="box">
            <h2>Выбранная комплектация</h2>
            <p><strong>${offerSummary.package}</strong></p>
            <p>${selectedPackage?.summary ?? ""}</p>
          </div>
          <div class="box">
            <h2>Модель</h2>
            <p>${offerSummary.model}</p>
          </div>
          <div class="box">
            <h2>Состав комплекта</h2>
            <ul>${addonsList}</ul>
          </div>
          <div class="box">
            <h2>Контакты</h2>
            <p>${form.name || "Имя не указано"}${form.company ? `, ${form.company}` : ""}</p>
            <p>${form.phone || "Телефон не указан"}${form.email ? ` · ${form.email}` : ""}</p>
          </div>
          <button onclick="window.print()">Сохранить как PDF</button>
        </body>
      </html>
    `)
    doc.document.close()
    doc.focus()
  }

  const submitLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")

    if (!packageKey) {
      setError("Выберите комплектацию.")
      setStatus("error")
      return
    }

    if (form.name.trim().length < 2 || form.phone.trim().length < 7) {
      setError("Укажите имя и телефон.")
      setStatus("error")
      return
    }

    setStatus("sending")

    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      company: form.company.trim(),
      message: [
        form.message.trim(),
        `Комплектация: ${offerSummary.package}`,
        `Модель: ${offerSummary.model}`,
        `Опции: ${offerSummary.addons.join(", ") || "без дополнительных опций"}`,
      ]
        .filter(Boolean)
        .join("\n"),
      package: offerSummary.package,
      addons: offerSummary.addons,
      boilerModel: offerSummary.model,
      context: "komplcld2-landing",
      siteBasePath: SITE_BASE_PATH,
      utm: getUtm(),
      timestamp: new Date().toISOString(),
    }

    try {
      const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/send-lead.php"
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setStatus("success")
      setForm({ name: "", phone: "", email: "", company: "", message: "" })
    } catch {
      setStatus("error")
      setError("Заявка не отправилась. Данные можно отправить инженеру вручную.")
    }
  }

  return (
    <>
      <section id="configurator" className="bg-[#08090C] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">Конфигуратор</p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                Соберите свою комплектацию
              </h2>
              <p className="mt-4 text-base leading-7 text-white/62">
                Слева сразу видно, что меняется в составе комплекта. Справа выберите уровень, модель и узлы.
              </p>
            </div>
            <Button type="button" className="h-12 bg-[#FF6B35] px-5 text-[#08090C] hover:bg-[#ff865c]" onClick={scrollToLead}>
              Получить КП
              <ArrowRight data-icon="inline-end" />
            </Button>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
            <article className={cn("min-h-[620px] rounded-lg border p-6 shadow-2xl shadow-black/40", packageTone(packageKey))}>
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/38">Описание выбранного комплекта</p>
                  <h3 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                    {selectedPackage ? selectedPackage.label : "Выберите уровень комплектации"}
                  </h3>
                </div>
                <div
                  className="size-14 rounded-lg border border-white/10"
                  style={{ backgroundColor: selectedPackage?.color ?? "rgba(255,255,255,0.08)" }}
                  aria-hidden="true"
                />
              </div>

              {selectedPackage ? (
                <div className="mt-7 grid gap-6">
                  <div className="rounded-lg border border-white/10 bg-black/25 p-5">
                    <Badge className="bg-white/10 text-white">{selectedPackage.tone}</Badge>
                    <p className="mt-4 text-base leading-7 text-white/68">{selectedPackage.summary}</p>
                    <ul className="mt-5 grid gap-2">
                      {selectedPackage.points.map((point) => (
                        <li key={point} className="flex gap-2 text-sm text-white/64">
                          <BadgeCheck className="mt-0.5 text-[#FF6B35]" data-icon="inline-start" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-white/35">Модель</p>
                      <p className="mt-2 text-lg font-semibold">{model}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                      <p className="text-xs uppercase tracking-[0.16em] text-white/35">Формат поставки</p>
                      <p className="mt-2 text-lg font-semibold">готовый комплект</p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/10 bg-black/25 p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-white/38">Выбранные узлы</p>
                    <div className="mt-4 grid gap-3">
                      {selectedAddons.length ? (
                        selectedAddons.map((key) => {
                          const addon = addons[key]

                          return (
                            <div key={key} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
                              <p className="flex items-center gap-2 text-sm font-semibold">
                                <addon.icon className="text-[#FF6B35]" data-icon="inline-start" />
                                {addon.label}
                              </p>
                              <p className="mt-2 text-sm leading-6 text-white/55">{addon.result}</p>
                            </div>
                          )
                        })
                      ) : (
                        <p className="text-sm leading-6 text-white/55">
                          Дополнительные узлы не выбраны. Можно оставить базовый состав или добавить оборудование справа.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-8 rounded-lg border border-dashed border-white/15 bg-white/[0.025] p-6 text-white/62">
                  <p className="text-base leading-7">
                    Нажмите «Стандарт», «Комфорт» или «Комфорт плюс». Описание слева обновится без загрузки тяжелой модели.
                  </p>
                </div>
              )}
            </article>

            <aside data-testid="config-summary" className="grid gap-4 rounded-lg border border-white/10 bg-white/[0.04] p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/38">Уровень комплектации</p>
                <div className="mt-3 grid gap-2">
                  {(Object.keys(packages) as PackageKey[]).map((key) => {
                    const item = packages[key]
                    const active = packageKey === key

                    return (
                      <button
                        key={key}
                        type="button"
                        data-testid={`package-${key}`}
                        onClick={() => selectPackage(key)}
                        className={cn(
                          "rounded-lg border p-4 text-left transition-all hover:-translate-y-0.5",
                          active ? "border-white bg-white text-[#08090C]" : "border-white/10 bg-black/20 text-white/72 hover:border-white/25"
                        )}
                      >
                        <span className="flex items-center justify-between gap-4">
                          <span className="text-lg font-semibold">{item.label}</span>
                          <span className="size-4 rounded-full" style={{ backgroundColor: item.color }} />
                        </span>
                        <span className={cn("mt-1 block text-sm", active ? "text-black/60" : "text-white/45")}>
                          {item.short}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <label className="grid gap-2 text-sm font-medium text-white/70">
                Модель котла
                <select
                  value={model}
                  onChange={(event) => setModel(event.target.value)}
                  className="h-12 rounded-lg border border-white/10 bg-[#111318] px-3 text-white outline-none focus:border-[#FF6B35]"
                >
                  {boilerModels.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/38">Опции и узлы</p>
                <div className="mt-3 grid gap-3">
                  {(Object.keys(addons) as AddonKey[]).map((key) => {
                    const addon = addons[key]
                    const Icon = addon.icon
                    const active = selectedAddons.includes(key)
                    const blockedModulation = key === "modulation" && !canUseModulation
                    const lockedModulation = key === "modulation" && packageKey === "comfortPlus"
                    const blockedEconomizer = key === "economizer" && !canUseEconomizer
                    const disabled = blockedModulation || lockedModulation || blockedEconomizer
                    const title = blockedEconomizer
                      ? "Экономайзеру нужен постоянный проток. Без модуляции он не гарантируется."
                      : blockedModulation
                        ? "Модуляция доступна в Комфорт или Комфорт плюс."
                        : lockedModulation
                          ? "В Комфорт плюс модуляция включена по умолчанию."
                          : undefined

                    return (
                      <div key={key} className="rounded-lg border border-white/10 bg-black/22 p-3">
                        <span title={title} className="block">
                          <button
                            type="button"
                            data-testid={`addon-${key}`}
                            disabled={disabled}
                            onClick={() => toggleAddon(key)}
                            className={cn(
                              "flex w-full items-start gap-3 rounded-md p-3 text-left transition-all",
                              active ? "bg-[#343FCF]/26 text-white" : "bg-white/[0.035] text-white/62 hover:bg-white/[0.07] hover:text-white",
                              disabled ? "cursor-not-allowed opacity-55 hover:bg-white/[0.035] hover:text-white/62" : ""
                            )}
                          >
                            <Icon className={active ? "text-[#FF6B35]" : "text-white/45"} data-icon="inline-start" />
                            <span className="grid gap-1">
                              <span className="text-sm font-semibold">{addon.label}</span>
                              <span className="text-xs leading-5 text-current/60">{addon.short}</span>
                            </span>
                            {active ? <CheckCircle2 className="ml-auto text-[#FF6B35]" /> : null}
                          </button>
                        </span>
                        <details className="mt-1 px-3 text-xs text-white/55">
                          <summary className="cursor-pointer py-2 text-white/45 transition-colors hover:text-white">
                            Описание
                          </summary>
                          <p className="pb-3 leading-5">{addon.description}</p>
                        </details>
                      </div>
                    )
                  })}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section id="clients" className="bg-[#101114] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">С кем мы работаем</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Объекты, где уже работают котлы и узлы Premium
            </h2>
            <p className="mt-4 text-base leading-7 text-white/60">
              Откройте список компаний и нажмите на объект. Карта покажет всю географию поставок и активирует выбранную точку.
            </p>
          </div>

          <details data-testid="clients-details" className="mt-10 rounded-lg border border-white/10 bg-white/[0.04] p-5">
            <summary className="cursor-pointer text-lg font-semibold">Показать компании и карту объектов</summary>
            <div className="mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="grid gap-2">
                {siteObjects.map((item) => {
                  const active = activeObject.id === item.id

                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`client-${item.id}`}
                      onClick={() => {
                        setActiveObjectId(item.id)
                        setMapVisible(true)
                      }}
                      className={cn(
                        "rounded-lg border p-4 text-left transition-all",
                        active
                          ? "border-[#FF6B35] bg-[#FF6B35] text-[#08090C]"
                          : "border-white/10 bg-black/25 text-white/70 hover:border-white/25"
                      )}
                    >
                      <Factory data-icon="inline-start" />
                      <span className="mt-2 block text-sm font-semibold">{item.title}</span>
                      <span className={cn("mt-1 block text-xs", active ? "text-black/60" : "text-white/42")}>
                        {item.region}
                      </span>
                    </button>
                  )
                })}
              </div>

              {mapVisible ? (
                <div className="grid gap-4">
                  <div className="relative min-h-[520px] overflow-hidden rounded-lg border border-white/10 bg-[radial-gradient(circle_at_26%_38%,rgba(255,107,53,0.16),transparent_28%),linear-gradient(135deg,#10141A,#050608)] p-5">
                    <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(52,63,207,0.12)_1px,transparent_1px),linear-gradient(180deg,rgba(52,63,207,0.10)_1px,transparent_1px)] bg-[size:44px_44px]" />
                    <svg className="absolute inset-0 size-full opacity-35" viewBox="0 0 900 520" aria-hidden="true">
                      <path d="M85 308 C160 240 238 278 298 221 C384 139 471 188 548 139 C642 77 728 128 811 91" fill="none" stroke="#343FCF" strokeWidth="1.5" />
                      <path d="M111 380 C196 333 273 363 358 305 C444 247 554 272 637 210 C710 156 786 183 843 154" fill="none" stroke="#334155" strokeWidth="1" />
                      <path d="M130 150 C210 130 273 158 326 123 C397 75 478 109 539 86 C626 52 709 83 791 61" fill="none" stroke="#334155" strokeWidth="1" />
                    </svg>
                    <div className="absolute left-5 top-5 rounded-lg border border-white/10 bg-black/45 px-4 py-3 backdrop-blur-md">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/38">география</p>
                      <p className="mt-1 text-3xl font-semibold">множество объектов</p>
                    </div>

                    {siteObjects.map((item) => {
                      const activePoint = activeObject.id === item.id

                      return (
                        <button
                          key={item.id}
                          type="button"
                          className={cn(
                            "absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-all",
                            activePoint
                              ? "z-20 border-[#FF6B35] bg-[#FF6B35] shadow-[0_0_40px_rgba(255,107,53,0.9)]"
                              : "border-[#FF6B35]/50 bg-[#FF6B35]/70 shadow-[0_0_24px_rgba(255,107,53,0.45)] hover:scale-125"
                          )}
                          style={pointToPosition(item.coords)}
                          onClick={() => setActiveObjectId(item.id)}
                          aria-label={item.title}
                        >
                          <span className="size-2 rounded-full bg-white" />
                        </button>
                      )
                    })}
                  </div>

                  <article data-testid="active-client-card" className="rounded-lg border border-white/10 bg-white/[0.045] p-6">
                    <div className="flex items-start justify-between gap-4">
                      <Badge className="bg-[#343FCF]/25 text-[#CAD0FF]">{typeLabels[activeObject.type]}</Badge>
                      <MapPin className="text-[#FF6B35]" />
                    </div>
                    <h3 className="mt-5 text-3xl font-semibold leading-tight">{activeObject.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-white/55">{activeObject.address}</p>
                    <div className="mt-6 grid gap-3 rounded-lg border border-white/10 bg-black/30 p-4">
                      <p className="text-xs uppercase tracking-[0.18em] text-white/35">поставка</p>
                      <p className="text-lg font-semibold">{activeObject.product}</p>
                      <p className="text-sm text-white/45">Отгрузка: {activeObject.year}</p>
                    </div>
                  </article>
                </div>
              ) : (
                <div className="flex min-h-[420px] items-center justify-center rounded-lg border border-dashed border-white/15 bg-black/20 p-8 text-center text-white/50">
                  Выберите компанию слева, чтобы открыть карту.
                </div>
              )}
            </div>
          </details>
        </div>
      </section>

      <section id="lead" className="bg-[#F5F5F0] px-4 py-20 text-[#1A1A1A] sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#343FCF]">КП и обратная связь</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Зафиксируем состав комплекта
            </h2>
            <p className="mt-5 text-base leading-7 text-black/62">
              В заявку уйдут выбранная комплектация, модель котла и состав узлов. Инженер уточнит состав по режиму объекта.
            </p>
            <div className="mt-6 rounded-lg border border-black/10 bg-white p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-black/42">Сейчас выбрано</p>
              <p className="mt-3 text-2xl font-semibold">{offerSummary.package}</p>
              <p className="mt-2 text-sm text-black/58">{offerSummary.model}</p>
              <p className="mt-3 text-sm leading-6 text-black/60">
                {offerSummary.addons.length ? offerSummary.addons.join(", ") : "Дополнительные узлы не выбраны"}
              </p>
            </div>
          </div>

          <form onSubmit={submitLead} className="grid gap-4 rounded-lg border border-black/10 bg-white p-6 shadow-sm md:p-8" noValidate>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Имя
                <Input data-testid="lead-name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} placeholder="Алексей" required />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Телефон
                <Input data-testid="lead-phone" value={form.phone} onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))} placeholder="+7 ___ ___-__-__" required />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Email
                <Input data-testid="lead-email" type="email" value={form.email} onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))} placeholder="mail@company.ru" />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Компания
                <Input data-testid="lead-company" value={form.company} onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))} placeholder="Название организации" />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Комментарий
              <Textarea
                data-testid="lead-message"
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                placeholder="Опишите паропроизводительность, давление, пики потребления и требования технолога"
                rows={4}
              />
            </label>
            {error ? <p className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{error}</p> : null}
            {status === "success" ? (
              <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                Заявка отправлена. Параметры переданы инженеру.
              </p>
            ) : null}
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button data-testid="lead-submit" type="submit" className="h-12 bg-[#1A1A1A] text-[#F5F5F0] hover:bg-black" disabled={status === "sending"}>
                {status === "sending" ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <Send data-icon="inline-start" />}
                Отправить заявку
              </Button>
              <Button data-testid="offer-print" type="button" variant="outline" className="h-12 border-black/15 bg-transparent" onClick={openPrintableOffer}>
                <FileText data-icon="inline-start" />
                Сформировать КП
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  )
}
