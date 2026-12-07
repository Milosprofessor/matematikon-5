#!/usr/bin/env python3
"""Potpuna QA verifikacija za MatematikON 5 (sintaksa, matematika, parser, casovi, SEO/PWA, sync)."""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
HTML_PAGES = ["index.html", "oblast.html", "lekcija.html", "cas.html", "pametno-vezbanje.html"]
ASSET_EXTS = {".html", ".js", ".css", ".svg", ".webmanifest"}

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
            ('smart-notation.css', "smart-notation.css"),
            ('theme-a11y.css', "theme-a11y.css"),
            ('rel="icon"', "favicon"),
            ('rel="manifest"', "PWA manifest"),
            ('name="description"', "meta description"),
            ('property="og:title"', "og:title"),
            ('property="og:description"', "og:description"),
            ('property="og:url"', "og:url"),
            ('name="theme-color"', "theme-color"),
            ('data-shell="tests"', "nav link Testovi"),
        ]:
            if needle not in txt:
                fail(f"{name}: nedostaje {label}")
    for name in ["oblast.html", "pametno-vezbanje.html"]:
        if "smart-practice-levels-complete.js" not in (ROOT / name).read_text(encoding="utf-8"):
            fail(f"{name}: nedostaje smart-practice-levels-complete.js")
    if "term2-classroom-lessons.js" not in (ROOT / "cas.html").read_text(encoding="utf-8"):
        fail("cas.html: nedostaje term2-classroom-lessons.js")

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
        'html[data-theme="dark"] #classroom-root',
    ]:
        if token not in a11y_css:
            fail(f"theme-a11y.css: nedostaje vizuelna/kontrastna zastita {token}")

    notation_css = (ROOT / "smart-notation.css").read_text(encoding="utf-8")
    for token in [
        ".math-fraction",
        "display:inline-flex",
        "vertical-align:middle",
        "p:has(.math-fraction)",
        ".fraction-quotient strong",
    ]:
        if token not in notation_css:
            fail(f"smart-notation.css: nedostaje tipografska zastita za razlomke ({token})")
    if not (ROOT / "favicon.svg").is_file() or not (ROOT / "manifest.webmanifest").is_file():
        fail("Nedostaje favicon.svg ili manifest.webmanifest")
    ok("HTML, SEO/Open Graph, PWA, tipografija razlomaka i A11y/Dark CSS standardi provereni")


def check_math_and_classroom_runtime() -> None:
    node_script = r"""
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = process.argv[1];
const sandbox = {
  window: {}, document: {
    documentElement: { lang: 'sr-Cyrl', setAttribute(){}, getAttribute(){return 'sr-Cyrl';} },
    body: { dataset: {}, classList: { add(){}, remove(){}, toggle(){}, contains(){return false;} } },
    querySelector: () => null, querySelectorAll: () => [], getElementById: () => null,
    addEventListener: () => {}, createElement: () => ({ style: {}, classList: { add(){} }, setAttribute(){}, appendChild(){} })
  },
  localStorage: { getItem: () => null, setItem: () => {} },
  location: { search: '', pathname: '/', href: 'http://localhost/', replace(){} },
  URLSearchParams, console, Math, Date, Set, Map, Array, Object, Number, String, RegExp, JSON,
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
  ['3+2', NaN], ['1,2,3', NaN], ['1/0', NaN], ['abc', NaN], ['', NaN], ['5 i 6', NaN]
];
for (const [inp, exp] of pnCases) {
  const got = pn(inp);
  const ok = Number.isNaN(exp) ? Number.isNaN(got) : Math.abs(got - exp) < 1e-9;
  if (!ok) errs.push(`parseNumber("${inp}") => ${got}, ocekivano ${exp}`);
}

// Load classroom plans and route catalog
for (const f of ['classroom-lessons.js','term-classroom-lessons.js','challenge-classroom.js','textbook-classroom.js','term2-classroom-lessons.js','route-loader.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
const plans = sandbox.MatematikONClassroomPlans || {};
const entries = sandbox.MatematikONCatalog?.allEntries || [];
const nonTests = entries.filter(e => e.item[3] !== 'test');
for (const e of nonTests) {
  const id = e.item[0];
  if (!plans[id]) errs.push(`Nedostaje plan casa za ${id}`);
  else if (!Array.isArray(plans[id].stages) || plans[id].stages.length < 4) errs.push(`Nepotpun plan casa za ${id}`);
}

if (errs.length) {
  console.error(errs.join('\n'));
  process.exit(1);
}
console.log(`RUNTIME OK: ${totalTopics} tema (sva 3 nivoa), ${totalVariants} varijanti, ${pnCases.length} parseNumber testova, ${Object.keys(plans).length} planova casova`);
"""
    res = subprocess.run(["node", "-e", node_script, str(ROOT)], capture_output=True, text=True)
    if res.returncode != 0:
        for line in (res.stderr or res.stdout).strip().splitlines():
            fail(line)
    else:
        ok(res.stdout.strip())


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
    check_math_and_classroom_runtime()
    check_build_pages()
    if errors:
        print(f"\nUKUPNO GRESAKA: {len(errors)}")
        sys.exit(1)
    print("\nSVE QA PROVERE SU USPESNO PROSLE (0 gresaka).")


if __name__ == "__main__":
    main()
