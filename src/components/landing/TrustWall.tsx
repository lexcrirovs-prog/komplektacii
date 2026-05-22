import { trustNames } from "@/data/showcase"

export function TrustWall() {
  return (
    <section className="bg-[#07080A] px-4 pb-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div data-animate className="rounded-[28px] border border-white/10 bg-white/[0.035] p-6 md:p-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">Нам доверяют</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/52">
                Реальные названия объектов и компаний из карты поставок. Для отсутствующих фирменных логотипов оставлены аккуратные текстовые знаки.
              </p>
            </div>
            <p className="text-sm text-white/42">grayscale → color hover</p>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {trustNames.map((name) => (
              <div
                key={name}
                className="group flex min-h-24 items-center justify-center rounded-2xl border border-white/10 bg-black/28 px-4 text-center transition-all hover:-translate-y-1 hover:border-[#FF6B35]/70 hover:bg-[#FF6B35]"
              >
                <span className="text-sm font-semibold uppercase tracking-[0.08em] text-white/38 grayscale transition-all group-hover:text-[#08090B] group-hover:grayscale-0">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
