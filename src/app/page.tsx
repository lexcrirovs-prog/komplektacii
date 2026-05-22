import Image from "next/image"
import { ArrowRight, BadgeCheck, Flame, Gauge, Phone, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { PremiumConfigurator } from "@/components/landing/PremiumConfigurator"
import { ThemeToggle } from "@/components/landing/ThemeToggle"
import { sitePath } from "@/lib/site-path"

const packageLevels = [
  {
    name: "Стандарт",
    color: "#6B7A90",
    subtitle: "База для стабильного производства",
    description:
      "Релейная автоматика, дискретные датчики уровня и простая логика управления. Подходит, если один котёл закрывает задачу, расширение не планируется, а разбег давления около 0,5 кг/см² допустим.",
    points: [
      "релейный шкаф управления",
      "дискретные датчики уровня",
      "две ступени горелки по реле давления",
      "без каскада и модуляции",
    ],
  },
  {
    name: "Комфорт",
    color: "#FF6B35",
    subtitle: "Гибкость под будущие требования",
    description:
      "Программируемое реле и аналоговый датчик давления. Можно заложить модуляцию питательной воды, каскадный шкаф и расширение без смены базовой логики котла.",
    points: [
      "программируемое реле",
      "аналоговый датчик давления 4-20 мА",
      "модуляция как опция",
      "каскадный шкаф как опция",
    ],
  },
  {
    name: "Комфорт плюс",
    color: "#343FCF",
    subtitle: "Для критичных производств",
    description:
      "Промышленный ПЛК с дисплеем, аналоговые датчики уровня, самодиагностика и модуляция питательной воды по умолчанию. Подходит там, где простой дороже доработок.",
    points: [
      "ПЛК с дисплеем",
      "самодиагностика датчиков",
      "модуляция по умолчанию",
      "готовность к каскаду",
    ],
  },
]

const comparisonRows = [
  ["Автоматика", "релейная", "программируемое реле", "ПЛК + дисплей"],
  ["Датчики уровня", "дискретные", "дискретные, аналоговые как опция", "аналоговые + самодиагностика"],
  ["Разбег давления", "около 0,5 кг/см²", "около 0,5 или 0,2 с модуляцией", "около 0,2 кг/см²"],
  ["Каскад", "не поддерживается", "через каскадный шкаф", "готовность заложена"],
]

const benefits = [
  {
    title: "Готовый комплект",
    text: "Мы продаем готовый комплект, а не готовый блок: котел, автоматика и узлы заранее согласованы между собой.",
    icon: BadgeCheck,
  },
  {
    title: "Стабильнее давление",
    text: "Модуляция питательной воды помогает держать ровную полку пара там, где технологический процесс чувствителен к просадкам.",
    icon: Gauge,
  },
  {
    title: "Меньше потерь тепла",
    text: "FV возвращает flash-пар в деаэратор, а экономайзер доступен только там, где есть гарантированный проток.",
    icon: Flame,
  },
  {
    title: "Безопасный сброс",
    text: "BDV охлаждает горячие стоки до 40 °C и ниже перед дренажом.",
    icon: ShieldCheck,
  },
]

const faq = [
  {
    q: "Когда выбирать Стандарт?",
    a: "Когда производство стабильное, нужен один котёл, расширение не планируется, а разбег давления около 0,5 кг/см² не влияет на качество продукта.",
  },
  {
    q: "Когда нужен Комфорт с модуляцией?",
    a: "Когда технологу нужна стабильная полка давления около 0,2 кг/см², но полный набор Комфорт плюс пока не требуется.",
  },
  {
    q: "Почему экономайзер доступен не всегда?",
    a: "Экономайзеру нужен постоянный проток. Без модуляции питательной воды этот проток не гарантируется.",
  },
]

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Премиум Газ",
      url: "https://kotelpremium.ru/",
      telephone: "8 (800) 700-51-33",
      email: "premium-gas@mail.ru",
      address: "413100, г. Энгельс, ул. Демократическая, 1",
    },
    {
      "@type": "Product",
      name: "Паровые котлы Premium S повышенной заводской готовности",
      category: "Паровые котлы с обвязкой, автоматикой и заводской комплектацией",
      brand: { "@type": "Brand", name: "Premium" },
      url: "https://kotelgavno.ru/komplcld2/",
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
}

