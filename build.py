"""Build index.html from source.html with restyle + new blocks per .md2 brief."""
import re
from pathlib import Path

SRC = Path(__file__).parent / "source.html"
DST = Path(__file__).parent / "index.html"

html = SRC.read_text(encoding="utf-8")

# === 1. Replace <head> with new title, IBM Plex Sans, fresh CSS ===
NEW_HEAD = r"""<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Комплектации паровых котлов — Премиум Газ | Стандарт, Комфорт, Комфорт+</title>
<meta name="description" content="Готовые решения для паровых котельных: комплектации Стандарт, Комфорт и Комфорт+. Деаэраторы, FV-сепараторы, BDV. Что входит, чем отличаются и что даёт заказчику.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700;800&display=swap">
<link rel="icon" type="image/svg+xml" href="assets/logo.svg">
<style>
:root{
  --ink:#0B1424;
  --navy:#3441a9;
  --navy-dark:#2A3489;
  --navy-deep:#1B2470;
  --surface:#FFFFFF;
  --bg:#F7F8FB;
  --outline:#DDE2EC;
  --outline-strong:#C0C7D8;
  --muted:#5A6478;
  --ok:#1E7A3A;
  --warn:#C24A2C;
  --tint-std:#EEF2F8;
  --tint-cmf:#E4ECFA;
  --tint-cmfp:#FFF1DD;
}
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:"IBM Plex Sans",-apple-system,Segoe UI,Roboto,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55;font-size:16px;-webkit-font-smoothing:antialiased}
.wrap{max-width:1240px;margin:0 auto;padding:24px}

/* ===== Top NavBar ===== */
.nav{position:sticky;top:0;z-index:50;background:#fff;border-bottom:1px solid var(--outline);box-shadow:0 1px 0 rgba(11,20,36,.02)}
.nav-inner{max-width:1240px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;gap:24px}
.nav-logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:var(--ink)}
.nav-logo img{height:36px;display:block}
.nav-links{display:flex;align-items:center;gap:6px;margin-left:auto}
.nav-links a{color:var(--ink);text-decoration:none;padding:8px 14px;border-radius:6px;font-weight:500;font-size:14.5px;transition:background .15s}
.nav-links a:hover{background:var(--bg)}
.nav-cta{display:inline-flex;align-items:center;gap:6px;background:var(--navy);color:#fff!important;padding:10px 18px;border-radius:6px;font-weight:600!important;font-size:14.5px!important;text-decoration:none;transition:background .15s}
.nav-cta:hover{background:var(--navy-dark)!important}
.nav-burger{display:none;background:none;border:1px solid var(--outline);width:42px;height:42px;border-radius:6px;cursor:pointer;align-items:center;justify-content:center;margin-left:auto}
.nav-burger span,.nav-burger span::before,.nav-burger span::after{display:block;width:18px;height:2px;background:var(--ink);position:relative;transition:transform .2s}
.nav-burger span::before{content:"";position:absolute;top:-6px}
.nav-burger span::after{content:"";position:absolute;top:6px}
@media(max-width:880px){
  .nav-links{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;flex-direction:column;align-items:stretch;padding:8px;border-bottom:1px solid var(--outline);box-shadow:0 6px 16px rgba(11,20,36,.06)}
  .nav-links.open{display:flex}
  .nav-links a{padding:14px 16px;border-radius:0;font-size:15px}
  .nav-cta{margin:8px;text-align:center}
  .nav-burger{display:flex}
}

/* ===== Hero ===== */
.hero{position:relative;padding:64px 36px 52px;background:linear-gradient(180deg,#1B2470 0%,#3441a9 100%);border-radius:10px;color:#fff;margin-bottom:36px;overflow:hidden}
.hero::before{content:"";position:absolute;inset:0;background:radial-gradient(1200px 400px at 20% 0%,rgba(255,255,255,.10),transparent 60%),repeating-linear-gradient(45deg,rgba(255,255,255,.03) 0 1px,transparent 1px 24px);pointer-events:none}
.hero>*{position:relative}
.hero h1{font-size:38px;line-height:1.12;margin:0 0 14px;font-weight:700;letter-spacing:-.4px}
.hero p{font-size:17px;color:#D6DAEF;max-width:840px;margin:0 0 22px}
.hero-cta{display:inline-flex;align-items:center;gap:8px;background:#fff;color:var(--navy-deep);padding:14px 26px;border-radius:6px;font-weight:700;text-decoration:none;font-size:15px;transition:transform .15s,box-shadow .15s}
.hero-cta:hover{transform:translateY(-1px);box-shadow:0 8px 20px rgba(0,0,0,.18)}
.crumbs{font-size:12px;color:#A4ACDC;margin-bottom:16px;letter-spacing:.04em}
.crumbs span{opacity:.75}

/* ===== Typography & content ===== */
h2{font-size:30px;font-weight:700;color:var(--ink);margin:64px 0 14px;letter-spacing:-.3px}
h3{font-size:20px;font-weight:700;color:var(--ink);margin:30px 0 10px}
h4{font-size:16px;font-weight:700;color:var(--ink);margin:20px 0 8px}
p{margin:0 0 12px}
.lede{font-size:17px;color:#324A6B}
.label{display:inline-block;text-transform:uppercase;letter-spacing:.14em;font-size:11.5px;font-weight:600;color:var(--muted);padding:4px 0}

/* ===== Cards & figures ===== */
.fig{margin:24px 0 12px;padding:18px;background:var(--surface);border:1px solid var(--outline);border-radius:10px}
.fig svg{width:100%;height:auto;display:block}
.cap{font-size:13px;color:var(--muted);text-align:center;margin-top:8px;font-style:italic}
.grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:24px 0}
.card{background:var(--surface);border:1px solid var(--outline);border-radius:10px;padding:24px;position:relative}
.card.std{background:linear-gradient(180deg,#fff,var(--tint-std))}
.card.cmf{background:linear-gradient(180deg,#fff,var(--tint-cmf));border-color:var(--navy);box-shadow:0 8px 24px rgba(52,65,169,.10);transform:translateY(-2px)}
.card.cmf::after{content:"Оптимальный выбор";position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--navy);color:#fff;font-size:11px;font-weight:600;letter-spacing:.12em;padding:5px 14px;border-radius:999px;text-transform:uppercase;white-space:nowrap}
.card.cmfp{background:linear-gradient(180deg,#fff,var(--tint-cmfp));border-color:#E8B07A}
.card h3{margin-top:0}
.badge{display:inline-block;padding:4px 10px;border-radius:4px;background:var(--navy);color:#fff;font-size:11px;font-weight:700;letter-spacing:.14em;margin-bottom:12px;text-transform:uppercase}
.badge.cmfp{background:#8C4A0E}
.badge.std{background:#4A5568}

/* ===== Lists & tables ===== */
ul.tick{list-style:none;padding:0;margin:0 0 12px}
ul.tick li{position:relative;padding-left:24px;margin-bottom:6px}
ul.tick li::before{content:"✓";position:absolute;left:0;top:0;color:var(--ok);font-weight:900}
ul.cross{list-style:none;padding:0;margin:0 0 12px}
ul.cross li{position:relative;padding-left:24px;margin-bottom:6px}
ul.cross li::before{content:"✕";position:absolute;left:0;top:0;color:var(--warn);font-weight:900}
.table-wrap{overflow-x:auto;margin:16px 0}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid var(--outline);border-radius:8px;overflow:hidden;font-size:14px;min-width:560px}
th,td{padding:12px 14px;text-align:left;vertical-align:top;border-bottom:1px solid var(--outline)}
th{background:var(--bg);font-weight:700;color:var(--ink);text-transform:uppercase;letter-spacing:.06em;font-size:12.5px}
tr:nth-child(even) td{background:#FBFCFE}

/* ===== KPI tiles ===== */
.kpi{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin:18px 0}
.kpi div{background:#fff;border:1px solid var(--outline);border-radius:8px;padding:16px}
.kpi b{display:block;font-size:24px;color:var(--navy);font-weight:700;margin-bottom:4px;line-height:1.1}
.kpi span{font-size:13px;color:var(--muted)}

/* ===== Callouts ===== */
.note{background:#FFF7E6;border-left:4px solid #E8843A;padding:14px 18px;border-radius:6px;margin:18px 0;font-size:14.5px}
.note b{color:#8C4A0E}
.warn{background:#FDECEC;border-left:4px solid var(--warn);padding:14px 18px;border-radius:6px;margin:18px 0;font-size:14.5px}
.warn b{color:var(--warn)}
.good{background:#EAF5EA;border-left:4px solid var(--ok);padding:14px 18px;border-radius:6px;margin:18px 0;font-size:14.5px}
.good b{color:var(--ok)}

/* ===== Inline CTA block ===== */
.cta{margin:50px 0 20px;padding:36px;background:linear-gradient(135deg,var(--navy-deep),var(--navy));color:#fff;border-radius:10px;text-align:center}
.cta h3{color:#fff;margin:0 0 10px;font-size:24px}
.cta p{color:#D6DAEF;margin:0 0 18px}
.cta a{display:inline-block;padding:14px 32px;background:#fff;color:var(--navy-deep);text-decoration:none;border-radius:6px;font-weight:700;font-size:16px}

/* ===== TOC ===== */
.toc{background:#fff;border:1px solid var(--outline);border-radius:10px;padding:18px 22px;margin:0 0 28px}
.toc h4{margin:0 0 10px;font-size:11.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.14em;font-weight:600}
.toc ol{margin:0;padding-left:20px;columns:2;column-gap:30px;font-size:14.5px}
.toc a{color:var(--navy);text-decoration:none}
.toc a:hover{text-decoration:underline}

/* ===== Advantages 4 columns ===== */
.adv{margin:48px 0;padding:36px;background:#fff;border:1px solid var(--outline);border-radius:10px}
.adv-title{font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.14em;font-weight:600;margin:0 0 22px}
.adv-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:30px}
.adv-item .adv-icon{width:48px;height:48px;border:1.5px solid var(--navy);border-radius:8px;display:flex;align-items:center;justify-content:center;color:var(--navy);margin-bottom:14px}
.adv-item h4{margin:0 0 6px;font-size:16px}
.adv-item p{font-size:14px;color:var(--muted);margin:0;line-height:1.5}
@media(max-width:900px){.adv-grid{grid-template-columns:repeat(2,1fr);gap:24px}}
@media(max-width:520px){.adv-grid{grid-template-columns:1fr}}

/* ===== Catalog component cards ===== */
.catalog{margin:48px 0}
.catalog h2{margin-top:0}
.cat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:18px}
.cat-card{background:#fff;border:1px solid var(--outline);border-radius:10px;overflow:hidden;transition:transform .2s,box-shadow .2s;display:flex;flex-direction:column}
.cat-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(11,20,36,.08)}
.cat-card .cat-img{height:200px;background-color:#E4ECFA;background-size:cover;background-position:center;background-repeat:no-repeat}
.cat-card .cat-body{padding:20px;display:flex;flex-direction:column;gap:8px;flex:1}
.cat-card .cat-label{font-size:11.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.14em;font-weight:600}
.cat-card .cat-title{font-size:19px;font-weight:700;color:var(--ink);margin:0}
.cat-card .cat-desc{font-size:14px;color:var(--muted);margin:0;flex:1}
.cat-card .cat-link{display:inline-flex;align-items:center;gap:6px;color:var(--navy);font-weight:600;font-size:14.5px;text-decoration:none;margin-top:8px}
.cat-card .cat-link:hover{color:var(--navy-dark)}
@media(max-width:900px){.cat-grid{grid-template-columns:1fr}}

/* ===== Lead form ===== */
.lead{margin:48px 0 24px;padding:36px;background:#fff;border:1px solid var(--outline);border-radius:10px}
.lead h2{margin:0 0 10px}
.lead p.lede{margin:0 0 24px;color:var(--muted)}
.lead-form{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.lead-form .full{grid-column:1/-1}
.lead-form label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:.08em;font-weight:600}
.lead-form input,.lead-form textarea{font:inherit;font-size:15px;text-transform:none;letter-spacing:0;color:var(--ink);padding:12px 14px;border:1px solid var(--outline-strong);border-radius:6px;background:#fff;min-height:44px;transition:border-color .15s,box-shadow .15s}
.lead-form input:focus,.lead-form textarea:focus{outline:none;border-color:var(--navy);box-shadow:0 0 0 3px rgba(52,65,169,.15)}
.lead-form textarea{min-height:110px;resize:vertical}
.lead-submit{background:var(--navy);color:#fff;border:none;padding:14px 28px;border-radius:6px;font-weight:700;font-size:15px;cursor:pointer;transition:background .15s;justify-self:start}
.lead-submit:hover{background:var(--navy-dark)}
.lead-submit:disabled{background:var(--outline-strong);cursor:not-allowed}
.lead-foot{font-size:12px;color:var(--muted);margin-top:14px}
.lead-msg{padding:12px 14px;border-radius:6px;font-size:14px;margin-top:14px;display:none}
.lead-msg.ok{display:block;background:#EAF5EA;color:var(--ok);border:1px solid #A6D0A6}
.lead-msg.err{display:block;background:#FDECEC;color:var(--warn);border:1px solid #E0A8A8}
@media(max-width:700px){.lead-form{grid-template-columns:1fr}}

/* ===== Footer Deep Navy ===== */
.ftr{background:var(--navy-deep);color:#D6DAEF;margin-top:60px;padding:48px 0 24px}
.ftr-inner{max-width:1240px;margin:0 auto;padding:0 24px;display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:36px}
.ftr h5{margin:0 0 14px;color:#fff;font-size:12.5px;text-transform:uppercase;letter-spacing:.16em;font-weight:600}
.ftr p,.ftr li,.ftr a{font-size:14px;line-height:1.7;color:#A4ACDC}
.ftr a{text-decoration:none}
.ftr a:hover{color:#fff}
.ftr ul{list-style:none;padding:0;margin:0}
.ftr-bottom{max-width:1240px;margin:36px auto 0;padding:18px 24px 0;border-top:1px solid rgba(255,255,255,.08);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;font-size:12.5px;color:#7A82B7}
@media(max-width:800px){.ftr-inner{grid-template-columns:1fr;gap:24px}}

@media(max-width:900px){
  .grid3,.kpi{grid-template-columns:1fr}
  .hero h1{font-size:28px}
  h2{font-size:24px}
  .wrap{padding:16px}
  .hero{padding:48px 24px 36px}
  .card.cmf{transform:none}
}
</style>
</head>
<body>"""

