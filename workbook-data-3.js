(function(){
const R=window.MatematikONWorkbookHelpers?.register;
if(!R)return;

R({
  'osnovni-geometrijski-pojmovi':{
    summary:'Tačka, prava i ravan su osnovni pojmovi geometrije pomoću kojih definišemo polupravu, duž i kolinearne tačke.',
    goals:['Da pravilno crtaš i označavaš tačku, pravu, polupravu i duž','Da razlikuješ kolinearne i nekolinearne tačke','Da rešiš kombinatorne zadatke o broju pravih i duži određenih tačkama'],
    keyIdea:'Kroz dve različite tačke prolazi tačno jedna prava; duž ima dve krajnje tačke, a poluprava jednu početnu tačku.',
    formula:'Kroz n tačaka na jednoj pravoj dobija se n · (n − 1) : 2 različitih duži',
    keyFacts:['Tačke označavamo velikim štampanim slovima (A, B, M), a prave malim pisanim/kurzivnim (p, q, a).','Tačke koje leže na istoj pravoj nazivaju se kolinearne tačke.','Poluprava [AB) i poluprava [BA) NISU iste — imaju različite početne tačke i suprotne smerove!'],
    strategy:['Za svaki geometrijski zadatak prvo nacrtaj urednu skicu u svesci lenjirom!','Proveri da li su tačke kolinearne (na jednoj pravoj) ili nekolinearne (nijedne tri na istoj pravoj).','Pažljivo piši oznake pripadnosti: A ∈ p (tačka pripada pravoj), A ∉ p (ne pripada).'],
    pitfall:'Učenici često mešaju polupravu [AB) i polupravu [BA) — poluprava uvek počinje od PRVOG napisanog slova!',
    remember:'Dve različite tačke određuju tačno jednu pravu i jednu duž, ali dve različite poluprave.',
    examples:[
      {
        title:'Broj duži i polupravih na jednoj pravoj',
        statement:'Na pravoj p označene su redom četiri različite tačke A, B, C i D. Koliko različitih duži i koliko različitih polupravih one određuju na pravoj p?',
        steps:['Duži (svaki par tačaka): AB, AC, AD, BC, BD, CD — ukupno 4 · 3 : 2 = 6 duži.','Iz svake od 4 tačke polaze po 2 suprotne poluprave (nalevo i nadesno): 4 · 2 = 8 polupravih.'],
        answer:'6 različitih duži i 8 polupravih.'
      },
      {
        title:'Broj pravih kroz nekolinearne tačke',
        statement:'U ravni je dato 5 tačaka tako da nijedne tri ne leže na istoj pravoj. Nacrtaj ih u svesci i odredi koliko različitih pravih prolazi kroz parove ovih tačaka.',
        steps:['Iz svake od 5 tačaka povlačimo prave ka preostale 4 tačke, ali je svaka prava brojena dvaput (AB je isto što i BA).','Ukupno pravih: 5 · 4 : 2 = 10 pravih.'],
        answer:'10 različitih pravih.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj u svesci pravu p, označi tačke A, B ∈ p i tačku C ∉ p. Zatim nacrtaj duž <span class="segment-symbol">AC</span> i polupravu [CB).',hint:'Prava se nastavlja u oba smera, duž se završava u A i C, a poluprava počinje u C i ide kroz B.',steps:['Nacrtaj pravu p lenjirom, stavi A i B na nju, C van nje.','Spoji A i C za duž; povuci od C kroz B i produži iza B za polupravu.'],answer:'Crtež sadrži pravu p sa A, B ∈ p, tačku C ∉ p, duž AC i polupravu [CB).'},
      {level:'basic',prompt:'Na pravoj a nalaze se tri tačke M, N i P. Napiši sve duži koje one određuju.',hint:'Uzmi sve parove od tri slova.',steps:['Svake dve različite tačke na pravoj određuju jednu duž (redosled slova u nazivu duži nije bitan: MN = NM).','Svi različiti parovi tačaka su: MN, MP i NP — ukupno 3 duži.'],answer:'MN, MP i NP (3 duži).'},
      {level:'medium',prompt:'Na pravoj q dato je 6 različitih tačaka. Koliko različitih duži i koliko polupravih one određuju?',hint:'Za duži koristi n · (n − 1) : 2, a za poluprave 2 · n.',steps:['Duži: 6 · 5 : 2 = 15.','Poluprave: 6 · 2 = 12.'],answer:'15 duži i 12 polupravih.'},
      {level:'medium',prompt:'U ravni su date 4 tačke A, B, C, D. Nacrtaj u svesci sve moguće slučajeve za broj pravih koje one određuju (ako su sve 4 kolinearne; ako su tačno 3 kolinearne; ako nijedne 3 nisu kolinearne).',hint:'Proveri sva tri položaja tačaka na skicama.',steps:['Sve 4 na jednoj pravoj → 1 prava.','Tačno 3 na jednoj pravoj, 4. van nje → 1 + 3 = 4 prave.','Nijedne 3 kolinearne → 4 · 3 : 2 = 6 pravih.'],answer:'1, 4 ili 6 pravih.'},
      {level:'advanced',prompt:'Na jednoj pravoj označeno je nekoliko tačaka i one ukupno određuju 21 različitu duž. Koliko tačaka je označeno na toj pravoj?',hint:'Tražimo prirodan broj n za koji je n · (n − 1) : 2 = 21, tj. n · (n − 1) = 42.',steps:['n · (n − 1) = 21 · 2 = 42.','Tražimo dva uzastopna broja čiji je proizvod 42: 7 · 6 = 42 ⇒ n = 7.'],answer:'7 tačaka.'},
      {level:'advanced',prompt:'Koliko je najviše presečnih tačaka moguće dobiti kada u ravni nacrtamo 5 različitih pravih?',hint:'Najviše preseka dobijamo kada se svake dve prave seku, a nijedne tri ne prolaze kroz istu tačku: n · (n − 1) : 2.',steps:['Najveći broj presečnih tačaka dobijamo kada nijedne dve prave nisu paralelne i nijedne tri ne prolaze kroz istu tačku.','Svaki par od 5 pravih daje po 1 presečnu tačku: (5 · 4) : 2 = 10 presečnih tačaka.'],answer:'Najviše 10 presečnih tačaka.'}
    ]
  },

  'polozaj-pravih':{
    summary:'Dve prave u istoj ravni mogu biti paralelne (nemaju zajedničkih tačaka), mogu se seći (1 zajednička tačka, posebno normalne pod 90°) ili se poklapaju.',
    goals:['Da konstruišeš paralelne i normalne prave pomoću dva trougla/lenjira u svesci','Da primenjuješ osobine paralelnosti i normalnosti (tranzitivnost)','Da odrediš rastojanje tačke od prave kao dužinu normale'],
    keyIdea:'Paralelne prave u ravni nikada se ne seku (p ∥ q); normalne prave se seku pod pravim uglom od 90° (p ⊥ q).',
    formula:'a ∥ b  i  b ∥ c  ⇒  a ∥ c   |   a ⊥ c  i  b ⊥ c  ⇒  a ∥ b   (u istoj ravni)',
    keyFacts:['Kroz tačku van prave prolazi TAČNO JEDNA prava paralelna datoj pravoj (Peti Euklidov postulat).','Kroz svaku tačku ravni prolazi TAČNO JEDNA prava normalna na datu pravu.','Rastojanje tačke A od prave p jeste dužina normale od A do p (najkraća duž od A do prave p).'],
    strategy:['Za crtanje paralelnih pravih postavi jedan trougao uz pravu, nasloni lenjir uz drugu ivicu i klizi trouglom do tačke.','Za normalu postavi katetu pravouglog trougla tačno uz pravu i klizi dok druga kateta ne dodirne tačku.','U zadacima sa više pravih uvek nacrtaj čistu skicu u svesci!'],
    pitfall:'U prostoru postoje i MIMOILAZNE prave (niti se seku niti su paralelne), ali u JEDNOJ RAVNI svake dve prave koje se ne seku jesu paralelne!',
    remember:'Dve prave u ravni normalne na istu treću pravu uvek su međusobno paralelne!',
    examples:[
      {
        title:'Zaključivanje o odnosima četiri prave u ravni',
        statement:'U istoj ravni važi: p ∥ q, r ⊥ p i s ⊥ q. Odredi međusobne položaje pravih: a) r i q;  b) r i s.',
        steps:['Pošto je p ∥ q i r ⊥ p, prava r je normalna i na paralelnu pravu q ⇒ r ⊥ q.','Sada imamo r ⊥ q i s ⊥ q — dve različite prave normalne na istu pravu q su paralelne (ili se poklapaju): r ∥ s.'],
        answer:'a) r ⊥ q;  b) r ∥ s (ili se poklapaju).'
      },
      {
        title:'Najkraće rastojanje do prave',
        statement:'Iz tačke M van prave p povučene su normala MN (N ∈ p) i kosa duž MK (K ∈ p). Ako je |MN| = 5 cm, može li dužina |MK| biti 4 cm? Obrazloži.',
        steps:['Normala MN je najkraća duž koja spaja tačku M sa bilo kojom tačkom prave p.','Svaka kosa duž MK mora biti strogo duža od normale MN, tj. |MK| > 5 cm.','Zato |MK| ne može biti 4 cm.'],
        answer:'Ne može, jer je normala (5 cm) najkraće rastojanje od M do prave p.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj u svesci pravu a i tačku M ∉ a. Pomoću trougla i lenjira konstruiši kroz M pravu b ∥ a i pravu c ⊥ a.',hint:'Za paralelu klizi trouglom uz lenjir; za normalu koristi prav ugao trougla.',steps:['Nacrtaj pravu a i tačku M izvan nje.','Kroz M povuci b ∥ a (nema preseka sa a) i c ⊥ a (obeleži prav ugao kvadratićem sa tačkom).'],answer:'Konstrukcija u svesci: b ∥ a, c ⊥ a i b ⊥ c.'},
      {level:'basic',prompt:'U ravni su prave a ∥ b i b ∥ c. Kakav je međusobni položaj pravih a i c?',hint:'Primeni svojstvo tranzitivnosti paralelnosti.',steps:['Primenjujemo svojstvo tranzitivnosti paralelnosti pravih u ravni.','Pošto su obe prave a i c paralelne istoj pravoj b, onda su i one međusobno paralelne: a ∥ c.'],answer:'a ∥ c (paralelne su).'},
      {level:'medium',prompt:'U ravni su nacrtane dve paralelne prave p i q na rastojanju 4 cm. Tačka A je između njih na rastojanju 1,5 cm od prave p. Koliko je rastojanje tačke A od prave q?',hint:'Normala kroz A seče obe prave pod pravim uglom, pa se rastojanja sabiraju do 4 cm.',steps:['Pošto se tačka A nalazi između paralelnih pravih p i q, zbir njenih rastojanja do p i q jednak je rastojanju između pravih: d(A, p) + d(A, q) = 4 cm.','Zato je d(A, q) = 4 cm − 1,5 cm = 2,5 cm.'],answer:'2,5 cm.'},
      {level:'medium',prompt:'Prave p i q su paralelne na rastojanju 5 cm, a tačka B se nalazi sa spoljašnje strane prave q na rastojanju 3 cm od nje. Koliko je rastojanje tačke B od prave p?',hint:'Nacrtaj skicu: prava q je između p i tačke B!',steps:['Tačka B je sa spoljašnje strane prave q, pa normala iz B ka pravoj p prolazi kroz q i sabiramo rastojanja.','Dobijamo: d(B, p) = d(p, q) + d(B, q) = 5 cm + 3 cm = 8 cm.'],answer:'8 cm.'},
      {level:'advanced',prompt:'Na koliko delova ravan dele: a) 3 međusobno paralelne prave;  b) 3 prave koje se seku u jednoj tački;  c) 3 prave od kojih se svake dve seku, ali ne u istoj tački?',hint:'Nacrtaj sve tri skice u svesci i numeriši dobijene oblasti.',steps:['a) 3 paralelne prave dele ravan na 4 trake/dela.','b) 3 prave kroz jednu tačku dele ravan na 6 delova.','c) 3 prave koje grade trougao u sredini dele ravan na 7 delova!'],answer:'a) 4 dela;  b) 6 delova;  c) 7 delova.'},
      {level:'advanced',prompt:'U ravni su date prave a, b, c, d tako da je a ⊥ b, b ⊥ c i c ⊥ d. U kakvom su međusobnom položaju prave a i d?',hint:'Prati korak po korak: iz a ⊥ b i b ⊥ c sledi a ∥ c!',steps:['Iz a ⊥ b i b ⊥ c sledi a ∥ c.','Pošto je c ⊥ d, a a ∥ c, prava d je normalna i na a ⇒ a ⊥ d!'],answer:'a ⊥ d (normalne su).'}
    ]
  },

  'duz-i-duzina':{
    summary:'Duž je geometrijska figura (skup tačaka), a dužina duži je nenegativan broj sa jedinicom mere (mm, cm, dm, m).',
    goals:['Da pretvaraš jedinice dužine (mm, cm, dm, m, km) bez greške','Da primenjuješ aditivnost dužine duži kada je tačka između krajeva','Da rešiš zadatke sa više tačaka na pravoj (dva moguća rasporeda!)'],
    keyIdea:'Ako je tačka M između A i B, važi |AB| = |AM| + |MB|; ako ne znamo redosled tačaka na pravoj, moramo ispitati OBA slučaja!',
    formula:'1 km = 1 000 m  |  1 m = 10 dm = 100 cm = 1 000 mm  |  |AB| = |AM| + |MB|',
    keyFacts:['Duž označavamo sa <span class="segment-symbol">AB</span>, a njenu dužinu sa |AB| ili d(A, B).','Podudarne duži imaju jednake dužine.','U složenijim zadacima tačka C na pravoj AB može biti i IZMEĐU A i B, i IZVAN duži AB!'],
    strategy:['Pre sabiranja ili oduzimanja uvek pretvori sve dužine u ISTU jedinicu mere!','Nacrtaj skicu i označi redosled tačaka na pravoj.','Kada redosled tačaka nije zadat, nacrtaj i izračunaj oba moguća slučaja!'],
    pitfall:'Najčešća greška je sabiranje različitih jedinica bez pretvaranja (npr. 3 dm + 4 cm = 7 cm je pogrešno; tačno je 30 cm + 4 cm = 34 cm!).',
    remember:'Uvek izjednači jedinice mere, a ako redosled tačaka na pravoj nije zadat — proveri oba slučaja!',
    examples:[
      {
        title:'Pretvaranje jedinica i računanje dužine',
        statement:'Tačka M je između A i B. Ako je |AM| = 2 dm 4 cm, a |MB| = 135 mm, odredi |AB| u centimetrima.',
        steps:['Pretvorimo sve u centimetre: |AM| = 20 cm + 4 cm = 24 cm; |MB| = 135 mm = 13,5 cm.','|AB| = 24 cm + 13,5 cm = 37,5 cm.'],
        answer:'|AB| = 37,5 cm (tj. 3 dm 7 cm 5 mm).'
      },
      {
        title:'Dva moguća slučaja na istoj pravoj',
        statement:'Na pravoj p leže tačke A, B i C tako da je |AB| = 11 cm i |BC| = 4 cm. Kolika može biti dužina duži <span class="segment-symbol">AC</span>?',
        steps:['Slučaj 1 (redosled A–B–C, tačka C je sa druge strane B): |AC| = |AB| + |BC| = 11 + 4 = 15 cm.','Slučaj 2 (redosled A–C–B, tačka C je između A i B): |AC| = |AB| − |BC| = 11 − 4 = 7 cm.'],
        answer:'|AC| može biti 15 cm ili 7 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izrazi u centimetrima: a) 4 dm 7 cm;  b) 2 m 15 cm;  c) 86 mm.',hint:'1 dm = 10 cm; 1 m = 100 cm; 10 mm = 1 cm.',steps:['Koristimo odnose mernih jedinica: 1 m = 100 cm,  1 dm = 10 cm,  1 cm = 10 mm (tj. 1 mm = 0,1 cm).','a) 4 · 10 + 7 = 47 cm;  b) 2 · 100 + 15 = 215 cm;  c) 86 : 10 = 8,6 cm.'],answer:'a) 47 cm;  b) 215 cm;  c) 8,6 cm.'},
      {level:'basic',prompt:'Tačke A, M, B leže tim redom na pravoj. Ako je |AB| = 17 cm i |AM| = 6,5 cm, odredi |MB|.',hint:'|MB| = |AB| − |AM|.',steps:['Pošto tačke leže redom A − M − B na pravoj, važi |AM| + |MB| = |AB|.','Izračunamo: |MB| = |AB| − |AM| = 17 − 6,5 = 10,5 cm.'],answer:'10,5 cm.'},
      {level:'medium',prompt:'Na pravoj su tim redom tačke A, B, C, D. Poznato je |AD| = 24 cm, |AC| = 15 cm i |BD| = 17 cm. Izračunaj |BC|!',hint:'Iz |AD| i |AC| nađi |CD|, pa zatim oduzmi |CD| od |BD| (ili koristi |AC| + |BD| − |AD|)!',steps:['|CD| = |AD| − |AC| = 24 − 15 = 9 cm.','|BC| = |BD| − |CD| = 17 − 9 = 8 cm.'],answer:'|BC| = 8 cm.'},
      {level:'medium',prompt:'Tačka M je središte duži <span class="segment-symbol">AB</span>, a tačka N je središte duži <span class="segment-symbol">MB</span>. Ako je |NB| = 3,5 cm, odredi |AB| i |AN|.',hint:'|MB| = 2 · |NB|, a |AB| = 2 · |MB|.',steps:['|MB| = 2 · 3,5 = 7 cm ⇒ |AB| = 2 · 7 = 14 cm.','|AN| = |AB| − |NB| = 14 − 3,5 = 10,5 cm.'],answer:'|AB| = 14 cm, |AN| = 10,5 cm.'},
      {level:'advanced',prompt:'Duž <span class="segment-symbol">AB</span> dugačka je 28 cm. Tačka C deli ovu duž na dva dela čiji je odnos 3 : 4 (tj. |AC| je 3 dela, a |CB| je 4 jednaka dela). Odredi |AC| i |CB|.',hint:'Ukupno ima 3 + 4 = 7 jednakih delova.',steps:['Jedan deo: 28 : 7 = 4 cm.','|AC| = 3 · 4 = 12 cm;  |CB| = 4 · 4 = 16 cm.'],answer:'|AC| = 12 cm, |CB| = 16 cm.'},
      {level:'advanced',prompt:'Na pravoj p redom leže tačke A, B, C, pri čemu je M središte duži <span class="segment-symbol">AB</span>, a N središte duži <span class="segment-symbol">BC</span>. Ako je |AC| = 22 cm, odredi dužinu duži <span class="segment-symbol">MN</span>.',hint:'|MN| = |MB| + |BN| = |AB|/2 + |BC|/2 = (|AB| + |BC|)/2!',steps:['Pošto je M središte duži AB, važi |MB| = |AB| : 2; pošto je N središte duži BC, važi |BN| = |BC| : 2.','Sabiranjem dobijamo: |MN| = |MB| + |BN| = (|AB| + |BC|) : 2 = |AC| : 2 = 22 : 2 = 11 cm (bez obzira gde je tačka B između A i C!).'],answer:'|MN| = 11 cm.'}
    ]
  },

  'kruznica-i-krug':{
    summary:'Kružnica k(O, r) je linija svih tačaka jednako udaljenih od centra O za poluprečnik r, dok krug obuhvata kružnicu i njenu unutrašnjost.',
    goals:['Da razlikuješ pojmove kružnica, krug, poluprečnik, prečnik, tetiva i kružni luk','Da odrediš položaj tačke u odnosu na krug poređenjem |OA| i r','Da rešavaš zadatke sa dve kružnice i rastojanjem njihovih centara'],
    keyIdea:'Tačka A je unutar kruga ako je |OA| < r, na kružnici ako je |OA| = r, a izvan kruga ako je |OA| > r.',
    formula:'d = 2 · r   |   r = d : 2   |   Najduža tetiva kružnice je njen prečnik d',
    keyFacts:['Svi poluprečnici iste kružnice su međusobno jednaki.','Prečnik je tetiva koja prolazi kroz centar O i deli kružnicu na dve polukružnice.','Dve kružnice sa istim centrom a različitim poluprečnicima nazivaju se koncentrične kružnice.'],
    strategy:['Uvek prvo napiši koliki je poluprečnik r (ako je zadat prečnik d, podeli sa 2!).','Za položaj tačke uporedi njeno rastojanje od centra sa r.','Kod zadataka sa dve kružnice nacrtaj njihove centre O₁ i O₂ i poluprečnike r₁ i r₂.'],
    pitfall:'Česta greška je zamena poluprečnika r i prečnika d (npr. za prečnik 10 cm i |OA| = 6 cm učenik kaže da je A unutra, a zapravo je r = 5 cm pa je 6 > 5 → A je IZVAN kruga!).',
    remember:'Kružnica je samo obod (linija), krug je obod + unutrašnjost; uvek poredi |OA| sa POLUPREČNIKOM r!',
    examples:[
      {
        title:'Položaj tačaka kada je dat prečnik',
        statement:'Krug ima prečnik d = 12 cm. Odredi položaj tačaka A, B i C ako je |OA| = 4,5 cm, |OB| = 6 cm i |OC| = 8 cm.',
        steps:['Prvo izračunamo poluprečnik: r = d : 2 = 12 : 2 = 6 cm.','|OA| = 4,5 cm < 6 cm ⇒ A je u unutrašnjosti kruga.','|OB| = 6 cm = r ⇒ B pripada kružnici (i krugu).','|OC| = 8 cm > 6 cm ⇒ C je izvan kruga.'],
        answer:'A je unutar kruga, B na kružnici, C izvan kruga.'
      },
      {
        title:'Koncentrične kružnice (kružni prsten)',
        statement:'Dve koncentrične kružnice sa centrom O imaju poluprečnike r₁ = 3,5 cm i r₂ = 6 cm. Kolika je širina kružnog prstena između njih i koliki je prečnik veće kružnice?',
        steps:['Širina prstena jednaka je razlici poluprečnika: r₂ − r₁ = 6 − 3,5 = 2,5 cm.','Prečnik veće kružnice: d₂ = 2 · 6 = 12 cm.'],
        answer:'Širina prstena je 2,5 cm; prečnik veće kružnice je 12 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj šestarom u svesci kružnicu k(O, 3 cm). Nacrtaj i označi jedan poluprečnik OA, jedan prečnik BC i jednu tetivu DE koja ne prolazi kroz O.',hint:'Otvori šestar tačno na 3 cm na lenjiru.',steps:['Obeleži centar O, otvori šestar na tačno 3 cm i opiši kružnicu k(O, 3 cm).','Povuci poluprečnik OA (od centra do kružnice), prečnik BC (kroz centar O) i tetivu DE čije su obe krajnje tačke na kružnici, ali ne prolazi kroz O.'],answer:'Crtež sadrži k(O, 3 cm), |OA| = 3 cm, |BC| = 6 cm i |DE| < 6 cm.'},
      {level:'basic',prompt:'Izračunaj prečnik ako je r = 4,5 cm, i poluprečnik ako je d = 17 cm.',hint:'d = 2 · r; r = d : 2.',steps:['Koristimo vezu između prečnika i poluprečnika: d = 2 · r i r = d : 2.','Za r = 4,5 cm: d = 2 · 4,5 = 9 cm;  za d = 17 cm: r = 17 : 2 = 8,5 cm.'],answer:'d = 9 cm;  r = 8,5 cm.'},
      {level:'medium',prompt:'Krug ima prečnik 14 cm. Da li kružnica može imati tetivu dužine: a) 12 cm;  b) 14 cm;  c) 15 cm? Obrazloži.',hint:'Najduža moguća tetiva je prečnik (14 cm).',steps:['a) Može (12 < 14).','b) Može (to je prečnik).','c) Ne može, nijedna tetiva ne može biti duža od prečnika!'],answer:'a) Da;  b) Da (prečnik);  c) Ne.'},
      {level:'medium',prompt:'Dve kružnice k₁(O₁, 4 cm) i k₂(O₂, 3 cm) dodiruju se spolja. Koliko je rastojanje između njihovih centara |O₁O₂|? A koliko bi bilo ako se dodiruju iznutra?',hint:'Za spoljašnji dodir sabiraj poluprečnike, za unutrašnji oduzmi.',steps:['Spoljašnji dodir: |O₁O₂| = 4 + 3 = 7 cm.','Unutrašnji dodir: |O₁O₂| = 4 − 3 = 1 cm.'],answer:'Spolja: 7 cm; iznutra: 1 cm.'},
      {level:'advanced',prompt:'Nacrtaj dve tačke A i B na rastojanju 5 cm. Oboji u svesci deo ravni koji čine tačke koje su od A udaljene najviše 4 cm, a od B takođe najviše 4 cm.',hint:'To je presek dva kruga K(A, 4 cm) ∩ K(B, 4 cm).',steps:['Nacrtaj krug K(A, 4 cm) i krug K(B, 4 cm).','Pošto je 5 < 4 + 4, krugovi se seku — njihov zajednički presek („sočivo“) jeste traženi skup tačaka.'],answer:'Presek krugova K(A, 4 cm) ∩ K(B, 4 cm).'},
      {level:'advanced',prompt:'Trougao OAB ima teme u centru kružnice k(O, 5 cm), a tačke A i B leže na toj kružnici. Ako je obim trougla OAB jednak 17 cm, kolika je dužina tetive <span class="segment-symbol">AB</span>?',hint:'Stranice OA i OB su poluprečnici kružnice, pa obe iznose po 5 cm!',steps:['|OA| = |OB| = 5 cm.','|AB| = 17 − (5 + 5) = 7 cm.'],answer:'|AB| = 7 cm.'}
    ]
  },

  'prenos-racunanje-duzi':{
    summary:'Šestarom i lenjirom bez podeoka prenosimo duži na polupravu i konstruišemo zbir a + b, razliku a − b i umnožak n · a.',
    goals:['Da preneseš datu duž šestarom na polupravu','Da konstruišeš zbir a + b, razliku a − b i 2a + b','Da proveriš geometrijsku konstrukciju računskim putem'],
    keyIdea:'Šestar služi za precizno prenošenje dužine: za zbir nadovezujemo u ISTOM smeru, za razliku vraćamo u SUPROTNOM smeru!',
    formula:'a + b  (nadoveži u istom smeru)   |   a − b  (odmeri unazad, za a > b)',
    keyFacts:['Prava geometrijska konstrukcija koristi samo lenjir (za crtanje pravih) i šestar (za prenošenje dužina).','Za konstrukciju 3a − b prvo tri puta nadovežemo a, pa od krajnje tačke vratimo b unazad.','Konstruisane duži uvek jasno označi krajnjim tačkama i podebljaj konačnu traženu duž!'],
    strategy:['Nacrtaj dugačku polupravu [Ox) u svesci.','Prenesi prvu duž od početne tačke O do tačke A.','Za sabiranje (+ b) ubodi šestar u A i preseci polupravu DALJE od O; za oduzimanje (− b) preseci BLIŽE tački O.','Zapiši kratak opis konstrukcije i računsku proveru!'],
    pitfall:'Kod oduzimanja a − b učenici ponekad ubodu šestar u O umesto u kraj A (i to radi, onda je tražena duž između dva preseka B i A, ali je važno jasno obeležiti koja je tačno rezultujuća duž!).',
    remember:'Šestar prenosi dužinu — udesno za sabiranje (+), ulevo (unazad) za oduzimanje (−).',
    examples:[
      {
        title:'Konstrukcija duži 2a − b',
        statement:'Date su duži a = 4 cm i b = 2,5 cm. Konstruiši šestarom i lenjirom duž c = 2a − b i proveri njenu dužinu.',
        steps:['Nacrtaj polupravu [Ox).','Od tačke O prenesi šestarom duž a do tačke A, pa od A još jednom a do tačke B (|OB| = 2a = 8 cm).','Ubodi šestar otvora b = 2,5 cm u tačku B i preseci duž OB unazad ka O u tački C.','Duž OC je tražena duž c = 2a − b; provera: 2 · 4 − 2,5 = 5,5 cm.'],
        answer:'Konstruisana duž OC ima dužinu 5,5 cm.'
      },
      {
        title:'Određivanje nepoznatih duži iz zbira i razlike',
        statement:'Zbir dve duži je a + b = 19 cm, a njihova razlika je a − b = 5 cm. Izračunaj dužine duži a i b.',
        steps:['Ako od zbira 19 cm oduzmemo razliku 5 cm, dobijamo dve kraće duži: 2 · b = 14 cm ⇒ b = 7 cm.','Duža duž je a = 7 + 5 = 12 cm.','Provera: 12 + 7 = 19 cm i 12 − 7 = 5 cm.'],
        answer:'a = 12 cm, b = 7 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj duži a = 3 cm i b = 4,5 cm. Konstruiši u svesci šestarom duži a + b i b − a.',hint:'Koristi polupravu [Ox) i izmeri rezultat za proveru.',steps:['Na pravoj prenesi šestarom duž a = 3 cm, pa u produžetku duž b = 4,5 cm za zbir a + b = 7,5 cm.','Za razliku b − a na drugoj pravoj prenesi b = 4,5 cm, a zatim od njenog kraja unazad prenesi a = 3 cm → ostaje 1,5 cm.'],answer:'|a + b| = 7,5 cm;  |b − a| = 1,5 cm.'},
      {level:'basic',prompt:'Ako je a = 3,2 cm, kolika je dužina duži 3 · a?',hint:'Nadoveži duž a tri puta uzastopno.',steps:['Duž 3 · a dobijamo trostrukim prenošenjem duži a šestarom u produžetku na istoj pravoj.','Njena dužina iznosi: 3 · 3,2 = 9,6 cm.'],answer:'9,6 cm.'},
      {level:'medium',prompt:'Date su duži a = 5 cm, b = 3 cm i c = 2,5 cm. Konstruiši duž x = a + 2b − c i izračunaj njenu dužinu.',hint:'Prvo prenesi a, dodaj dvaput b, pa vrati c unazad.',steps:['Šestarom na pravoj redom nadoveži a = 5 cm, zatim dva puta b = 3 cm (do 11 cm), pa unazad vrati c = 2,5 cm.','Računska provera: x = 5 + 2 · 3 − 2,5 = 11 − 2,5 = 8,5 cm.'],answer:'x = 8,5 cm.'},
      {level:'medium',prompt:'Duž a je tri puta duža od duži b, a njihov zbir iznosi 24 cm. Izračunaj dužine a i b, pa ih nacrtaj u svesci.',hint:'Zbir čini 3 + 1 = 4 jednake duži b.',steps:['Zapišemo a = 3 · b i uvrstimo u zbir a + b = 24 cm ⇒ 3 · b + b = 4 · b = 24 cm.','Dobijamo b = 24 : 4 = 6 cm i a = 3 · 6 = 18 cm (provera: 18 + 6 = 24 cm).'],answer:'a = 18 cm, b = 6 cm.'},
      {level:'advanced',prompt:'Zbir dve duži je 25 cm, a njihova razlika je 7 cm. Izračunaj dužine obe duži.',hint:'2 · b = 25 − 7 = 18 cm.',steps:['b = 18 : 2 = 9 cm;  a = 9 + 7 = 16 cm.','Provera: 16 + 9 = 25 i 16 − 9 = 7.'],answer:'a = 16 cm, b = 9 cm.'},
      {level:'advanced',prompt:'Date su tri duži a, b, c tako da je a + b = 14 cm, b + c = 18 cm i a + c = 16 cm. Izračunaj zbir a + b + c i svaku duž posebno!',hint:'Saberi sve tri jednakosti: dobijaš 2 · (a + b + c)!',steps:['2 · (a + b + c) = 14 + 18 + 16 = 48 ⇒ a + b + c = 24 cm.','c = 24 − 14 = 10 cm;  a = 24 − 18 = 6 cm;  b = 24 − 16 = 8 cm.'],answer:'a = 6 cm, b = 8 cm, c = 10 cm.'}
    ]
  },

  'centralna-simetrija':{
    summary:'Centralna simetrija preslikava svaku tačku A u tačku A′ tako da je centar simetrije O tačno na sredini duži AA′.',
    goals:['Da konstruišeš centralnosimetričnu sliku tačke, duži i trougla','Da prepoznaš centralnosimetrične figure (krug, kvadrat, pravougaonik, paralelogram)','Da primenjuješ osobinu da centralna simetrija čuva dužine i uglove'],
    keyIdea:'Za svaku tačku A povuci polupravu [AO), produži je preko O i šestarom prenesi |OA′| = |OA|!',
    formula:'O je središte duži AA′  ⇒  |AO| = |OA′|  i  |AA′| = 2 · |AO|',
    keyFacts:['Jedina tačka koja se preslikava u samu sebe jeste sam centar simetrije O.','Centralna simetrija je podudarno preslikavanje (slika duži je jednaka i paralelna originalu!).','Trougao NIJE centralnosimetrična figura, ali paralelogram, pravougaonik, kvadrat i krug JESU!'],
    strategy:['Za sliku figure dovoljno je preslikati sva njena TEMENA kroz centar O, pa ih spojiti istim redom.','Za svako teme A: lenjirom povuci pravu AO, ubodi šestar u O, uzmi otvor OA i preseci suprotni krak za A′.','Proveri na kraju da je dobijena figura iste veličine, samo zarotirana za 180° oko O.'],
    pitfall:'Učenici često pomešaju osnu i centralnu simetriju: kod centralne simetrije figure se preslikavaju KROZ TAČKU O (kao rotacija za 180°), ne preko prave!',
    remember:'Centar simetrije O uvek je središte svake duži koja spaja original A i njegovu sliku A′.',
    examples:[
      {
        title:'Konstrukcija slike trougla pri centralnoj simetriji',
        statement:'Nacrtaj trougao ABC i tačku O izvan njega. Konstruiši centralnosimetričnu sliku A′B′C′ i objasni kakav je odnos stranica <span class="segment-symbol">AB</span> i <span class="segment-symbol">A′B′</span>.',
        steps:['Kroz A i O povuci pravu i prenesi |OA′| = |OA|.','Isto ponovi za B → B′ i C → C′.','Spoji A′B′C′: stranice su jednake i paralelne (|A′B′| = |AB| i A′B′ ∥ AB).'],
        answer:'Trougao A′B′C′ je podudaran trouglu ABC sa paralelnim odgovarajućim stranicama.'
      },
      {
        title:'Rastojanje između tačke i njene slike',
        statement:'Tačke A′ i B′ su centralnosimetrične slike tačaka A i B u odnosu na centar O. Ako je |AO| = 4,5 cm i |AB| = 7 cm, odredi |AA′| i |A′B′|.',
        steps:['|AA′| = 2 · |AO| = 2 · 4,5 = 9 cm.','Centralna simetrija čuva dužine duži, pa je |A′B′| = |AB| = 7 cm.'],
        answer:'|AA′| = 9 cm, |A′B′| = 7 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj duž <span class="segment-symbol">AB</span> = 4 cm i tačku O izvan nje. Konstruiši njenu sliku <span class="segment-symbol">A′B′</span> pri centralnoj simetriji sa centrom O.',hint:'Preslikaj krajeve A i B kroz O, pa spoji A′ i B′.',steps:['Iz tačaka A i B povuci poluprave [AO) i [BO) kroz centar simetrije O.','Šestarom sa druge strane tačke O prenesi |OA′| = |OA| i |OB′| = |OB|, pa spoji tačke A′ i B′ (duž A′B′ ima 4 cm i paralelna je sa AB).'],answer:'Konstruisana duž A′B′ ima 4 cm i A′B′ ∥ AB.'},
      {level:'basic',prompt:'Koji od sledećih likova imaju centar simetrije: kvadrat, jednakostranični trougao, pravougaonik, krug, duž?',hint:'Zamisli okretanje figure za 180° oko njenog centra — poklapa li se sa sobom?',steps:['Imaju centar simetrije: kvadrat, pravougaonik, krug, duž.','Jednakostranični trougao NEMA centar simetrije!'],answer:'Kvadrat, pravougaonik, krug i duž (trougao nema).'},
      {level:'medium',prompt:'Tačka A′ je slika tačke A pri centralnoj simetriji sa centrom O. Ako je |AA′| = 13 cm, kolika su rastojanja |AO| i |OA′|?',hint:'O je središte duži AA′.',steps:['Centar simetrije O je središte duži AA′, pa važi |AO| = |OA′| = |AA′| : 2.','Zamenimo |AA′| = 13 cm: |AO| = |OA′| = 13 : 2 = 6,5 cm.'],answer:'6,5 cm.'},
      {level:'medium',prompt:'Gde se nalazi centar simetrije pravougaonika ABCD i kako ga najlakše pronalaziš lenjirom u svesci?',hint:'Povuci obe dijagonale pravougaonika!',steps:['Centralna simetrija preslikava svako teme pravougaonika u njemu naspramno teme (A ↔ C, B ↔ D).','Zato lenjirom povučemo dijagonale AC i BD — njihova presečna tačka O je centar simetrije pravougaonika.'],answer:'U preseku dijagonala AC i BD.'},
      {level:'advanced',prompt:'Nacrtaj trougao ABC u svesci i konstruiši njegovu centralnosimetričnu sliku kada je centar simetrije O upravo SREDIŠTE stranice BC. Koju četvorougaonu figuru zajedno čine trouglovi ABC i A′B′C′?',hint:'Pri centralnoj simetriji oko središta BC, tačka B ide u C, a C u B!',steps:['Slike su: B′ = C, C′ = B, a A′ leži sa druge strane O tako da je |OA′| = |OA|.','Četvorougao ABA′C ima dijagonale koje se polove, pa je PARALELOGRAM!'],answer:'Paralelogram ABA′C.'},
      {level:'advanced',prompt:'Ako je četvorougao ABA′B′ nastao preslikavanjem duži AB oko tačke O van nje, a obim trougla OAB je 18 cm, dok je |OA| = 5 cm i |OB| = 6 cm, koliki je obim četvorouglа ABA′B′ ako je |AB′| = 8 cm?',hint:'Koristi podudarnost naspramnih stranica: |A′B′| = |AB| i |BA′| = |AB′|.',steps:['|AB| = 18 − (5 + 6) = 7 cm ⇒ |A′B′| = 7 cm.','|BA′| = |AB′| = 8 cm.','Obim četvorougla: 2 · (7 + 8) = 30 cm.'],answer:'30 cm.'}
    ]
  },

  vektori:{
    summary:'Vektor je usmerena duž određena sa tri elementa: pravcem, smerom i dužinom (intenzitetom).',
    goals:['Da razlikuješ pravac, smer i intenzitet vektora','Da prepoznaš jednake i suprotne vektore na mreži i u figurama','Da crtaš jednake i suprotne vektore u svesci na kvadratnoj mreži'],
    keyIdea:'Dva vektora su jednaka ako imaju isti pravac (leže na istoj ili paralelnim pravama), isti smer i jednaku dužinu.',
    formula:'<span class="vector-symbol">AB</span> = <span class="vector-symbol">CD</span>  ⇔  isti pravac, isti smer i |AB| = |CD|',
    keyFacts:['Pravac je određen pravom na kojoj vektor leži (i svim njoj paralelnim pravama).','Na jednom pravcu postoje tačno DVA suprotna smera (npr. od A ka B i od B ka A).','Vektori <span class="vector-symbol">AB</span> i <span class="vector-symbol">BA</span> su suprotni vektori (isti pravac i dužina, suprotan smer).'],
    strategy:['Na kvadratnoj mreži u svesci opiši vektor koracima: „desno/levo X kvadratića, gore/dole Y kvadratića“!','Za jednak vektor sa drugim početkom C, ponovi tačno iste korake od C.','Za suprotan vektor obrni oba smera koraka (desno ↔ levo, gore ↔ dole).'],
    pitfall:'Učenici često mešaju PRAVAC i SMER: dve strelice na istoj pravoj okrenute na suprotne strane imaju ISTI pravac, a SUPROTAN smer!',
    remember:'Vektor = pravac + smer + dužina; na mreži ga najlakše prenosimo brojanjem kvadratića!',
    examples:[
      {
        title:'Prenošenje vektora na kvadratnoj mreži',
        statement:'U svesci sa kvadratićima vektor <span class="vector-symbol">AB</span> vodi od A do B za 4 kvadratića udesno i 2 kvadratića nagore. Nacrtaj jednak vektor <span class="vector-symbol">CD</span> iz tačke C i suprotan vektor <span class="vector-symbol">CE</span>.',
        steps:['Za jednak vektor <span class="vector-symbol">CD</span>: od tačke C idi 4 kvadratića udesno i 2 nagore da dobiješ D.','Za suprotan vektor <span class="vector-symbol">CE</span>: od C idi 4 kvadratića ulevo i 2 nadole da dobiješ E.'],
        answer:'<span class="vector-symbol">CD</span> ide (+4, +2), a suprotan <span class="vector-symbol">CE</span> ide (−4, −2).'
      },
      {
        title:'Jednaki i suprotni vektori u pravougaoniku',
        statement:'Dat je pravougaonik ABCD (temena u kružnom redosledu). Pronađi vektor jednak vektoru <span class="vector-symbol">AB</span> i vektor suprotan vektoru <span class="vector-symbol">BC</span>.',
        steps:['Stranica DC je paralelna i jednaka AB i ide u istom smeru ⇒ <span class="vector-symbol">AB</span> = <span class="vector-symbol">DC</span>.','Suprotan vektor za <span class="vector-symbol">BC</span> je <span class="vector-symbol">CB</span> (ili <span class="vector-symbol">DA</span>, jer je AD ∥ BC i suprotnog smera od BC).'],
        answer:'Jednak za AB je DC; suprotni za BC su CB i DA.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj u svesci vektor <span class="vector-symbol">AB</span> dužine 5 cm. Zatim nacrtaj jedan vektor jednak njemu i jedan vektor suprotan njemu.',hint:'Jednak vektor ima istu dužinu 5 cm i strelicu na istu stranu; suprotan ima strelicu na suprotnu stranu.',steps:['Nacrtaj vektor <span class="vector-symbol">AB</span> dužine 5 cm sa jasno obeleženom strelicom u tački B.','Paralelno uz njega nacrtaj jednak vektor <span class="vector-symbol">CD</span> iste dužine (5 cm) i istog smera, kao i suprotan vektor <span class="vector-symbol">EF</span> dužine 5 cm sa strelicom na suprotnoj strani.'],answer:'Crtež sa tri paralelna vektora dužine 5 cm.'},
      {level:'basic',prompt:'Koji su od sledećih iskaza tačni za vektore <span class="vector-symbol">MN</span> i <span class="vector-symbol">NM</span>: imaju isti pravac / imaju isti smer / imaju istu dužinu?',hint:'Samo smer strelice je obrnut.',steps:['Vektori <span class="vector-symbol">MN</span> i <span class="vector-symbol">NM</span> leže na istoj pravoj MN i spajaju iste dve tačke, ali su im strelice okrenute na suprotne strane.','Zato imaju isti pravac (DA) i istu dužinu (DA), ali nemaju isti smer (NE — suprotni su vektori).'],answer:'Isti pravac i ista dužina (smer je suprotan).'},
      {level:'medium',prompt:'U kvadratu ABCD (temena redom), uporedi parove vektora (jednaki, suprotni ili različitog pravca): a) <span class="vector-symbol">AB</span> i <span class="vector-symbol">DC</span>;  b) <span class="vector-symbol">AB</span> i <span class="vector-symbol">CD</span>;  c) <span class="vector-symbol">AB</span> i <span class="vector-symbol">BC</span>.',hint:'Skiciraj kvadrat ABCD i obeleži strelice.',steps:['a) Jednaki (isti pravac, smer i dužina).','b) Suprotni (isti pravac i dužina, suprotan smer).','c) Različitog pravca (normalni su pod 90°).'],answer:'a) jednaki;  b) suprotni;  c) različitog pravca (normalni).'},
      {level:'medium',prompt:'Na kvadratnoj mreži nacrtaj vektor <span class="vector-symbol">v</span> koji pomera tačku za 3 kvadratića udesno i 4 nadole. Ako tačka A kreće i pomeri se dva puta uzastopno za vektor <span class="vector-symbol">v</span>, koliko se ukupno pomerila?',hint:'Saberi oba pomeraja posebno horizontalno i vertikalno.',steps:['Svako pomeranje za vektor <span class="vector-symbol">v</span> pomera tačku za 3 kvadratića udesno i 4 kvadratića nadole.','Posle dva uzastopna pomeranja: udesno 3 + 3 = 6 kvadratića i nadole 4 + 4 = 8 kvadratića.'],answer:'6 kvadratića udesno i 8 nadole.'},
      {level:'advanced',prompt:'Tačke A, B, C, D su temena pravilnog šestougla ABCDEF sa centrom O. Navedi SVE vektore određene temenima i centrom koji su jednaki vektoru <span class="vector-symbol">AO</span>.',hint:'Skiciraj pravilan šestougao podeljen na 6 jednakostraničnih trouglova!',steps:['Pravilni šestougao ABCDEF sastoji se od 6 jednakostraničnih trouglova sa zajedničkim temenom u centru O, pa sve stranice i poluprečnici imaju istu dužinu.','Tražimo vektore paralelnog pravca, istog smera i iste dužine kao <span class="vector-symbol">AO</span>: to su <span class="vector-symbol">OD</span>, <span class="vector-symbol">BC</span> i <span class="vector-symbol">FE</span>!'],answer:'<span class="vector-symbol">OD</span>, <span class="vector-symbol">BC</span> i <span class="vector-symbol">FE</span>.'},
      {level:'advanced',prompt:'Ako je <span class="vector-symbol">AB</span> = <span class="vector-symbol">DC</span> za četiri nekolinearne tačke A, B, C, D, dokaži u svesci da je tada i <span class="vector-symbol">AD</span> = <span class="vector-symbol">BC</span> (koja figura je ABCD?).',hint:'AB i DC su paralelne i jednake stranice — to je paralelogram!',steps:['Pošto su AB i DC paralelne i jednake, ABCD je paralelogram.','Zato su i druge dve naspramne stranice AD i BC paralelne, jednake i u istom smeru ⇒ <span class="vector-symbol">AD</span> = <span class="vector-symbol">BC</span>.'],answer:'ABCD je paralelogram, pa važi <span class="vector-symbol">AD</span> = <span class="vector-symbol">BC</span>.'}
    ]
  },

  translacija:{
    summary:'Translacija (paralelno pomeranje) za zadati vektor pomera svaku tačku figure za isti pravac, smer i dužinu.',
    goals:['Da preslikaš tačku, duž i trougao translacijom za zadati vektor','Da uočiš da su sve duži koje spajaju originale i slike paralelne i jednake','Da primenjuješ translaciju na kvadratnoj mreži i u geometrijskim zadacima'],
    keyIdea:'Translacija pomera celu figuru kao klizanjem bez okretanja — oblik, veličina i orijentacija ostaju potpuno isti!',
    formula:'<span class="vector-symbol">AA′</span> = <span class="vector-symbol">BB′</span> = <span class="vector-symbol">CC′</span> = <span class="vector-symbol">v</span>',
    keyFacts:['Translacija je podudarno preslikavanje (čuva dužine, uglove i površinu).','Svaka prava preslikava se u sebi paralelnu pravu (ili samu sebe).','Nijedna tačka ne ostaje nepokretna ako vektor translacije nije nula-vektor!'],
    strategy:['Na kvadratnoj mreži pročitaj korake vektora (npr. 5 desno, 2 gore) i primeni iste korake na svako teme figure.','Bez mreže: kroz svako teme povuci paralelu vektoru i šestarom prenesi njegovu dužinu u istom smeru.','Spoji dobijena temena A′B′C′ i proveri da je slika potpuno podudarna originalu.'],
    pitfall:'Učenici ponekad greškom okrenu figuru (kao kod osne ili centralne simetrije). Kod translacije figura se NIKADA ne okreće ni ne prevrće!',
    remember:'Sve spojnice AA′, BB′, CC′ jednake su vektoru translacije!',
    examples:[
      {
        title:'Translacija trougla na kvadratnoj mreži',
        statement:'Nacrtaj u svesci trougao ABC na kvadratnoj mreži i preslikaj ga translacijom za vektor koji ide 5 kvadratića udesno i 1 kvadratić nagore.',
        steps:['Od A idi 5 desno, 1 gore → A′.','Od B idi 5 desno, 1 gore → B′; od C idi 5 desno, 1 gore → C′.','Spoji A′B′C′: stranice A′B′, B′C′, C′A′ su jednake i paralelne sa AB, BC, CA.'],
        answer:'Trougao A′B′C′ je pomeren za (+5, +1) bez promene oblika i veličine.'
      },
      {
        title:'Vektor translacije iz para original–slika',
        statement:'Pri translaciji tačka A se preslikala u tačku A′ udaljenu 6 cm od A. Ako je obim trougla ABC jednak 21 cm, koliki je obim slike A′B′C′ i kolika je dužina <span class="segment-symbol">BB′</span>?',
        steps:['Translacija čuva sve dužine stranica, pa je obim slike A′B′C′ takođe 21 cm.','Svaka tačka pomera se za isti vektor, pa je |BB′| = |AA′| = 6 cm.'],
        answer:'Obim je 21 cm, a |BB′| = 6 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj na kvadratnoj mreži duž <span class="segment-symbol">AB</span> i preslikaj je translacijom za 4 kvadratića udesno i 2 nadole.',hint:'Pomeri tačku A za (4 desno, 2 dole) → A′, isto za B → B′, pa spoji.',steps:['Svaku krajnju tačku A i B pomeri po kvadratnoj mreži za 4 kvadratića udesno i 2 nadole da dobiješ slike A′ i B′.','Spoji tačke A′ i B′: dobijena duž A′B′ paralelna je i jednake dužine kao početna duž AB.'],answer:'Duž A′B′ je paralelna i jednaka duži AB.'},
      {level:'basic',prompt:'Kružnica k(O, 4 cm) preslikana je translacijom za vektor dužine 7 cm. Koliki je poluprečnik slike k′ i kolika je udaljenost centara |OO′|?',hint:'Translacija ne menja poluprečnik, a centar O se pomera za dužinu vektora.',steps:['Translacija čuva oblike i dužine svih duži, pa se kružnica preslikava u podudarnu kružnicu istog poluprečnika (r′ = 4 cm).','Centar O pomera se tačno za vektor translacije, pa je udaljenost centara |OO′| = 7 cm.'],answer:'r′ = 4 cm;  |OO′| = 7 cm.'},
      {level:'medium',prompt:'Pravougaonik ABCD ima stranice 6 cm i 3 cm. Preslikan je translacijom za vektor <span class="vector-symbol">AB</span>. Koja tačka je slika tačke A, a koja slika tačke D?',hint:'Vektor <span class="vector-symbol">AB</span> pomera A tačno u B!',steps:['Slika tačke A je B (A′ = B).','Pošto je <span class="vector-symbol">DC</span> = <span class="vector-symbol">AB</span>, slika tačke D je C (D′ = C)!'],answer:'A′ = B, D′ = C.'},
      {level:'medium',prompt:'Tačka M se prvom translacijom pomeri za 4 kvadratića desno i 3 gore, a zatim drugom translacijom za 2 kvadratića levo i 1 gore. Kojom JEDNOM translacijom možeš direktno stići od početnog do krajnjeg položaja?',hint:'Saberi pomeraje po horizontali (4 − 2) i vertikali (3 + 1).',steps:['Horizontalno: 4 desno − 2 levo = 2 desno.','Vertikalno: 3 gore + 1 gore = 4 gore.'],answer:'2 kvadratića udesno i 4 nagore.'},
      {level:'advanced',prompt:'Nacrtaj kvadrat ABCD stranice 4 cm i transliraj ga za vektor <span class="vector-symbol">v</span> dužine 2 cm u smeru stranice AB. Kolika je površina zajedničkog dela (preseka) originalnog kvadrata i njegove slike?',hint:'Kvadrat se pomerio udesno za 2 cm od svoje širine 4 cm — koliki pravougaonik se preklapa?',steps:['Preklapanje ima širinu 4 − 2 = 2 cm i visinu 4 cm.','Površina preseka: 2 · 4 = 8 cm² (polovina kvadrata).'],answer:'8 cm².'},
      {level:'advanced',prompt:'Dve paralelne prave p i q udaljene su 5 cm. Nacrtaj tačku A ∈ p i vektor translacije normalan na p dužine 5 cm ka pravoj q. U šta se preslikava prava p?',hint:'Svaka tačka prave p pomera se normalno za 5 cm — pravo na pravu q!',steps:['Pošto su prave p i q paralelne na rastojanju 5 cm, svaka tačka prave p pomerena normalno za 5 cm ka q pada tačno na pravu q.','Zato se cela prava p ovom translacijom preslikava u pravu q!'],answer:'Prava p se preslikava tačno u pravu q.'}
    ]
  },

  paralelogram:{
    summary:'Paralelogram je četvorougao sa dva para paralelnih naspramnih stranica — osnovna figura iz koje proističu pravougaonik, romb i kvadrat.',
    goals:['Da primenjuješ osobine stranica, uglova i dijagonala paralelograma','Da računaš obim i nepoznate stranice i uglove paralelograma','Da razlikuješ pravougaonik, romb i kvadrat kao posebne vrste paralelograma'],
    keyIdea:'U svakom paralelogramu naspramne stranice su jednake i paralelne, naspramni uglovi su jednaki, susedni uglovi daju 180°, a dijagonale se polove!',
    formula:'O = 2 · (a + b)   |   α + β = 180°   |   |AO| = |OC| i |BO| = |OD|',
    keyFacts:['Pravougaonik je paralelogram sa svim pravim uglovima (90°).','Romb je paralelogram sa svim jednakim stranicama (a = b).','Kvadrat je paralelogram koji je istovremeno i pravougaonik i romb!'],
    strategy:['Skiciraj paralelogram ABCD u svesci i odmah obeleži poznate stranice (a, b) i uglove (α, β).','Za stranice iz obima prvo izračunaj poluobim: a + b = O : 2!','Za uglove koristi α + β = 180° (susedni su suplementni).'],
    pitfall:'Učenici ponekad misle da su dijagonale SVAKOG paralelograma jednake — to važi samo za pravougaonik i kvadrat! Kod opšteg paralelograma dijagonale se POLOVE, ali nisu jednake.',
    remember:'Naspramno jednako (stranice i uglovi), susedni uglovi = 180°, dijagonale se polove!',
    examples:[
      {
        title:'Stranice paralelograma iz obima i odnosa',
        statement:'Obim paralelograma je 46 cm, a jedna stranica je za 5 cm duža od druge. Izračunaj dužine stranica paralelograma.',
        steps:['Poluobim: a + b = 46 : 2 = 23 cm.','Pošto je a = b + 5, imamo (b + 5) + b = 23 ⇒ 2 · b = 18 ⇒ b = 9 cm.','Druga stranica: a = 9 + 5 = 14 cm (provera: 2 · (14 + 9) = 46 cm).'],
        answer:'Stranice su 14 cm i 9 cm.'
      },
      {
        title:'Uglovi paralelograma',
        statement:'Jedan ugao paralelograma iznosi 64°. Odredi mere preostala tri ugla paralelograma.',
        steps:['Naspramni ugao je jednak: γ = α = 64°.','Susedni ugao je suplementan: β = 180° − 64° = 116°.','Četvrti ugao je naspraman uglu β: δ = 116°.'],
        answer:'64°, 116°, 64° i 116°.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Stranice paralelograma su a = 8,5 cm i b = 5,5 cm. Izračunaj njegov obim.',hint:'O = 2 · (a + b).',steps:['Primenimo formulu za obim paralelograma: O = 2 · (a + b).','Prvo izračunamo poluobim a + b = 8,5 + 5,5 = 14 cm, a zatim O = 2 · 14 = 28 cm.'],answer:'28 cm.'},
      {level:'basic',prompt:'Dijagonale paralelograma ABCD seku se u tački O. Ako je |AO| = 4,5 cm i |BD| = 12 cm, odredi |AC| i |BO|.',hint:'Dijagonale paralelograma se polove!',steps:['Dijagonale paralelograma se međusobno polove u presečnoj tački O: |AC| = 2 · |AO| i |BO| = |BD| : 2.','Izračunamo: |AC| = 2 · 4,5 = 9 cm;  |BO| = 12 : 2 = 6 cm.'],answer:'|AC| = 9 cm, |BO| = 6 cm.'},
      {level:'medium',prompt:'Obim paralelograma je 52 cm, a jedna stranica iznosi 15 cm. Odredi dužinu druge stranice.',hint:'Poluobim je 52 : 2 = 26 cm.',steps:['Iz obima paralelograma O = 2 · (a + b) prvo odredimo poluobim: a + b = 52 : 2 = 26 cm.','Oduzmemo poznatu stranicu: b = 26 − 15 = 11 cm.'],answer:'11 cm.'},
      {level:'medium',prompt:'U paralelogramu je jedan ugao tri puta veći od susednog ugla. Izračunaj sve uglove paralelograma.',hint:'Susedni uglovi α i 3α zajedno daju 180°.',steps:['α + 3α = 180° ⇒ 4α = 180° ⇒ α = 45°.','Drugi ugao je 3 · 45° = 135°.'],answer:'45°, 135°, 45° i 135°.'},
      {level:'advanced',prompt:'Obim paralelograma je 64 cm, a jedna stranica je 3 puta duža od druge. Izračunaj dužine stranica paralelograma.',hint:'a + b = 32 cm i a = 3b ⇒ 4b = 32 cm.',steps:['b = 32 : 4 = 8 cm;  a = 3 · 8 = 24 cm.','Provera: 2 · (24 + 8) = 64 cm.'],answer:'24 cm i 8 cm.'},
      {level:'advanced',prompt:'Zbir dva naspramna ugla paralelograma je 148°. Odredi sve uglove paralelograma.',hint:'Naspramni uglovi su jednaki, pa podeli 148° sa 2 da dobiješ jedan ugao!',steps:['α = 148° : 2 = 74° (i naspramni γ = 74°).','Susedni uglovi: β = δ = 180° − 74° = 106°.'],answer:'74°, 106°, 74° i 106°.'}
    ]
  },

  'ugao-vrste-uglova':{
    summary:'Ugao je deo ravni ograničen dvema polupravama sa zajedničkim temenom; uglove delimo na nulti, oštar, prav, tup, opružen, nekonveksan i pun.',
    goals:['Da pravilno čitaš i zapisuješ ugao sa tri slova (teme uvek u sredini!)','Da razlikuješ sve vrste uglova na osnovu njihove mere','Da prepoznaš uporedne i unakrsne uglove na crtežu'],
    keyIdea:'Oštar ugao je manji od 90°, prav je tačno 90°, tup je između 90° i 180°, opružen 180°, a pun 360°.',
    formula:'0° < oštar < 90°  |  prav = 90°  |  90° < tup < 180°  |  opružen = 180°  |  pun = 360°',
    keyFacts:['U oznaci ∠AOB srednje slovo O uvek predstavlja TEME ugla!','Veličina ugla NE zavisi od dužine nacrtanih krakova (kraci su beskonačne poluprave).','Unakrsni uglovi su uvek jednaki, a uporedni uglovi daju zbir 180°.'],
    strategy:['Proveri gde je teme ugla pre nego što zapišeš oznaku ∠AOB.','Poredi ugao sa pravim uglom (90° — ugao trougla/sveske) i opruženim uglom (180° — prava linija).','Kod unakrsnih uglova čim znaš jedan od četiri ugla pri preseku dve prave, znaš sva četiri!'],
    pitfall:'Učenici često pogrešno misle da je ugao sa dužim nacrtanim kracima „veći“ od ugla sa kraćim kracima — ugao zavisi SAMO od otvora između krakova!',
    remember:'Teme ugla uvek pišeš u SREDINI oznake (∠AOB), a prav ugao (90°) je glavni orijentir!',
    examples:[
      {
        title:'Unakrsni i uporedni uglovi pri preseku dve prave',
        statement:'Dve prave se seku i grade jedan ugao od 52°. Odredi vrste i mere sva četiri ugla koja one grade.',
        steps:['Unakrsni ugao je takođe 52° (oba su oštra).','Uporedni uglovi su suplementni sa 52°: 180° − 52° = 128° (oba su tupa).','Provera: 52° + 128° + 52° + 128° = 360°.'],
        answer:'Dva oštra ugla od po 52° i dva tupa ugla od po 128°.'
      },
      {
        title:'Ugao između kazaljki na satu',
        statement:'Kakve je vrste i koliko stepeni ima manji ugao između male i velike kazaljke na satu u: a) 3:00;  b) 5:00;  c) 6:00?',
        steps:['Ceo krug sata (12 sati) ima 360°, pa 1 satni podeok iznosi 360° : 12 = 30°.','a) U 3:00 → 3 · 30° = 90° (prav ugao).','b) U 5:00 → 5 · 30° = 150° (tup ugao).','c) U 6:00 → 6 · 30° = 180° (opružen ugao).'],
        answer:'a) 90° (prav);  b) 150° (tup);  c) 180° (opružen).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi vrstu svakog ugla: 28°, 90°, 142°, 180°, 89°, 215°, 360°.',hint:'Uporedi mere sa 90°, 180° i 360°.',steps:['Poredimo svaki ugao sa 90°, 180° i 360°: oštar (< 90°), prav (= 90°), tup (90°–180°), opružen (= 180°), nekonveksan (180°–360°), pun (= 360°).','Oštri: 28°, 89°;  prav: 90°;  tup: 142°;  opružen: 180°;  nekonveksan: 215°;  pun: 360°.'],answer:'Oštri: 28°, 89°; prav: 90°; tup: 142°; opružen: 180°; nekonveksan: 215°; pun: 360°.'},
      {level:'basic',prompt:'Nacrtaj u svesci ugao ∠PQR od 120°. Koja tačka je teme, a koje dve poluprave su kraci tog ugla?',hint:'Srednje slovo u oznaci je teme!',steps:['U oznaci ugla ∠PQR srednje slovo uvek označava teme ugla, a spoljašnja slova po jednu tačku na svakom kraku.','Zato je teme tačka Q, a kraci su poluprave [QP) i [QR).'],answer:'Teme: Q; kraci: [QP) i [QR).'},
      {level:'medium',prompt:'Dve prave se seku i grade jedan tup ugao od 138°. Odredi mere preostala tri ugla.',hint:'Koristi unakrsne (=) i uporedne (180° − 138°) uglove.',steps:['Unakrsni ugao uz ugao od 138° ima istu meru: 138°.','Susedni (uporedni) uglovi su suplementni sa 138°, pa oba iznose po 180° − 138° = 42°.'],answer:'42°, 138° i 42°.'},
      {level:'medium',prompt:'Izračunaj meru i vrstu manjeg ugla između kazaljki sata u 2:00 i u 4:00.',hint:'Svaki satni podeok na satu ima 30°.',steps:['U 2:00 → 2 · 30° = 60° (oštar).','U 4:00 → 4 · 30° = 120° (tup).'],answer:'2:00 → 60° (oštar);  4:00 → 120° (tup).'},
      {level:'advanced',prompt:'Iz tačke O u istoj ravni polaze 4 poluprave [OA), [OB), [OC), [OD) (nijedne dve nisu suprotne). Koliko ukupno konveksnih uglova one određuju?',hint:'Svaki par polupravih određuje jedan konveksan ugao: n · (n − 1) : 2.',steps:['Svaki par različitih poluprava sa zajedničkim početkom O određuje jedan konveksan ugao.','Od 4 poluprave možemo napraviti (4 · 3) : 2 = 6 uglova: ∠AOB, ∠AOC, ∠AOD, ∠BOC, ∠BOD i ∠COD.'],answer:'6 uglova.'},
      {level:'advanced',prompt:'Dva uporedna ugla razlikuju se za 44°. Izračunaj mere i vrste oba ugla.',hint:'Zbir uporednih uglova je 180°, a razlika 44°.',steps:['Manji ugao: (180° − 44°) : 2 = 136° : 2 = 68° (oštar).','Veći ugao: 68° + 44° = 112° (tup). Provera: 68° + 112° = 180°.'],answer:'68° (oštar) i 112° (tup).'}
    ]
  },

  'merenje-crtanje-uglova':{
    summary:'Uglove merimo i crtamo uglomerom u stepenima (°), minutima (′) i sekundama (″), po šezdesetičnom sistemu (1° = 60′, 1′ = 60″).',
    goals:['Da pravilno meriš i crtaš oštre i tupe uglove uglomerom u svesci','Da pretvaraš stepene u minute i minute u stepene i minute','Da prenos uglova vršiš i šestarom (podudarni uglovi)'],
    keyIdea:'Jedan stepen ima 60 lučnih minuta (1° = 60′), a jedan minut 60 lučnih sekundi (1′ = 60″) — potpuno isto kao sati, minuti i sekunde!',
    formula:'1° = 60′   |   1′ = 60″   |   1° = 3 600″',
    keyFacts:['Na uglomeru postoje DVE skale (spoljašnja i unutrašnja) — uvek kreni od 0° na onoj skali koja leži na prvom kraku!','Pre očitavanja ugla proceni okom da li je oštar (< 90°) ili tup (> 90°) — to odmah sprečava grešku sa skalom!','Svaki minut veći od 59′ pretvaramo u stepene deljenjem sa 60.'],
    strategy:['Za crtanje uglomerom: nacrtaj polupravu, stavi centar uglomera na teme, poravnaj 0°, obeleži tačkicom meru i povuci drugi krak.','Za pretvaranje minuta u stepene: podeli sa 60 sa ostatkom (količnik = stepeni, ostatak = minuti).','Za pretvaranje u minute: pomnoži stepene sa 60 i dodaj postojeće minute.'],
    pitfall:'Najčešća greška sa uglomerom: za oštar ugao od 50° učenik očita pogrešnu skalu i napiše 130°! Uvek proveri vrstu ugla pre upisivanja broja!',
    remember:'1° = 60′, 1′ = 60″; pre čitanja uglomera uvek proveri da li je ugao oštar ili tup!',
    examples:[
      {
        title:'Pretvaranje između stepeni i minuta',
        statement:'Pretvori: a) 4° 25′ u minute;  b) 215′ u stepene i minute.',
        steps:['a) 4° = 4 · 60′ = 240′; dodamo 25′ ⇒ 265′.','b) Podelimo 215 : 60 = 3 i ostatak 35 ⇒ 215′ = 3° 35′.'],
        answer:'a) 265′;  b) 3° 35′.'
      },
      {
        title:'Upoređivanje uglova u različitim jedinicama',
        statement:'Uporedi uglove α = 3° 18′ i β = 205′. Za koliko minuta je veći ugao veći od manjeg?',
        steps:['Pretvorimo α u minute: 3 · 60′ + 18′ = 198′.','Uporedimo: 198′ < 205′, pa je β > α.','Razlika: 205′ − 198′ = 7′.'],
        answer:'β > α za 7′.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj uglomerom u svesci uglove: a) α = 45°;  b) β = 115°;  c) γ = 155°. Uz svaki napiši koje je vrste.',hint:'Uvek proveri da li si izabrao skalu koja počinje od 0° na nacrtanom kraku.',steps:['Nacrtaj početni krak, postavi centar uglomera u teme i nulu na krak, pa obeleži 45°, 115° i 155° na odgovarajućoj skali.','Po vrsti: 45° < 90° je oštar ugao, dok su 115° i 155° između 90° i 180°, pa su tupi uglovi.'],answer:'α = 45° (oštar), β = 115° (tup), γ = 155° (tup).'},
      {level:'basic',prompt:'Pretvori u minute: a) 2° 15′;  b) 5° 40′;  c) 1° 59′.',hint:'Pomnoži stepene sa 60 i dodaj minute.',steps:['Pošto je 1° = 60′, stepene pomnožimo sa 60 i dodamo preostale minute.','a) 2 · 60 + 15 = 120 + 15 = 135′;  b) 5 · 60 + 40 = 300 + 40 = 340′;  c) 1 · 60 + 59 = 60 + 59 = 119′.'],answer:'a) 135′;  b) 340′;  c) 119′.'},
      {level:'medium',prompt:'Pretvori u stepene i minute: a) 140′;  b) 325′;  c) 480′.',hint:'Podeli sa 60 sa ostatkom.',steps:['a) 140 = 2·60 + 20 ⇒ 2° 20′.','b) 325 = 5·60 + 25 ⇒ 5° 25′.','c) 480 : 60 = 8 ⇒ 8°.'],answer:'a) 2° 20′;  b) 5° 25′;  c) 8°.'},
      {level:'medium',prompt:'Zapiši kao stepene i minute: a) 2,5°;  b) 4,25°;  c) 1,75°.',hint:'0,5° = 30′; 0,25° = 15′; 0,75° = 45′.',steps:['Ceo deo predstavlja stepene, a decimalni deo množimo sa 60′ (0,5° = 30′,  0,25° = 15′,  0,75° = 45′).','a) 2,5° = 2° 30′;  b) 4,25° = 4° 15′;  c) 1,75° = 1° 45′.'],answer:'a) 2° 30′;  b) 4° 15′;  c) 1° 45′.'},
      {level:'advanced',prompt:'Pretvori 2° 14′ 30″ u sekunde, a zatim 7 520″ u stepene, minute i sekunde.',hint:'1° = 3 600″, 1′ = 60″.',steps:['2° 14′ 30″ = 2·3600 + 14·60 + 30 = 7 200 + 840 + 30 = 8 070″.','7 520 : 3600 = 2° i ostatak 320″; 320 : 60 = 5′ i ostatak 20″ ⇒ 2° 5′ 20″.'],answer:'8 070″;  2° 5′ 20″.'},
      {level:'advanced',prompt:'Koliko stepeni i minuta pređe mala (satna) kazaljka na satu za 2 sata i 20 minuta?',hint:'Za 1 sat mala kazaljka pređe 30°, a za 1 minut 30° : 60 = 0,5° = 30′!',steps:['Za 2 sata: 2 · 30° = 60°.','Za 20 minuta (1/3 sata): 30° : 3 = 10°.','Ukupno: 60° + 10° = 70°.'],answer:'70°.'}
    ]
  },

  'racunanje-uglovima':{
    summary:'Računanje sa uglovima obuhvata sabiranje, oduzimanje, množenje i deljenje u stepenima i minutima, kao i komplementne i suplementne uglove.',
    goals:['Da sabiraš i oduzimaš uglove u stepenima i minutima sa pozajmljivanjem 1° = 60′','Da množiš i deliš uglove prirodnim brojem','Da rešavaš jednačine sa komplementnim (90°), suplementnim (180°) i punim uglom (360°)'],
    keyIdea:'Kod oduzimanja kada nema dovoljno minuta, pozajmi 1° i pretvori ga u 60′ (npr. 90° = 89° 60′; 180° = 179° 60′)!',
    formula:'Komplement: 90° − α = 89° 60′ − α   |   Suplement: 180° − α = 179° 60′ − α',
    keyFacts:['Komplementni uglovi imaju zbir 90°, a suplementni 180°.','Kod sabiranja, ako minuti pređu 60′, oduzmi 60′ i dodaj +1° stepenima.','Kod deljenja ugla (npr. 45° : 2), neparan ostatak stepena (1°) pretvori u 60′ pa podeli minute!'],
    strategy:['Uvek potpiši stepene ispod stepena, a minute ispod minuta.','Za 90° − α odmah napiši 89° 60′, a za 180° − α odmah 179° 60′!','Kod deljenja ugla prirodnim brojem pretvori ostatak stepeni u minute (·60) i dodaj postojećim minutima.'],
    pitfall:'Najčešća greška: učenik pozajmi 1° kao 100′ umesto 60′! Uvek proveri da je 1° = 60′, pa 90° − 32° 15′ = 89° 60′ − 32° 15′ = 57° 45′!',
    remember:'90° = 89° 60′ i 180° = 179° 60′ — zlatno pravilo za brzo i tačno oduzimanje uglova!',
    examples:[
      {
        title:'Komplement i suplement ugla sa minutima',
        statement:'Dat je ugao α = 37° 42′. Izračunaj njegov komplementni i njegov suplementni ugao.',
        steps:['Komplement: 90° − 37° 42′ = 89° 60′ − 37° 42′ = 52° 18′.','Suplement: 180° − 37° 42′ = 179° 60′ − 37° 42′ = 142° 18′.'],
        answer:'Komplement je 52° 18′, a suplement 142° 18′.'
      },
      {
        title:'Množenje i deljenje ugla prirodnim brojem',
        statement:'Izračunaj: a) 3 · (24° 35′);  b) (75° 24′) : 2.',
        steps:['a) 3 · 24° = 72°; 3 · 35′ = 105′ = 1° 45′ ⇒ 72° + 1° 45′ = 73° 45′.','b) 75° : 2 = 37° i ostatak 1° (= 60′); (60′ + 24′) : 2 = 84′ : 2 = 42′ ⇒ 37° 42′.'],
        answer:'a) 73° 45′;  b) 37° 42′.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj u svesci: a) 28° 35′ + 41° 45′;  b) 72° 50′ − 25° 18′.',hint:'U a) 80′ = 1° 20′.',steps:['a) 69° 80′ = 70° 20′.','b) 47° 32′.'],answer:'a) 70° 20′;  b) 47° 32′.'},
      {level:'basic',prompt:'Izračunaj: a) 90° − 54° 25′;  b) 180° − 112° 40′.',hint:'Zapiši 90° = 89° 60′ i 180° = 179° 60′.',steps:['a) 89° 60′ − 54° 25′ = 35° 35′.','b) 179° 60′ − 112° 40′ = 67° 20′.'],answer:'a) 35° 35′;  b) 67° 20′.'},
      {level:'medium',prompt:'Izračunaj: a) 64° 18′ − 29° 47′;  b) 4 · (18° 25′).',hint:'U a) pozajmi 1°: 64° 18′ = 63° 78′.',steps:['a) 63° 78′ − 29° 47′ = 34° 31′.','b) 72° 100′ = 73° 40′.'],answer:'a) 34° 31′;  b) 73° 40′.'},
      {level:'medium',prompt:'Podeli uglove: a) (93° 40′) : 2;  b) (106° 15′) : 3.',hint:'Ostatak stepeni pomnoži sa 60 i dodaj minutima.',steps:['a) 93° = 92° + 60′ ⇒ (92° 100′) : 2 = 46° 50′.','b) 106° = 105° + 60′ ⇒ (105° 75′) : 3 = 35° 25′.'],answer:'a) 46° 50′;  b) 35° 25′.'},
      {level:'advanced',prompt:'Komplementni uglovi α i β razlikuju se za 17° 30′. Izračunaj mere oba ugla.',hint:'α + β = 90° i α − β = 17° 30′ ⇒ 2α = 107° 30′.',steps:['2α = 90° + 17° 30′ = 107° 30′ = 106° 90′ ⇒ α = 53° 45′.','β = 89° 60′ − 53° 45′ = 36° 15′.'],answer:'α = 53° 45′, β = 36° 15′.'},
      {level:'advanced',prompt:'Suplement ugla α je 4 puta veći od komplementa istog ugla α. Odredi meru ugla α!',hint:'Postavi jednačinu: 180° − α = 4 · (90° − α).',steps:['180° − α = 360° − 4α ⇒ 3α = 180° ⇒ α = 60°.','Provera: komplement je 30°, suplement je 120° = 4 · 30°!'],answer:'α = 60°.'}
    ]
  },

  'mnogougaona-linija-oblast':{
    summary:'Mnogougaona linija nastaje nadovezivanjem duži; zatvorena prosta mnogougaona linija sa svojom unutrašnjošću čini mnogougao čiji je obim zbir svih stranica.',
    goals:['Da razlikuješ otvorenu i zatvorenu, prostu i samopresecajuću mnogougaonu liniju','Da računaš dužinu mnogougaone linije i obim trougla, pravougaonika i pravilnog mnogougla','Da rešavaš obrnute zadatke za stranice iz poznatog obima'],
    keyIdea:'Dužina mnogougaone linije je zbir dužina svih njenih duži; kod zatvorene proste linije taj zbir nazivamo OBIM mnogougla.',
    formula:'O(pravougaonika) = 2 · (a + b)   |   O(kvadrata) = 4 · a   |   O(pravilnog n-tougla) = n · a',
    keyFacts:['Otvorena linija ima različitu početnu i krajnju tačku; zatvorena se vraća u početnu tačku.','Svaki trougao ima 3 stranice i 3 temena; četvorougao 4; petougao 5...','U pravougaoniku je zbir dve susedne stranice jednak polovini obima (a + b = O : 2).'],
    strategy:['Nacrtaj skicu figure u svesci i napiši dužine pored svake stranice.','Pretvori sve dužine u istu jedinicu mere pre sabiranja!','Za nepoznatu stranicu pravougaonika uvek prvo izračunaj poluobim O : 2.'],
    pitfall:'Kod izračunavanja stranice pravougaonika iz obima (O = 36 cm, a = 10 cm) učenici često napišu b = 36 − 10 = 26 cm umesto da prvo podele obim sa 2 (18 − 10 = 8 cm)!',
    remember:'Poluobim pravougaonika je a + b = O : 2; uvek proveri jedinice mere!',
    examples:[
      {
        title:'Ograđivanje vrta (praktična primena obima)',
        statement:'Pravougaona bašta dugačka je 18,5 m, a široka 11,5 m. Koliko metara žice je potrebno da se bašta ogradi tri puta unaokolo, ako se za kapiju ostavlja otvor širine 2 m?',
        steps:['Obim bašte: O = 2 · (18,5 + 11,5) = 2 · 30 = 60 m.','Jedan red ograde bez kapije: 60 − 2 = 58 m.','Tri reda žice: 3 · 58 = 174 m.'],
        answer:'Potrebno je 174 m žice.'
      },
      {
        title:'Poređenje obima kvadrata i pravougaonika',
        statement:'Žica je savijena u kvadrat stranice 9 cm. Zatim je ista žica ispravljena i savijena u pravougaonik čija je dužina 11 cm. Kolika je širina tog pravougaonika?',
        steps:['Dužina žice (obim kvadrata): O = 4 · 9 = 36 cm.','Poluobim pravougaonika: a + b = 36 : 2 = 18 cm.','Širina pravougaonika: b = 18 − 11 = 7 cm.'],
        answer:'Širina pravougaonika je 7 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Mnogougaona linija ABCDE ima duži |AB| = 3,5 cm, |BC| = 4 cm, |CD| = 2,5 cm i |DE| = 6 cm. Izračunaj njenu ukupnu dužinu.',hint:'Saberi sve četiri dužine.',steps:['Dužina mnogougaone (izlomljene) linije jednaka je zbiru dužina svih njenih duži: |AB| + |BC| + |CD| + |DE|.','Pogodno grupišemo (3,5 + 2,5) + (4 + 6) = 6 + 10 = 16 cm.'],answer:'16 cm.'},
      {level:'basic',prompt:'Izračunaj obim: a) kvadrata stranice 7,5 cm;  b) pravilnog šestougla stranice 4,2 cm.',hint:'Kvadrat ima 4, a šestougao 6 jednakih stranica.',steps:['a) 4 · 7,5 = 30 cm.','b) 6 · 4,2 = 25,2 cm.'],answer:'a) 30 cm;  b) 25,2 cm.'},
      {level:'medium',prompt:'Obim pravougaonika je 44 cm, a jedna stranica je 13,5 cm. Odredi drugu stranicu.',hint:'Poluobim je 44 : 2 = 22 cm.',steps:['Iz obima pravougaonika O = 2 · (a + b) izračunamo poluobim: a + b = 44 : 2 = 22 cm.','Oduzmemo poznatu stranicu: b = 22 − 13,5 = 8,5 cm.'],answer:'8,5 cm.'},
      {level:'medium',prompt:'Jednakokraki trougao ima obim 29 cm, a osnovica mu je 7 cm. Kolika je dužina svakog kraka?',hint:'Oduzmi osnovicu od obima, pa podeli sa 2 (oba kraka su jednaka).',steps:['Kod jednakokrakog trougla oba kraka su jednaka (O = a + 2 · b), pa oduzmemo osnovicu: 2 · b = 29 − 7 = 22 cm.','Podelimo sa 2 da dobijemo dužinu jednog kraka: b = 22 : 2 = 11 cm.'],answer:'Svaki krak je 11 cm.'},
      {level:'advanced',prompt:'Od tri jednaka kvadrata stranice 5 cm sastavljen je jedan pravougaonik (slaganjem jednog pored drugog). Izračunaj obim dobijenog pravougaonika.',hint:'Nacrtaj skicu! Novi pravougaonik ima dužinu 3 · 5 = 15 cm i širinu 5 cm.',steps:['Slaganjem tri kvadrata stranice 5 cm jedan pored drugog dobijamo pravougaonik dužine a = 3 · 5 = 15 cm i širine b = 5 cm.','Obim je O = 2 · (15 + 5) = 2 · 20 = 40 cm (to je manje od 3 · 20 = 60 cm jer su 4 unutrašnje stranice poklopljene!).'],answer:'40 cm.'},
      {level:'advanced',prompt:'Obim petougla je 54 cm. Prva stranica je 8 cm, a svaka sledeća stranica je za 2 cm duža od prethodne. Proveri računom da li je to moguće i odredi sve stranice.',hint:'Ako je prva 8, sledeće su 10, 12, 14, 16 — izračunaj njihov zbir; ako nije 54, postavi jednačinu za prvu stranicu x!',steps:['Za prvu 8 zbir je 8+10+12+14+16 = 60 cm ≠ 54 cm (dakle ne može prva biti 8!).','Da bi obim bio 54 cm uz korak +2: x + (x+2) + (x+4) + (x+6) + (x+8) = 54 ⇒ 5x + 20 = 54 ⇒ 5x = 34 ⇒ x = 6,8 cm (stranice: 6,8; 8,8; 10,8; 12,8; 14,8 cm).'],answer:'Sa prvom stranicom 8 cm obim bi bio 60 cm (ne 54 cm); za obim 54 cm stranice su 6,8; 8,8; 10,8; 12,8 i 14,8 cm.'}
    ]
  },

  'polozaj-prave-i-kruznice':{
    summary:'Međusobni položaj prave i kružnice potpuno je određen poređenjem rastojanja centra O od prave d(O, p) i poluprečnika r.',
    goals:['Da razlikuješ spoljašnju pravu (0 preseka), tangentu (1 presek) i sečicu (2 preseka)','Da primenjuješ osobinu da je tangenta normalna na poluprečnik u dodirnoj tački','Da konstruišeš tangentu u datoj tački kružnice u svesci'],
    keyIdea:'Uporedi d(O, p) i r: ako je d > r nema preseka; ako je d = r prava je tangenta; ako je d < r prava je sečica!',
    formula:'d > r ⇒ 0 tačaka   |   d = r ⇒ 1 tačka (tangenta, t ⊥ OT)   |   d < r ⇒ 2 tačke (sečica)',
    keyFacts:['Tangenta ima TAČNO JEDNU zajedničku tačku sa kružnicom (dodirna tačka T).','Poluprečnik OT povučen do dodirne tačke uvek je NORMALAN na tangentu (∠OTp = 90°).','Deo sečice unutar kruga je tetiva kružnice.'],
    strategy:['Prvo izračunaj poluprečnik r (ako je zadat prečnik d, podeli sa 2!).','Uporedi rastojanje d(O, p) sa r u istim jedinicama mere.','Za konstrukciju tangente u tački T ∈ k: povuci poluprečnik OT i konstruiši normalu na OT kroz T!'],
    pitfall:'Česta greška: mešanje oznake d za prečnik kružnice i d(O, p) za rastojanje centra od prave! Uvek jasno pročitaj šta je dato u zadatku.',
    remember:'d > r (spoljašnja, 0) · d = r (tangenta, 1, ⊥ poluprečniku) · d < r (sečica, 2).',
    examples:[
      {
        title:'Određivanje položaja tri prave prema istoj kružnici',
        statement:'Kružnica ima prečnik 10 cm. Rastojanja centra O od pravih a, b, c iznose 65 mm, 5 cm i 0,3 dm. Odredi položaj svake prave i broj zajedničkih tačaka.',
        steps:['Poluprečnik: r = 10 : 2 = 5 cm.','Prava a: 65 mm = 6,5 cm > 5 cm ⇒ spoljašnja (0 zajedničkih tačaka).','Prava b: 5 cm = 5 cm ⇒ tangenta (1 zajednička tačka).','Prava c: 0,3 dm = 3 cm < 5 cm ⇒ sečica (2 zajedničke tačke).'],
        answer:'a: spoljašnja (0);  b: tangenta (1);  c: sečica (2).'
      },
      {
        title:'Konstrukcija dve paralelne tangente',
        statement:'Kružnica ima poluprečnik r = 3,5 cm. Koliko je rastojanje između dve paralelne tangente ove kružnice?',
        steps:['Dodirne tačke dve paralelne tangente leže na krajevima istog prečnika.','Rastojanje između paralelnih tangenti jednako je prečniku: 2 · 3,5 = 7 cm.'],
        answer:'7 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Kružnica ima r = 6 cm. Odredi broj zajedničkih tačaka sa pravom p ako je d(O, p): a) 4 cm;  b) 6 cm;  c) 9 cm.',hint:'Uporedi svako rastojanje sa r = 6 cm.',steps:['a) 4 < 6 ⇒ 2 (sečica).','b) 6 = 6 ⇒ 1 (tangenta).','c) 9 > 6 ⇒ 0 (spoljašnja).'],answer:'a) 2;  b) 1;  c) 0.'},
      {level:'basic',prompt:'Nacrtaj kružnicu k(O, 3 cm), izaberi tačku T na njoj i konstruiši tangentu t u tački T.',hint:'Povuci poluprečnik OT pa trouglom nacrtaj pravu kroz T normalnu na OT.',steps:['Šestarom nacrtaj kružnicu k(O, 3 cm), označi tačku T na kružnici i povuci poluprečnik OT.','Trouglom povuci pravu t kroz tačku T tako da bude normalna na poluprečnik (t ⊥ OT) — to je tražena tangenta.'],answer:'Tangenta t prolazi kroz T i normalna je na poluprečnik OT.'},
      {level:'medium',prompt:'Kružnica ima prečnik 16 cm. Za koje vrednosti rastojanja d(O, p) je prava p sečica, a za koje tangenta?',hint:'r = 16 : 2 = 8 cm.',steps:['Najpre iz prečnika d = 16 cm izračunamo poluprečnik: r = 16 : 2 = 8 cm.','Prava p je sečica kada je 0 ≤ d(O, p) < 8 cm (2 preseka), a tangenta kada je d(O, p) = 8 cm (1 dodirna tačka).'],answer:'Sečica: d < 8 cm; tangenta: d = 8 cm.'},
      {level:'medium',prompt:'Prava t je tangenta kružnice k(O, 4,5 cm) u tački T, a prava s je paralelna sa t i prolazi kroz centar O. Koliko je rastojanje između pravih s i t?',hint:'Prava s prolazi kroz O, pa je rastojanje između s i t jednako d(O, t) = r.',steps:['Tangenta t je normalna na poluprečnik OT (OT ⊥ t), pa je rastojanje centra O do prave t jednako poluprečniku |OT| = 4,5 cm.','Pošto paralelna prava s prolazi kroz centar O, rastojanje između pravih s i t je d(s, t) = |OT| = 4,5 cm.'],answer:'4,5 cm.'},
      {level:'advanced',prompt:'Kružnica je upisana u kvadrat (dodiruje sve četiri stranice kvadrata). Ako je poluprečnik kružnice 4,5 cm, koliki je obim tog kvadrata?',hint:'Naspramne stranice kvadrata su paralelne tangente kružnice, pa je stranica kvadrata jednaka prečniku!',steps:['Stranica kvadrata: a = 2 · r = 9 cm.','Obim kvadrata: O = 4 · 9 = 36 cm.'],answer:'36 cm.'},
      {level:'advanced',prompt:'Prave p i q su paralelne na rastojanju 10 cm. Kružnica poluprečnika 4 cm ima centar između njih na rastojanju 4 cm od prave p. U kakvom je položaju ova kružnica u odnosu na pravu p, a u kakvom u odnosu na pravu q?',hint:'Izračunaj rastojanje centra O od prave q: 10 − 4 = 6 cm!',steps:['d(O, p) = 4 cm = r ⇒ p je tangenta (1 zajednička tačka).','d(O, q) = 10 − 4 = 6 cm > 4 cm ⇒ q je spoljašnja prava (0 zajedničkih tačaka).'],answer:'p je tangenta (1 tačka), a q je spoljašnja prava (0 tačaka).'}
    ]
  },

  'osna-simetrija':{
    summary:'Osna simetrija preslikava svaku tačku A preko ose simetrije s u tačku A′ tako da je osa s normalna na duž AA′ i prolazi kroz njeno središte.',
    goals:['Da konstruišeš osnosimetričnu sliku tačke, duži i mnogougla','Da odrediš broj osa simetrije za osnovne geometrijske figure','Da primenjuješ osobinu da osna simetrija čuva dužine i mere uglova'],
    keyIdea:'Zamisli presavijanje lista sveske tačno duž prave s — svaka tačka A poklapa se sa svojom slikom A′!',
    formula:'s ⊥ AA′  i  |AM| = |MA′|  ⇒  |AA′| = 2 · d(A, s)',
    keyFacts:['Tačke koje leže NA osi simetrije s preslikavaju se u same sebe (nepokretne tačke).','Broj osa simetrije: kvadrat (4), pravougaonik (2), romb (2), jednakostranični trougao (3), jednakokraki trougao (1), krug (beskonačno mnogo!).','Osna simetrija čuva dužine i uglove, ali menja orijentaciju (kao odraz u ogledalu).'],
    strategy:['Za svako teme A spusti normalu na osu s (trouglom) i produži je na drugu stranu.','Šestarom prenesi rastojanje od podnožja normale M do A na suprotnu stranu da dobiješ A′.','Spoji preslikana temena i proveri da su dužine stranica ostale iste.'],
    pitfall:'Učenici često pogrešno nacrtaju da pravougaonik ima 4 ose simetrije (misle da su i dijagonale ose simetrije!). Presavij list papira po dijagonali — uglovi se NE poklapaju (osim kod kvadrata)!',
    remember:'Pravougaonik ima 2 ose simetrije, kvadrat 4, a krug beskonačno mnogo; osa s uvek polovi duž AA′ pod pravim uglom.',
    examples:[
      {
        title:'Osnosimetrična slika trougla u odnosu na pravu',
        statement:'Trougao ABC ima stranice 5 cm, 6 cm i 7 cm. Tačka A je udaljena 3 cm od ose simetrije s. Odredi obim njegove slike A′B′C′ i rastojanje |AA′|.',
        steps:['Osna simetrija čuva dužine stranica ⇒ obim je isti: 5 + 6 + 7 = 18 cm.','Osa s polovi duž AA′, pa je |AA′| = 2 · 3 = 6 cm.'],
        answer:'Obim je 18 cm, a |AA′| = 6 cm.'
      },
      {
        title:['Ose simetrije kod štampanih slova latinice','Осе симетрије код штампаних слова ћирилице'],
        statement:['Izdvoj slova koja imaju bar jednu osu simetrije: A, B, F, H, M, N, O, S, T.','Издвој слова која имају бар једну осу симетрије: А, В, Г, Ж, М, Н, О, П, Р, Т.'],
        steps:[
          ['Vertikalna osa: A, M, T, H, O.','Вертикална оса: А, Ж, М, Н, О, П, Т.'],
          ['Horizontalna osa: B, H, O.','Хоризонтална оса: В, Ж, Н, О.'],
          ['Nemaju osu simetrije: F, N, S (N i S imaju centar simetrije, ali nemaju osu!).','Немају осу симетрије: Г, Р.']
        ],
        answer:['Imaju osu simetrije: A, B, H, M, O, T (H i O imaju po 2 ose, a O kao krug beskonačno mnogo).','Имају осу симетрије: А, В, Ж, М, Н, О, П, Т (Ж, Н и О имају по 2 осе, а О као круг бесконачно много).']
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj pravu s i trougao ABC sa jedne njene strane. Konstruiši u svesci osnosimetričnu sliku A′B′C′.',hint:'Spusti normale iz A, B i C na pravu s i prenesi rastojanja na drugu stranu.',steps:['Iz svakog temena A, B i C spusti normalu na osu simetrije s i sa druge strane ose šestarom prenesi isto rastojanje da dobiješ A′, B′ i C′.','Spoji dobijena temena A′, B′ i C′: trougao A′B′C′ podudaran je sa trouglom ABC.'],answer:'Trougao A′B′C′ podudaran je trouglu ABC.'},
      {level:'basic',prompt:'Napiši u svesci koliko osa simetrije ima: a) kvadrat;  b) pravougaonik;  c) jednakostranični trougao;  d) opšti paralelogram.',hint:'Proveri presavijanjem u mislima ili na papiru.',steps:['Za svaku figuru proverimo kroz koje prave možemo da je presavijemo tako da se polovine potpuno poklope.','Kvadrat ima 4 ose (2 srednje linije + 2 dijagonale), pravougaonik 2, jednakostranični trougao 3, a opšti paralelogram 0 osa simetrije!'],answer:'a) 4;  b) 2;  c) 3;  d) 0.'},
      {level:'medium',prompt:'Tačka A′ je osnosimetrična slika tačke A u odnosu na pravu s. Ako je |AA′| = 15 cm, koliko je tačka A udaljena od ose s?',hint:'d(A, s) = |AA′| : 2.',steps:['Osa simetrije s je simetrala duži AA′, pa deli duž AA′ na dva jednaka dela: d(A, s) = |AA′| : 2.','Zamenimo |AA′| = 15 cm: d(A, s) = 15 : 2 = 7,5 cm.'],answer:'7,5 cm.'},
      {level:'medium',prompt:'Nacrtaj pravu s i duž <span class="segment-symbol">AB</span> koja SEČE pravu s u tački P. Konstruiši sliku <span class="segment-symbol">A′B′</span>. Kroz koju tačku na osi s prolazi i nova duž <span class="segment-symbol">A′B′</span>?',hint:'Tačka P leži na osi s, pa je nepokretna (P′ = P)!',steps:['Konstruiši slike krajnjih tačaka A′ i B′ sa suprotnih strana ose s i spoji ih u duž A′B′.','Svaka tačka na osi simetrije slika se sama u sebe (P′ = P), pa nova duž A′B′ takođe prolazi tačno kroz tačku P!'],answer:'Prolazi kroz istu tačku P ∈ s.'},
      {level:'advanced',prompt:'Tačke A i B leže sa ISTE strane prave s (npr. dve kuće sa iste strane reke). Kako ćeš pomoću osne simetrije pronaći tačku M na reci s tako da put |AM| + |MB| bude NAJKRAĆI mogući?',hint:'Preslikaj tačku B u B′ preko reke s, pa spoji A i B′ pravom linijom!',steps:['Konstruiši osnosimetričnu sliku B′ tačke B u odnosu na s.','Spoji A i B′: presek duži AB′ sa pravom s daje tačku M!','Pošto je |MB| = |MB′|, put |AM| + |MB| = |AM| + |MB′| = |AB′| je najkraći mogući!'],answer:'Tačka M je presek duži AB′ (gde je B′ osnosimetrična slika B) i prave s.'},
      {level:'advanced',prompt:'Jednakokraki trougao ABC (|AC| = |BC|) ima ugao pri vrhu ∠ACB = 40°. Koliki je ugao između kraka AC i ose simetrije trougla, i koliki su uglovi na osnovici?',hint:'Osa simetrije deli ugao pri vrhu na dva jednaka dela i normalna je na osnovicu!',steps:['Osa simetrije deli ∠ACB na dva ugla od po 40° : 2 = 20°.','Uglovi na osnovici su jednaki: (180° − 40°) : 2 = 70° svaki.'],answer:'Ugao sa osom je 20°; uglovi na osnovici su po 70°.'}
    ]
  },

  'simetrala-duzi':{
    summary:'Simetrala duži je prava koja prolazi kroz središte duži i normalna je na tu duž — a svaka njena tačka je jednako udaljena od krajeva duži.',
    goals:['Da konstruišeš simetralu duži samo šestarom i lenjirom (bez merenja!)','Da koristiš svojstvo |PA| = |PB| za svaku tačku P na simetrali duži AB','Da podeliš duž na 2, 4 ili 8 jednakih delova konstrukcijom simetrala'],
    keyIdea:'Simetrala duži AB je skup SVIH tačaka u ravni koje su podjednako udaljene od tačaka A i B!',
    formula:'P ∈ s(AB)  ⇔  |PA| = |PB|   |   M = s(AB) ∩ AB ⇒ |AM| = |MB| = |AB| : 2',
    keyFacts:['Otvor šestara pri konstrukciji simetrale MORA biti veći od polovine duži AB!','Simetrala duži je ujedno i osa simetrije te duži.','U trouglu, presek simetrala stranica je centar opisane kružnice (jednako udaljen od sva tri temena!).'],
    strategy:['Ubodi šestar u A sa otvorom većim od pola duži AB i nacrtaj dva luka (iznad i ispod duži).','ISTIM otvorom ubodi u B i preseci oba luka u tačkama X i Y.','Lenjirom spoji X i Y — prava XY je simetrala duži AB!'],
    pitfall:'Ako učenik uzme otvor šestara MANJI od polovine duži AB, lukovi se uopšte neće preseći! Uvek otvori šestar jasno preko polovine duži.',
    remember:'Svaka tačka na simetrali duži AB jednako je udaljena od A i od B (|PA| = |PB|)!',
    examples:[
      {
        title:'Podela duži na 4 jednaka dela bez merenja',
        statement:'Nacrtaj duž <span class="segment-symbol">AB</span> proizvoljne dužine (npr. 10 cm) i pomoću šestara i lenjira bez merenja podeli je na 4 jednaka dela.',
        steps:['Konstruiši simetralu duži AB da dobiješ njeno središte M (polovina duži).','Konstruiši simetralu duži AM (dobijaš tačku P) i simetralu duži MB (dobijaš tačku Q).','Tačke P, M, Q dele duž AB na 4 jednaka dela (po 2,5 cm).'],
        answer:'Tri konstrukcije simetrale dele duž na 4 jednaka dela.'
      },
      {
        title:'Obim trougla sa temenom na simetrali duži',
        statement:'Tačka P leži na simetrali duži <span class="segment-symbol">AB</span>. Ako je |AB| = 9 cm i obim trougla PAB iznosi 23 cm, odredi dužine |PA| i |PB|.',
        steps:['Pošto P pripada simetrali duži AB, važi |PA| = |PB|.','Zbir obe stranice: |PA| + |PB| = 23 − 9 = 14 cm.','|PA| = |PB| = 14 : 2 = 7 cm.'],
        answer:'|PA| = |PB| = 7 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj duž <span class="segment-symbol">AB</span> = 7 cm i konstruiši šestarom i lenjirom njenu simetralu. Izmeri lenjirom oba dela duži za proveru.',hint:'Otvor šestara neka bude npr. 5 cm (> 3,5 cm).',steps:['Nacrtaj lukove iz A i B sa otvorom 5 cm, spoji preseke X i Y.','Središte M deli duž na po 3,5 cm pod pravim uglom.'],answer:'|AM| = |MB| = 3,5 cm.'},
      {level:'basic',prompt:'Tačka K leži na simetrali duži <span class="segment-symbol">MN</span>. Ako je |KM| = 8,4 cm, kolika je dužina |KN|?',hint:'Svaka tačka simetrale je jednako udaljena od oba kraja.',steps:['Po osnovnoj osobini simetrale duži, svaka njena tačka jednako je udaljena od oba kraja duži (|KN| = |KM|).','Zato je |KN| = |KM| = 8,4 cm.'],answer:'8,4 cm.'},
      {level:'medium',prompt:'Tačka P leži na simetrali duži <span class="segment-symbol">AB</span>. Ako je |PA| = 6,5 cm i |AB| = 8 cm, izračunaj obim trougla PAB.',hint:'|PB| = |PA| = 6,5 cm.',steps:['Pošto P leži na simetrali duži AB, važi |PB| = |PA| = 6,5 cm (trougao PAB je jednakokrak).','Obim trougla je zbir sve tri stranice: O = 6,5 + 6,5 + 8 = 21 cm.'],answer:'21 cm.'},
      {level:'medium',prompt:'M je središte duži <span class="segment-symbol">AB</span>, a tačke A–M–B–C leže tim redom na istoj pravoj. Ako je |AB| = 18 cm i |MC| = 15 cm, odredi |BC|.',hint:'Prvo izračunaj |MB| = |AB| : 2 = 9 cm.',steps:['Pošto je M središte duži AB = 18 cm, važi |MB| = 18 : 2 = 9 cm.','Tačke leže redom M − B − C, pa je |BC| = |MC| − |MB| = 15 − 9 = 6 cm.'],answer:'|BC| = 6 cm.'},
      {level:'advanced',prompt:'Date su tri nekolinearne tačke A, B i C u svesci. Konstruiši tačku O koja je PODJEDNAKO udaljena od sve tri tačke A, B i C, pa nacrtaj kružnicu koja prolazi kroz A, B i C!',hint:'Konstruiši simetralu duži AB i simetralu duži BC — njihov presek je traženi centar O!',steps:['Svaka tačka na s(AB) ima |OA| = |OB|; svaka na s(BC) ima |OB| = |OC|.','U njihovom preseku O važi |OA| = |OB| = |OC|, pa kružnica k(O, |OA|) prolazi kroz A, B i C!'],answer:'Tačka O je presek simetrala duži AB i BC (centar opisane kružnice).'},
      {level:'advanced',prompt:'Dve tačke A i B su na rastojanju 6 cm. Konstruiši na zadatoj pravoj p (koja nije normalna na AB) tačku T za koju važi |TA| = |TB|.',hint:'Tačka T mora pripadati i pravoj p i simetrali duži AB!',steps:['Konstruiši simetralu s duži AB.','Presek prave p i simetrale s jeste jedina tačka T na p sa osobinom |TA| = |TB|.'],answer:'T = p ∩ s(AB).'}
    ]
  },

  'simetrala-ugla':{
    summary:'Simetrala ugla je poluprava iz temena ugla koja ga deli na dva jednaka ugla — i omogućava konstrukciju uglova od 90°, 45°, 60°, 30°, 15° samo šestarom!',
    goals:['Da konstruišeš simetralu datog ugla samo šestarom i lenjirom','Da konstruišeš karakteristične uglove (60°, 30°, 90°, 45°, 75°, 120°) bez uglomera','Da rešavaš zadatke sa simetralama susednih i suplementnih uglova'],
    keyIdea:'Svaka tačka na simetrali ugla podjednako je udaljena od oba kraka ugla, a ugao se deli tačno na pola (α : 2).',
    formula:'∠AOS = ∠SOB = ∠AOB : 2   |   Ugao između simetrala uporednih uglova uvek je 90°!',
    keyFacts:['Konstrukcija ugla od 60°: luk iz temena O preseče krak u A, pa istim otvorom iz A preseče prvi luk u B → ∠AOB = 60°!','Polovljenjem 60° dobijamo 30°, pa 15°; polovljenjem 90° dobijamo 45°, pa 22° 30′!','Ugao od 75° dobijamo kao 60° + 15° ili 45° + 30°!'],
    strategy:['Ubodi šestar u teme O i nacrtaj luk koji seče oba kraka ugla u tačkama M i N.','Iz tačaka M i N nacrtaj dva luka istog poluprečnika koji se seku u tački S unutar ugla.','Povuci polupravu [OS) — to je simetrala ugla!'],
    pitfall:'Pazi da pri konstrukciji preseka S iz M i N zadržiš POTPUNO ISTI otvor šestara za oba luka!',
    remember:'Šestarom bez uglomera konstruišemo 60° (jednakostranični trougao) i 90° (normala), a simetralom ih polovimo na 30°, 15°, 45°!',
    examples:[
      {
        title:'Ugao između simetrala uporednih uglova',
        statement:'Uglovi α i β su uporedni (susedni suplementni), a poluprave s₁ i s₂ su njihove simetrale. Koliki je ugao između s₁ i s₂ (čak i ako ne znamo koliki je α)?',
        steps:['Pošto su α i β uporedni, važi α + β = 180°.','Ugao između simetrala čine polovina od α i polovina od β: α/2 + β/2 = (α + β)/2 = 180° : 2 = 90°!','Ugao između simetrala uporednih uglova UVEK je prav ugao (90°)!'],
        answer:'Uvek je 90° (prav ugao).'
      },
      {
        title:'Konstrukcija ugla od 30° i 75° bez uglomera',
        statement:'Opiši i uradi u svesci konstrukciju ugla od 30° i ugla od 75° koristeći samo šestar i lenjir.',
        steps:['Konstruiši ugao od 60° (luk poluprečnika r iz O seče krak u A; luk istog r iz A seče prvi luk u B).','Konstruiši simetralu ugla od 60° → dobijaš 30°; simetralom od 30° dobijaš 15°.','Na ugao od 60° nadoveži ugao od 15° → 60° + 15° = 75°!'],
        answer:'Konstruisani uglovi 30° (= 60° : 2) i 75° (= 60° + 15°).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj uglomerom ugao od 80°, pa mu šestarom i lenjirom konstruiši simetralu. Izmeri oba dobijena dela za proveru.',hint:'Oba dela moraju imati tačno 40°.',steps:['Iz temena O opiši luk koji seče krake ugla od 80° u tačkama M i N.','Iz M i N opiši dva luka istog otvora šestara koja se seku u tački S, povuci polupravu [OS) i uglomerom proveri da oba dela imaju po 40°.'],answer:'Dobijaju se dva ugla od po 40°.'},
      {level:'basic',prompt:'Simetrala deli ugao od 126° 40′ na dva jednaka dela. Kolika je mera svakog dela?',hint:'Podeli posebno stepene i posebno minute sa 2.',steps:['Pošto su i 126 i 40 parni brojevi, delimo posebno stepene i posebno minute sa 2.','126° : 2 = 63° i 40′ : 2 = 20′, pa svaki dobijeni deo iznosi 63° 20′.'],answer:'63° 20′.'},
      {level:'medium',prompt:'Konstruiši samo šestarom i lenjirom ugao od 45° (polovljenjem pravog ugla od 90°).',hint:'Prvo konstruiši normalu (90°), pa njenu simetralu.',steps:['Na pravoj izaberi tačku O i konstruiši normalu u tački O (simetralu opruženog ugla od 180°) da dobiješ prav ugao od 90°.','Zatim šestarom konstruiši simetralu tog pravog ugla — dobijeni ugao iznosi 90° : 2 = 45°.'],answer:'Konstruisan ugao od 45°.'},
      {level:'medium',prompt:'Poluprava [OS) je simetrala ugla ∠AOB. Ako je ∠AOS = 34° 45′, koliki je ceo ugao ∠AOB i koliki je njegov suplement?',hint:'∠AOB = 2 · 34° 45′ = 68° 90′ = 69° 30′.',steps:['∠AOB = 69° 30′.','Suplement: 179° 60′ − 69° 30′ = 110° 30′.'],answer:'∠AOB = 69° 30′; suplement je 110° 30′.'},
      {level:'advanced',prompt:'Uglovi ∠AOB = 48° i ∠BOC = 76° su susedni (imaju zajednički krak OB). Izračunaj ugao između simetrala ova dva ugla!',hint:'Ugao između simetrala je polovina jednog + polovina drugog ugla.',steps:['Simetrala prvog ugla deli ga na dva dela od po 48° : 2 = 24°, a simetrala drugog ugla na dva dela od po 76° : 2 = 38°.','Ugao između simetrala je zbir ove dve polovine oko zajedničkog kraka OB: 24° + 38° = 62°.'],answer:'62°.'},
      {level:'advanced',prompt:'Konstruiši samo šestarom i lenjirom ugao od 105°.',hint:'105° = 90° + 15°, ili 105° = 60° + 45°!',steps:['Prvo šestarom konstruiši ugao od 60° (jednakostranični trougao) i u produžetku konstruiši prav ugao od 90°.','Polovljenjem pravog ugla dobijamo 45° i nadovezivanjem na 60° dobijamo 60° + 45° = 105° (ili 90° + 15°, gde je 15° četvrtina ugla od 60°).'],answer:'Konstruisan ugao od 105° (= 60° + 45°).'}
    ]
  },

  'mesovito-geometrija':{
    summary:'Mešovito vežbanje objedinjuje prave, duži, uglove, kružnice, simetrije i konstrukcije u složenije problemske zadatke pred završni test.',
    goals:['Da povežeš više geometrijskih svojstava u istom zadatku','Da izabereš odgovarajući pribor (lenjir, trougao, uglomer, šestar) za konstrukcije','Da samostalno proveravaš tačnost rezultata skicom i računom'],
    keyIdea:'Svaki složen geometrijski zadatak postaje lak čim nacrtaš urednu skicu, zapišeš šta je dato i označiš jednake duži i uglove!',
    formula:'Skica  →  Dato / Traži se  →  Svojstvo (90°, 180°, 360°, r, simetrala)  →  Račun i provera',
    keyFacts:['Kod zadataka sa uglovima proveri da li zbir daje 90° (komplement), 180° (suplement/prava) ili 360° (pun ugao).','Kod kružnice i prave uvek poredi d(O, p) sa poluprečnikom r (ne prečnikom!).','Središte duži, simetrala ugla, osna i centralna simetrija uvek stvaraju podudarne delove.'],
    strategy:['Pročitaj zadatak dvaput i podvuci sve brojne podatke i geometrijske reči (paralelno, normalno, simetrala, tangenta).','Nacrtaj jasnu skicu u svesci pre računanja.','Posle računanja proveri jedinice (cm ili °) i smislenost rezultata.'],
    pitfall:'Najčešća greška na mešovitim testovima je preskakanje skice — na skici se odmah vidi da li sabiramo ili oduzimamo duži/uglove!',
    remember:'Dobra skica u svesci je već pola rešenog geometrijskog zadatka!',
    examples:[
      {
        title:'Kombinacija uglova, simetrale i suplementa',
        statement:'Uglovi α i β su suplementni, a α = 56° 20′. Simetrala ugla β deli ga na dva jednaka ugla γ. Izračunaj meru ugla γ i njegov komplement.',
        steps:['β = 179° 60′ − 56° 20′ = 123° 40′.','γ = β : 2 = (122° 100′) : 2 = 61° 50′.','Komplement ugla γ: 89° 60′ − 61° 50′ = 28° 10′.'],
        answer:'γ = 61° 50′, a njegov komplement je 28° 10′.'
      },
      {
        title:'Kružnica, simetrala duži i obim',
        statement:'Kružnica k(O, 6 cm) ima tetivu AB dužine 8 cm. Tačka M je središte tetive AB. Koliki je obim trougla OAB i kolika je dužina <span class="segment-symbol">AM</span>?',
        steps:['|OA| = |OB| = r = 6 cm.','Obim trougla OAB: 6 + 6 + 8 = 20 cm.','|AM| = |AB| : 2 = 8 : 2 = 4 cm.'],
        answer:'Obim je 20 cm, a |AM| = 4 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Dva ugla oko iste tačke su 115° i 145°. Koliki je treći ugao ako sva tri zajedno čine pun ugao?',hint:'Pun ugao ima 360°.',steps:['Zbir uglova koji čine pun ugao iznosi 360°; prvo saberemo dva poznata ugla: 115° + 145° = 260°.','Treći ugao je razlika do 360°: 360° − 260° = 100°.'],answer:'100°.'},
      {level:'basic',prompt:'Kružnica ima prečnik 14 cm, a prava p je na rastojanju 7 cm od centra. Kako nazivamo pravu p i koliko zajedničkih tačaka ima sa kružnicom?',hint:'r = 14 : 2 = 7 cm = d(O, p).',steps:['Najpre iz prečnika d = 14 cm odredimo poluprečnik kružnice: r = 14 : 2 = 7 cm.','Pošto je rastojanje prave od centra jednako poluprečniku (d(O, p) = r = 7 cm), prava p je tangenta i ima 1 zajedničku tačku.'],answer:'Tangenta (1 zajednička tačka).'},
      {level:'medium',prompt:'Tačka M je središte duži <span class="segment-symbol">AB</span>, a A–M–B–C leže redom na pravoj. Ako je |AB| = 16 cm i |BC| = 5,5 cm, odredi |MC| i |AC|.',hint:'|MB| = 16 : 2 = 8 cm.',steps:['Pošto je M središte duži AB = 16 cm, važi |MB| = 16 : 2 = 8 cm.','Sabiramo uzastopne duži na pravoj: |MC| = |MB| + |BC| = 8 + 5,5 = 13,5 cm;  |AC| = |AB| + |BC| = 16 + 5,5 = 21,5 cm.'],answer:'|MC| = 13,5 cm, |AC| = 21,5 cm.'},
      {level:'medium',prompt:'Obim pravougaonika je 48 cm, a jedna stranica je za 4 cm duža od druge. Izračunaj stranice i dužinu jedne ose simetrije koja spaja središta dužih stranica.',hint:'Osa simetrije koja spaja središta dužih stranica jednaka je kraćoj stranici b!',steps:['a + b = 24 cm; (b + 4) + b = 24 ⇒ b = 10 cm, a = 14 cm.','Dužina tražene ose unutar pravougaonika je 10 cm.'],answer:'Stranice su 14 cm i 10 cm; dužina ose je 10 cm.'},
      {level:'advanced',prompt:'Konstruiši u svesci trougao kod kog je duž AB = 6 cm, ugao kod A je 60° (šestarom!), a tačka C leži na simetrali duži AB. Kakav je to trougao i koliki su mu uglovi?',hint:'Tačka C na simetrali duži AB daje |CA| = |CB|, a pošto je ∠CAB = 60°, i ∠CBA = 60°!',steps:['Pošto C leži na simetrali duži AB, važi |CA| = |CB| (trougao je jednakokrak sa uglom kod A od 60°, pa je i ugao kod B = 60°).','Treći ugao je 180° − 120° = 60°, pa je trougao jednakostraničan: sve tri stranice su po 6 cm i sva tri ugla po 60°!'],answer:'Jednakostranični trougao (stranice po 6 cm, uglovi po 60°).'},
      {level:'advanced',prompt:'Dve kružnice k₁(O₁, 5 cm) i k₂(O₂, 3 cm) seku se u tačkama A i B, a rastojanje centara je |O₁O₂| = 6 cm. Izračunaj obim četvorougla O₁AO₂B!',hint:'Sve četiri stranice četvorougla su poluprečnici jedne ili druge kružnice!',steps:['|O₁A| = |O₁B| = 5 cm;  |O₂A| = |O₂B| = 3 cm.','Obim četvorougla O₁AO₂B = 5 + 3 + 3 + 5 = 16 cm!'],answer:'16 cm.'}
    ]
  },

  /* ==================== PRIPREME ZA 1., 2., 3. I 4. PISMENI ZADATAK ==================== */
  'priprema-prvi-pismeni':{
    summary:'Kompletna priprema za prvi pismeni zadatak: prirodni brojevi, deljenje sa ostatkom, jednačine/nejednačine, skupovi i osnovni geometrijski pojmovi.',
    goals:['Da uvežbaš svih 5 tipova zadataka koji redovno dolaze na prvom pismenom','Da uradiš simulaciju celog pismenog zadatka u svesci za 45 minuta','Da proveriš svako rešenje i prepoznaš oblasti koje treba još malo ponoviti'],
    keyIdea:'Na prvom pismenom najvažniji su uredan postupak, tačan redosled operacija, pravilne skupovne oznake i skice u geometriji.',
    formula:'a = b·q + r (0 ≤ r < b)  |  |A ∪ B| = |A| + |B| − |A ∩ B|  |  |AB| = |AM| + |MB|',
    keyFacts:['Prvo reši lakše zadatke da dobiješ sigurnost i vreme za teže.','Kod jednačina OBAVEZNO uradi proveru zamenom!','Kod tekstualnih zadataka sa skupovima nacrtaj Venov dijagram.'],
    strategy:['Podeli list u svesci uredno na zadatke 1–6 (kao pravi pismeni!).','Pazi na zagrade i prednost množenja/deljenja u izrazima.','Poslednjih 5 minuta odvoj za proveru računa i jedinica mere.'],
    pitfall:'Najviše poena na 1. pismenom gubi se na brzopletom redosledu operacija (sabiranje pre množenja) i mešanju oznaka ∈ i ⊂ kod skupova!',
    remember:'Uredan postupak u svesci i provera svake jednačine donose sigurne poene na pismenom!',
    examples:[
      {
        title:'Tipičan zadatak sa jednačinom i skupom rešenja',
        statement:'Reši jednačinu 5 · (x − 6) + 14 = 49, a zatim odredi skup rešenja nejednačine 3 · y + 2 < 17 u skupu N.',
        steps:['Jednačina — odvojimo nepoznati sabirak: 5 · (x − 6) = 49 − 14 = 35.','Podelimo sa 5, pa saberemo sa 6: x − 6 = 35 : 5 = 7 ⇒ x = 7 + 6 = 13.','Nejednačina: 3 · y < 17 − 2 ⇒ 3 · y < 15 ⇒ y < 15 : 3 ⇒ y < 5.','U skupu prirodnih brojeva N rešenja su: S = {1, 2, 3, 4}.'],
        answer:'x = 13;  S = {1, 2, 3, 4}.'
      },
      {
        title:'Tipičan zadatak sa Venovim dijagramom',
        statement:'U odeljenju od 26 učenika 16 trenira plivanje, 13 tenis, a 6 oba sporta. Koliko učenika ne trenira nijedan od ta dva sporta?',
        steps:['Samo plivanje: 16 − 6 = 10; samo tenis: 13 − 6 = 7 učenika.','Bar jedan sport (unija): 10 + 6 + 7 = 23 (ili po formuli: 16 + 13 − 6 = 23).','Nijedan sport: 26 − 23 = 3 učenika.'],
        answer:'3 učenika.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj vrednost izraza: 120 − 6 · (18 − 72 : 9) + 15.',hint:'Prvo deljenje u zagradi, pa oduzimanje u zagradi, pa množenje.',steps:['72 : 9 = 8; 18 − 8 = 10; 6 · 10 = 60.','120 − 60 + 15 = 75.'],answer:'75.'},
      {level:'basic',prompt:'Pri deljenju broja a sa 13 dobijen je količnik 7 i ostatak 9. Odredi broj a.',hint:'a = 13 · 7 + 9.',steps:['Primenjujemo osnovnu formulu deljenja sa ostatkom: a = b · q + r = 13 · 7 + 9.','Prvo pomnožimo 13 · 7 = 91, pa dodamo ostatak: a = 91 + 9 = 100 (provera: 9 < 13).'],answer:'a = 100.'},
      {level:'medium',prompt:'Dati su skupovi A = {x ∈ N | 2 ≤ x ≤ 7} i B = {x ∈ N | x je paran i x ≤ 10}. Odredi A ∩ B, A ∪ B, A ∖ B i B ∖ A.',hint:'Prvo ispiši A i B nabrajanjem.',steps:['A = {2, 3, 4, 5, 6, 7}; B = {2, 4, 6, 8, 10}.','A ∩ B = {2, 4, 6}; A ∪ B = {2, 3, 4, 5, 6, 7, 8, 10}; A ∖ B = {3, 5, 7}; B ∖ A = {8, 10}.'],answer:'Presek {2,4,6}; unija {2,3,4,5,6,7,8,10}; A∖B={3,5,7}; B∖A={8,10}.'},
      {level:'medium',prompt:'Reši jednačinu: 96 − 4 · (2 · x + 3) = 20.',hint:'4 · (2 · x + 3) = 96 − 20 = 76.',steps:['Posmatramo 4 · (2 · x + 3) kao nepoznati umanjilac: 4 · (2 · x + 3) = 96 − 20 = 76.','Podelimo sa 4: 2 · x + 3 = 76 : 4 = 19 ⇒ 2 · x = 19 − 3 = 16 ⇒ x = 16 : 2 = 8.'],answer:'x = 8.'},
      {level:'advanced',prompt:'Na pravoj p redom leže tačke A, B, C, D. Ako je |AD| = 29 cm, |AC| = 19 cm i |BD| = 16 cm, odredi dužinu duži <span class="segment-symbol">BC</span>.',hint:'|CD| = 29 − 19 = 10 cm; |BC| = 16 − 10.',steps:['Pošto tačke leže redom A − B − C − D, prvo računamo |CD| = |AD| − |AC| = 29 − 19 = 10 cm.','Zatim iz |BD| = |BC| + |CD| dobijamo |BC| = 16 − 10 = 6 cm.'],answer:'|BC| = 6 cm.'},
      {level:'advanced',prompt:'U jednoj školi 28 učenika ide na hor, 21 na dramsku sekciju, 9 na obe sekcije, a 6 učenika ne ide ni na jednu. Koliko ukupno učenika učestvuje u anketi i koliko ih ide na TAČNO jednu sekciju?',hint:'Samo hor: 28 − 9; samo dramska: 21 − 9.',steps:['Samo hor: 19; samo dramska: 12 ⇒ tačno jedna sekcija: 19 + 12 = 31.','Ukupno: 19 + 9 + 12 + 6 = 46 učenika.'],answer:'Ukupno 46 učenika; tačno jednu sekciju pohađa 31 učenik.'}
    ]
  },

  'priprema-drugi-pismeni':{
    summary:'Kompletna priprema za drugi pismeni zadatak: deljivost, prosti brojevi, NZD, NZS, centralna simetrija, vektori, translacija, paralelogram i uvod u razlomke.',
    goals:['Da kombinuješ pravila deljivosti sa NZD i NZS tekstualnim zadacima','Da primeniš osobine centralne simetrije, translacije i paralelograma','Da tačno proširuješ, skraćuješ i upoređuješ razlomke'],
    keyIdea:'Drugi pismeni spaja teoriju brojeva (deljivost, NZD, NZS), geometrijske transformacije i osnove razlomaka.',
    formula:'NZD(a, b) · NZS(a, b) = a · b   |   a/b = (a·k)/(b·k)   |   O(paralelograma) = 2·(a + b)',
    keyFacts:['U tekstualnim zadacima: „najviše jednakih paketa“ → NZD; „kada će se opet sresti“ → NZS.','Kombinovana deljivost: 12 → 3 i 4; 15 → 3 i 5; 18 → 2 i 9; 45 → 5 i 9.','Kod razlomaka uvek skrati konačan rezultat do neskrativog oblika!'],
    strategy:['Pročitaj sve zadatke i zapiši pored svakog koje pravilo koristiš.','Kod rastavljanja na činioce i NZD/NZS radi uredno pored vertikalne crte.','U geometriji nacrtaj čistu skicu i jasno označi sve podatke.'],
    pitfall:'Pazi da ne zameniš NZD i NZS u tekstualnim zadacima i da pri skraćivanju razlomaka deliš OBA dela istim brojem!',
    remember:'Deljivost + NZD/NZS + razlomci + skice u geometriji = siguran uspeh na 2. pismenom!',
    examples:[
      {
        title:'Kombinovani zadatak iz deljivosti i NZD/NZS',
        statement:'Odredi NZD i NZS brojeva 36, 48 i 60, a zatim skrati razlomak 48/60 do neskrativog oblika.',
        steps:['Rastavimo na proste činioce: 36 = 2² · 3²;  48 = 2⁴ · 3;  60 = 2² · 3 · 5.','NZD = 2² · 3 = 12 (zajednički sa manjim izložiocima);  NZS = 2⁴ · 3² · 5 = 720.','Skratimo razlomak 48/60 sa NZD(48, 60) = 12: ~48^4/~60_5 = 4/5.'],
        answer:'NZD = 12, NZS = 720;  48/60 = 4/5.'
      },
      {
        title:'Paralelogram i razlomci',
        statement:'Obim paralelograma je 54 cm, a kraća stranica čini 4/5 duže stranice. Odredi obe stranice paralelograma.',
        steps:['Poluobim: a + b = 54 : 2 = 27 cm.','Ako je a = 5 delova, b = 4 dela, ukupno 9 delova = 27 cm ⇒ 1 deo = 3 cm.','a = 15 cm, b = 12 cm.'],
        answer:'15 cm i 12 cm.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Rastavi na proste činioce brojeve 72 i 108, pa odredi njihov NZD i NZS.',hint:'72 = 2³ · 3², 108 = 2² · 3³.',steps:['NZD(72, 108) = 2² · 3² = 36.','NZS(72, 108) = 2³ · 3³ = 216.'],answer:'NZD = 36, NZS = 216.'},
      {level:'basic',prompt:'Poređaj od najmanjeg ka najvećem: 3/4, 2/3, 5/6, 7/12.',hint:'Svedi sve na imenilac 12.',steps:['Svedemo sve razlomke na zajednički imenilac NZS(4, 3, 6, 12) = 12: 3/4 = 9/12,  2/3 = 8/12,  5/6 = 10/12,  7/12 = 7/12.','Poredimo brojioce (7 < 8 < 9 < 10) i vraćamo polazne razlomke: 7/12 < 2/3 < 3/4 < 5/6.'],answer:'7/12 < 2/3 < 3/4 < 5/6.'},
      {level:'medium',prompt:'Odredi sve brojeve oblika 4a5b koji su deljivi sa 15.',hint:'Prvo b ∈ {0, 5}, pa za svaki slučaj proveri deljivost sa 3.',steps:['b = 0: 9 + a ⇒ a ∈ {0, 3, 6, 9} (4050, 4350, 4650, 4950).','b = 5: 14 + a ⇒ a ∈ {1, 4, 7} (4155, 4455, 4755).'],answer:'4 050, 4 350, 4 650, 4 950, 4 155, 4 455 i 4 755.'},
      {level:'medium',prompt:'U paralelogramu je jedan ugao za 36° veći od susednog ugla. Odredi sve uglove paralelograma.',hint:'α + (α + 36°) = 180°.',steps:['Susedni uglovi paralelograma su suplementni: α + (α + 36°) = 180° ⇒ 2α + 36° = 180° ⇒ 2α = 144°.','Dobijamo α = 144° : 2 = 72° i β = 72° + 36° = 108°, pa su uglovi 72°, 108°, 72° i 108°.'],answer:'72°, 108°, 72° i 108°.'},
      {level:'advanced',prompt:'Sa iste stanice u 8:00 kreću dva tramvaja. Prvi se vraća svakih 18 min, a drugi svakih 24 min. U koliko sati će se ponovo sresti na polaznoj stanici i koliko krugova će do tada preći svaki?',hint:'NZS(18, 24) = 72 min.',steps:['72 min = 1 h 12 min ⇒ sresti će se u 9:12.','Prvi pređe 72 : 18 = 4 kruga, a drugi 72 : 24 = 3 kruga.'],answer:'U 9:12; prvi 4 kruga, drugi 3 kruga.'},
      {level:'advanced',prompt:'Za dva broja je NZD(a, b) = 14, NZS(a, b) = 210, a jedan broj je 42. Odredi drugi broj b i zapiši razlomak 42/b u neskrativom obliku.',hint:'14 · 210 = 42 · b.',steps:['b = (14 · 210) : 42 = 210 : 3 = 70.','42/70 = (42:14)/(70:14) = 3/5.'],answer:'b = 70;  42/70 = 3/5.'}
    ]
  },

  'priprema-treci-pismeni':{
    summary:'Kompletna priprema za treći pismeni zadatak: sve četiri operacije sa razlomcima i decimalnim brojevima, jednačine, brojevni izrazi i tekstualni problemi.',
    goals:['Da rešavaš složene brojevne izraze sa razlomcima i decimalnim brojevima','Da rešavaš jednačine sa razlomcima i decimalnim brojevima','Da primeniš razlomke i decimalne brojeve u realnim tekstualnim zadacima'],
    keyIdea:'Na trećem pismenom pobeđuje urednost: pravi izbor zapisa (razlomci vs decimalni), skraćivanje pre množenja i precizno vođenje decimalnog zareza!',
    formula:'Zagrade → Množenje/Deljenje → Sabiranje/Oduzimanje   |   a/b : c/d = a/b · d/c',
    keyFacts:['Ako se javlja 1/3, 1/6, 1/7 ili 1/9 — radi u razlomcima!','Pri deljenju decimalnih brojeva uvek oslobodi delilac decimala.','Kod oduzimanja mešovitih brojeva proveri pozajmljivanje 1 celog.'],
    strategy:['Pregledaj ceo izraz pre nego što počneš da računaš.','Svaki korak piši u novom redu ispod znaka =.','Rezultat u razlomcima obavezno skrati i pretvori u mešoviti broj ako je nepravi.'],
    pitfall:'Najčešće greške na 3. pismenom: sabiranje pre množenja, skraćivanje pre okretanja kod deljenja razlomaka i pogrešno mesto zareza pri deljenju decimalnih brojeva.',
    remember:'Skrati pre množenja, obrni drugi kod deljenja, poravnaj zareze kod sabiranja i oduzimanja!',
    examples:[
      {
        title:'Kompletan brojevni izraz za 3. pismeni',
        statement:'Izračunaj: (3 1/4 − 1,75) : 5/6 + 0,4 · 2 1/2.',
        steps:['Prvo zagrada: 3 1/4 = 3,25 ⇒ 3,25 − 1,75 = 1,5 = ~15^3/~10_2 = 3/2.','Deljenje (okrećemo drugi i skraćujemo 6 i 2 sa 2): 3/2 : 5/6 = 3/~2_1 · ~6^3/5 = (3 · 3)/(1 · 5) = 9/5 = 1,8.','Množenje (2 1/2 = 2,5): 0,4 · 2,5 = 1.','Na kraju sabiramo: 1,8 + 1 = 2,8 (= 2 ~8^4/~10_5 = 2 4/5).'],
        answer:'2,8 (tj. 2 4/5).'
      },
      {
        title:'Jednačina sa razlomcima i decimalnim brojevima',
        statement:'Reši jednačinu: (x + 1,25) : 3/4 = 4,8.',
        steps:['3/4 = 0,75 ⇒ x + 1,25 = 4,8 · 0,75.','4,8 · 0,75 = 3,6.','x = 3,60 − 1,25 = 2,35 (= 2 7/20).'],
        answer:'x = 2,35 (tj. 2 7/20).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj u svesci: a) 2 3/4 + 1 5/6;  b) 5 1/3 − 2 5/6.',hint:'Nađi NZS imenilaca i pazi na prelaz celog broja.',steps:['a) 2 9/12 + 1 10/12 = 3 19/12 = 4 7/12.','b) 5 2/6 − 2 5/6 = 4 8/6 − 2 5/6 = 2 3/6 = 2 1/2.'],answer:'a) 4 7/12;  b) 2 1/2.'},
      {level:'basic',prompt:'Izračunaj: a) 3,75 · 0,8;  b) 9,36 : 2,4.',hint:'U b) pomeri zarez za 1 mesto udesno: 93,6 : 24.',steps:['a) 375 · 8 = 3 000 (3 decimale) ⇒ 3.','b) 93,6 : 24 = 3,9.'],answer:'a) 3;  b) 3,9.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: (4 1/2 − 2 3/5) · 5/19 + 1,5.',hint:'Prvo izračunaj razliku u zagradi sa imeniocem 10.',steps:['4 5/10 − 2 6/10 = 3 15/10 − 2 6/10 = 1 9/10 = 19/10.','(19/10) · (5/19) = 1/2 = 0,5.','0,5 + 1,5 = 2.'],answer:'2.'},
      {level:'medium',prompt:'Reši jednačinu: 3,6 · x − 1,45 = 7,55.',hint:'Prvo dodaj 1,45 desnoj strani.',steps:['Nepoznati umanjenik je 3,6 · x: 3,6 · x = 7,55 + 1,45 = 9.','Oslobodimo delilac decimale (pomnožimo oba broja sa 10): x = 9 : 3,6 = 90 : 36 = ~90^5/~36_2 = 5/2 = 2,5.'],answer:'x = 2,5.'},
      {level:'advanced',prompt:'Izračunaj složeni izraz: [5,2 − (1 2/3 + 0,5) : 13/12] · 1,25.',hint:'Zbog 2/3 zagrade izračunaj u razlomcima: 1 2/3 + 1/2 = 13/6!',steps:['1 2/3 + 1/2 = 5/3 + 1/2 = 10/6 + 3/6 = 13/6.','(13/6) : (13/12) = (13/6) · (12/13) = 2.','5,2 − 2 = 3,2.','3,2 · 1,25 = 4.'],answer:'4.'},
      {level:'advanced',prompt:'U rezervoaru je bilo 60 litara goriva. Automobil je na prvom delu puta potrošio 2/5 goriva, a na drugom delu 0,25 OSTATKA. Koliko litara goriva je ostalo u rezervoaru?',hint:'0,25 = 1/4 ostatka posle prvog dela puta.',steps:['Prvi deo: (2/5) · 60 = 24 l; ostatak = 60 − 24 = 36 l.','Drugi deo: 0,25 · 36 = 9 l.','Na kraju ostaje: 36 − 9 = 27 litara.'],answer:'Ostalo je 27 litara goriva.'}
    ]
  },

  'priprema-cetvrti-pismeni':{
    summary:'Kompletna priprema za četvrti (završni) pismeni zadatak: uglovi, računanje u stepenima i minutima, kružnica i prava, osna simetrija, simetrale i završno ponavljanje 5. razreda.',
    goals:['Da rešavaš zadatke sa uglovima (stepeni/minuti, komplement, suplement, simetrale)','Da primeniš svojstva kružnice, tangente, osne simetrije i simetrale duži','Da povežeš geometriju sa razlomcima i decimalnim brojevima u završnim zadacima'],
    keyIdea:'Četvrti pismeni kruniše ceo 5. razred: precizne konstrukcije i skice u geometriji + siguran račun sa uglovima i brojevima.',
    formula:'1° = 60′  |  90° = 89° 60′  |  180° = 179° 60′  |  d = r (tangenta)  |  |PA| = |PB|',
    keyFacts:['Na pismeni obavezno ponesi naoštrenu olovku, lenjir, dva trougla, šestar i uglomer!','Kod svakog geometrijskog zadatka prvo nacrtaj skicu, makar bila i slobodnom rukom.','Kod računanja sa uglovima proveri da minuti u rezultatu budu manji od 60′.'],
    strategy:['Odvoj 5 minuta za čitanje svih zadataka i izbor redosleda rešavanja.','U konstrukcijama ostavi vidljive lukove šestara — oni su dokaz postupka!','Na kraju proveri sve jedinice (° , ′ , cm , cm²).'],
    pitfall:'Najčešće greške na 4. pismenom: pozajmljivanje 1° kao 100′ umesto 60′, brisanje pomoćnih lukova konstrukcije i zaboravljanje da se prečnik podeli sa 2 pre poređenja sa d(O, p).',
    remember:'Čista skica + vidljivi lukovi konstrukcije + tačan račun u stepenima i minutima = odlična zaključna ocena!',
    examples:[
      {
        title:'Zadatak sa uglovima i simetralom za 4. pismeni',
        statement:'Dva suplementna ugla α i β imaju osobinu da je α = 63° 24′. Izračunaj β, a zatim ugao koji simetrala ugla β gradi sa njegovim krakom.',
        steps:['Suplementni uglovi u zbiru daju 180°, pa pozajmimo 1° (= 60′): 180° = 179° 60′.','Oduzmemo: β = 179° 60′ − 63° 24′ = (179 − 63)° (60 − 24)′ = 116° 36′.','Simetrala deli ugao β na dva jednaka dela: 116° 36′ : 2 = 58° 18′.'],
        answer:'β = 116° 36′; polovina je 58° 18′.'
      },
      {
        title:'Završni mešoviti zadatak (geometrija + decimalni brojevi)',
        statement:'Obim pravougaonika je 28,4 cm, a jedna stranica je 8,7 cm. Izračunaj drugu stranicu i površinu tog pravougaonika.',
        steps:['Poluobim: a + b = 28,4 : 2 = 14,2 cm.','Druga stranica: b = 14,2 − 8,7 = 5,5 cm.','Površina: P = 8,7 · 5,5 = 47,85 cm².'],
        answer:'Druga stranica je 5,5 cm, a površina 47,85 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj u svesci: a) 34° 48′ + 27° 35′;  b) 90° − 41° 26′.',hint:'U b) koristi 89° 60′.',steps:['a) 61° 83′ = 62° 23′.','b) 89° 60′ − 41° 26′ = 48° 34′.'],answer:'a) 62° 23′;  b) 48° 34′.'},
      {level:'basic',prompt:'Kružnica ima prečnik 18 cm. Odredi položaj prave p i broj preseka ako je d(O, p) = 7,5 cm.',hint:'r = 18 : 2 = 9 cm.',steps:['Najpre iz prečnika d = 18 cm izračunamo poluprečnik: r = 18 : 2 = 9 cm.','Poredimo rastojanje sa poluprečnikom: 7,5 cm < 9 cm ⇒ prava p je sečica i ima 2 zajedničke tačke sa kružnicom.'],answer:'Sečica (2 zajedničke tačke).'},
      {level:'medium',prompt:'Tačka P pripada simetrali duži <span class="segment-symbol">AB</span>. Ako je |AB| = 11 cm, a obim trougla PAB iznosi 28 cm, odredi dužine |PA| i |PB|.',hint:'|PA| = |PB| = (28 − 11) : 2.',steps:['Pošto P pripada simetrali duži AB, važi |PA| = |PB|, pa iz obima sledi: 2 · |PA| + 11 = 28 cm ⇒ 2 · |PA| = 17 cm.','Podelimo sa 2: |PA| = |PB| = 17 : 2 = 8,5 cm.'],answer:'|PA| = |PB| = 8,5 cm.'},
      {level:'medium',prompt:'Izračunaj: (125° 36′) : 3 + 2 · (14° 42′).',hint:'Prvo izračunaj deljenje i množenje, pa saberi rezultate.',steps:['125° 36′ = 123° 156′ ⇒ : 3 = 41° 52′.','2 · (14° 42′) = 28° 84′ = 29° 24′.','41° 52′ + 29° 24′ = 70° 76′ = 71° 16′.'],answer:'71° 16′.'},
      {level:'advanced',prompt:'Konstruiši samo šestarom i lenjirom ugao od 75° i njegovu simetralu, pa izračunaj koliki je svaki dobijeni deo u stepenima i minutima.',hint:'75° = 60° + 15°; polovina od 75° je 37,5° = 37° 30′.',steps:['Konstruiši 60° + 15° = 75°, zatim simetralu.','75° : 2 = 37° 30′.'],answer:'Svaki deo iznosi 37° 30′.'},
      {level:'advanced',prompt:'Tačka A je udaljena 3,5 cm od ose simetrije s, a tačka B leži na samoj osi s. Ako je obim trougla ABA′ jednak 21 cm (gde je A′ slika tačke A), odredi dužinu |AB|.',hint:'|AA′| = 2 · 3,5 = 7 cm, a zbog simetrije je |BA| = |BA′|!',steps:['|AA′| = 7 cm; |BA| + |BA′| = 21 − 7 = 14 cm.','Pošto je |BA| = |BA′|, sledi |AB| = 14 : 2 = 7 cm (trougao ABA′ je jednakostraničan!).'],answer:'|AB| = 7 cm.'}
    ]
  }
});
})();
