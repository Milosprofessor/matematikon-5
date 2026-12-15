# MatematikON 5 — Interaktivna matematika za 5. razred

**Live platforma:** https://milosprofessor.github.io/matematikon-5/

**MatematikON 5** je besplatna, statička web platforma za učenje i vežbanje matematike u 5. razredu osnovne škole na srpskom jeziku, sa potpunom podrškom za **Ćirilicu i Latinicu**, kao i za **Svetlu i Tamnu temu**.

---

## Šta sadrži platforma

- **5 kompletnih oblasti gradiva:**
  1. **Prirodni brojevi** (deljenje sa ostatkom, jednačine i nejednačine, pridruživanje)
  2. **Deljivost** (skupovi delilaca i sadržalaca, kriterijumi deljivosti, prosti i složeni brojevi, Eratostenovo sito, rastavljanje na proste činioce, NZD, Euklidov algoritam, NZS i veza NZD–NZS)
  3. **Skupovi** (elementi, podskup i jednakost, unija, presek, razlika, Venovi dijagrami i primena)
  4. **Razlomci i decimalni brojevi** (pojam, vrste, brojevna poluprava, proširivanje i skraćivanje, upoređivanje, decimalni zapis, zaokruživanje, sve četiri računske operacije i brojevni izrazi)
  5. **Geometrija** (tačke, prave, duž, kružnica i krug, uglovi, merenje i računanje sa uglovima, mnogougaona linija, položaj prave i kružnice, osna simetrija, simetrala duži i ugla + označeno prošireno gradivo: centralna simetrija, vektori, translacija, paralelogram)
- **Pametno vežbanje po nivoima:**
  - Svih **54 tema** pokriveno je na sva 3 nivoa težine (**Osnovni**, **Srednji**, **Napredni**) sa ukupno **1.272 varijante zadataka**, postupnim nagoveštajima, korak-po-korak rešenjima, **ciljanim vežbanjem baš izabrane lekcije (`&tema=<slug>`)**, **Mojom sveskom grešaka** (`matematikon-mistakes-v1` za ponavljanje tačno propuštenih zadataka) i adaptivnim režimom **Vežbaj slabe tačke**.
  - Siguran parser brojevnih odgovora podržava decimalni zarez/tačku, razlomke (`1/2`), mešovite brojeve (`1 1/2`), prefiks promenljive (`x = 7`), cele brojeve sa tačkom hiljada (`1.200`), ugaone minute (`45° 30'`), razmere (`3:4`) i jedinice mere (`cm`, `kv. cm`, `polja`, `dana`, `stepeni`, `dinara`).
- **Vežbanje, testovi i pismeni zadaci (`written-exams-data.js`):**
  - Svih **5 testova** (*Inicijalni test* i 4 završna testa oblasti) sadrži **pravi školski pismeni test za rad u svesci u dve grupe — Grupa A i Grupa B** (ukupno **60 višedelnih zadataka** · **fleksibilni tajmer: 45 min / 60 min / Bez tajmera** · **100 poena** · **A4 štampa čistog lista sa oznakom grupe** · **zasebno čuvanje bodova i školske ocene 1–5** u `localStorage` pod `matematikon-exams-v1`), kao i brzi kviz ispod.
  - U tabu **Testovi** izdvojena je posebna sekcija **Priprema za školske pismene zadatke (1.–4. pismeni)** sa brzim karticama i brojačem urađenih zadataka u svesci.
- **Takmičarski kutak (`takmicenje.html`) i Moj izveštaj napretka (`izvestaj.html`):**
  - **15 autorskih olimpijskih zadataka** (9 za opštinski i 6 za okružni nivo iz svih 5 oblasti), sa filterima po oblasti i nivou, **2 postupna nagoveštaja**, potpunim dokazom i postupkom za svesku, A4 štampom i praćenjem napretka u `localStorage` (`matematikon-olympiad-v1`).
  - **Moj izveštaj napretka (`izvestaj.html`)** na jednom mestu objedinjuje završene lekcije, zadatke u svesci, ocene sa pismenih testova, takmičarske zadatke i Svesku grešaka, sa **A4 štampom izveštaja za roditelje i nastavnike** i **Export/Import kopijom napretka (`.json`)** za prenos između uređaja.
