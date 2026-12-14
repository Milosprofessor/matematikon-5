#!/usr/bin/env python3
"""Potpuna QA verifikacija za MatematikON 5 (sintaksa, matematika, parser, PPT/sveska, SEO/PWA, sync)."""
import base64
import io
from pathlib import Path
import subprocess
import sys
import xml.etree.ElementTree as ET
import zipfile

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
HTML_PAGES = ["index.html", "oblast.html", "lekcija.html", "pametno-vezbanje.html", "podsetnik.html", "takmicenje.html"]
REMOVED_CLASSROOM_FILES = [
    "cas.html",
    "classroom.js",
    "classroom.css",
    "classroom-lessons.js",
    "term-classroom-lessons.js",
    "challenge-classroom.js",
    "textbook-classroom.js",
    "term2-classroom-lessons.js",
]
ASSET_EXTS = {".html", ".js", ".css", ".svg", ".png", ".webmanifest"}

errors: list[str] = []


def fail(msg: str) -> None:
    errors.append(msg)
    print(f"  [FAIL] {msg}")


def ok(msg: str) -> None:
    print(f"  [OK]   {msg}")


def check_js_syntax() -> None:
    js_files = sorted(ROOT.glob("*.js"))
    for jf in js_files:
        res = subprocess.run(["node", "--check", str(jf)], capture_output=True, text=True)
        if res.returncode != 0:
            fail(f"JS syntax error in {jf.name}: {res.stderr.strip()}")
    if not errors:
        ok(f"JS sintaksa prosla za svih {len(js_files)} izvornih fajlova")


def check_dist_sync() -> None:
    for removed in REMOVED_CLASSROOM_FILES:
        if (ROOT / removed).exists() or (DIST / removed).exists():
            fail(f"Uklonjeni fajl moda za cas i dalje postoji: {removed}")

    root_assets = {p.name: p for p in ROOT.iterdir() if p.is_file() and p.suffix in ASSET_EXTS}
    dist_assets = {p.name: p for p in DIST.iterdir() if p.is_file()}
    missing_in_dist = set(root_assets) - set(dist_assets)
    extra_in_dist = set(dist_assets) - set(root_assets)
    if missing_in_dist:
        fail(f"Nedostaju fajlovi u dist/: {sorted(missing_in_dist)}")
    if extra_in_dist:
        fail(f"Viskovi fajlova u dist/: {sorted(extra_in_dist)}")
    mismatched = []
    for name in sorted(set(root_assets) & set(dist_assets)):
        if root_assets[name].read_bytes() != dist_assets[name].read_bytes():
            mismatched.append(name)
    if mismatched:
        fail(f"Razlika izmedju korena i dist/: {mismatched} (pokreni: python3 scripts/build-pages.py --sync)")
    elif not missing_in_dist and not extra_in_dist:
        ok(f"Koren i dist/ su 100% sinhronizovani ({len(root_assets)} fajlova)")


