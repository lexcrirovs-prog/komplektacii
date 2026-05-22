# Паровой котел повышенной заводской готовности

Next.js 15 лендинг для подбора парового котла Premium S повышенной заводской готовности: обвязка, автоматика, FV, BDV, деаэратор и уровни комплектаций.

## Живые версии

- `https://kotelgavno.ru/komplcld1/` — предыдущий вариант страницы.
- `https://kotelgavno.ru/komplcld2/` — легкий premium-редизайн без интерактивной модели.

## Команды

```bash
npm install
npm run dev
npm run lint
npm run build
```

Локально страница открывается по адресу:

```text
http://localhost:3000/komplcld2/
```

Статический экспорт создаётся в `out/`. Базовый путь задаётся переменной `NEXT_PUBLIC_SITE_BASE_PATH`.
Для сборки редизайна под `/komplcld2/`:

```powershell
$env:NEXT_PUBLIC_SITE_BASE_PATH='/komplcld2'; npm run build
```

Для Beget содержимое `out/` нужно загрузить в каталог домена так, чтобы `index.html` лежал в выбранной папке маршрута.

## Переменные окружения

Скопируйте `.env.example` в `.env`.

```text
NEXT_PUBLIC_FORM_ENDPOINT=/send-lead.php
NEXT_PUBLIC_SITE_BASE_PATH=/komplcld2
NEXT_PUBLIC_YANDEX_METRIKA_ID=
NEXT_PUBLIC_PDF_URL=
```

## Источники контента

- Цены паровых котлов: https://kotelpremium.ru/katalog/parovye-kotly
- Цены водогрейных котлов: https://kotelpremium.ru/katalog/vodogrejnye-kotly
- Комплектации: `C:\Users\Алексей\Downloads\Презентация пар\kotelpremium_komplektacii.docx`
- FV/BDV: `C:\Users\Алексей\Downloads\Презентация пар\FV_BDV_описание.docx`

## Деплой

```bash
npm run build
```

Проверить, что существующие маршруты не меняются:

```bash
curl -I https://kotelgavno.ru/
curl -I https://kotelgavno.ru/komplcld/
curl -I https://kotelgavno.ru/komplektacii/
curl -I https://kotelgavno.ru/komplcld1/
curl -I https://kotelgavno.ru/komplcld2/
```
