#!/usr/bin/env python3
"""
Generiše prirodne srpske neuralne MP3 audio snimke (sr-RS-SophieNeural)
za svih 414 zadataka na platformi MatematikON 5 (354 zadatka za svesku +
60 zadataka sa pismenih testova Grupa A i Grupa B).

Svi izlazi su optimizovani za web (mono, 22050 Hz, 24 kbps MP3, ~20 KB po zadatku)
i čuvaju se u audio/tts/<key>.mp3.
"""
from __future__ import annotations

import argparse
import asyncio
import json
import os
import re
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "audio" / "tts"
VOICE = "sr-RS-SophieNeural"
RATE = "-3%"

# Phonetic Serbian Cyrillic names for single Latin math/geometry letters
UPPER_NAMES = {
    "A": "А", "B": "Бе", "C": "Це", "D": "Де", "E": "Е", "F": "Еф",
    "G": "Ге", "H": "Ха", "I": "И", "J": "Јот", "K": "Ка", "L": "Ел",
    "M": "Ем", "N": "Ен", "O": "О", "P": "Пе", "Q": "Ку", "R": "Ер",
    "S": "Ес", "T": "Те", "U": "У", "V": "Ве", "W": "Дупло ве", "X": "Икс",
    "Y": "Ипсилон", "Z": "Зет",
}
LOWER_NAMES = {
    "a": "а", "b": "бе", "c": "це", "d": "де", "e": "е", "f": "еф",
    "g": "ге", "h": "ха", "i": "и", "j": "јот", "k": "ка", "l": "ел",
    "m": "ем", "n": "ен", "o": "о", "p": "пе", "q": "ку", "r": "ер",
    "s": "ес", "t": "те", "u": "у", "v": "ве", "w": "дупло ве", "x": "икс",
    "y": "ипсилон", "z": "зет",
}

GREEK_NAMES = {
    "α": "алфа", "β": "бета", "γ": "гама", "δ": "делта",
}

SUBSCRIPT_MAP = {"₀": " нула", "₁": " један", "₂": " два", "₃": " три"}

# Natural spoken fractions for common small denominators (2..10)
FRAC_NUM_FEM = {1: "једна", 2: "две", 3: "три", 4: "четири", 5: "пет", 6: "шест", 7: "седам", 8: "осам", 9: "девет", 10: "десет"}
FRAC_DEN_SG = {2: "половина", 3: "трећина", 4: "четвртина", 5: "петина", 6: "шестина", 7: "седмина", 8: "осмина", 9: "деветина", 10: "десетина"}
FRAC_DEN_234 = {2: "половине", 3: "трећине", 4: "четвртине", 5: "петине", 6: "шестине", 7: "седмине", 8: "осмине", 9: "деветине", 10: "десетине"}
FRAC_DEN_PL = {2: "половина", 3: "трећина", 4: "четвртина", 5: "петина", 6: "шестина", 7: "седмина", 8: "осмина", 9: "деветина", 10: "десетина"}


def speak_fraction(num_s: str, den_s: str) -> str:
    n = int(num_s)
    d = int(den_s)
    if 1 <= n <= 10 and 2 <= d <= 10:
        num_word = FRAC_NUM_FEM[n]
        if n == 1:
            den_word = FRAC_DEN_SG[d]
        elif n in (2, 3, 4):
            den_word = FRAC_DEN_234[d]
        else:
            den_word = FRAC_DEN_PL[d]
        return f"{num_word} {den_word}"
    return f"{n} кроз {d}"


def speak_unit_plural(num_str: str, one: str, few: str, many: str) -> str:
    """Serbian grammatical declension for units after numbers."""
    # Decimal numbers take genitive singular ('few' or 'one' depending on word; e.g., 3,5 centimetra -> few)
    if "," in num_str or "." in num_str:
        return few
    try:
        n = abs(int(num_str))
    except ValueError:
        return many
    mod100 = n % 100
    mod10 = n % 10
    if 11 <= mod100 <= 14:
        return many
    if mod10 == 1:
        return one
    if mod10 in (2, 3, 4):
        return few
    return many


def spell_geo_seq(seq: str) -> str:
    """Spell geometry label like ABCD or A′B′ into spoken Cyrillic."""
    parts = []
    i = 0
    while i < len(seq):
        ch = seq[i]
        if ch in UPPER_NAMES:
            part = UPPER_NAMES[ch]
            if i + 1 < len(seq) and seq[i + 1] in ("′", "'"):
                part += " прим"
                i += 1
            elif i + 1 < len(seq) and seq[i + 1] in SUBSCRIPT_MAP:
                part += SUBSCRIPT_MAP[seq[i + 1]]
                i += 1
            parts.append(part)
        elif ch in LOWER_NAMES:
            parts.append(LOWER_NAMES[ch])
        i += 1
    return " ".join(parts)