# Strip original head + opening <body><div class="wrap">
html = re.sub(r"^.*?<body>\s*<div class=\"wrap\">", "", html, count=1, flags=re.DOTALL)
html = NEW_HEAD + NAV_HTML if False else html  # placeholder; building piecewise below

# We'll rebuild using string concatenation
body_inner = html  # everything that was inside .wrap up to </div></body></html>
# Trim trailing </div></body></html>
body_inner = re.sub(r"\s*</div>\s*</body>\s*</html>\s*$", "", body_inner)

# === Navigation ===
NAV_HTML = """
<header class="nav">
  <div class="nav-inner">
    <a class="nav-logo" href="/komplcldcld/">
      <img src="assets/logo.svg" alt="Премиум Газ">
    </a>
    <button class="nav-burger" type="button" aria-label="Меню" onclick="document.querySelector('.nav-links').classList.toggle('open')"><span></span></button>
    <nav class="nav-links">
      <a href="https://kotelgavno.ru/komplektacii" target="_blank" rel="noopener">3D Комплектации</a>
      <a href="https://kotelpremium.ru/" target="_blank" rel="noopener">Продукция</a>
      <a href="https://kotelpremium.ru/" target="_blank" rel="noopener">Калькуляторы</a>
      <a href="#form" class="nav-cta">Запросить стоимость</a>
    </nav>
  </div>
</header>
"""

