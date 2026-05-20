import Image from "next/image"
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Flame,
  Gauge,
  Phone,
  ShieldCheck,
} from "lucide-react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BoilerScene } from "@/components/landing/BoilerScene"
import { CatalogExplorer } from "@/components/landing/CatalogExplorer"
import { ClientEffects } from "@/components/landing/ClientEffects"
import { SteamCalculator } from "@/components/landing/SteamCalculator"
import { ThemeToggle } from "@/components/landing/ThemeToggle"

const painPoints = [
  {
    title: "Давление проседает при пиках",
    text: "Технология забирает пар рывком, горелка и насос не успевают удержать ровную полку.",
    icon: Gauge,
  },
  {
    title: "Топливо уходит в дренаж",
    text: "Горячая продувка без FV теряет flash-пар, тепло и часть подготовленной воды.",
    icon: Flame,
  },
  {
    title: "Датчик может умереть молча",
    text: "Без самодиагностики аварийный датчик уровня может не сработать в реальной аварии.",
    icon: Activity,
  },
  {
    title: "Котельную сложно сдать",
    text: "Горячие стоки нужно охлаждать до 40 °C и ниже. BDV закрывает этот контур.",
    icon: ShieldCheck,
  },
]

const packages = [
  {
    name: "Стандарт",
    title: "Минимальная цена запуска",
    price: "100% база",
    points: ["Релейная автоматика", "Дискретные датчики уровня", "Разбег давления около 0,5 кг/см²", "Один котёл без каскада"],
  },
  {
    name: "Комфорт",
    title: "Оптимальный выбор",
    price: "около 110%",
    points: ["Программируемое реле", "Аналоговый датчик давления", "Опция модуляции питательной воды", "Резерв под каскад и расширение"],
    featured: true,
  },
  {
    name: "Комфорт+",
    title: "Для дорогого простоя",
    price: "125-130%",
    points: ["ПЛК с дисплеем", "Самодиагностика датчиков раз в сутки", "Модуляция по умолчанию", "Готовность к каскаду"],
  },
]

const process = [
  "Параметры пара и режимы потребления",
  "Подбор Premium S и комплектации",
  "КП с FV, BDV, деаэратором и автоматикой",
  "Производство и заводская интеграция",
  "Пуск, настройка и передача службе эксплуатации",
]