def math_to_serbian_cyrillic(raw: str) -> str:
    """Convert a Serbian Cyrillic math task prompt into pure natural spoken Serbian Cyrillic."""
    s = str(raw or "")

    # 1. Clean HTML tags cleanly
    s = re.sub(r"<br\s*/?>", ". ", s, flags=re.IGNORECASE)
    s = re.sub(r"<[^>]+>", " ", s)
    s = s.replace("&nbsp;", " ").replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", " и ")

    # 2. Sub-item labels: a) b) c) d) e) f) or Cyrillic а) б) в) г)
    def repl_subitem(m: re.Match) -> str:
        prefix = m.group(1) or ""
        ch = m.group(2)
        name_map = {
            "a": "а", "b": "бе", "c": "це", "d": "де", "e": "е", "f": "еф",
            "а": "а", "б": "бе", "в": "ве", "г": "ге", "д": "де",
        }
        sep = ". " if prefix.strip() and not prefix.rstrip().endswith((".", ":", "?", "!")) else " "
        return f"{sep}Под {name_map[ch]}: "

    s = re.sub(r"(^|[\s;:])([a-fабвгд])\)", repl_subitem, s)

    # 3. Special multi-digit-letter patterns like 5а2b, 47аб, 3a4b (divisibility digit templates)
    cyrl_digit_letters = {"а": "а", "б": "бе", "в": "ве", "г": "ге", "д": "де", "х": "икс"}
    def repl_digit_template(m: re.Match) -> str:
        tok = m.group(0)
        pieces = []
        for ch in tok:
            if ch.isdigit():
                pieces.append(ch)
            elif ch in LOWER_NAMES:
                pieces.append(LOWER_NAMES[ch])
            elif ch in UPPER_NAMES:
                pieces.append(UPPER_NAMES[ch])
            elif ch.lower() in cyrl_digit_letters:
                pieces.append(cyrl_digit_letters[ch.lower()])
            else:
                pieces.append(ch)
        return " ".join(pieces)

    s = re.sub(r"\b(?=\w*\d)(?=\w*[A-Za-zа-шА-Ш])[0-9a-zA-Zабвгдежзијклмнопрстуфхцчџш]{3,6}\b",
               lambda m: repl_digit_template(m) if re.search(r"\d[a-zA-Zабвгдхxy]|[a-zA-Zабвгдхxy]\d", m.group(0)) else m.group(0),
               s)

    # 4. Clock times like 7:30, 08:15 (no spaces around colon)
    s = re.sub(r"\b(\d{1,2}):(\d{2})\b", lambda m: f"{int(m.group(1))} часова и {int(m.group(2))} минута" if int(m.group(2)) > 0 else f"{int(m.group(1))} часова", s)

    # 4b. Division colon with spaces on BOTH sides (runs BEFORE fraction/symbol expansion so
    # "3/5 : 9/10" matches cleanly, while "∉: 6" or "Ен Ем: имају" never falsely match!)
    s = re.sub(r"([0-9)a-z\]])\s+:\s+([0-9(a-z\[])", r"\1 подељено са \2", s)

    # 4c. Prose slash separator between Serbian words ("правац / смер / дужину") -> ", или "
    s = re.sub(r"([а-шА-ШЂђЈјЉљЊњЋћЏџ])\s+/\s+([а-шА-ШЂђЈјЉљЊњЋћЏџ])", r"\1, \2", s)

    # 5. NZD / NZS with parentheses: НЗД(72, 120, 180)
    def repl_nzd(m: re.Match) -> str:
        kind = "највећи заједнички делилац" if m.group(1).upper() in ("НЗД", "NZD") else "најмањи заједнички садржалац"
        inner = m.group(2)
        return f"{kind} од ({inner})"

    s = re.sub(r"\b(НЗД|НЗС|NZD|NZS)\s*\(([^)]+)\)", repl_nzd, s)
    s = re.sub(r"\b(НЗД|NZD)\b", "највећи заједнички делилац", s)
    s = re.sub(r"\b(НЗС|NZS)\b", "најмањи заједнички садржалац", s)

    # 6. Units with numbers (MUST come before single-letter variable mapping!)
    def repl_unit(pattern: str, forms: tuple[str, str, str], text: str) -> str:
        return re.sub(
            rf"(\d+(?:[.,]\d+)?)\s*{pattern}(?![A-Za-zА-Яа-яЂђЈјЉљЊњЋћЏџ])",
            lambda m: f"{m.group(1)} {speak_unit_plural(m.group(1), *forms)}",
            text,
        )

    s = repl_unit(r"km²", ("квадратни километар", "квадратна километра", "квадратних километара"), s)
    s = repl_unit(r"m²", ("квадратни метар", "квадратна метра", "квадратних метара"), s)
    s = repl_unit(r"dm²", ("квадратни дециметар", "квадратна дециметра", "квадратних дециметара"), s)
    s = repl_unit(r"cm²", ("квадратни центиметар", "квадратна центиметра", "квадратних центиметара"), s)
    s = repl_unit(r"mm²", ("квадратни милиметар", "квадратна милиметра", "квадратних милиметара"), s)
    s = repl_unit(r"cm³", ("кубни центиметар", "кубна центиметра", "кубних центиметара"), s)
    s = repl_unit(r"m³", ("кубни метар", "кубна метра", "кубних метара"), s)
    s = repl_unit(r"dm³", ("кубни дециметар", "кубна дециметра", "кубних дециметара"), s)
    s = repl_unit(r"km", ("километар", "километра", "километара"), s)
    s = repl_unit(r"cm", ("центиметар", "центиметра", "центиметара"), s)
    s = repl_unit(r"dm", ("дециметар", "дециметра", "дециметара"), s)
    s = repl_unit(r"mm", ("милиметар", "милиметра", "милиметара"), s)
    s = repl_unit(r"kg", ("килограм", "килограма", "килограма"), s)
    s = repl_unit(r"min", ("минут", "минута", "минута"), s)
    s = repl_unit(r"m", ("метар", "метра", "метара"), s)
    s = repl_unit(r"g", ("грам", "грама", "грама"), s)
    s = repl_unit(r"h", ("сат", "сата", "сати"), s)
    s = repl_unit(r"°", ("степен", "степена", "степени"), s)
    s = repl_unit(r"′", ("минут", "минута", "минута"), s)
    s = repl_unit(r"″", ("секунд", "секунде", "секунди"), s)

    # Standalone units without preceding number (e.g., "у cm", "у m²")
    standalone_units = [
        (r"\bkm²\b", "квадратних километара"),
        (r"\bm²\b", "квадратних метара"),
        (r"\bdm²\b", "квадратних дециметара"),
        (r"\bcm²\b", "квадратних центиметара"),
        (r"\bmm²\b", "квадратних милиметара"),
        (r"\bcm³\b", "кубних центиметара"),
        (r"\bm³\b", "кубних метара"),
        (r"\bdm³\b", "кубних дециметара"),
        (r"\bkm\b", "километара"),
        (r"\bcm\b", "центиметара"),
        (r"\bdm\b", "дециметара"),
        (r"\bmm\b", "милиметара"),
        (r"\bkg\b", "килограма"),
        (r"\bmin\b", "минута"),
    ]
    for pat, repl in standalone_units:
        s = re.sub(pat, repl, s)

    # 7. Mixed numbers: "2 3/4" -> "2 цела и три четвртине"
    def repl_mixed(m: re.Match) -> str:
        whole = int(m.group(1))
        whole_word = "цело" if whole % 10 == 1 and whole % 100 != 11 else "цела"
        return f"{whole} {whole_word} и {speak_fraction(m.group(2), m.group(3))}"

    s = re.sub(r"\b(\d+)\s+(\d+)\s*/\s*(\d+)\b", repl_mixed, s)

    # 8. Fractions: "3/4" -> "три четвртине", "253/391" -> "253 кроз 391"
    s = re.sub(r"\b(\d+)\s*/\s*(\d+)\b", lambda m: speak_fraction(m.group(1), m.group(2)), s)
    # Symbolic fractions like a/b
    s = re.sub(r"\b([a-zA-Z])\s*/\s*([a-zA-Z])\b", lambda m: f"{LOWER_NAMES.get(m.group(1).lower(), m.group(1))} кроз {LOWER_NAMES.get(m.group(2).lower(), m.group(2))}", s)

    # 9. Decimal numbers: "3,5" -> "3 зарез 5" (only when comma directly between digits)
    s = re.sub(r"(\d),(\d)", r"\1 зарез \2", s)

    # 10. Segment lengths |AB|, |OA|, etc. (avoid "дужина дужина дужи" or "дужи дужина дужи")
    s = re.sub(
        r"\b(дужине)\s+\|([A-Z][A-Z0-9′₀₁₂]{1,4})\|\s+и\s+\|([A-Z][A-Z0-9′₀₁₂]{1,4})\|",
        lambda m: f"{m.group(1)} дужи {spell_geo_seq(m.group(2))} и {spell_geo_seq(m.group(3))}",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(
        r"\b(дужи)\s+\|([A-Z][A-Z0-9′₀₁₂]{1,4})\|",
        lambda m: f"{m.group(1)} {spell_geo_seq(m.group(2))}",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(
        r"\b(дужина|дужину|дужине)\s+\|([A-Z][A-Z0-9′₀₁₂]{1,4})\|",
        lambda m: f"{m.group(1)} дужи {spell_geo_seq(m.group(2))}",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(
        r"(израчунај|одреди|нађи)\s+\|([A-Z][A-Z0-9′₀₁₂]{1,4})\|",
        lambda m: f"{m.group(1)} дужину дужи {spell_geo_seq(m.group(2))}",
        s,
        flags=re.IGNORECASE,
    )
    s = re.sub(r"\|([A-Z][A-Z0-9′₀₁₂]{1,4})\|", lambda m: f"дужина дужи {spell_geo_seq(m.group(1))}", s)

    # 11. Set braces { ... } (handle set-builder vertical bar '|' first!)
    s = re.sub(r"\{\s*\}", "празан скуп", s)
    def repl_set_braces(m: re.Match) -> str:
        inner = m.group(1)
        if "|" in inner:
            left, right = inner.split("|", 1)
            return f"скуп елемената {left.strip()}, таквих да је {right.strip()}"
        return f"скуп {inner.strip()}"
    s = re.sub(r"\{([^}]+)\}", repl_set_braces, s)
    s = s.replace("|", " ")
    # Square brackets [ ... ]
    s = s.replace("[", "(").replace("]", ")")

    # 12. Blanks ___
    s = re.sub(r"_{2,}", " празно поље ", s)

    # 12c. Avoid "угао угао" / "угла угао" when text already says "угао ∠PQR"
    s = re.sub(r"\b(угао|угла|углу|углом|углове|углова)\s*∠", r"\1 ", s, flags=re.IGNORECASE)

    # 13. Mathematical & geometric symbols
    symbol_replacements = [
        ("∠", " угао "),
        ("∥", " је паралелно са "),
        ("⊥", " је нормално на "),
        ("↦", " пресликава се у "),
        ("∈", " припада "),
        ("∉", " не припада "),
        ("⊂", " је подскуп од "),
        ("∪", " унија "),
        ("∩", " пресек "),
        ("∖", " разлика "),
        ("≤", " мање или једнако "),
        ("≥", " веће или једнако "),
        ("≠", " није једнако "),
        ("<", " мање од "),
        (">", " веће од "),
        ("=", " једнако "),
        ("·", " пута "),
        ("×", " пута "),
        ("*", " пута "),
        ("+", " плус "),
        ("−", " минус "),
        ("–", ", "),
        ("—", ", "),
        ("°", " степени "),
        ("²", " на квадрат "),
        ("³", " на куб "),
    ]
    for sym, word in symbol_replacements:
        s = s.replace(sym, word)

    # Standalone slash if any left
    s = s.replace("/", " кроз ")

    # Minus hyphen between numbers/variables with spaces: " - " -> " минус "
    s = re.sub(r"\s+-\s+", " минус ", s)

    # 14. Greek letters
    for g, name in GREEK_NAMES.items():
        s = s.replace(g, f" {name} ")

    # 15. Number sets N₀, N
    s = re.sub(r"\bN₀\b", "ен нула", s)
    s = re.sub(r"\b([A-Z])([₀₁₂₃])", lambda m: f"{UPPER_NAMES[m.group(1)]}{SUBSCRIPT_MAP[m.group(2)]}", s)
    s = re.sub(r"\b([a-z])([₀₁₂₃])", lambda m: f"{LOWER_NAMES[m.group(1)]}{SUBSCRIPT_MAP[m.group(2)]}", s)

    # 16. Uppercase geometry point/polygon sequences (AB, ABC, ABCD, A′B′, AOB, etc.)
    s = re.sub(r"\b([A-Z][′']?(?:[A-Z][′']?){1,6})\b", lambda m: spell_geo_seq(m.group(1)), s)

    # 17. Single uppercase Latin letters with optional prime (A′, B, O, S, X...)
    s = re.sub(r"\b([A-Z])([′'])", lambda m: f"{UPPER_NAMES[m.group(1)]} прим", s)
    s = re.sub(r"\b([A-Z])\b", lambda m: UPPER_NAMES[m.group(1)], s)

    # 18. Single lowercase Latin letters (x, y, a, b, c, r, s, t, v...)
    s = re.sub(r"\b([a-z])\b", lambda m: LOWER_NAMES[m.group(1)], s)

    # 19. Catch any remaining Latin letter (e.g. attached to punctuation or prime)
    s = re.sub(r"([A-Z])", lambda m: f" {UPPER_NAMES[m.group(1)]} ", s)
    s = re.sub(r"([a-z])", lambda m: f" {LOWER_NAMES[m.group(1)]} ", s)

    # Remaining prime/subscript/underscore chars
    s = s.replace("′", " прим ").replace("″", " секунди ").replace("_", " ")
    for sub, word in SUBSCRIPT_MAP.items():
        s = s.replace(sub, word)

    # 20. Parentheses: speak math-expression parens explicitly, prose parens as natural pauses
    def repl_parens(m: re.Match) -> str:
        inner = m.group(1).strip()
        if any(w in inner for w in (" плус ", " минус ", " пута ", " подељено са ")):
            return f" у загради {inner}, затворена заграда "
        return f", {inner}, "

    # Run twice for nested parens (e.g. outer square brackets converted to parens)
    for _ in range(2):
        s = re.sub(r"\(([^()]+)\)", repl_parens, s)
    s = s.replace("(", " ").replace(")", " ")

    # Clean punctuation & spacing for natural Serbian phrasing
    s = re.sub(r"\s*;\s*", "; ", s)
    s = re.sub(r"([:;?!])\s*[.,]+", r"\1 ", s)
    s = re.sub(r",\s*([.,!?;:]|$)", r"\1", s)
    s = re.sub(r"\s+([.,!?;:])", r"\1", s)
    s = re.sub(r"([.,])\s*([.,])+", r"\1", s)
    s = re.sub(r"\s{2,}", " ", s).strip()
    if s.endswith(","):
        s = s[:-1] + "."
    return s


def load_all_tasks() -> list[dict]:
    node_code = r"""
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
for (const f of ['workbook-helpers.js', 'workbook-data-1.js', 'workbook-data-2.js', 'workbook-data-3.js', 'written-exams-data.js']) {
  vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx);
}
const wb = ctx.window.MatematikONWorkbooks || {};
const ex = ctx.window.MatematikONWrittenExams || {};
const out = [];
for (const [id, entry] of Object.entries(wb)) {
  (entry.tasks || []).forEach((t, i) => {
    const p = Array.isArray(t.prompt) ? t.prompt[1] : t.prompt;
    out.push({ key: `nb-${id}-${i}`, kind: 'nb', id, idx: i, raw: p });
  });
}
for (const [id, exam] of Object.entries(ex)) {
  for (const grp of ['A', 'B']) {
    const tasks = (exam.groups && exam.groups[grp]) ? exam.groups[grp] : (grp === 'A' ? (exam.tasks || []) : []);
    tasks.forEach((t, i) => {
      const p = Array.isArray(t.prompt) ? t.prompt[1] : t.prompt;
      out.push({ key: `ex-${id}-${grp}-${i}`, kind: 'ex', id, grp, idx: i, raw: p });
    });
  }
}
process.stdout.write(JSON.stringify(out));
"""
    res = subprocess.run(["node", "-e", node_code], cwd=str(ROOT), capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def validate_all_texts(tasks: list[dict]) -> list[tuple[str, str, str]]:
    bad = []
    converted = []
    for t in tasks:
        spoken = math_to_serbian_cyrillic(t["raw"])
        converted.append((t["key"], t["raw"], spoken))
        # Verify ZERO Latin characters and ZERO raw math operators remain
        stray = re.findall(r"[A-Za-z°²³·×αβγ′″₀₁₂↦∈∉−∖∠∥∩∪≤⊂⊥{}_|/*+=<>]", spoken)
        if stray or len(spoken) < 5:
            bad.append((t["key"], spoken, "".join(sorted(set(stray)))))
    if bad:
        print(f"ERROR: {len(bad)} tasks still contain Latin/unmapped chars!", file=sys.stderr)
        for k, sp, st in bad[:10]:
            print(f"  {k}: stray=[{st}] -> {sp}", file=sys.stderr)
        sys.exit(1)
    return converted


async def generate_one(key: str, spoken: str, ffmpeg_exe: str, sem: asyncio.Semaphore, force: bool) -> tuple[str, int, str]:
    import edge_tts

    out_path = OUT_DIR / f"{key}.mp3"
    if not force and out_path.exists() and out_path.stat().st_size > 1500:
        return key, out_path.stat().st_size, "skip"

    async with sem:
        last_err = None
        for attempt in range(1, 5):
            tmp_raw = None
            tmp_opt = None
            try:
                with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as f:
                    tmp_raw = f.name
                with tempfile.NamedTemporaryFile(suffix=".mp3", delete=False) as f:
                    tmp_opt = f.name

                comm = edge_tts.Communicate(spoken, VOICE, rate=RATE)
                await comm.save(tmp_raw)

                # Transcode to lightweight mono 22050 Hz 24 kbps MP3 (clear voice, ~20 KB per task)
                proc = await asyncio.create_subprocess_exec(
                    ffmpeg_exe, "-y", "-hide_banner", "-loglevel", "error",
                    "-i", tmp_raw,
                    "-ac", "1", "-ar", "22050", "-b:a", "24k",
                    "-af", "silenceremove=start_periods=1:start_silence=0.08:start_threshold=-50dB",
                    tmp_opt,
                    stdout=asyncio.subprocess.PIPE,
                    stderr=asyncio.subprocess.PIPE,
                )
                _, err_b = await proc.communicate()
                if proc.returncode != 0:
                    raise RuntimeError(f"ffmpeg rc={proc.returncode}: {err_b.decode('utf-8', 'replace')}")

                size = os.path.getsize(tmp_opt)
                if size < 1500:
                    raise RuntimeError(f"Output too small ({size} bytes)")

                os.replace(tmp_opt, out_path)
                os.chmod(out_path, 0o644)
                tmp_opt = None
                return key, size, "gen"
            except Exception as e:
                last_err = e
                await asyncio.sleep(1.5 * attempt)
            finally:
                for p in (tmp_raw, tmp_opt):
                    if p and os.path.exists(p):
                        try:
                            os.remove(p)
                        except OSError:
                            pass
        raise RuntimeError(f"Failed {key} after 4 attempts: {last_err}")


async def run_batch(items: list[tuple[str, str, str]], concurrency: int, force: bool, limit: int | None) -> None:
    import imageio_ffmpeg

    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    todo = items[:limit] if limit else items
    sem = asyncio.Semaphore(concurrency)

    coros = [generate_one(k, sp, ffmpeg_exe, sem, force) for k, _, sp in todo]
    done = 0
    gen_count = 0
    skip_count = 0
    total_bytes = 0

    for fut in asyncio.as_completed(coros):
        key, size, status = await fut
        done += 1
        total_bytes += size
        if status == "gen":
            gen_count += 1
        else:
            skip_count += 1
        if done % 25 == 0 or done == len(todo):
            print(f"[{done}/{len(todo)}] generated={gen_count} skipped={skip_count} total={total_bytes/1024/1024:.2f} MB", flush=True)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", action="store_true", help="Validate and print sample transcripts without generating audio")
    ap.add_argument("--limit", type=int, default=None, help="Limit number of clips (for testing)")
    ap.add_argument("--concurrency", type=int, default=8, help="Concurrent TTS workers")
    ap.add_argument("--force", action="store_true", help="Overwrite existing MP3 files")
    ap.add_argument("--keys", type=str, default=None, help="Comma-separated list of specific task keys to regenerate")
    args = ap.parse_args()

    tasks = load_all_tasks()
    print(f"Loaded {len(tasks)} tasks from MatematikON 5.")
    converted = validate_all_texts(tasks)
    print(f"Validation OK: 0 stray Latin characters or unmapped math symbols across all {len(converted)} tasks!")

    if args.keys:
        wanted = {k.strip() for k in args.keys.split(",") if k.strip()}
        converted = [item for item in converted if item[0] in wanted]
        print(f"Filtered to {len(converted)} specific keys: {[x[0] for x in converted]}")

    if args.dry_run:
        # Print 20 diverse samples covering all areas
        step = max(1, len(converted) // 20)
        for idx in range(0, len(converted), step):
            k, raw, sp = converted[idx]
            print(f"\n[{k}]\n  RAW: {raw}\n  TTS: {sp}")
        return

    asyncio.run(run_batch(converted, args.concurrency, args.force, args.limit))


if __name__ == "__main__":
    main()