# === Hero (new) replaces original hero ===
NEW_HERO = """
<section class="hero">
  <div class="crumbs"><span>kotelpremium.ru</span> / <span>Паровые котлы</span> / Комплектации</div>
  <h1>Готовые решения для паровых котельных</h1>
  <p>Комплектации Стандарт, Комфорт и Комфорт+. Деаэраторы, FV-сепараторы и BDV-баки охлаждения стоков. Что входит, чем отличаются и что это даёт заказчику — в технике и в деньгах.</p>
  <a class="hero-cta" href="#form">Получить консультацию →</a>
</section>
"""

# Replace original hero with new
body_inner = re.sub(r'<section class="hero">.*?</section>', NEW_HERO.strip(), body_inner, count=1, flags=re.DOTALL)

# === Advantages block (4 columns) — insert after section #sravnenie ===
ADV_HTML = """
<section class="adv">
  <p class="adv-title">Почему «Премиум Газ»</p>
  <div class="adv-grid">
    <div class="adv-item">
      <div class="adv-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3 8-8"/><path d="M21 12a9 9 0 1 1-6.2-8.55"/></svg></div>
      <h4>Заводское качество</h4>
      <p>Серийное производство, испытания каждого котла на стенде, паспорт ФНП ОРПД на каждое изделие.</p>
    </div>
    <div class="adv-item">
      <div class="adv-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a3 3 0 0 0-4.2 4.2L3 18l3 3 7.5-7.5a3 3 0 0 0 4.2-4.2l-2.6 2.6-2-2 2.6-2.6z"/></svg></div>
      <h4>Быстрый монтаж</h4>
      <p>Шеф-монтаж, документация и обвязка готовятся на заводе — ввод в эксплуатацию за 2–4 недели.</p>
    </div>
    <div class="adv-item">
      <div class="adv-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M12 5l7 7-7 7"/><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg></div>
      <h4>Совместимость</h4>
      <p>Котлы, деаэраторы, FV и BDV рассчитаны как единая система — без «костылей» и переходников.</p>
    </div>
    <div class="adv-item">
      <div class="adv-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 14l8-4"/><circle cx="9" cy="10" r="1.2" fill="currentColor"/><circle cx="15" cy="14" r="1.2" fill="currentColor"/></svg></div>
      <h4>Экономия ресурса</h4>
      <p>Возврат тепла с FV в деаэратор, модуляция питательной воды — окупаемость связки 1–2 сезона.</p>
    </div>
  </div>
</section>
"""
# Insert after end of #sravnenie section: find `</section>\n\n<section id="standart">` and prepend ADV before it.
body_inner = body_inner.replace(
    '</section>\n\n<section id="standart">',
    '</section>\n' + ADV_HTML + '\n<section id="standart">',
    1
)

