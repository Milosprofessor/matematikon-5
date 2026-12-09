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
  - Svih **54 tema** pokriveno je na sva 3 nivoa težine (**Osnovni**, **Srednji**, **Napredni**) sa ukupno **1.272 varijante zadataka**, postupnim nagoveštajima, korak-po-korak rešenjima i adaptivnim režimom **Vežbaj slabe tačke**.
  - Siguran parser brojevnih odgovora podržava decimalni zarez/tačku, razlomke (`1/2`), mešovite brojeve (`1 1/2`), razmake hiljada i uobičajene jedinice mere (`cm`, `°`).
- **Vežbanje, testovi i pismeni zadaci (`written-exams-data.js`):**
  - Svih **5 testova** (*Inicijalni test* i 4 završna testa oblasti) sadrži **pravi školski pismeni test za rad u svesci** (6 višedelovnih zadataka · **45-minutni tajmer** · **100 poena** · **štampa čistog lista** · **samovrednovanje i školska ocena 1–5** sa čuvanjem u `localStorage` pod `matematikon-exams-v1`), kao i dosadašnji brzi kviz ispod.
  - Uključene su i kompletne pripreme za **sva 4 pismena zadatka** (1., 2., 3. i 4. pismeni).
- **PowerPoint prezentacija lekcije i Rad u svesci (`lesson-studio.js`, `lesson-visuals.js`):**
  - Svaka od **59 lekcija i priprema za pismene zadatke** sadrži ugrađeni **16:9 PowerPoint prozor** (6 stilizovanih dvokolonskih slajdova po lekciji sa tematskim SVG ilustracijama, listanje tastaturom, uvećana projekcija na ceo ekran i direktno preuzimanje prave `.pptx` prezentacije sa ugrađenim PNG ilustracijama na ćirilici ili latinici).
  - Ispod prezentacije nalazi se sekcija **Rad u svesci** sa ukupno **118 detaljno rešenih primera** (uključujući vizuelno precrtavanje pri skraćivanju razlomaka u dve boje) i **354 samostalna zadatka za svesku** u 3 nivoa težine (Osnovni, Srednji, Složeniji), sa odvojenim nagoveštajem, kompletnim postupkom korak-po-korak i praćenjem napretka u `localStorage` (`matematikon-notebook-v1`).
  - Prethodna verzija sa modulom za rad na času sačuvana je kao Git grana `backup/v1-with-classroom` i oznaka `v1.0-with-classroom`.
- **Pristupačnost i PWA:**
  - Tastaturni `:focus-visible`, `prefers-reduced-motion`, Tamna i Svetla tema, Open Graph deljenje, SVG favicon i `manifest.webmanifest`.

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
