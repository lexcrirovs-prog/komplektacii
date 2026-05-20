"use client"

import { useMemo, useState } from "react"
import { ArrowUpRight, Factory, MapPin } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { siteObjects, type SiteObject } from "@/data/showcase"
import { cn } from "@/lib/utils"

type Filter = "all" | SiteObject["type"]

const filterLabels: Record<Filter, string> = {
  all: "Все",
  steam: "Паровые",
  water: "Водогрейные",
  deaerator: "Деаэраторы",
  mixed: "Комплексные",
}

function pointToPosition([lat, lng]: [number, number]) {
  const x = ((lng - 25) / 58) * 100
  const y = 100 - ((lat - 43) / 22) * 100
  return {
    left: `${Math.min(92, Math.max(6, x))}%`,
    top: `${Math.min(86, Math.max(10, y))}%`,
  }
}

export function ObjectMap() {
  const [filter, setFilter] = useState<Filter>("steam")
  const [activeId, setActiveId] = useState("pet-food")
  const filtered = useMemo(
    () => siteObjects.filter((item) => filter === "all" || item.type === filter),
    [filter]
  )
  const active = siteObjects.find((item) => item.id === activeId) ?? filtered[0] ?? siteObjects[0]

  return (
    <section id="objects" className="bg-[#07080A] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-animate className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Реальные объекты на карте поставок
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/60">
              Данные взяты с карты поставок kotelpremium.ru. В фокусе — паровые котлы Premium S,
              деаэраторы и комплексные поставки повышенной заводской готовности.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(filterLabels) as Filter[]).map((key) => (
              <Button
                key={key}
                type="button"
                variant={filter === key ? "default" : "outline"}
                className={cn(
                  "h-10",
                  filter === key
                    ? "bg-[#FF6B35] text-[#08090B] hover:bg-[#ff865c]"
                    : "border-white/10 bg-white/[0.035] text-white hover:bg-white/10"
                )}
                onClick={() => {
                  setFilter(key)
                  const first = siteObjects.find((item) => key === "all" || item.type === key)
                  if (first) setActiveId(first.id)
                }}
              >
                {filterLabels[key]}
              </Button>
            ))}
          </div>
        </div>

        <div data-animate className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative min-h-[480px] overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_26%_38%,rgba(255,107,53,0.18),transparent_28%),linear-gradient(135deg,#10141A,#050608)] p-5">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(52,63,207,0.12)_1px,transparent_1px),linear-gradient(180deg,rgba(52,63,207,0.10)_1px,transparent_1px)] bg-[size:44px_44px]" />
            <svg className="absolute inset-0 size-full opacity-35" viewBox="0 0 900 520" aria-hidden="true">
              <path
                d="M85 308 C160 240 238 278 298 221 C384 139 471 188 548 139 C642 77 728 128 811 91"
                fill="none"
                stroke="#343FCF"
                strokeWidth="1.5"
              />
              <path
                d="M111 380 C196 333 273 363 358 305 C444 247 554 272 637 210 C710 156 786 183 843 154"
                fill="none"
                stroke="#334155"
                strokeWidth="1"
              />
              <path
                d="M130 150 C210 130 273 158 326 123 C397 75 478 109 539 86 C626 52 709 83 791 61"
                fill="none"
                stroke="#334155"
                strokeWidth="1"
              />
            </svg>
            <div className="absolute left-5 top-5 rounded-2xl border border-white/10 bg-black/35 px-4 py-3 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.18em] text-white/38">география</p>
              <p className="mt-1 text-3xl font-semibold">59 объектов</p>
            </div>

            {filtered.map((item) => {
              const activePoint = active.id === item.id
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
                  onClick={() => setActiveId(item.id)}
                  aria-label={item.title}
                >
                  <span className="size-2 rounded-full bg-white" />
                </button>
              )
            })}
          </div>

          <div className="grid gap-4">
            <article className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/40">
              <div className="flex items-start justify-between gap-4">
                <Badge className="bg-[#343FCF]/25 text-[#CAD0FF]">{filterLabels[active.type]}</Badge>
                <MapPin className="text-[#FF6B35]" />
              </div>
              <h3 className="mt-5 text-3xl font-semibold leading-tight">{active.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/55">{active.address}</p>
              <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-black/30 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/35">поставка</p>
                <p className="text-lg font-semibold">{active.product}</p>
                <p className="text-sm text-white/45">Отгрузка: {active.year}</p>
              </div>
              {active.link ? (
                <a
                  href={active.link}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#08090B]"
                >
                  Фото объекта
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              ) : null}
            </article>

            <div className="grid gap-3 sm:grid-cols-2">
              {filtered.slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    "rounded-2xl border p-4 text-left transition-all",
                    active.id === item.id
                      ? "border-[#FF6B35] bg-[#FF6B35] text-[#08090B]"
                      : "border-white/10 bg-white/[0.035] text-white/70 hover:border-white/25"
                  )}
                >
                  <Factory data-icon="inline-start" />
                  <span className="mt-2 block text-sm font-semibold">{item.title}</span>
                  <span className={cn("mt-1 block text-xs", active.id === item.id ? "text-black/60" : "text-white/42")}>
                    {item.region}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