# === Catalog block — insert before section #vybor ===
CATALOG_HTML = """
<section class="catalog">
  <h2>Оборудование под ключ</h2>
  <p class="lede">Полный комплект для паровой котельной — от котла до бака охлаждения стоков. Производство на площадке завода «Премиум Газ».</p>
  <div class="cat-grid">
    <div class="cat-card">
      <div class="cat-img" style="background-image:url('assets/boilers.png')"></div>
      <div class="cat-body">
        <span class="cat-label">Основное оборудование</span>
        <h3 class="cat-title">Паровые котлы</h3>
        <p class="cat-desc">Жаротрубные паровые котлы Premium S/C/E производительностью от 250 кг/ч до 16 т/ч, давление 6–16 бар.</p>
        <a class="cat-link" href="https://kotelpremium.ru/" target="_blank" rel="noopener">Подробнее на kotelpremium.ru →</a>
      </div>
    </div>
    <div class="cat-card">
      <div class="cat-img" style="background-image:url('assets/economizer.png')"></div>
      <div class="cat-body">
        <span class="cat-label">Тепловая утилизация</span>
        <h3 class="cat-title">Экономайзеры</h3>
        <p class="cat-desc">Контактные и поверхностные экономайзеры — рост КПД котла на 4–6 %, окупаемость 1–2 сезона.</p>
        <a class="cat-link" href="https://kotelpremium.ru/" target="_blank" rel="noopener">Подробнее на kotelpremium.ru →</a>
      </div>
    </div>
    <div class="cat-card">
      <div class="cat-img" style="background-image:url('assets/deaerator.png')"></div>
      <div class="cat-body">
        <span class="cat-label">Водоподготовка и обвязка</span>
        <h3 class="cat-title">Деаэраторы, FV, BDV</h3>
        <p class="cat-desc">Атмосферные деаэраторы, сепараторы продувок и баки охлаждения стоков — связка, сертифицированная под ФНП ОРПД.</p>
        <a class="cat-link" href="#deaerator">Подробнее ниже на странице →</a>
      </div>
    </div>
  </div>
</section>
"""
body_inner = body_inner.replace(
    '<section id="vybor">',
    CATALOG_HTML + '\n<section id="vybor">',
    1
)