function PackageLevels() {
  return (
    <section id="levels" className="bg-[#0B0D11] px-4 py-20 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">Три уровня комплектации</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              Один Premium S. Три сценария эксплуатации.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/55">
            Здесь нет варианта по умолчанию. Выберите уровень по требованиям производства, а не по подсветке карточки.
          </p>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {packageLevels.map((item) => (
            <article key={item.name} className="rounded-lg border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/25">
              <div className="flex items-start justify-between gap-4">
                <span className="size-4 rounded-full" style={{ backgroundColor: item.color }} />
                <Badge className="bg-white/10 text-white">{item.subtitle}</Badge>
              </div>
              <h3 className="mt-6 text-4xl font-semibold">{item.name}</h3>
              <p className="mt-4 text-sm leading-6 text-white/62">{item.description}</p>
              <ul className="mt-6 grid gap-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2 text-sm leading-6 text-white/64">
                    <BadgeCheck className="mt-1 text-[#FF6B35]" data-icon="inline-start" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-5 overflow-x-auto rounded-lg border border-white/10 bg-black/24">
          <div className="min-w-[760px]">
            <div className="grid grid-cols-[1fr_repeat(3,minmax(0,1fr))] border-b border-white/10 text-xs font-semibold uppercase tracking-[0.14em] text-white/40">
              <div className="p-4">Параметр</div>
              <div className="p-4">Стандарт</div>
              <div className="p-4">Комфорт</div>
              <div className="p-4">Комфорт плюс</div>
            </div>
            {comparisonRows.map(([label, standard, comfort, plus]) => (
              <div key={label} className="grid grid-cols-[1fr_repeat(3,minmax(0,1fr))] border-b border-white/8 text-sm last:border-b-0">
                <div className="p-4 font-semibold text-white">{label}</div>
                <div className="p-4 text-white/58">{standard}</div>
                <div className="p-4 text-[#FFB59A]">{comfort}</div>
                <div className="p-4 text-[#CAD0FF]">{plus}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="min-h-screen bg-[#1A1A1A] text-[#F5F5F0]">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1A1A1A]/90 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <a href="https://kotelgavno.ru/" className="flex items-center gap-3" aria-label="Премиум Газ">
              <Image src={sitePath("/images/brand/logo.png")} alt="Премиум Газ" width={132} height={48} priority className="h-11 w-auto brightness-0 invert" />
            </a>
            <nav className="hidden items-center gap-7 text-sm font-medium text-white/65 md:flex">
              <a className="transition-colors hover:text-white" href="#levels">Комплектации</a>
              <a className="transition-colors hover:text-white" href="#configurator">Конфигуратор</a>
              <a className="transition-colors hover:text-white" href="#clients">Объекты</a>
              <a className="transition-colors hover:text-white" href="#lead">КП</a>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href="#lead"
                className="hidden h-10 items-center justify-center rounded-lg bg-[#FF6B35] px-4 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#ff865c] sm:inline-flex"
              >
                Получить КП
              </a>
            </div>
          </div>
        </header>

        <main>
          <section className="relative overflow-hidden px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-25" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,107,53,0.19),transparent_31%),radial-gradient(circle_at_70%_6%,rgba(52,63,207,0.20),transparent_28%),linear-gradient(180deg,rgba(7,8,10,0),#07080A_96%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="flex flex-col gap-8">
                <Badge className="w-fit border border-white/10 bg-white/[0.06] text-white">Premium S · заводская готовность</Badge>
                <h1 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-tight text-balance md:text-6xl xl:text-7xl">
                  Паровой котел повышенной заводской готовности
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
                  Мы продаем готовый комплект, а не готовый блок: котел, автоматика, деаэратор, FV, BDV и выбранные опции согласованы под режим производства.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#levels"
                    className="inline-flex h-12 items-center justify-center rounded-lg bg-[#FF6B35] px-6 text-base font-semibold text-[#1A1A1A] transition-transform hover:-translate-y-0.5 hover:bg-[#ff865c]"
                  >
                    Выбрать комплектацию
                    <ArrowRight className="ml-2" />
                  </a>
                  <a
                    href="#configurator"
                    className="inline-flex h-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-6 text-base font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Собрать комплект
                  </a>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {["Premium S 500-5000 кг/ч", "8 и 12 бар", "Стандарт / Комфорт / Комфорт плюс"].map((item) => (
                    <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-sm font-semibold text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-black/30 shadow-2xl shadow-black/40 md:min-h-[560px]">
                <Image
                  src={sitePath("/images/brand/hero-boiler.jpg")}
                  alt="Паровой котел Premium S"
                  fill
                  priority
                  className="object-cover opacity-82"
                  sizes="(min-width: 1024px) 52vw, 100vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,12,0.18),rgba(8,9,12,0.68)),radial-gradient(circle_at_20%_20%,rgba(255,107,53,0.22),transparent_35%)]" />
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
            </div>
          </section>

          <PackageLevels />

          <section className="bg-[#F5F5F0] px-4 py-20 text-[#1A1A1A] sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#343FCF]">Что меняется</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  Комплект влияет не только на запуск
                </h2>
              </div>
              <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {benefits.map((item) => (
                  <article key={item.title} className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
                    <item.icon className="text-[#FF6B35]" />
                    <h3 className="mt-5 text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-black/60">{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <PremiumConfigurator />
        </main>

        <footer className="border-t border-white/10 bg-[#050505] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1fr]">
            <div>
              <Image src={sitePath("/images/brand/logo.png")} alt="Премиум Газ" width={132} height={48} className="h-11 w-auto brightness-0 invert" />
              <p className="mt-4 max-w-md text-sm leading-6 text-white/50">
                Производство паровых котлов Premium S повышенной заводской готовности: обвязка, деаэратор, датчики, автоматика, FV и BDV.
              </p>
            </div>
            <div className="grid gap-3 text-sm text-white/60 md:justify-end md:text-right">
              <a href="tel:88007005133" className="inline-flex items-center gap-2 md:justify-end">
                <Phone data-icon="inline-start" />
                8 800 700-51-33
              </a>
              <a href="mailto:premium-gas@mail.ru">premium-gas@mail.ru</a>
              <span>413100, г. Энгельс, ул. Демократическая, 1</span>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
