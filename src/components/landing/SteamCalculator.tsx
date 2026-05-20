"use client"

import { useMemo, useState } from "react"
import { ArrowRight, CheckCircle2, ChevronLeft, Loader2, Send, ShieldCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { formatRub, steamBoilers } from "@/data/products"
import { SITE_BASE_PATH } from "@/lib/site-path"
import { cn } from "@/lib/utils"

type QuestionKey =
  | "capacity"
  | "pressure"
  | "peaks"
  | "stability"
  | "budget"
  | "downtime"
  | "savings"
  | "cascade"

type Option = {
  value: string
  label: string
  helper?: string
}

type Question = {
  key: QuestionKey
  title: string
  options: Option[]
}

type Recommendation = {
  packageName: "Стандарт" | "Комфорт" | "Комфорт + модуляция" | "Комфорт Плюс"
  reason: string
  pressureSpread: string
  boilerId: string
  equipment: string[]
  notes: string[]
}

const questions: Question[] = [
  {
    key: "capacity",
    title: "Требуемая паропроизводительность",
    options: [500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 5000].map((value) => ({
      value: String(value),
      label: `${value} кг/ч`,
    })),
  },
  {
    key: "pressure",
    title: "Рабочее давление",
    options: [
      { value: "8", label: "8 бар" },
      { value: "12", label: "12 бар" },
      { value: "unknown", label: "Не знаю", helper: "Возьмём 8 бар как базу и уточним по ТЗ" },
    ],
  },
  {
    key: "peaks",
    title: "Бывают резкие пики потребления пара",
    options: [
      { value: "frequent", label: "Да, часто" },
      { value: "sometimes", label: "Иногда" },
      { value: "no", label: "Нет" },
    ],
  },
  {
    key: "stability",
    title: "Насколько критична просадка давления",
    options: [
      { value: "tight", label: "0,1-0,3 бар", helper: "Нужна почти ровная полка давления" },
      { value: "loose", label: "До 0,5 бар допустимо" },
      { value: "unknown", label: "Не знаю" },
    ],
  },
  {
    key: "budget",
    title: "Какой сценарий эксплуатации ближе",
    options: [
      {
        value: "minimum",
        label: "Стандарт: базовый запуск",
        helper: "Надежный вариант, если колебания давления около 0,5 бар некритичны.",
      },
      {
        value: "future",
        label: "Комфорт: стабильность и автоматизация",
        helper: "Если важны 0,1-0,2 бар, развитие, каскад или опция модуляции.",
      },
      {
        value: "reliability",
        label: "Комфорт Плюс: минимум простоя",
        helper: "Если остановка производства дороже разницы в комплектации.",
      },
    ],
  },
  {
    key: "downtime",
    title: "Сколько стоит час простоя",
    options: [
      { value: "low", label: "Почти не критично" },
      { value: "expensive", label: "Дорого" },
      { value: "critical", label: "Очень дорого", helper: "Останавливает производство" },
    ],
  },
  {
    key: "savings",
    title: "Нужна максимальная экономия топлива, ХВО и реагентов",
    options: [
      { value: "max", label: "Да" },
      { value: "nice", label: "Желательно" },
      { value: "capex", label: "Нет", helper: "Важен минимальный CAPEX" },
    ],
  },
  {
    key: "cascade",
    title: "Будет каскад или расширение до 2-6 котлов",
    options: [
      { value: "yes", label: "Да" },
      { value: "later", label: "Возможно позже" },
      { value: "no", label: "Нет" },
    ],
  },
]

const defaultAnswers: Record<QuestionKey, string> = {
  capacity: "1000",
  pressure: "8",
  peaks: "sometimes",
  stability: "unknown",
  budget: "future",
  downtime: "expensive",
  savings: "nice",
  cascade: "later",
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

function reachGoal(goal: string) {
  if (typeof window === "undefined") return
  const ym = (window as Window & { ym?: (id: string | number, type: string, goal: string) => void }).ym
  const counterId = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID
  if (ym && counterId) ym(counterId, "reachGoal", goal)
}

function buildRecommendation(answers: Record<QuestionKey, string>): Recommendation {
  const pressure: 8 | 12 = answers.pressure === "12" ? 12 : 8
  const capacity = Number(answers.capacity)
  const boiler =
    steamBoilers.find((item) => item.capacity === capacity && item.pressureBar === pressure) ??
    steamBoilers.find((item) => item.capacity === capacity) ??
    steamBoilers[0]

  const needsTightPressure =
    answers.stability === "tight" || answers.peaks === "frequent"
  const needsReliability =
    answers.budget === "reliability" || answers.downtime === "critical"
  const wantsFuture =
    answers.budget === "future" || answers.cascade === "later" || answers.cascade === "yes"
  const minimalOnly =
    answers.budget === "minimum" &&
    answers.stability !== "tight" &&
    answers.peaks !== "frequent" &&
    answers.cascade === "no" &&
    answers.downtime !== "critical"

  let packageName: Recommendation["packageName"] = "Комфорт"
  let reason = "Оставляет запас под модуляцию, каскад и расширение без замены логики котла."
  let pressureSpread = "до 0,5 кг/см² в базе, до 0,2 кг/см² с модуляцией"

  if (minimalOnly) {
    packageName = "Стандарт"
    reason = "Один котёл, жёсткий стартовый бюджет и допустимый разбег давления около 0,5 кг/см²."
    pressureSpread = "около 0,5 кг/см²"
  } else if (needsReliability) {
    packageName = "Комфорт Плюс"
    reason = "Дорогой простой требует ПЛК, самодиагностики датчиков и модуляции питательной воды по умолчанию."
    pressureSpread = "около 0,2 кг/см²"
  } else if (needsTightPressure) {
    packageName = "Комфорт + модуляция"
    reason = "Технологии нужна стабильность давления, но полный набор Комфорт Плюс можно не закладывать сразу."
    pressureSpread = "около 0,2 кг/см²"
  } else if (wantsFuture) {
    packageName = "Комфорт"
  }

  const equipment = ["Деаэратор", "BDV"]
  const notes = [
    "Деаэратор защищает котел и питательную линию от кислородной коррозии.",
    "BDV нужен для безопасного охлаждения стоков до 40 °C и ниже.",
  ]

  if (answers.savings === "max" || answers.savings === "nice") {
    equipment.push("FV")
    notes.push("FV возвращает flash-пар в деаэратор, экономит 1-3% газа и 5-10% затрат на ХВО.")
  }

  if (answers.cascade === "yes") {
    equipment.push("Каскадный шкаф", "ГПЗ с электроприводом")
    notes.push("Для каскада шкаф должен видеть состояние главной паровой задвижки.")
  } else if (answers.cascade === "later") {
    equipment.push("Резерв под каскад")
    notes.push("Комфорт или Комфорт Плюс оставляют сценарий расширения без смены котла.")
  }

  return {
    packageName,
    reason,
    pressureSpread,
    boilerId: boiler.id,
    equipment,
    notes,
  }
}

export function SteamCalculator() {
  const [answers, setAnswers] = useState<Record<QuestionKey, string>>(defaultAnswers)
  const [step, setStep] = useState(0)
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [error, setError] = useState("")

  const recommendation = useMemo(() => buildRecommendation(answers), [answers])
  const boiler = useMemo(
    () => steamBoilers.find((item) => item.id === recommendation.boilerId) ?? steamBoilers[0],
    [recommendation.boilerId]
  )

  const currentQuestion = questions[step]
  const progress = Math.round(((step + 1) / questions.length) * 100)

  const updateAnswer = (key: QuestionKey, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }))
    reachGoal(`calc_${key}`)
    if (step < questions.length - 1) {
      window.setTimeout(() => setStep((current) => Math.min(current + 1, questions.length - 1)), 120)
    }
  }

  const submitLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")

    if (form.name.trim().length < 2 || form.phone.trim().length < 7) {
      setError("Укажите имя и телефон.")
      setStatus("error")
      return
    }

    setStatus("sending")
    reachGoal("lead_submit")

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || "/send-lead.php"
    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      message: [
        form.message.trim(),
        `Результат калькулятора: ${boiler.name}, ${recommendation.packageName}, ${recommendation.equipment.join(", ")}.`,
      ]
        .filter(Boolean)
        .join("\n\n"),
      package: recommendation.packageName,
      category: "steam-boiler-factory-ready",
      productId: boiler.id,
      budget: answers.budget,
      context: `${SITE_BASE_PATH.replace("/", "") || "root"}-landing`,
      calculator: answers,
      recommendation,
      utm: getUtm(),
      timestamp: new Date().toISOString(),
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      setStatus("success")
      setForm({ name: "", phone: "", email: "", message: "" })
    } catch {
      setStatus("error")
      setError("Заявка не отправилась. Оставьте телефон, инженер свяжется вручную.")
    }
  }

  const scrollToForm = () => {
    document.getElementById("lead")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section id="calculator" className="relative overflow-hidden bg-[#111111] px-4 py-20 text-[#F5F5F0] sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div data-animate className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#FF9A70]">
              Инженерный подбор
            </p>
            <h2 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
              Диагностика парового объекта за 2 минуты
            </h2>
            <p className="max-w-3xl text-base leading-7 text-white/70 md:text-lg">
              Отвечаете на производственные вопросы. Алгоритм подбирает Premium S,
              комплектацию, модуляцию, FV, BDV, деаэратор и каскадную готовность.
            </p>
          </div>

          <Card className="border-white/10 bg-white/[0.04] text-[#F5F5F0] shadow-2xl shadow-black/30 backdrop-blur-xl">
            <CardHeader className="gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-2xl">Параметры объекта</CardTitle>
                  <CardDescription className="text-white/60">
                    Шаг {step + 1} из {questions.length}. Вопросы только про режим потребления пара.
                  </CardDescription>
                </div>
                <Badge className="border-[#FF6B35]/40 bg-[#FF6B35]/15 text-[#FFD4C2]">
                  {progress}% готово
                </Badge>
              </div>
              <Progress value={progress} className="h-2 bg-white/10" />
            </CardHeader>
            <CardContent className="grid gap-6">
              <div className="grid gap-2 md:grid-cols-8">
                {questions.map((question, index) => (
                  <button
                    key={question.key}
                    type="button"
                    onClick={() => setStep(index)}
                    className={cn(
                      "h-2 rounded-full transition-all",
                      index <= step ? "bg-[#FF6B35]" : "bg-white/12"
                    )}
                    aria-label={`Перейти к шагу ${index + 1}`}
                  />
                ))}
              </div>

              <fieldset className="grid gap-5 rounded-[28px] border border-white/10 bg-black/24 p-5 md:p-7">
                <legend className="px-1 text-xl font-semibold text-white md:text-2xl">
                  {currentQuestion.title}
                </legend>
                <div className="grid gap-3 md:grid-cols-3">
                  {currentQuestion.options.map((option) => {
                    const selected = answers[currentQuestion.key] === option.value
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => updateAnswer(currentQuestion.key, option.value)}
                        className={cn(
                          "group min-h-[118px] rounded-2xl border p-4 text-left text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B35]",
                          selected
                            ? "border-[#FF6B35] bg-[#FF6B35] text-[#1A1A1A] shadow-lg shadow-[#FF6B35]/20"
                            : "border-white/10 bg-white/[0.035] text-white/75 hover:-translate-y-0.5 hover:border-[#FF6B35]/60 hover:bg-white/[0.07]"
                        )}
                        aria-pressed={selected}
                      >
                        <span className="block text-base font-semibold">{option.label}</span>
                        {option.helper ? (
                          <span className={cn("mt-2 block text-xs leading-5", selected ? "text-black/70" : "text-white/45")}>
                            {option.helper}
                          </span>
                        ) : null}
                      </button>
                    )
                  })}
                </div>
                <div className="flex flex-col justify-between gap-3 sm:flex-row">
                  <Button
                    type="button"
                    variant="outline"
                    className="h-11 border-white/10 bg-transparent text-white hover:bg-white/10"
                    onClick={() => setStep((current) => Math.max(0, current - 1))}
                    disabled={step === 0}
                  >
                    <ChevronLeft data-icon="inline-start" />
                    Назад
                  </Button>
                  <Button
                    type="button"
                    className="h-11 bg-[#FF6B35] text-[#1A1A1A] hover:bg-[#ff865c]"
                    onClick={() =>
                      step === questions.length - 1
                        ? scrollToForm()
                        : setStep((current) => Math.min(questions.length - 1, current + 1))
                    }
                  >
                    {step === questions.length - 1 ? "Перейти к заявке" : "Следующий шаг"}
                    <ArrowRight data-icon="inline-end" />
                  </Button>
                </div>
              </fieldset>
            </CardContent>
          </Card>
        </div>

        <aside data-animate className="lg:sticky lg:top-6 lg:self-start">
          <Card className="overflow-hidden border-[#FF6B35]/30 bg-[#F5F5F0] text-[#1A1A1A] shadow-2xl shadow-black/40">
            <CardHeader className="gap-4 border-b border-black/10">
              <div className="flex items-center justify-between gap-3">
                <Badge className="bg-[#1A1A1A] text-[#F5F5F0]">Результат</Badge>
                <span className="text-sm text-black/55">Premium S</span>
              </div>
              <div>
                <CardTitle className="text-3xl leading-tight">
                  Рекомендуем: PREMIUM S-{boiler.capacity} {boiler.pressureBar} бар
                </CardTitle>
                <CardDescription className="mt-2 text-base text-black/60">
                  Цена котла: <span className="font-semibold text-black">{formatRub(boiler.priceRub)}</span>
                </CardDescription>
              </div>
            </CardHeader>
            <CardContent className="grid gap-6 p-6">
              <div className="grid gap-3">
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.14em] text-[#343FCF]">
                  <ShieldCheck data-icon="inline-start" />
                  Комплектация
                </div>
                <div className="rounded-lg bg-[#1A1A1A] p-5 text-[#F5F5F0]">
                  <p className="text-3xl font-semibold">{recommendation.packageName}</p>
                  <p className="mt-3 text-sm leading-6 text-white/70">{recommendation.reason}</p>
                  <p className="mt-4 rounded-md bg-white/8 px-3 py-2 text-sm text-[#FFCFBD]">
                    Разбег давления: {recommendation.pressureSpread}
                  </p>
                </div>
              </div>

              <div className="grid gap-3">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-black/55">
                  Дополнительное оборудование
                </p>
                <div className="grid gap-2">
                  {recommendation.equipment.map((item) => (
                    <div key={item} className="flex items-center justify-between gap-3 rounded-lg border border-black/10 px-3 py-2">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <CheckCircle2 className="text-[#FF6B35]" data-icon="inline-start" />
                        {item}
                      </span>
                      <span className="text-xs text-black/50">Цена по запросу</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-2">
                {recommendation.notes.map((note) => (
                  <p key={note} className="text-sm leading-6 text-black/60">
                    {note}
                  </p>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <Button type="button" className="h-11 bg-[#FF6B35] text-[#1A1A1A] hover:bg-[#ff865c]" onClick={scrollToForm}>
                  Получить точный расчёт
                  <ArrowRight data-icon="inline-end" />
                </Button>
                <Button type="button" variant="outline" className="h-11 border-black/15 bg-transparent" onClick={scrollToForm}>
                  Отправить инженеру
                  <Send data-icon="inline-end" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>

      <div id="lead" className="mx-auto mt-12 max-w-7xl scroll-mt-24">
        <Card data-animate className="grid overflow-hidden border-white/10 bg-[#F5F5F0] text-[#1A1A1A] lg:grid-cols-[0.85fr_1.15fr]">
          <div className="bg-[#343FCF] p-8 text-white md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/65">Заявка инженеру</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Зафиксируем параметры и подготовим КП
            </h3>
            <p className="mt-5 text-base leading-7 text-white/70">
              В заявку уйдут ответы калькулятора, выбранная модель, комплектация и рекомендуемое оборудование.
            </p>
          </div>
          <form onSubmit={submitLead} className="grid gap-4 p-6 md:p-8" noValidate>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="grid gap-2 text-sm font-medium">
                Имя
                <Input
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  placeholder="Алексей"
                  aria-invalid={status === "error" && form.name.trim().length < 2}
                  required
                />
              </label>
              <label className="grid gap-2 text-sm font-medium">
                Телефон
                <Input
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  placeholder="+7 ___ ___-__-__"
                  aria-invalid={status === "error" && form.phone.trim().length < 7}
                  required
                />
              </label>
            </div>
            <label className="grid gap-2 text-sm font-medium">
              Email
              <Input
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                placeholder="mail@company.ru"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Комментарий
              <Textarea
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                placeholder="Опишите процесс, график потребления пара, требования технолога"
                rows={4}
              />
            </label>
            <div className="rounded-lg bg-black/[0.04] p-4 text-sm text-black/60">
              Сейчас в заявке: {boiler.name}, {recommendation.packageName}, оборудование:{" "}
              {recommendation.equipment.join(", ")}.
            </div>
            {error ? <p className="text-sm font-medium text-red-700">{error}</p> : null}
            {status === "success" ? (
              <p className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                Заявка отправлена. Параметры переданы инженеру.
              </p>
            ) : null}
            <Button type="submit" className="h-12 bg-[#1A1A1A] text-[#F5F5F0] hover:bg-black" disabled={status === "sending"}>
              {status === "sending" ? <Loader2 className="animate-spin" data-icon="inline-start" /> : <Send data-icon="inline-start" />}
              Получить расчёт стоимости
            </Button>
          </form>
        </Card>
      </div>
    </section>
  )
}
