export type SiteObject = {
  id: string
  title: string
  region: string
  address: string
  type: "steam" | "water" | "deaerator" | "mixed"
  product: string
  coords: [number, number]
  year: string
  link?: string
}

export const siteObjects: SiteObject[] = [
  {
    id: "pet-food",
    title: "ООО «ПЕТ ФУД ПЕРСПЕКТИВА»",
    region: "Тамбовская область",
    address: "г. Тамбов, Промышленная, зд. 46",
    type: "mixed",
    product: "3 котла PREMIUM S-5000 8 бар, Premium C-1500, деаэратор ДА 15/8",
    coords: [52.654651, 41.416889],
    year: "2025",
    link: "https://kotelpremium.ru/map/pet-fud-perspektiva",
  },
  {
    id: "megatakt",
    title: "ООО ТД Мегатакт",
    region: "Нижегородская область",
    address: "г. Дзержинск, Автозаводское ш., 106",
    type: "steam",
    product: "Котел паровой Premium S-2500 8 бар",
    coords: [56.262182, 43.644657],
    year: "2025",
  },
  {
    id: "stroypromgaz",
    title: "ООО «СтройПромГаз»",
    region: "Пензенская область",
    address: "г. Пенза, ул. Компрессорная, 21",
    type: "steam",
    product: "2 котла паровых Premium S-5000 12 бар",
    coords: [53.243982, 45.018954],
    year: "2025",
  },
  {
    id: "azov",
    title: "Агрокомплекс ОП «Центральный склад»",
    region: "Ростовская область",
    address: "Азовский район, п. Суходольск, ул. Центральная, 3",
    type: "steam",
    product: "2 котла паровых Premium S-1000",
    coords: [47.003604, 39.694801],
    year: "2025",
    link: "https://kotelpremium.ru/map/agrokompleks-op-tsentral-sklad",
  },
  {
    id: "kirov-steam",
    title: "Деревообрабатывающее производство",
    region: "Кировская область",
    address: "г. Киров",
    type: "steam",
    product: "2 котла паровых Premium S-2000 8 бар",
    coords: [58.603595, 49.668023],
    year: "2025",
    link: "https://kotelpremium.ru/map/derevoobrabat-proizvodstvo-kirov-parovoy",
  },
  {
    id: "infaprim",
    title: "АО «ИНФАПРИМ»",
    region: "Московская область",
    address: "г. Истра, ул. Московская, 52",
    type: "deaerator",
    product: "Деаэратор атмосферный ДА 25/10",
    coords: [55.903771, 36.888437],
    year: "2025",
  },
  {
    id: "mgs",
    title: "Мебельная фабрика «МГС Мебель»",
    region: "Пензенская область",
    address: "г. Кузнецк, ул. Правды, 86",
    type: "water",
    product: "2 котла Premium C-2000 и один Premium C-1000",
    coords: [53.1014574, 46.6476962],
    year: "2025",
    link: "https://kotelpremium.ru/map/mebelnaya-fabrika-mgs-mebel-kuznetsk",
  },
  {
    id: "konex",
    title: "ООО «КОНЕКС»",
    region: "Санкт-Петербург",
    address: "Московский пр-кт, 212",
    type: "water",
    product: "Котел водогрейный Premium C-1200",
    coords: [59.852118, 30.32725],
    year: "2025",
  },
]

export const trustNames = [
  "ПЕТ ФУД ПЕРСПЕКТИВА",
  "ТД Мегатакт",
  "СтройПромГаз",
  "ИНФАПРИМ",
  "МГС Мебель",
  "ГК Промгаз",
  "КОНЕКС",
  "Астра Лэнд",
]