- **PowerPoint prezentacija lekcije, Interaktivne laboratorije i Rad u svesci (`lesson-studio.js`, `lesson-visuals.js`, `interactive-labs.js`):**
  - Svaka od **59 lekcija i priprema za pismene zadatke** sadrži ugrađeni **16:9 PowerPoint prozor** (6 stilizovanih dvokolonskih slajdova po lekciji sa tematskim SVG ilustracijama, listanje tastaturom, uvećana projekcija na ceo ekran i direktno preuzimanje prave `.pptx` prezentacije sa ugrađenim PNG ilustracijama na ćirilici ili latinici).
  - **6 interaktivnih mini-laboratorija** u **25 ključnih lekcija**: **Interaktivni uglomer** (`0°–180°` sa prevlačenjem kraka i mini-izazovom), **Interaktivna brojevna poluprava za razlomke**, **Interaktivni Venov dijagram**, **Interaktivno ogledalo za osnu simetriju** (mreža 10×8), **Eratostenovo sito (1–60) + vizuelni NZD/NZS Venov dijagram** i **Decimalna mreža 10×10** (`Razlomak ↔ Decimalni broj ↔ Procenat` sa poređenjem `0,4` naspram `0,04`).
  - Sekcija **Rad u svesci** sadrži **118 detaljno rešenih primera** (sa vizuelnim precrtavanjem pri skraćivanju razlomaka u dve boje), **354 samostalna zadatka za svesku** u 3 nivoa težine (svaki sa ≥2 koraka postupka), dugme za **A4 štampu radnog lista (PDF)**, direktan poziv na **ciljano vežbanje baš te lekcije** i vidljive **bedževe napretka**.
- **Podsetnik svih formula 5. razreda (`podsetnik.html`) i Globalna pretraga (`site-search.js`):**
  - Jedna štampabilna stranica sa svim formulama, pravilima i čestim zamkama iz **54 lekcije u 5 oblasti**, sa filterom po oblasti, kompaktnim/detaljnim prikazom i A4 štampom.
  - Brza dvojezična pretraga (`Ctrl+K` / `/`) otporna na padeže, prirodne fraze i tipfelere (stop-reči, stemovanje i Damerau-Levenštajn korekcija) koja prepoznaje ćirilicu, latinicu i upite bez dijakritika (`jednacina`, `razlomki`, `kako se skracuju razlomci`, `takmicenje`) i uživo prikazuje bedževe napretka.
- **Pristupačnost, SEO i Offline PWA:**
  - `skip-link` za tastaturnu navigaciju, `:focus-visible`, `prefers-reduced-motion`, Tamna i Svetla tema, `<link rel="canonical">`, Open Graph preview kartica (`og-card.png`), SVG favicon, `manifest.webmanifest` i offline Service Worker (`sw.js`).
  - Prethodna verzija sa modulom za rad na času sačuvana je kao Git grana `backup/v1-with-classroom` i oznaka `v1.0-with-classroom`.

---

## Lokalno pokretanje i verifikacija

Projekat je 100% statički (nema `npm` zavisnosti).

```bash
# 1. Sinhronizacija korena -> dist/ i generisanje GitHub Pages kopije (_site/)
python3 scripts/build-pages.py --sync

# 2. Potpuna automatizovana QA provera (sintaksa, 1272 varijante, parser, 59 lekcija, 5 pismenih testova, PPTX/SVG, HTML/CSS/PWA)
python3 scripts/qa_verify_all.py

# 3. Lokalni server za pregled
python3 -m http.server 5175 --bind 127.0.0.1 --directory dist
```

Zatim otvori http://127.0.0.1:5175 u pregledaču.
