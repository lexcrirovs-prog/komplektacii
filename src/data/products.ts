import { sitePath } from "@/lib/site-path"

export type BoilerKind = "steam" | "hot-water"

export type BoilerProduct = {
  id: string
  kind: BoilerKind
  name: string
  series: "Premium S" | "Premium C" | "Premium E"
  capacity: number
  capacityUnit: "кг/ч" | "кВт"
  pressureBar?: 8 | 12
  priceRub: number | null
  url: string
}

export const steamBoilers: BoilerProduct[] = [
  { id: "s-500-8", kind: "steam", name: "Паровой котел PREMIUM S-500 8 бар", series: "Premium S", capacity: 500, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 1864570, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-500-8-bar" },
  { id: "s-500-12", kind: "steam", name: "Паровой котел PREMIUM S-500 12 бар", series: "Premium S", capacity: 500, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 2163745, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-500-12-bar" },
  { id: "s-1000-8", kind: "steam", name: "Паровой котел PREMIUM S-1000 8 бар", series: "Premium S", capacity: 1000, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 2833410, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-1000-8-bar" },
  { id: "s-1000-12", kind: "steam", name: "Паровой котел PREMIUM S-1000 12 бар", series: "Premium S", capacity: 1000, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 3250292, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-1000-12-bar" },
  { id: "s-1500-8", kind: "steam", name: "Паровой котел PREMIUM S-1500 8 бар", series: "Premium S", capacity: 1500, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 3100600, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-1500-8-bar" },
  { id: "s-1500-12", kind: "steam", name: "Паровой котел PREMIUM S-1500 12 бар", series: "Premium S", capacity: 1500, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 3245042, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-1500-12-bar" },
  { id: "s-2000-8", kind: "steam", name: "Паровой котел PREMIUM S-2000 8 бар", series: "Premium S", capacity: 2000, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 3455323, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-2000-8-bar" },
  { id: "s-2000-12", kind: "steam", name: "Паровой котел PREMIUM S-2000 12 бар", series: "Premium S", capacity: 2000, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 3750000, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-2000-12-bar" },
  { id: "s-2500-8", kind: "steam", name: "Паровой котел PREMIUM S-2500 8 бар", series: "Premium S", capacity: 2500, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 3629127, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-2500-8-bar" },
  { id: "s-2500-12", kind: "steam", name: "Паровой котел PREMIUM S-2500 12 бар", series: "Premium S", capacity: 2500, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 4028391, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-2500-12-bar" },
  { id: "s-3000-8", kind: "steam", name: "Паровой котел PREMIUM S-3000 8 бар", series: "Premium S", capacity: 3000, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 4217792, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-3000-8-bar" },
  { id: "s-3000-12", kind: "steam", name: "Паровой котел PREMIUM S-3000 12 бар", series: "Premium S", capacity: 3000, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 4728544, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-3000-12-bar" },
  { id: "s-3500-8", kind: "steam", name: "Паровой котел PREMIUM S-3500 8 бар", series: "Premium S", capacity: 3500, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 5079409, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-3500-8-bar" },
  { id: "s-3500-12", kind: "steam", name: "Паровой котел PREMIUM S-3500 12 бар", series: "Premium S", capacity: 3500, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 5848922, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-3500-12-bar" },
  { id: "s-4000-8", kind: "steam", name: "Паровой котел PREMIUM S-4000 8 бар", series: "Premium S", capacity: 4000, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 5760302, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-4000-8-bar" },
  { id: "s-4000-12", kind: "steam", name: "Паровой котел PREMIUM S-4000 12 бар", series: "Premium S", capacity: 4000, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 6198401, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-4000-12-bar" },
  { id: "s-5000-8", kind: "steam", name: "Паровой котел PREMIUM S-5000 8 бар", series: "Premium S", capacity: 5000, capacityUnit: "кг/ч", pressureBar: 8, priceRub: 6739180, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-5000-8-bar" },
  { id: "s-5000-12", kind: "steam", name: "Паровой котел PREMIUM S-5000 12 бар", series: "Premium S", capacity: 5000, capacityUnit: "кг/ч", pressureBar: 12, priceRub: 7818308, url: "https://kotelpremium.ru/katalog/parovye-kotly/premium-s-5000-12-bar" },
]

export const hotWaterBoilers: BoilerProduct[] = [
  { id: "c-250", kind: "hot-water", name: "Водогрейный котел PREMIUM C-250", series: "Premium C", capacity: 250, capacityUnit: "кВт", priceRub: 550000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-250" },
  { id: "c-500", kind: "hot-water", name: "Водогрейный котел PREMIUM C-500", series: "Premium C", capacity: 500, capacityUnit: "кВт", priceRub: 700000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-500" },
  { id: "c-750", kind: "hot-water", name: "Водогрейный котел PREMIUM C-750", series: "Premium C", capacity: 750, capacityUnit: "кВт", priceRub: 960000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-750" },
  { id: "c-1000", kind: "hot-water", name: "Водогрейный котел PREMIUM C-1000", series: "Premium C", capacity: 1000, capacityUnit: "кВт", priceRub: 1250000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-1000" },
  { id: "c-1250", kind: "hot-water", name: "Водогрейный котел PREMIUM C-1250", series: "Premium C", capacity: 1250, capacityUnit: "кВт", priceRub: 1350000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-1250" },
  { id: "c-1500", kind: "hot-water", name: "Водогрейный котел PREMIUM C-1500", series: "Premium C", capacity: 1500, capacityUnit: "кВт", priceRub: 1650000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-1500" },
  { id: "c-1750", kind: "hot-water", name: "Водогрейный котел PREMIUM C-1750", series: "Premium C", capacity: 1750, capacityUnit: "кВт", priceRub: 1800000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-1750" },
  { id: "c-2000", kind: "hot-water", name: "Водогрейный котел PREMIUM C-2000", series: "Premium C", capacity: 2000, capacityUnit: "кВт", priceRub: 2300000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-2000" },
  { id: "c-2500", kind: "hot-water", name: "Водогрейный котел PREMIUM C-2500", series: "Premium C", capacity: 2500, capacityUnit: "кВт", priceRub: 2500000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-2500" },
  { id: "c-3000", kind: "hot-water", name: "Водогрейный котел PREMIUM C-3000", series: "Premium C", capacity: 3000, capacityUnit: "кВт", priceRub: 2950000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-3000" },
  { id: "c-3000-container", kind: "hot-water", name: "Водогрейный котел PREMIUM C-3000.01 для контейнера", series: "Premium C", capacity: 3000, capacityUnit: "кВт", priceRub: null, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-3000-dlya-konteyner" },
  { id: "c-3500", kind: "hot-water", name: "Водогрейный котел PREMIUM C-3500", series: "Premium C", capacity: 3500, capacityUnit: "кВт", priceRub: 3475000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-3500" },
  { id: "c-4000", kind: "hot-water", name: "Водогрейный котел PREMIUM C-4000", series: "Premium C", capacity: 4000, capacityUnit: "кВт", priceRub: 3925000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-4000" },
  { id: "c-5000", kind: "hot-water", name: "Водогрейный котел PREMIUM C-5000", series: "Premium C", capacity: 5000, capacityUnit: "кВт", priceRub: 4990000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-5000" },
  { id: "c-6000", kind: "hot-water", name: "Водогрейный котел PREMIUM C-6000", series: "Premium C", capacity: 6000, capacityUnit: "кВт", priceRub: 5495000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-c/c-6000" },
  { id: "e-2500", kind: "hot-water", name: "Водогрейный котел PREMIUM E-2500", series: "Premium E", capacity: 2500, capacityUnit: "кВт", priceRub: 3780000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-e/e-2500" },
  { id: "e-2500-superheated", kind: "hot-water", name: "Водогрейный котел PREMIUM E-2500 на перегретой воде", series: "Premium E", capacity: 2500, capacityUnit: "кВт", priceRub: 5595857, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/kotly-na-peregretoy-vode-premium-e/e-2500-na-peregretoy-vode" },
  { id: "e-3500", kind: "hot-water", name: "Водогрейный котел PREMIUM E-3500", series: "Premium E", capacity: 3500, capacityUnit: "кВт", priceRub: 5200000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-e/e-3500" },
  { id: "e-3500-superheated", kind: "hot-water", name: "Водогрейный котел PREMIUM E-3500 на перегретой воде", series: "Premium E", capacity: 3500, capacityUnit: "кВт", priceRub: 7589214, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/kotly-na-peregretoy-vode-premium-e/e-3500-na-peregretoy-vode" },
  { id: "e-4000", kind: "hot-water", name: "Водогрейный котел PREMIUM E-4000", series: "Premium E", capacity: 4000, capacityUnit: "кВт", priceRub: 5400000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-e/e-4000" },
  { id: "e-4000-superheated", kind: "hot-water", name: "Водогрейный котел PREMIUM E-4000 на перегретой воде", series: "Premium E", capacity: 4000, capacityUnit: "кВт", priceRub: 8283000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/kotly-na-peregretoy-vode-premium-e/e-4000-na-peregretoy-vode" },
  { id: "e-5000", kind: "hot-water", name: "Водогрейный котел PREMIUM E-5000", series: "Premium E", capacity: 5000, capacityUnit: "кВт", priceRub: 5950000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-e/e-5000" },
  { id: "e-5000-superheated", kind: "hot-water", name: "Водогрейный котел PREMIUM E-5000 на перегретой воде", series: "Premium E", capacity: 5000, capacityUnit: "кВт", priceRub: 8878571, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/kotly-na-peregretoy-vode-premium-e/e-5000-na-peregretoy-vode" },
  { id: "e-6000", kind: "hot-water", name: "Водогрейный котел PREMIUM E-6000", series: "Premium E", capacity: 6000, capacityUnit: "кВт", priceRub: 6850000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-e/e-6000" },
  { id: "e-6000-superheated", kind: "hot-water", name: "Водогрейный котел PREMIUM E-6000 на перегретой воде", series: "Premium E", capacity: 6000, capacityUnit: "кВт", priceRub: 9397143, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/kotly-na-peregretoy-vode-premium-e/e-6000-na-peregretoy-vode" },
  { id: "e-7000", kind: "hot-water", name: "Водогрейный котел PREMIUM E-7000", series: "Premium E", capacity: 7000, capacityUnit: "кВт", priceRub: 8375000, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/premium-e/e-7000" },
  { id: "e-7000-superheated", kind: "hot-water", name: "Водогрейный котел PREMIUM E-7000 на перегретой воде", series: "Premium E", capacity: 7000, capacityUnit: "кВт", priceRub: 11437643, url: "https://kotelpremium.ru/katalog/vodogrejnye-kotly/kotly-na-peregretoy-vode-premium-e/e-7000-na-peregretoy-vode" },
]

export const componentCatalog = [
  {
    id: "deaerator",
    title: "Деаэратор",
    price: "Подбор по объекту",
    image: sitePath("/images/brand/deaerator.jpg"),
    description: "Удаляет O2 и CO2, подогревает питательную воду до 104 °C и защищает котел от коррозии.",
  },
  {
    id: "fv",
    title: "FV сепаратор продувок",
    price: "Подбор по объекту",
    image: sitePath("/images/diagrams/flash-vessel-fv.png"),
    description: "Возвращает flash-пар в деаэратор и снижает расход газа на 1-3%.",
  },
  {
    id: "bdv",
    title: "BDV бак охлаждения стоков",
    price: "Подбор по объекту",
    image: sitePath("/images/diagrams/blowdown-vessel-bdv.png"),
    description: "Охлаждает горячие стоки парового узла до 40 °C и ниже перед сбросом.",
  },
  {
    id: "economizer",
    title: "Экономайзер",
    price: "Подбор по объекту",
    image: sitePath("/images/brand/economizer.jpg"),
    description: "Дозабирает тепло дымовых газов и повышает КПД парового объекта.",
  },
]

export const formatRub = (value: number | null) =>
  value === null
    ? "Подбор по объекту"
    : new Intl.NumberFormat("ru-RU", {
        style: "currency",
        currency: "RUB",
        maximumFractionDigits: 0,
      }).format(value)