def check_html_and_css_standards() -> None:
    for name in HTML_PAGES:
        txt = (ROOT / name).read_text(encoding="utf-8")
        for needle, label in [
            ("smart-notation.css", "smart-notation.css"),
            ("theme-a11y.css", "theme-a11y.css"),
            ('rel="icon"', "favicon"),
            ('rel="manifest"', "PWA manifest"),
            ('name="description"', "meta description"),
            ('property="og:title"', "og:title"),
            ('property="og:description"', "og:description"),
            ('property="og:url"', "og:url"),
            ('property="og:image"', "og:image"),
            ('rel="canonical"', "canonical link"),
            ('class="skip-link"', "skip-link za pristupačnost"),
            ('name="theme-color"', "theme-color"),
            ('data-shell="tests"', "nav link Testovi"),
            ('data-shell="formulas"', "nav link Formule"),
            ("site-search.js", "globalna pretraga (site-search.js)"),
        ]:
            if needle not in txt:
                fail(f"{name}: nedostaje {label}")
        if "cas.html" in txt or "classroom.css" in txt:
            fail(f"{name}: sadrzi zastarelu referencu na cas.html ili classroom.css")

    for name in ["oblast.html", "pametno-vezbanje.html"]:
        if "smart-practice-levels-complete.js" not in (ROOT / name).read_text(encoding="utf-8"):
            fail(f"{name}: nedostaje smart-practice-levels-complete.js")

    lekcija_html = (ROOT / "lekcija.html").read_text(encoding="utf-8")
    for req in [
        "lesson-studio.css",
        "workbook-helpers.js",
        "workbook-data-1.js",
        "workbook-data-2.js",
        "workbook-data-3.js",
        "written-exams-data.js",
        "lesson-visuals.js",
        "lesson-studio.js",
    ]:
        if req not in lekcija_html:
            fail(f"lekcija.html: nedostaje {req}")

    sept_js = (ROOT / "september-lessons.js").read_text(encoding="utf-8")
    if "classroom-launch" in sept_js or "cas.html" in sept_js:
        fail("september-lessons.js: i dalje sadrzi dugme za pokretanje casa")

    a11y_css = (ROOT / "theme-a11y.css").read_text(encoding="utf-8")
    for token in [
        ":focus-visible",
        "prefers-reduced-motion",
        'data-theme="dark"',
        ".extended-badge",
        'html[data-theme="dark"] .cta',
        'html[data-theme="dark"] .next',
        'html[data-theme="dark"] .menu-toggle',
        'html[data-theme="dark"] .smart-practice-page',
        'html[data-theme="dark"] .geometry-extra-visual .protractor',
        ".home-stats-strip",
        ".card-progress-row",
        ".area-card-meta",
        ".card-pill",
        'html[data-theme="dark"] .card-pill.exam.g5',
    ]:
        if token not in a11y_css:
            fail(f"theme-a11y.css: nedostaje vizuelna/kontrastna zastita {token}")

    search_js = (ROOT / "site-search.js").read_text(encoding="utf-8")
    if "matematikon-progress-v1" in search_js:
        fail("site-search.js: pogrešan localStorage ključ (matematikon-progress-v1 umesto matematikon-learning-v1)")

    studio_css = (ROOT / "lesson-studio.css").read_text(encoding="utf-8")
    for token in [
        ".ppt-window",
        ".ppt-window:fullscreen",
        ".ppt-window.is-fullscreen",
        ".ppt-fs-exit-btn",
        ".worked-card",
        ".nb-task-card",
        ".exam-studio-section",
        ".exam-timer-box",
        ".exam-score-panel",
        ".exam-grade-pill.in-progress",
        ".exam-group-switcher",
        ".exam-group-tab",
        ".worksheet-print-bar",
        "body.print-worksheet",
        'html[data-theme="dark"] .exam-studio-section',
        'html[data-theme="dark"] .exam-score-panel',
        "@media print",
        'html[data-theme="dark"] .ppt-window',
        'html[data-theme="dark"] .ppt-slide',
        'html[data-theme="dark"] .worked-card',
        'html[data-theme="dark"] .nb-task-card',
    ]:
        if token not in studio_css:
            fail(f"lesson-studio.css: nedostaje stil/kontrast {token}")

    studio_js = (ROOT / "lesson-studio.js").read_text(encoding="utf-8")
    if "addEventListener('fullscreenchange',render)" in studio_js or 'addEventListener("fullscreenchange",render)' in studio_js:
        fail("lesson-studio.js: fullscreenchange ne sme pozivati render() (uništava .ppt-window i odmah izlazi iz celog ekrana)")
    for token in ["updateSlideInPlace", "svgToPngBytes", "ppt/media/", "data-nb-print", "print-worksheet"]:
        if token not in studio_js:
            fail(f"lesson-studio.js: nedostaje {token}")

    podsetnik_css = (ROOT / "podsetnik.css").read_text(encoding="utf-8")
    for token in [
        ".podsetnik-hero",
        ".formula-card",
        ".formula-box",
        ".formula-box .formula-sep",
        'html[data-theme="dark"] .formula-card',
        'html[data-theme="dark"] .formula-box',
        "@media print",
        ".podsetnik-print-head",
    ]:
        if token not in podsetnik_css:
            fail(f"podsetnik.css: nedostaje stil/kontrast {token}")

    notation_css = (ROOT / "smart-notation.css").read_text(encoding="utf-8")
    for token in [
        ".math-fraction",
        "display:inline-flex",
        "vertical-align:middle",
        "p:has(.math-fraction)",
        ".fraction-quotient strong",
        ".math-cancel",
        ".math-cancel-old::after",
        ".math-cancel-new",
    ]:
        if token not in notation_css:
            fail(f"smart-notation.css: nedostaje tipografska zastita za razlomke ({token})")
    if not (ROOT / "favicon.svg").is_file() or not (ROOT / "manifest.webmanifest").is_file() or not (ROOT / "sw.js").is_file() or not (ROOT / "og-card.png").is_file():
        fail("Nedostaje favicon.svg, manifest.webmanifest, sw.js ili og-card.png")
    else:
        sw_txt = (ROOT / "sw.js").read_text(encoding="utf-8")
        if "ignoreSearch" not in sw_txt or "content.html" not in sw_txt:
            fail("sw.js: nedostaje ignoreSearch ili precache za content.html")
        manifest_txt = (ROOT / "manifest.webmanifest").read_text(encoding="utf-8")
        if "školski časovi" in manifest_txt or "cas.html" in manifest_txt:
            fail("manifest.webmanifest: sadrzi zastarelu referencu na skolske casove")
    ok("HTML, SEO/Open Graph, PWA, tipografija razlomaka, Lesson Studio i A11y/Dark CSS standardi provereni")


