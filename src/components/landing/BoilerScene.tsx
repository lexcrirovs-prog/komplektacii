import Image from "next/image"

import { sitePath } from "@/lib/site-path"

export function BoilerScene() {
  return (
    <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-black/30 md:min-h-[620px]">
      <Image
        src={sitePath("/images/brand/hero-boiler.jpg")}
        alt="Паровой котел Premium S"
        fill
        className="object-cover opacity-85"
        sizes="(min-width: 1024px) 52vw, 100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,12,0.12),rgba(8,9,12,0.68)),radial-gradient(circle_at_22%_20%,rgba(255,107,53,0.22),transparent_36%)]" />
      <div className="absolute bottom-5 left-5 right-5 grid gap-2 rounded-lg border border-white/10 bg-black/55 p-4 backdrop-blur-md sm:grid-cols-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">стабильность</p>
          <p className="mt-1 text-base font-semibold text-white">до 0,2 кг/см²</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">стоки</p>
          <p className="mt-1 text-base font-semibold text-white">≤ 40 °C</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-white/42">поставка</p>
          <p className="mt-1 text-base font-semibold text-white">комплектом</p>
        </div>
      </div>
    </div>
  )
}