# === Lead form — replace the original ".cta" block (inline CTA) inside #vybor section with our form ===
# Actually keep .cta block AND add form below. Find closing </section> for #vybor and insert form before it.
LEAD_FORM = """
<section id="form" class="lead">
  <h2>Получить расчёт стоимости</h2>
  <p class="lede">Оставьте контакты — инженер свяжется в течение рабочего дня и пришлёт спецификацию по вашей задаче.</p>
  <form class="lead-form" id="leadForm" action="https://kotelgavno.ru/send-lead.php" method="post">
    <label>ФИО
      <input type="text" name="name" required autocomplete="name" placeholder="Иван Иванов">
    </label>
    <label>Телефон
      <input type="tel" name="phone" required autocomplete="tel" placeholder="+7 (___) ___-__-__">
    </label>
    <label class="full">Email
      <input type="email" name="email" required autocomplete="email" placeholder="you@company.ru">
    </label>
    <label class="full">Опишите задачу
      <textarea name="message" placeholder="Тип производства, потребность по пару (т/ч), давление, особенности"></textarea>
    </label>
    <div class="full"><button type="submit" class="lead-submit">Отправить заявку</button></div>
    <p class="lead-foot full">Нажимая «Отправить», вы соглашаетесь с обработкой персональных данных.</p>
    <div class="lead-msg" id="leadMsg"></div>
  </form>
</section>

<script>
(function(){
  var f = document.getElementById('leadForm');
  if(!f) return;
  f.addEventListener('submit', function(e){
    e.preventDefault();
    var msg = document.getElementById('leadMsg');
    var btn = f.querySelector('.lead-submit');
    var fd = new FormData(f);
    var name = fd.get('name') || '';
    var phone = fd.get('phone') || '';
    var email = fd.get('email') || '';
    var message = fd.get('message') || '';
    var payload = {
      name: name,
      phone: phone,
      region: 'Email: ' + email + (message ? ' · Задача: ' + message : ''),
      context: 'komplcld-lead',
      timestamp: new Date().toISOString()
    };
    btn.disabled = true; btn.textContent = 'Отправляем…';
    msg.className = 'lead-msg'; msg.textContent = '';
    fetch(f.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(function(r){ return r.text().then(function(t){ return { ok: r.ok, status: r.status, text: t }; }); })
      .then(function(res){
        if(res.ok){
          msg.className = 'lead-msg ok';
          msg.textContent = 'Спасибо! Заявка отправлена. Перезвоним в течение рабочего дня.';
          f.reset();
        } else {
          throw new Error('HTTP ' + res.status);
        }
      })
      .catch(function(err){
        var body = name + '\\n' + phone + '\\n' + email + '\\n\\n' + message;
        window.location.href = 'mailto:premium-gas@mail.ru?subject=' + encodeURIComponent('Заявка с сайта kotelgavno.ru/komplcldcld') + '&body=' + encodeURIComponent(body);
        msg.className = 'lead-msg err';
        msg.textContent = 'Не удалось отправить через сайт — открыли почтовый клиент с готовым письмом.';
      })
      .finally(function(){ btn.disabled = false; btn.textContent = 'Отправить заявку'; });
  });
})();
</script>
"""

