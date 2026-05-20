"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Gauge, PackageCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { componentCatalog, formatRub, hotWaterBoilers, steamBoilers } from "@/data/products"
import { cn } from "@/lib/utils"

type CatalogMode = "steam" | "water" | "components"

const modes: { id: CatalogMode; label: string }[] = [
  { id: "steam", label: "Паровые" },
  { id: "water", label: "Водогрейные" },
  { id: "components", label: "Комплектующие" },
]

export function CatalogExplorer() {
  const [mode, setMode] = useState<CatalogMode>("steam")
  const items = useMemo(() => {
    if (mode === "steam") return steamBoilers
    if (mode === "water") return hotWaterBoilers
    return componentCatalog
  }, [mode])

  return (
    <section id="catalog" className="bg-[#F5F5F0] px-4 py-20 text-[#1A1A1A] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-animate className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#343FCF]">Каталог</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Котлы с реальными ценами. Узлы по запросу.
            </h2>
            <p className="mt-4 text-base leading-7 text-black/60">
              Цены на паровые и водогрейные котлы взяты из официальных JSON-LD каталогов.
              FV, BDV, деаэраторы и автоматика рассчитываются по объекту.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {modes.map((item) => (
              <Button
                key={item.id}
                type="button"
                variant={mode === item.id ? "default" : "outline"}
                className={cn(
                  "h-10",
                  mode === item.id
                    ? "bg-[#1A1A1A] text-[#F5F5F0]"
                    : "border-black/15 bg-transparent text-[#1A1A1A]"
                )}
                onClick={() => setMode(item.id)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <div data-animate className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            if ("price" in item) {
              return (
                <Card key={item.id} className="overflow-hidden border-black/10 bg-white shadow-sm">
                  <div className="relative aspect-[16/10] bg-[#111]">
                    <Image src={item.image} alt={item.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, 100vw" />
                  </div>
                  <CardHeader>
                    <Badge className="w-fit bg-[#343FCF]/10 text-[#343FCF]">{item.price}</Badge>
                    <CardTitle className="text-2xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-6 text-black/60">{item.description}</p>
                  </CardContent>
                </Card>
              )
            }

            return (
              <Card key={item.id} className="border-black/10 bg-white shadow-sm transition-transform hover:-translate-y-1">
                <CardHeader className="gap-4">
                  <div className="flex items-start justify-between gap-3">
                    <Badge className="bg-[#FF6B35]/15 text-[#A33710]">{item.series}</Badge>
                    <ArrowUpRight className="text-black/35" />
                  </div>
                  <CardTitle className="text-2xl leading-tight">{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-black/[0.04] p-3">
                      <p className="flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-black/45">
                        <Gauge data-icon="inline-start" />
                        Мощность
                      </p>
                      <p className="mt-2 text-xl font-semibold">
                        {item.capacity} {item.capacityUnit}
                      </p>
                    </div>
                    <div className="rounded-lg bg-black/[0.04] p-3">
                      <p className="flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-black/45">
                        <PackageCheck data-icon="inline-start" />
                        Цена
                      </p>
                      <p className="mt-2 text-xl font-semibold">{formatRub(item.priceRub)}</p>
                    </div>
                  </div>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-lg border border-black/10 text-sm font-semibold transition-colors hover:bg-black hover:text-white"
                  >
                    Открыть карточку
                  </a>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