def check_math_and_studio_runtime() -> None:
    node_script = r"""
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[1];
let currentScript = 'cyrl';
const sandbox = {
  window: {}, document: {
    documentElement: { lang: 'sr-Cyrl', setAttribute(){}, getAttribute(){return currentScript==='latn'?'sr-Latn':'sr-Cyrl';} },
    body: { dataset: {}, classList: { add(){}, remove(){}, toggle(){}, contains(){return false;} } },
    querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
    addEventListener: () => {}, createElement: () => ({ style: {}, classList: { add(){} }, setAttribute(){}, appendChild(){} })
  },
  getSiteScript: () => currentScript,
  localStorage: { getItem: () => null, setItem: () => {} },
  location: { search: '', pathname: '/', href: 'http://localhost/', replace(){} },
  URLSearchParams, TextEncoder, Uint8Array, Uint32Array, DataView, ArrayBuffer,
  console, Math, Date, Set, Map, Array, Object, Number, String, RegExp, JSON,
  parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent,
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);

const spFiles = [
  'smart-practice-geometry.js','smart-practice-geometry-new.js','smart-practice-areas.js',
  'smart-practice-extra-variants.js','smart-practice-variety.js','term-smart-practice.js',
  'challenge-practice.js','textbook-practice.js','smart-practice-levels-complete.js',
  'smart-practice-planner.js','smart-practice-core.js'
];
for (const f of spFiles) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });

const errs = [];
let totalVariants = 0, totalTopics = 0;
for (const [id, cfg] of Object.entries(sandbox.MatematikONPracticeAreas)) {
  if (!cfg.testId) errs.push(`Area ${id} nema testId`);
  const byTopic = {};
  for (const tp of Object.keys(cfg.topics)) { byTopic[tp] = new Set(); totalTopics++; }
  for (const tpl of cfg.templates) {
    if (byTopic[tpl.topic]) byTopic[tpl.topic].add(tpl.level);
    else errs.push(`Nepoznata tema ${id}/${tpl.topic} u ${tpl.id}`);
    tpl.variants.forEach((_, idx) => {
      totalVariants++;
      const q = cfg.build(tpl, idx);
      if (!cfg.validate(q)) errs.push(`Validacija pala: ${id}/${tpl.id}:${idx}`);
      const s = JSON.stringify(q);
      if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(s)) errs.push(`NaN/undefined u ${id}/${tpl.id}:${idx}`);
      if (s.includes('${')) errs.push(`Neinterpolirani template literal u ${id}/${tpl.id}:${idx}`);
      if (/\/\s*0(?![0-9])/.test(s)) errs.push(`Deljenje nulom u tekstu ${id}/${tpl.id}:${idx}`);
      if (q.diagram && q.diagram.includes('smart-venn')) {
        const vennTexts = (q.diagram.match(/<text[^>]*>([^<]+)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, ''));
        if (vennTexts.some(t => /^\d+\s*,\s*\d+/.test(t.trim())) || !q.diagram.includes('venn-dot')) {
          errs.push(`Venov dijagram u ${id}/${tpl.id}:${idx} koristi zareze umesto zasebnih tačkica za elemente`);
        }
      }
      if (q.choices) {
        const vals = q.choices.map(c => String(c.value));
        if (new Set(vals).size !== vals.length) errs.push(`Duple opcije u ${id}/${tpl.id}:${idx}`);
      }
    });
  }
  for (const [tp, lvls] of Object.entries(byTopic)) {
    for (const req of ['basic', 'medium', 'advanced']) {
      if (!lvls.has(req)) errs.push(`Nedostaje nivo ${req} za ${id}/${tp}`);
    }
  }
}

// Unit test parseNumber
const pn = sandbox.MatematikONSmartPractice.parseNumber;
const pnCases = [
  ['12', 12], ['3,5', 3.5], ['3.5', 3.5], ['-4,25', -4.25], ['−7', -7],
  ['12 cm', 12], ['45°', 45], ['1 200', 1200], ['1/2', 0.5], ['3 / 4', 0.75],
  ['1 1/2', 1.5], ['2 3/4', 2.75], ['12 см', 12],
  ['x = 7', 7], ['a=14', 14], ['45 stepeni', 45], ['60 dinara', 60], ["45° 30'", 45.5], ['3:4', 0.75], ['12 kv. cm', 12], ['6 polja', 6], ["120'", 120], ['5 dana', 5],
  ['3+2', NaN], ['1,2,3', NaN], ['1/0', NaN], ['abc', NaN], ['', NaN], ['5 i 6', NaN]
];
for (const [inp, exp] of pnCases) {
  const got = pn(inp);
  const ok = Number.isNaN(exp) ? Number.isNaN(got) : Math.abs(got - exp) < 1e-9;
  if (!ok) errs.push(`parseNumber("${inp}") => ${got}, ocekivano ${exp}`);
}

// Load Lesson Studio + Workbooks + Written Exams + Visuals + Labs + Search + Progress + route catalog + Podsetnik + Takmicenje
for (const f of ['workbook-helpers.js','workbook-data-1.js','workbook-data-2.js','workbook-data-3.js','written-exams-data.js','lesson-visuals.js','interactive-labs.js','lesson-studio.js','site-search.js','progress.js','route-loader.js','podsetnik.js','takmicenje.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
const workbooks = sandbox.MatematikONWorkbooks || {};
const writtenExams = sandbox.MatematikONWrittenExams || {};
const visuals = sandbox.MatematikONLessonVisuals;
const studio = sandbox.MatematikONLessonStudio;
const entries = sandbox.MatematikONCatalog?.allEntries || [];
const nonTests = entries.filter(e => e.item[3] !== 'test');
let totalExamples = 0, totalNotebookTasks = 0, totalSlides = 0;

function checkPair(pair, label) {
  if (!Array.isArray(pair) || pair.length !== 2 || !String(pair[0]).trim() || !String(pair[1]).trim()) {
    errs.push(`Nepotpun dvojezični par: ${label}`);
  } else {
    const plain0 = String(pair[0]).replace(/<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>/gi, '');
    const plain1 = String(pair[1]).replace(/<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>/gi, '');
    if (!/[А-Яа-яЂђЈјЉљЊњЋћЏџ]/.test(plain1) && /[A-Za-zČčĆćŽžŠšĐđ]{4,}/.test(plain0)) {
      errs.push(`Nedostaje ćirilica u: ${label}`);
    }
    if (/\b(?:SVIH|MORA|NIJE|NISU|SAMO|NEMA|UVEK|OBIM|TEME|SMER|ISTI|KROZ|PRVI|PRVU)\b/.test(plain1)) {
      errs.push(`Neprevedena latinična reč velikim slovima u ćirilici: ${label}`);
    }
    if (/[а-яА-Я]\s*\/\s*[a-zA-Z]|[a-zA-Z]\s*\/\s*[а-яА-Я]/.test(plain1)) {
      errs.push(`Pomešana ćirilica i latinica u razlomku: ${label}`);
    }
    if (/слова речи|речи „[А-ЯЂЈЉЊЋЏ]{3,}“/.test(plain1) && (/\{[^}]*[A-Za-z][^}]*\}/.test(plain1) || /(?:[A-Z], ){2,}/.test(plain1))) {
      errs.push(`Latinični elementi skupa za ćiriličnu reč u: ${label}`);
    }
    if (/(?:праву|праве|оса|осе|осу|кружница|кружнице|кружницу|слике|симетралу|симетрале)\s+[аск][₁₂′']?(?=[\s.,;:?!\(\)\[\]]|$)/i.test(plain1)) {
      errs.push(`Matematička oznaka (a/s/k) pogrešno prebačena u ćirilicu u: ${label} -> ${plain1}`);
    }
    if (/(?:^|[.!?]\s+)(?:A\s+(?:за|колико|ако|шта|како|где|онда)\b|U\s+[a-d]\))|[a-d0-9]\)\s+U\s+[а-яђјљњћџ]|\sI\s+у\s+[A-Z]/i.test(plain1)) {
      errs.push(`Latinično slovo (A/U/I) u ćiriličnoj rečenici u: ${label} -> ${plain1}`);
    }
    if (/\b(?:КЛ|КП|МП|НП|МК|НБ|АН|БН|ДЕ|БО|ЦЕ|ФЕ|ОТ|ТА|ТБ|ОС|ОД|ПА|ДА|ДО|ПО|СА|АБЦДЕ|АБЦДЕФ)\b/.test(plain1) && !/ТАЧНО|ОСН/.test(plain1)) {
      errs.push(`Geometrijska oznaka pogrešno prebačena u ćirilicu u: ${label} -> ${plain1}`);
    }
    if (/\|[А-Яа-яЂђЈјЉљЊњЋћЏџA-Za-z0-9′'₁₂]{1,6}\|/.test(plain1) && (plain1.match(/\|[А-Яа-яЂђЈјЉљЊњЋћЏџA-Za-z0-9′'₁₂]{1,6}\|/g) || []).some(tok => /[А-Яа-яЂђЈјЉљЊњЋћЏџ]/.test(tok))) {
      errs.push(`Ćirilična oznaka unutar apsolutne vrednosti / dužine |...| u: ${label} -> ${plain1}`);
    }
    if (/(?:\s\|\s+[а-яА-Я](?=[\s.,;:?!]|$)|(?:^|\s)[а-яА-Я]\s+\|\s)/.test(plain1)) {
      errs.push(`Ćirilična promenljiva uz znak deljivosti (|) u: ${label} -> ${plain1}`);
    }
    if (/(?:^|\s)[iu](?=\s|$)|,\s+a\s+\|[A-Z]/.test(plain1)) {
      errs.push(`Latinični veznik/predlog (i/u/a) u ćiriličnoj rečenici: ${label} -> ${plain1}`);
    }
    const formattedHtml = studio.formatMath(pair[1], label.endsWith('.formula'));
    const formatted = formattedHtml.replace(/<[^>]+>/g, '');
    if (/(?<![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])(?:\([^()]{1,28}\)|\|[A-Z]{2}\||\d{1,4}[a-z]?|[a-zαβγ])\/(?:\([^()]{1,28}\)|\d{1,4}[a-z]?|[a-zαβγ])(?![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])/.test(formatted)) {
      errs.push(`Neformatiran razlomak sa kosom crtom (/) ostao posle formatMath u: ${label} -> ${formatted}`);
    }
    if (/~/.test(formatted)) {
      errs.push(`Neformatiran token za skraćivanje (~) ostao posle formatMath u: ${label} -> ${formatted}`);
    }
  }
}

for (const e of nonTests) {
  const id = e.item[0];
  const wb = workbooks[id];
  if (!wb) {
    errs.push(`Nedostaje radna sveska/prezentacija za ${id}`);
    continue;
  }
  const raw = JSON.stringify(wb);
  if (/\bNaN\b|\bundefined\b|\bInfinity\b/.test(raw)) errs.push(`NaN/undefined u workbook ${id}`);
  if (raw.includes('${')) errs.push(`Neinterpolirani template u workbook ${id}`);

  checkPair(wb.summary, `${id}.summary`);
  checkPair(wb.formula, `${id}.formula`);
  checkPair(wb.keyIdea, `${id}.keyIdea`);
  checkPair(wb.pitfall, `${id}.pitfall`);
  checkPair(wb.remember, `${id}.remember`);
  if (!Array.isArray(wb.goals) || wb.goals.length < 2) errs.push(`${id}: premalo ciljeva`);
  else wb.goals.forEach((g, gi) => {
    checkPair(g, `${id}.goals[${gi}]`);
    if (!String(g[0]).startsWith('Da ') || !String(g[1]).startsWith('Да ')) {
      errs.push(`${id}.goals[${gi}]: cilj mora počinjati sa „Da ...“ / „Да ...“ (posle „Šta ćeš naučiti:“) -> ${g[0]}`);
    }
  });
  if (!visuals?.LESSON_MAP?.[id] || !visuals.forLesson(id).includes('<svg')) {
    errs.push(`${id}: nedostaje eksplicitna tematska SVG ilustracija u lesson-visuals.js`);
  } else {
    const svgTexts = (visuals.forLesson(id).match(/<text[^>]*>([^<]+)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, ''));
    if (svgTexts.some(t => /\d+\/\d+|[a-zαβ]\/[a-z2]/i.test(t))) {
      errs.push(`${id}: SVG ilustracija i dalje sadrži kosi razlomak (/) umesto vertikalnog`);
    }
    if (['skupovi', 'podskup', 'unija-presek'].includes(id) && svgTexts.some(t => /^\d+\s*,\s*\d+/.test(t.trim()))) {
      errs.push(`${id}: Venov dijagram u SVG ilustraciji koristi zareze umesto zasebnih tačkica`);
    }
  }
  if (!Array.isArray(wb.keyFacts) || wb.keyFacts.length < 2) errs.push(`${id}: premalo činjenica`);
  if (!Array.isArray(wb.strategy) || wb.strategy.length < 2) errs.push(`${id}: premalo koraka postupka`);

  if (!Array.isArray(wb.examples) || wb.examples.length !== 2) {
    errs.push(`${id}: očekivano 2 rešena primera, nađeno ${wb.examples?.length}`);
  } else {
    wb.examples.forEach((ex, i) => {
      totalExamples++;
      checkPair(ex.title, `${id}.ex[${i}].title`);
      checkPair(ex.statement, `${id}.ex[${i}].statement`);
      checkPair(ex.answer, `${id}.ex[${i}].answer`);
      if (!Array.isArray(ex.steps) || ex.steps.length < 2) errs.push(`${id}.ex[${i}]: premalo koraka`);
      else ex.steps.forEach((st, si) => checkPair(st, `${id}.ex[${i}].steps[${si}]`));
    });
  }

  if (!Array.isArray(wb.tasks) || wb.tasks.length !== 6) {
    errs.push(`${id}: očekivano 6 zadataka za svesku, nađeno ${wb.tasks?.length}`);
  } else {
    const lvCounts = { basic: 0, medium: 0, advanced: 0 };
    wb.tasks.forEach((t, i) => {
      totalNotebookTasks++;
      if (lvCounts[t.level] === undefined) errs.push(`${id}.task[${i}]: nepoznat nivo ${t.level}`);
      else lvCounts[t.level]++;
      checkPair(t.prompt, `${id}.task[${i}].prompt`);
      checkPair(t.hint, `${id}.task[${i}].hint`);
      checkPair(t.answer, `${id}.task[${i}].answer`);
      if (!Array.isArray(t.steps) || t.steps.length < 2) errs.push(`${id}.task[${i}]: očekivano bar 2 koraka rešenja (nađeno ${t.steps?.length})`);
      else t.steps.forEach((st, si) => checkPair(st, `${id}.task[${i}].steps[${si}]`));
    });
    if (lvCounts.basic !== 2 || lvCounts.medium !== 2 || lvCounts.advanced !== 2) {
      errs.push(`${id}: raspodela nivoa zadataka mora biti 2/2/2, nađeno ${JSON.stringify(lvCounts)}`);
    }
  }

  const slides = studio.buildSlidesData(wb, e.item[2][1], 'Matematika 5');
  if (!Array.isArray(slides) || slides.length !== 6) errs.push(`${id}: očekivano 6 slajdova`);
  else totalSlides += slides.length;
}

// Validate all 5 Written School Exams — BOTH Group A and Group B (100 points each, 6 multi-part tasks 2/2/2, even points, Cyrillic/Latin & math formatting)
const testIds = Array.from(new Set(entries.filter(e => e.item[3] === 'test').map(e => e.item[0])));
let totalExamTasks = 0;
for (const tid of testIds) {
  const ex = writtenExams[tid];
  if (!ex) {
    errs.push(`Nedostaje pismeni test za svesku (written-exams-data.js) za: ${tid}`);
    continue;
  }
  checkPair(ex.title, `exam.${tid}.title`);
  checkPair(ex.subtitle, `exam.${tid}.subtitle`);
  checkPair(ex.tools, `exam.${tid}.tools`);
  checkPair(ex.advice, `exam.${tid}.advice`);
  for (const [grpKey, grpTasks] of [['A', ex.tasks], ['B', ex.tasksB]]) {
    if (!Array.isArray(grpTasks) || grpTasks.length !== 6) {
      errs.push(`exam.${tid}[${grpKey}]: očekivano 6 zadataka, nađeno ${grpTasks?.length}`);
      continue;
    }
    const lvCounts = { basic: 0, medium: 0, advanced: 0 };
    let ptsSum = 0;
    grpTasks.forEach((t, i) => {
      totalExamTasks++;
      ptsSum += Number(t.points) || 0;
      if (!Number.isInteger(t.points) || t.points <= 0 || t.points % 2 !== 0) {
        errs.push(`exam.${tid}[${grpKey}].task[${i}]: poeni moraju biti pozitivan paran broj (nađeno ${t.points})`);
      }
      if (lvCounts[t.level] === undefined) errs.push(`exam.${tid}[${grpKey}].task[${i}]: nepoznat nivo ${t.level}`);
      else lvCounts[t.level]++;
      checkPair(t.topic, `exam.${tid}[${grpKey}].task[${i}].topic`);
      checkPair(t.prompt, `exam.${tid}[${grpKey}].task[${i}].prompt`);
      checkPair(t.hint, `exam.${tid}[${grpKey}].task[${i}].hint`);
      checkPair(t.rubric, `exam.${tid}[${grpKey}].task[${i}].rubric`);
      checkPair(t.answer, `exam.${tid}[${grpKey}].task[${i}].answer`);
      if (!Array.isArray(t.steps) || t.steps.length < 3) errs.push(`exam.${tid}[${grpKey}].task[${i}]: očekivano bar 3 koraka postupka`);
      else t.steps.forEach((st, si) => checkPair(st, `exam.${tid}[${grpKey}].task[${i}].steps[${si}]`));
    });
    if (ptsSum !== 100) errs.push(`exam.${tid}[${grpKey}]: zbir poena mora biti 100, nađeno ${ptsSum}`);
    if (lvCounts.basic !== 2 || lvCounts.medium !== 2 || lvCounts.advanced !== 2) {
      errs.push(`exam.${tid}[${grpKey}]: raspodela nivoa mora biti 2/2/2, nađeno ${JSON.stringify(lvCounts)}`);
    }
  }
}

// Validate Global Search covers every single catalog entry and matches Cyrillic, Latin, and ASCII queries
const searchApi = sandbox.MatematikONSearch;
if (!searchApi || !Array.isArray(searchApi.ITEMS)) {
  errs.push('MatematikONSearch nije učitan');
} else {
  const indexedIds = new Set(searchApi.ITEMS.map(x => x.id));
  const catalogIds = new Set(entries.map(e => e.item[0]));
  for (const cid of catalogIds) {
    if (!indexedIds.has(cid)) errs.push(`Globalna pretraga (site-search.js) ne sadrži katalog stavku: ${cid}`);
  }
  const searchTests = [
    ['skracivanje', 'prosirivanje-skracivanje'],
    ['скраћивање', 'prosirivanje-skracivanje'],
    ['НЗС', 'nzs'],
    ['paralelogram', 'paralelogram'],
    ['дељење разломака', 'deljenje-razlomaka'],
    ['venov dijagram', 'razlika-skupova'],
    ['formule', 'podsetnik-formula'],
    ['подсетник', 'podsetnik-formula'],
    ['jednacina', 'jednacine'],
    ['merenje ugla', 'merenje-crtanje-uglova'],
    ['skratiti', 'prosirivanje-skracivanje'],
    ['razlomki', 'pojam-razlomka'],
    ['kako se skracuju razlomci', 'prosirivanje-skracivanje'],
    ['takmicenje', 'takmicenje-5'],
  ];
  for (const [q, expId] of searchTests) {
    const hits = searchApi.search(q).map(x => x.id);
    if (!hits.includes(expId)) errs.push(`Pretraga "${q}" nije pronašla ${expId} (nađeno: ${hits.slice(0, 5).join(', ')})`);
  }
}

// Validate MatematikONProgress notebook & written exam summary helpers
const progApi = sandbox.MatematikONProgress;
if (!progApi || typeof progApi.examSummaryFor !== 'function' || typeof progApi.nbCountFor !== 'function') {
  errs.push('MatematikONProgress nema examSummaryFor / nbCountFor');
} else {
  const nbMock = { done: { 'deljenje-razlomaka:0': 't', 'deljenje-razlomaka:2': 't', 'deljenje-razlomaka:5': 't', 'other:0': 't' } };
  if (progApi.nbCountFor('deljenje-razlomaka', nbMock) !== 3) errs.push('nbCountFor nije vratio 3');
  if (progApi.nbCountFor('nepostoji', nbMock) !== 0) errs.push('nbCountFor nije vratio 0 za prazno');
  const examCases = [
    [{}, 0, 0, false, 1],
    [{ 0: 'full', 1: 'half', 2: 'zero' }, 19, 3, false, 1],
    [{ 0: 'full', 1: 'full', 2: 'full', 3: 'full', 4: 'full', 5: 'full' }, 100, 6, true, 5],
    [{ 0: 'full', 1: 'full', 2: 'half', 3: 'full', 4: 'full', 5: 'full' }, 92, 6, true, 5],
    [{ 0: 'full', 1: 'full', 2: 'full', 3: 'half', 4: 'half', 5: 'full' }, 81, 6, true, 4],
    [{ 0: 'full', 1: 'half', 2: 'full', 3: 'full', 4: 'half', 5: 'zero' }, 63, 6, true, 3],
    [{ 0: 'full', 1: 'full', 2: 'full', 3: 'zero', 4: 'zero', 5: 'zero' }, 42, 6, true, 2],
    [{ 0: 'full', 1: 'zero', 2: 'zero', 3: 'zero', 4: 'zero', 5: 'zero' }, 12, 6, true, 1],
  ];
  for (const [scores, expEarned, expGraded, expComplete, expGrade] of examCases) {
    const res = progApi.examSummaryFor('t1', { scores: { t1: scores } });
    if (res.earned !== expEarned || res.graded !== expGraded || res.complete !== expComplete || res.grade !== expGrade) {
      errs.push(`examSummaryFor(${JSON.stringify(scores)}) => ${JSON.stringify(res)}, očekivano earned=${expEarned}, graded=${expGraded}, complete=${expComplete}, grade=${expGrade}`);
    }
  }
  const abRes = progApi.examSummaryFor('t1', {
    scores: {
      t1: { 0: 'full', 1: 'full', 2: 'full', 3: 'zero', 4: 'full', 5: 'full' },
      't1:B': { 0: 'full', 1: 'full', 2: 'full', 3: 'full', 4: 'full', 5: 'half' }
    }
  });
  if (abRes.earned !== 90 || abRes.grade !== 5 || abRes.groupTag !== 'A+B') {
    errs.push(`examSummaryFor(A+B) => ${JSON.stringify(abRes)}, očekivano earned=90, grade=5, groupTag='A+B'`);
  }
}

// Validate Podsetnik svih formula (5 areas, 54 lessons, Cyrillic/Latin/ASCII filter)
const podApi = sandbox.MatematikONPodsetnik;
if (!podApi || typeof podApi.getAllGroups !== 'function') {
  errs.push('MatematikONPodsetnik nije učitan');
} else {
  const groups = podApi.getAllGroups();
  const totalFormulas = groups.reduce((s, g) => s + g.lessons.length, 0);
  if (groups.length !== 5) errs.push(`Podsetnik: očekivano 5 oblasti, nađeno ${groups.length}`);
  if (totalFormulas !== 54) errs.push(`Podsetnik: očekivano 54 lekcije sa formulama, nađeno ${totalFormulas}`);
  const sampleLesson = groups.flatMap(g => g.lessons).find(l => l.id === 'deljenje-razlomaka');
  if (!sampleLesson || !podApi.matchesQuery(sampleLesson, podApi.norm('reciprocan')) || !podApi.matchesQuery(sampleLesson, podApi.norm('реципрочан'))) {
    errs.push('Podsetnik: pretraga ne pronalazi deljenje-razlomaka po upitu reciprocan/реципрочан');
  }
}

// Validate Interactive Mini-Labs (Protractor, Fraction Number Line, Venn Lab with distinct dots)
const labsApi = sandbox.MatematikONLabs;
if (!labsApi || typeof labsApi.buildProtractorSvg !== 'function' || typeof labsApi.buildFractionLineSvg !== 'function' || typeof labsApi.buildVennLabSvg !== 'function') {
  errs.push('MatematikONLabs nije učitan');
} else {
  const labPro = labsApi.buildProtractorSvg(65);
  const labFrac = labsApi.buildFractionLineSvg(7, 4);
  const labVenn = labsApi.buildVennLabSvg({ 2: 'a', 6: 'ab', 3: 'b', 5: 'out' });
  const labPrimeVenn = labsApi.buildPrimeVennSvg(24, 36);
  if (!labPro.includes('<svg') || !labFrac.includes('<svg') || !labVenn.includes('<svg') || !labPrimeVenn.includes('<svg')) {
    errs.push('MatematikONLabs SVG izlazi su neispravni');
  }
  if (!labVenn.includes('venn-dot') || !labPrimeVenn.includes('venn-dot')) {
    errs.push('Interaktivni Venov dijagram nema zasebne tačkice (venn-dot)');
  }
  if (labsApi.labTypeFor('osna-simetrija') !== 'symmetry' || labsApi.labTypeFor('sito') !== 'sieve-nzd') {
    errs.push('Nedostaju nove laboratorije symmetry / sieve-nzd');
  }
  const vennLabTexts = (labVenn.match(/<text[^>]*>([^<]+)<\/text>/g) || []).map(t => t.replace(/<[^>]+>/g, ''));
  if (vennLabTexts.some(t => /^\d+\s*,\s*\d+/.test(t.trim()))) {
    errs.push('Interaktivni Venov dijagram koristi zareze umesto zasebnih tačkica');
  }
}

// Validate Takmičarski kutak (15 Olympiad tasks, Cyrillic/Latin & math formatting)
const olympApi = sandbox.MatematikONOlympiad;
if (!olympApi || !Array.isArray(olympApi.TASKS) || olympApi.TASKS.length !== 15) {
  errs.push(`Takmičarski kutak: očekivano 15 zadataka, nađeno ${olympApi?.TASKS?.length}`);
} else {
  olympApi.TASKS.forEach((t, i) => {
    checkPair(t.title, `olymp[${i}].title`);
    checkPair(t.prompt, `olymp[${i}].prompt`);
    checkPair(t.hint1, `olymp[${i}].hint1`);
    checkPair(t.hint2, `olymp[${i}].hint2`);
    checkPair(t.answer, `olymp[${i}].answer`);
    if (!Array.isArray(t.steps) || t.steps.length < 3) errs.push(`olymp[${i}]: očekivano bar 3 koraka`);
    else t.steps.forEach((st, si) => checkPair(st, `olymp[${i}].steps[${si}]`));
  });
}

// Generate sample PPTX binaries in Cyrillic and Latin (sa ugrađenim PNG ilustracijama i skraćivanjem)
const sampleWb = workbooks['deljenje-razlomaka'];
const samplePng = Uint8Array.from(Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=', 'base64'));
const sampleOpts = { area: 'razlomci', images: { topic: samplePng, pitfall: samplePng, summary: samplePng } };
currentScript = 'cyrl';
const pptCyrl = Buffer.from(studio.buildPptxBytes(sampleWb, 'Дељење разломака', 'Разломци', sampleOpts)).toString('base64');
currentScript = 'latn';
const pptLatn = Buffer.from(studio.buildPptxBytes(sampleWb, 'Deljenje razlomaka', 'Razlomci', sampleOpts)).toString('base64');

// Collect all SVGs (Cyrillic + Latin) for strict XML validation in Python
const svgChecks = [];
for (const sc of ['cyrl', 'latn']) {
  currentScript = sc;
  for (const e of nonTests) {
    svgChecks.push([`${sc}:${e.item[0]}`, visuals.forLesson(e.item[0])]);
  }
  svgChecks.push([`${sc}:pitfall-shield`, visuals.getSvg('pitfall-shield')]);
  svgChecks.push([`${sc}:summary-rocket`, visuals.getSvg('summary-rocket')]);
}

if (errs.length) {
  console.error(errs.join('\n'));
  process.exit(1);
}
console.log(JSON.stringify({
  summary: `RUNTIME OK: ${totalTopics} tema (sva 3 nivoa), ${totalVariants} varijanti, ${pnCases.length} parseNumber testova, ${nonTests.length} lekcija sa ${totalSlides} PPT slajdova, ${totalExamples} rešenih primera, ${totalNotebookTasks} zadataka za svesku i ${testIds.length} pismenih testova (${totalExamTasks} zadataka · po 100p)`,
  pptCyrl,
  pptLatn,
  svgChecks,
}));
"""
    res = subprocess.run(["node", "-e", node_script, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        for line in (res.stderr or res.stdout).strip().splitlines():
            fail(line)
        return

    import json
    payload = json.loads(res.stdout.strip())
    ok(payload["summary"])

    # Validate every SVG across all 59 lessons + role SVGs is strictly well-formed XML (required for data:image/svg+xml -> PNG)
    bad_svgs = 0
    for svg_id, svg_markup in payload["svgChecks"]:
        try:
            ET.fromstring(svg_markup)
        except Exception as exc:
            bad_svgs += 1
            fail(f"Neispravan XML u SVG ilustraciji {svg_id}: {exc}")
    if bad_svgs == 0:
        ok(f"Svih {len(payload['svgChecks'])} SVG ilustracija (Ćir + Lat) su 100% validan XML za PNG/PPTX izvoz")

    # Validate generated PPTX archives (ZIP structure + every XML well-formed + 6 slides + embedded PNGs)
    for label, b64 in [("cyrl", payload["pptCyrl"]), ("latn", payload["pptLatn"])]:
        raw = base64.b64decode(b64)
        try:
            with zipfile.ZipFile(io.BytesIO(raw), "r") as zf:
                bad = zf.testzip()
                if bad is not None:
                    fail(f"Neispravan ZIP CRC u PPTX ({label}): {bad}")
                    continue
                names = set(zf.namelist())
                required = {
                    "[Content_Types].xml",
                    "_rels/.rels",
                    "ppt/presentation.xml",
                    "ppt/_rels/presentation.xml.rels",
                    "ppt/slideMasters/slideMaster1.xml",
                    "ppt/slideLayouts/slideLayout1.xml",
                    "ppt/theme/theme1.xml",
                    "ppt/media/image1.png",
                    "ppt/media/image2.png",
                    "ppt/media/image3.png",
                } | {f"ppt/slides/slide{i}.xml" for i in range(1, 7)}
                missing = required - names
                if missing:
                    fail(f"PPTX ({label}) nedostaju delovi: {sorted(missing)}")
                ct_xml = zf.read("[Content_Types].xml").decode("utf-8")
                if 'Extension="png"' not in ct_xml:
                    fail(f"PPTX ({label}): [Content_Types].xml nema PNG content type")
                for img_slide in (1, 2, 3, 6):
                    s_xml = zf.read(f"ppt/slides/slide{img_slide}.xml").decode("utf-8")
                    if "<p:pic>" not in s_xml:
                        fail(f"PPTX ({label}): slide{img_slide}.xml nema ugrađenu ilustraciju (<p:pic>)")
                    r_xml = zf.read(f"ppt/slides/_rels/slide{img_slide}.xml.rels").decode("utf-8")
                    if 'Id="rId2"' not in r_xml or "../media/image" not in r_xml:
                        fail(f"PPTX ({label}): slide{img_slide}.xml.rels nema relaciju za ilustraciju")
                for name in names:
                    if name.endswith(".png"):
                        png_bytes = zf.read(name)
                        if not png_bytes.startswith(b"\x89PNG\r\n\x1a\n"):
                            fail(f"PPTX ({label}): {name} nije validan PNG")
                    else:
                        xml_raw = zf.read(name)
                        if b"~" in xml_raw and name.startswith("ppt/slides/slide"):
                            fail(f"PPTX ({label}): sirovi znak ~ ostao u {name}")
                        ET.fromstring(xml_raw)
        except Exception as exc:
            fail(f"PPTX ({label}) validacija pala: {exc}")
    if not errors:
        ok("PPTX export (.pptx OOXML ZIP + 6 modernih XML slajdova + ugrađene PNG ilustracije za Ćir i Lat) 100% validan")


def check_tts_audio() -> None:
    import json
    tts_dir = ROOT / "audio" / "tts"
    if not tts_dir.is_dir():
        fail("Nedostaje direktorijum audio/tts/")
        return
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
for (const f of ['workbook-helpers.js', 'workbook-data-1.js', 'workbook-data-2.js', 'workbook-data-3.js', 'written-exams-data.js']) {
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx);
}
const keys = [];
for (const [id, entry] of Object.entries(ctx.window.MatematikONWorkbooks || {})) {
  (entry.tasks || []).forEach((_, i) => keys.push(`nb-${id}-${i}`));
}
for (const [id, exam] of Object.entries(ctx.window.MatematikONWrittenExams || {})) {
  for (const grp of ['A', 'B']) {
    const tasks = (exam.groups && exam.groups[grp]) ? exam.groups[grp] : (grp === 'A' ? (exam.tasks || []) : []);
    tasks.forEach((_, i) => keys.push(`ex-${id}-${grp}-${i}`));
  }
}
process.stdout.write(JSON.stringify(keys));
"""
    res = subprocess.run(["node", "-e", node_code], cwd=ROOT, capture_output=True, text=True, check=True)
    expected = json.loads(res.stdout)
    missing = []
    small = []
    for k in expected:
        p = tts_dir / f"{k}.mp3"
        if not p.is_file():
            missing.append(k)
        elif p.stat().st_size < 1500:
            small.append(k)
    if missing:
        fail(f"Nedostaje {len(missing)} TTS MP3 snimaka (primeri: {missing[:5]})")
    if small:
        fail(f"Prazni/oštećeni TTS MP3 snimci: {small[:5]}")
    ls_src = (ROOT / "lesson-studio.js").read_text(encoding="utf-8")
    if "speechSynthesis" in ls_src:
        fail("lesson-studio.js još uvek koristi robotski speechSynthesis umesto neuralnih MP3 snimaka")
    if "./audio/tts/" not in ls_src:
        fail("lesson-studio.js ne referencira ./audio/tts/ snimke")
    if not missing and not small:
        total_mb = sum((tts_dir / f"{k}.mp3").stat().st_size for k in expected) / (1024 * 1024)
        ok(f"Srpski neuralni TTS audio: {len(expected)}/{len(expected)} validnih MP3 snimaka ({total_mb:.2f} MB)")


def check_build_pages() -> None:
    res = subprocess.run([sys.executable, str(ROOT / "scripts" / "build-pages.py")], cwd=ROOT, capture_output=True, text=True)
    if res.returncode != 0:
        fail(f"build-pages.py nije prosao: {res.stderr.strip() or res.stdout.strip()}")
    else:
        ok(res.stdout.strip())


def main() -> None:
    print("=== MatematikON 5 — QA Verifikacija ===")
    check_js_syntax()
    check_dist_sync()
    check_html_and_css_standards()
    check_math_and_studio_runtime()
    check_tts_audio()
    check_build_pages()
    if errors:
        print(f"\nUKUPNO GRESAKA: {len(errors)}")
        sys.exit(1)
    print("\nSVE QA PROVERE SU USPESNO PROSLE (0 gresaka).")


if __name__ == "__main__":
    main()
