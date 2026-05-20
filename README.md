# Комплектации паровых котлов — лендинг для kotelpremium.ru

Одностраничный лендинг с описанием комплектаций паровых котлов «Премиум Газ» (Стандарт / Комфорт / Комфорт+), деаэраторов, FV-сепараторов и BDV-баков охлаждения стоков.

**Прод:** https://kotelgavno.ru/komplcldcld/

## Структура

```
index.html      ← готовая страница (один файл, без сборки)
assets/
  logo.svg
  boilers.png
  economizer.png
  deaerator.png
source.html     ← исходник: первая HTML-конверсия docx-документа
build.py        ← скрипт перегенерации index.html из source.html
                  (применяет стиль .md2, добавляет nav/преимущества/каталог/форму/футер)
```

## Стек

Только HTML + CSS + ванильный JS. Без сборки, без бэкенда. Форма отправляется POST на `/send-lead.php`, который уже работает на kotelgavno.ru; при сбое — fallback на mailto.

## Стилистика (по брифу `Комплектации для сайта.md2`)

- Шрифт: IBM Plex Sans
- Акцент: `#3441a9` (deep navy)
- Industrial Precision: прямые углы, чёткая сетка, лейблы капсом
- Футер: Deep Navy

## Перегенерация

```bash
python build.py    # пересоберёт index.html из source.html
```

## Деплой на Beget

```bash
curl --ftp-create-dirs -u $USER:$PASS -T index.html \
  ftp://premiuig.beget.tech/kotelgavno.ru/public_html/komplcldcld/index.html
for f in assets/*; do
  curl --ftp-create-dirs -u $USER:$PASS -T "$f" \
    "ftp://premiuig.beget.tech/kotelgavno.ru/public_html/komplcldcld/$f"
done
```