const faq = [
  {
    q: "Почему калькулятор не спрашивает площадь?",
    a: "Для парового объекта важнее расход пара, давление, пики потребления, стабильность параметров и цена простоя. Площадь полезна для отопления, но не для подбора промышленного пара.",
  },
  {
    q: "Когда брать Стандарт?",
    a: "Когда один котёл, бюджет жёсткий, расширения не будет, а разбег давления около 0,5 кг/см² не влияет на качество продукта.",
  },
  {
    q: "Когда нужна модуляция питательной воды?",
    a: "Если технолог требует стабильность около 0,2 кг/см² или потребление пара резко растёт. Насос и клапан работают плавно, без цикла вкл/выкл.",
  },
  {
    q: "FV и BDV обязательны?",
    a: "BDV нужен для безопасного охлаждения горячих стоков до 40 °C и ниже. FV ставят для возврата flash-пара в деаэратор и экономии топлива, ХВО и реагентов.",
  },
  {
    q: "Почему Комфорт+ дороже, но выгоднее на критичном производстве?",
    a: "В нём ПЛК, дисплей, самодиагностика датчиков, модуляция и готовность к каскаду уже собраны как заводская система. При дорогом простое это снижает риск аварий и ручных доработок.",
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
      name: "Паровые котлы Premium S",
      category: "Паровые котлы и комплектующие котельной",
      brand: { "@type": "Brand", name: "Premium" },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "RUB",
        lowPrice: "1864570",
        highPrice: "7818308",
        offerCount: "18",
        url: "https://kotelpremium.ru/katalog/parovye-kotly",
      },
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

export default function Home() {
  return (
    <>
      <ClientEffects />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="min-h-screen bg-[#1A1A1A] text-[#F5F5F0]">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#1A1A1A]/85 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <a href="https://kotelgavno.ru/" className="flex items-center gap-3" aria-label="Премиум Газ">
              <Image src="/komplcld1/images/brand/logo.png" alt="Премиум Газ" width={132} height={48} priority className="h-11 w-auto brightness-0 invert" />
            </a>
            <nav className="hidden items-center gap-7 text-sm font-medium text-white/65 md:flex">
              <a className="transition-colors hover:text-white" href="https://kotelgavno.ru/komplektacii/">3D Комплектации</a>
              <a className="transition-colors hover:text-white" href="https://kotelpremium.ru/katalog">Продукция</a>
              <a className="transition-colors hover:text-white" href="https://kotelgavno.ru/">Калькуляторы</a>
              <a className="transition-colors hover:text-white" href="#catalog">Каталог</a>
            </nav>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href="#lead"
                className="hidden h-10 items-center justify-center rounded-lg bg-[#FF6B35] px-4 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#ff865c] sm:inline-flex"
              >
                Запросить стоимость
              </a>
            </div>
          </div>
        </header>

        <main>
          <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pb-24 lg:pt-20">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(180deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-30" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(255,107,53,0.18),transparent_32%),radial-gradient(circle_at_70%_6%,rgba(52,63,207,0.2),transparent_28%)]" />
            <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
              <div data-animate className="flex flex-col gap-8">
                <h1 className="max-w-5xl text-5xl font-semibold leading-[1] tracking-tight text-balance md:text-6xl xl:text-7xl">
                  Паровая котельная без просадки давления и потерь тепла
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-white/70 md:text-xl">
                  Подбираем Premium S, комплектацию Стандарт, Комфорт или Комфорт+,
                  модуляцию питательной воды, FV, BDV и деаэратор под реальный режим производства.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#calculator"
                    className="inline-flex h-12 items-center justify-center rounded-lg bg-[#FF6B35] px-6 text-base font-semibold text-[#1A1A1A] transition-transform hover:-translate-y-0.5 hover:bg-[#ff865c]"
                  >
                    Подобрать паровой узел
                    <ArrowRight className="ml-2" />
                  </a>
                  <a
                    href="#lead"
                    className="inline-flex h-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-6 text-base font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Скачать каталог PDF
                  </a>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {["Premium S 500-5000 кг/ч", "8 и 12 бар", "FV + BDV + деаэратор"].map((item) => (
                    <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                      <p className="text-sm font-semibold text-white">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div data-animate>
                <BoilerScene />
              </div>
            </div>
          </section>

          <section className="bg-[#F5F5F0] px-4 py-20 text-[#1A1A1A] sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div data-animate className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#343FCF]">Проблема</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  Паровая система проигрывает деньги не в цене котла
                </h2>
              </div>
              <div data-animate className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {painPoints.map((item) => (
                  <Card key={item.title} className="border-black/10 bg-white">
                    <CardHeader>
                      <item.icon className="text-[#FF6B35]" />
                      <CardTitle className="text-2xl">{item.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-6 text-black/60">{item.text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#151515] px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div data-animate className="flex flex-col gap-5">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">Решение</p>
                <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                  Заводская комплектация вместо набора случайных узлов
                </h2>
                <p className="text-base leading-7 text-white/70">
                  Система проектируется вокруг режима потребления пара: стабильность давления,
                  ресурс котла, охлаждение стоков, возврат тепла продувок и возможность каскада.
                </p>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-black">
                  <Image
                    src="/komplcld1/images/diagrams/boiler-room-integrated-scheme.png"
                    alt="Схема паровой котельной с FV, BDV и деаэратором"
                    fill
                    className="object-contain p-4"
                    sizes="(min-width: 1024px) 40vw, 100vw"
                  />
                </div>
              </div>
              <div data-animate className="grid gap-4">
                {[
                  ["Модуляция питательной воды", "Плавная подача воды удерживает давление около 0,2 кг/см²."],
                  ["FV", "Flash-пар уходит в деаэратор и возвращает тепло в цикл котла."],
                  ["BDV", "Горячие стоки охлаждаются до 40 °C и ниже перед канализацией."],
                  ["Самодиагностика", "Комфорт+ проверяет аварийные датчики уровня раз в сутки."],
                ].map(([title, text]) => (
                  <div key={title} className="grid gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-5">
                    <h3 className="text-2xl font-semibold">{title}</h3>
                    <p className="text-sm leading-6 text-white/60">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#F5F5F0] px-4 py-20 text-[#1A1A1A] sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div data-animate className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#343FCF]">Комплектации</p>
                  <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                    Три уровня автоматики под разную цену ошибки
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-black/60">
                  Комфорт выделен как оптимальный выбор: небольшой прирост цены оставляет сценарии модуляции,
                  каскада и расширения.
                </p>
              </div>
              <div data-animate className="mt-10 grid gap-4 lg:grid-cols-3">
                {packages.map((item) => (
                  <Card
                    key={item.name}
                    className={`border-black/10 bg-white ${item.featured ? "ring-2 ring-[#FF6B35]" : ""}`}
                  >
                    <CardHeader>
                      <div className="flex items-center justify-between gap-3">
                        <Badge className={item.featured ? "bg-[#FF6B35] text-[#1A1A1A]" : "bg-black/[0.06] text-[#1A1A1A]"}>
                          {item.title}
                        </Badge>
                        <span className="text-sm font-semibold text-black/50">{item.price}</span>
                      </div>
                      <CardTitle className="text-4xl">{item.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="grid gap-3">
                        {item.points.map((point) => (
                          <li key={point} className="flex gap-2 text-sm leading-6 text-black/65">
                            <BadgeCheck className="mt-1 text-[#343FCF]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <SteamCalculator />
          <CatalogExplorer />

          <section className="bg-[#151515] px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <div data-animate className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">Доверие</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  Кейсы и доказательства без выдуманных цифр
                </h2>
              </div>
              <div data-animate className="mt-10 grid gap-4 lg:grid-cols-3">
                {[
                  ["Пищевое производство", "{{TODO}} фото до/после, параметры пара, результат после модуляции."],
                  ["Проектная организация", "{{TODO}} логотип клиента, схема поставки, состав КП."],
                  ["Сервисный случай", "{{TODO}} отзыв видео, проблема, срок реакции, итог."],
                ].map(([title, text]) => (
                  <Card key={title} className="border-white/10 bg-white/[0.04] text-white">
                    <CardHeader>
                      <CardTitle className="text-2xl">{title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm leading-6 text-white/60">{text}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#F5F5F0] px-4 py-20 text-[#1A1A1A] sm:px-6 lg:px-8">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
              <div data-animate>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#343FCF]">Процесс</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  От заявки до запуска
                </h2>
              </div>
              <div data-animate className="grid gap-3">
                {process.map((item, index) => (
                  <div key={item} className="grid grid-cols-[56px_1fr] gap-4 rounded-lg border border-black/10 bg-white p-5">
                    <span className="flex size-12 items-center justify-center rounded-lg bg-[#1A1A1A] text-lg font-semibold text-white">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="text-2xl font-semibold">{item}</h3>
                      <p className="mt-2 text-sm leading-6 text-black/60">
                        Фиксируем решение в КП, чтобы снабжение, инженер и руководитель видели одну картину.
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-[#1A1A1A] px-4 py-20 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <div data-animate className="mb-10">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">FAQ</p>
                <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
                  Коротко по возражениям
                </h2>
              </div>
              <Accordion data-animate defaultValue={["pressure"]} className="gap-3">
                {faq.map((item, index) => (
                  <AccordionItem key={item.q} value={index === 0 ? "pressure" : item.q} className="rounded-lg border border-white/10 bg-white/[0.04] px-5">
                    <AccordionTrigger className="py-5 text-base text-white hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 text-sm leading-6 text-white/65">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 bg-[#050505] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1fr]">
            <div>
              <Image src="/komplcld1/images/brand/logo.png" alt="Премиум Газ" width={132} height={48} className="h-11 w-auto brightness-0 invert" />
              <p className="mt-4 max-w-md text-sm leading-6 text-white/50">
                Производство паровых и водогрейных котлов. Подбор комплектаций, автоматики и узлов паровой котельной.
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

        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2">
          <a
            href="#lead"
            className="inline-flex h-12 items-center justify-center rounded-lg bg-[#FF6B35] px-4 text-sm font-semibold text-[#1A1A1A] shadow-2xl shadow-black/40 transition-transform hover:-translate-y-0.5"
          >
            Заказать звонок
          </a>
          <div className="flex gap-2">
            <a className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-white/10 bg-[#1A1A1A] px-3 text-xs text-white" href="https://wa.me/78007005133">
              WhatsApp
            </a>
            <a className="inline-flex h-11 flex-1 items-center justify-center rounded-lg border border-white/10 bg-[#1A1A1A] px-3 text-xs text-white" href="https://t.me/">
              Telegram
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