# Insert lead form right before </section> of #vybor (which is the last section before </div></body>)
body_inner = body_inner.rstrip() + "\n" + LEAD_FORM

# === Footer ===
FOOTER = """
<footer class="ftr">
  <div class="ftr-inner">
    <div>
      <h5>ООО «Премиум Газ»</h5>
      <p>Производство паровых и водогрейных котлов, экономайзеров, деаэраторов, обвязки для котельных «под ключ».</p>
      <p><a href="tel:+78007005133">8 800 700 51 33</a> · <a href="mailto:premium-gas@mail.ru">premium-gas@mail.ru</a></p>
      <p><a href="https://kotelpremium.ru" target="_blank" rel="noopener">kotelpremium.ru</a></p>
    </div>
    <div>
      <h5>Соответствие стандартам</h5>
      <ul>
        <li>ФНП ОРПД (Ростехнадзор)</li>
        <li>СНиП II-35-76 «Котельные установки»</li>
        <li>ТР ТС 032/2013</li>
        <li>ГОСТ Р 71918—2024</li>
      </ul>
    </div>
    <div>
      <h5>Разделы</h5>
      <ul>
        <li><a href="#sravnenie">Сравнение комплектаций</a></li>
        <li><a href="#deaerator">Деаэратор</a></li>
        <li><a href="#fv">FV-сепаратор</a></li>
        <li><a href="#bdv">BDV-бак охлаждения</a></li>
        <li><a href="#form">Получить расчёт</a></li>
      </ul>
    </div>
  </div>
  <div class="ftr-bottom">
    <span>© 2026 ООО «Премиум Газ». Все права защищены.</span>
    <span>Контент носит информационный характер и не является публичной офертой.</span>
  </div>
</footer>
"""

# Assemble final document
FINAL = NEW_HEAD + NAV_HTML + '<div class="wrap">\n' + body_inner + '\n</div>\n' + FOOTER + '\n</body>\n</html>\n'

DST.write_text(FINAL, encoding="utf-8")
print(f"Wrote {DST} ({len(FINAL)} bytes)")
