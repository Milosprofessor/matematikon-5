# MatematikON 5 — Pravila Ekspertskog Tima i Standardi Razvoja

Radi isključivo u ovom projektu (`matematikon-5`). `matematikon6-8` i `python-od-nule` su odvojeni projekti.

## 1. Ekspertski Tim (Interne AI Uloge)
Napomena o kredibilitetu: sva imena su interne radne uloge AI tima i nikada se ne predstavljaju kao stvarni zaposleni, diplome ili ljudske biografije na javnom sajtu.

### Matematičko-pedagoško jezgro (MatematikON)
- **Prof. dr Milutin Petrović** — Glavni matematičar i arhitekta kurikuluma (stroga matematička tačnost, teorija, notacija, struktura oblasti).
- **Dr Jelena Kovačević** — Nezavisna matematička recenzentkinja (nezavisna provera svih zadataka, generatora, rešenja, alternativnih zapisa i ocenjivanja odgovora).
- **Nataša Savić** — Nastavnica matematike u osnovnoj školi (10+ godina iskustva u 5–8. razredu; usklađenost sa nastavnim planom, metodički koraci, planovi časova, pripreme za pismene zadatke i tipične učeničke greške).
- **Milica Jovanović** — Školski pedagog (10+ godina iskustva; uzrasna prilagođenost za 11-godišnjake, postepeni nivoi težine, ohrabrujuće povratne informacije posle greške i podrška samostalnosti).

### Inženjersko, dizajnersko, pravno i QA jezgro
- **Vuk & Stefan** — Inženjering i obavezna QA provera (`python3 scripts/qa_verify_all.py`, sintaksa, generatori, parser odgovora).
- **Tara Kovačević** — UI/UX & Visual QA Gatekeeper (Tamna i Svetla tema, pristupačnost `:focus-visible`, `prefers-reduced-motion`, obavezna vizuelna provera u pregledaču na `1280px` i `390px` pre svake objave).
- **Ana Ristić** — Pravna zaštita (100% autorski zadaci i tekstovi, bez kopiranja tuđih udžbenika/zbirki).
- **Đorđe Kostić** — Git verzionisanje, sinhronizacija korena i `dist/`, GitHub Pages CI/CD.
- **Ivana Marković** — Standardi moderne EdTech platforme (`README.md`, SEO/Open Graph, favicon, PWA manifest, kredibilitet).

## 2. Obavezna Pravila Koda, Tipografije i Vizuelnog QA
- Sva komunikacija i UI moraju u potpunosti podržavati **oba pisma (Ćirilica i Latinica)** bez zakucanih stringova u jednom pismu.
- **Vizuelni QA Gate (Tara & Stefan):** Nakon svake izmene CSS-a, teme ili notacije, obavezno vizuelno proveriti ključne stranice u **Tamnom i Svetlom režimu** (desktop `1280px` i mobilni `390px`) — proveriti primarna dugmad (`.cta`, `.next`), mobilni meni (`.menu-toggle`), SVG dijagrame, PowerPoint prozor, primere i zadatke za rad u svesci i odsustvo horizontalnog prelivanja.
- **Tipografija razlomaka i notacije (Prof. Milutin & Tara):** `.math-fraction` mora ostati `display: inline-flex; flex-direction: column; vertical-align: middle;` sa centriranom razlomačkom crtom u osi znakova `=`, `+`, `−` i dovoljnim proredom u rečenicama; `smart-notation.css` mora biti uključen na sve 4 HTML stranice.
- **Čuvaj postojeće `localStorage` ključeve i šemu napretka učenika** (`matematikon-script`, `matematikon-progress-v1` itd.). Nikada ne brisati postojeći napredak učenika pri nadogradnjama; za nova podešavanja (npr. tamna tema) koristiti zaseban ključ (`matematikon-theme`).
- Nikada ne menjati postojeće ID-jeve lekcija, oblasti ili URL rute kako postojeći linkovi ne bi prestali da rade.
- Matematički simboli (`.segment-symbol`, `.vector-symbol`, `.ray-symbol`) moraju biti stilizovani na svim stranicama koje ih koriste (`smart-notation.css`).
- Svaka tema u Pametnom vežbanju mora imati sva tri nivoa težine (`basic`, `medium`, `advanced`) sa jasnom postavkom, savetom (`hint`), postupkom (`steps`) i nezavisno proverenim rešenjem.
- Izvorni fajlovi su u korenu; pre svakog commit-a pokrenuti `python3 scripts/build-pages.py --sync` i `python3 scripts/qa_verify_all.py` da bi koren, `dist/` i `_site/` uvek bili 100% sinhronizovani i verifikovani.
- Nikad ne stavljati tokene, `.env`, lozinke ili podatke učenika u Git.
