(function(){
const R=window.MatematikONWorkbookHelpers?.register;
if(!R)return;

R({
  ostatak:{
    summary:'Deljenje prirodnih brojeva sa ostatkom povezuje deljenik, delilac, količnik i ostatak u osnovnu jednakost.',
    goals:['Da zapišeš svako deljenje u obliku a = b · q + r','Da zapamtiš da je ostatak uvek strogo manji od delioca (0 ≤ r < b)','Da rešiš složenije tekstualne zadatke gde treba pronaći nepoznat deljenik ili delilac'],
    keyIdea:'Kada broj a podelimo brojem b (b ≠ 0), dobijamo jedinstven količnik q i ostatak r manji od b.',
    formula:'a = b · q + r,   0 ≤ r < b',
    keyFacts:['Ako je r = 0, kažemo da je broj a deljiv brojem b.','Najveći mogući ostatak pri deljenju brojem b iznosi b − 1.','Tačnost deljenja uvek proveravamo množenjem b · q i dodavanjem ostatka r.'],
    strategy:['Podeli deljenik deliocem i zapiši ceo količnik q.','Izračunaj ostatak: r = a − b · q.','Obavezno proveri da li je 0 ≤ r < b.','Kod tekstualnih zadataka pažljivo proveri da li odgovor traži q, r ili q + 1 (npr. broj kutija ili autobusa).'],
    pitfall:'Najčešća greška je da ostatak ostane veći ili jednak deliocu (npr. 29 = 4 · 6 + 5 je pogrešno jer je 5 > 4; tačno je 29 = 4 · 7 + 1).',
    remember:'U svakom deljenju sa ostatkom važe oba uslova: a = b · q + r i 0 ≤ r < b.',
    examples:[
      {
        title:'Određivanje nepoznatog deljenika',
        statement:'Pri deljenju jednog prirodnog broja brojem 14 dobijen je količnik 9 i najveći mogući ostatak. Odredi taj broj.',
        steps:['Delilac je b = 14, količnik je q = 9.','Najveći mogući ostatak pri deljenju sa 14 je r = 14 − 1 = 13.','Primenimo formulu: a = 14 · 9 + 13 = 126 + 13 = 139.'],
        answer:'Traženi broj je 139.'
      },
      {
        title:'Tekstualni problem sa pakovanjem i ostatkom',
        statement:'U pekari je ispečeno 142 kifle koje treba spakovati u kutije po 12 kifli. Koliko punih kutija će biti spakovano, koliko kifli ostaje, i koliko najmanje kutija treba ako sve kifle moraju da stanu?',
        steps:['Podelimo 142 sa 12: 142 = 12 · 11 + 10 (količnik q = 11, ostatak r = 10).','Punih kutija je 11, a ostaje 10 kifli.','Pošto i preostalih 10 kifli zahteva još jednu kutiju, ukupno je potrebno 11 + 1 = 12 kutija.'],
        answer:'11 punih kutija, ostaje 10 kifli; za sve kifle potrebno je 12 kutija.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Podeli sa ostatkom i zapiši proveru u obliku a = b · q + r: a) 87 : 9;  b) 134 : 15.',hint:'Pronađi najveći sadržalac delioca koji nije veći od deljenika, pa izračunaj razliku.',steps:['a) 87 : 9 = 9 i ostatak 6, jer je 9 · 9 + 6 = 81 + 6 = 87 (0 ≤ 6 < 9).','b) 134 : 15 = 8 i ostatak 14, jer je 15 · 8 + 14 = 120 + 14 = 134 (0 ≤ 14 < 15).'],answer:'a) q = 9, r = 6;  b) q = 8, r = 14.'},
      {level:'basic',prompt:'Koji su svi mogući ostaci pri deljenju prirodnog broja brojem 7?',hint:'Ostatak može biti i nula, ali mora biti strogo manji od 7.',steps:['Pri deljenju brojem 7 ostatak r mora biti nenegativan i strogo manji od delioca: 0 ≤ r < 7.','Svi celi brojevi koji ispunjavaju ovaj uslov su: 0, 1, 2, 3, 4, 5 i 6 (ukupno 7 mogućih ostataka).'],answer:'0, 1, 2, 3, 4, 5 i 6.'},
      {level:'medium',prompt:'Pri deljenju broja a brojem 18 dobijen je količnik 12 i ostatak 11. Odredi broj a, a zatim izračunaj koliko najmanje treba dodati broju a da bude deljiv sa 18.',hint:'Prvo izračunaj a = 18 · 12 + 11, a dopuna do delioca je 18 − r.',steps:['a = 18 · 12 + 11 = 216 + 11 = 227.','Da bi broj bio deljiv sa 18 bez ostatka, ostatak 11 dopunjujemo do 18: 18 − 11 = 7.','Provera: 227 + 7 = 234 = 18 · 13.'],answer:'a = 227; najmanje treba dodati 7.'},
      {level:'medium',prompt:'Na ekskurziju ide 163 učenika i 9 nastavnika. U jedan autobus staje 48 putnika. Koliko najmanje autobusa treba iznajmiti i koliko će slobodnih mesta ostati u poslednjem autobusu?',hint:'Prvo saberi ukupan broj putnika (učenici + nastavnici), pa podeli sa 48.',steps:['Ukupno putnika: 163 + 9 = 172.','Delimo 172 : 48 = 3 i ostatak 28 (48 · 3 = 144; 172 − 144 = 28).','Potrebno je 3 + 1 = 4 autobusa.','U poslednjem autobusu je 28 putnika, pa ostaje 48 − 28 = 20 slobodnih mesta.'],answer:'4 autobusa; ostaje 20 slobodnih mesta.'},
      {level:'advanced',prompt:'Deljenik je 115, količnik je 8, a ostatak je 3. Odredi nepoznati delilac b.',hint:'U jednakosti 115 = b · 8 + 3 najpre oduzmi ostatak od deljenika.',steps:['Zapišemo jednakost: 115 = b · 8 + 3.','Oduzmemo ostatak: b · 8 = 115 − 3 = 112.','Podelimo sa 8: b = 112 : 8 = 14.','Provera: 3 < 14 i 14 · 8 + 3 = 115.'],answer:'b = 14.'},
      {level:'advanced',prompt:'Odredi sve prirodne brojeve koji pri deljenju brojem 6 daju isti količnik i ostatak (količnik i ostatak nisu nula).',hint:'Zapiši broj kao a = 6 · r + r = 7 · r za sve nenulte ostatke r < 6.',steps:['Neka je q = r, pri čemu je 1 ≤ r < 6, odnosno r ∈ {1, 2, 3, 4, 5}.','Tada je a = 6 · r + r = 7 · r.','Zamenom r = 1, 2, 3, 4, 5 dobijamo brojeve: 7, 14, 21, 28 i 35.'],answer:'7, 14, 21, 28 i 35.'}
    ]
  },

  jednacine:{
    summary:'Jednačine i nejednačine sa prirodnim brojevima i nulom rešavamo primenom veza između računskih operacija.',
    goals:['Da rešiš jednačine sa sabiranjem, oduzimanjem, množenjem i deljenjem, uključujući dvostepene jednačine','Da odrediš skup rešenja nejednačine u skupu N₀','Da postaviš i rešiš jednačinu iz tekstualnog problema'],
    keyIdea:'Nepoznatu oslobađamo korak po korak suprotnim operacijama, a kod jednačine svako rešenje proveravamo zamenom.',
    formula:'a · x + b = c  ⇒  a · x = c − b  ⇒  x = (c − b) : a',
    keyFacts:['Jednačina ima najčešće jedno rešenje, dok nejednačina najčešće ima skup rešenja.','U skupu N₀ (prirodni brojevi i nula) nula jeste dozvoljeno rešenje, a u skupu N nije.','Zagrada se u jednačini prvo posmatra kao jedan ceo nepoznati izraz.'],
    strategy:['Prepoznaj koja operacija se vrši poslednja — nju poništavaš prvu.','Ako postoji zagrada sa x, ceo izraz u zagradi posmatraj kao nepoznatu celinu.','Rešenje uvek proveri zamenom u početnu jednačinu.','Kod nejednačine zapiši skup svih rešenja u vitičastim zagradama { ... }.'],
    pitfall:'Kod jednačine 42 − x = 19 učenici često sabiraju 42 + 19 umesto da oduzmu: nepoznati umanjilac dobijamo oduzimanjem razlike od umanjenika (x = 42 − 19 = 23).',
    remember:'Nepoznati umanjilac i nepoznati delilac uvek se dobijaju oduzimanjem, odnosno deljenjem (ne sabiranjem/množenjem)!',
    examples:[
      {
        title:'Dvostepena jednačina sa zagradom',
        statement:'Reši jednačinu 4 · (x − 7) + 12 = 60 i proveri rešenje.',
        steps:['Posmatramo 4 · (x − 7) kao nepoznati sabirak: 4 · (x − 7) = 60 − 12 = 48.','Sada je (x − 7) nepoznati činilac: x − 7 = 48 : 4 = 12.','Nepoznati umanjenik: x = 12 + 7 = 19.','Provera: 4 · (19 − 7) + 12 = 4 · 12 + 12 = 48 + 12 = 60.'],
        answer:'x = 19.'
      },
      {
        title:'Tekstualni problem sa postavljanjem jednačine',
        statement:'Miloš je zamislio broj, pomnožio ga sa 5, od proizvoda oduzeo 18 i dobio 47. Koji broj je zamislio?',
        steps:['Neka je zamišljeni broj x.','Zapišemo tekst kao jednačinu: 5 · x − 18 = 47.','Nepoznati umanjenik: 5 · x = 47 + 18 = 65.','Podelimo sa 5: x = 65 : 5 = 13.'],
        answer:'Miloš je zamislio broj 13.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Reši jednačine u skupu N₀ i uradi proveru: a) x + 38 = 91;  b) 74 − x = 29;  c) 9 · x = 108.',hint:'Za svaki slučaj odredi šta je nepoznato (sabirak, umanjilac ili činilac).',steps:['a) x = 91 − 38 = 53 (provera: 53 + 38 = 91).','b) x = 74 − 29 = 45 (provera: 74 − 45 = 29).','c) x = 108 : 9 = 12 (provera: 9 · 12 = 108).'],answer:'a) x = 53;  b) x = 45;  c) x = 12.'},
      {level:'basic',prompt:'Odredi skup rešenja nejednačine x + 6 < 11 u skupu N₀.',hint:'Prvo odredi x < 11 − 6, pa ispiši sve brojeve iz N₀ manje od tog broja.',steps:['x < 11 − 6, tj. x < 5.','U skupu N₀ (sa nulom) brojevi manji od 5 su 0, 1, 2, 3, 4.'],answer:'S = {0, 1, 2, 3, 4}.'},
      {level:'medium',prompt:'Reši jednačine: a) 3 · x + 17 = 62;  b) (x + 14) : 6 = 9.',hint:'Prvo izdvoji izraz 3 · x, odnosno zagradu (x + 14).',steps:['a) 3 · x = 62 − 17 = 45 ⇒ x = 45 : 3 = 15.','b) x + 14 = 9 · 6 = 54 ⇒ x = 54 − 14 = 40.'],answer:'a) x = 15;  b) x = 40.'},
      {level:'medium',prompt:'Odredi skup rešenja nejednačine 2 · x + 3 ≤ 15 u skupu prirodnih brojeva N.',hint:'Reši 2 · x ≤ 12, pa pazi da u skupu N ne uključuješ nulu.',steps:['2 · x ≤ 15 − 3 ⇒ 2 · x ≤ 12 ⇒ x ≤ 6.','Pošto tražimo prirodne brojeve (N), počinjemo od 1.'],answer:'S = {1, 2, 3, 4, 5, 6}.'},
      {level:'advanced',prompt:'Reši složeniju jednačinu: 120 − 5 · (2 · x − 3) = 45.',hint:'Posmatraj 5 · (2 · x − 3) kao nepoznati umanjilac.',steps:['5 · (2 · x − 3) = 120 − 45 = 75.','2 · x − 3 = 75 : 5 = 15.','2 · x = 15 + 3 = 18 ⇒ x = 9.','Provera: 120 − 5 · (18 − 3) = 120 − 75 = 45.'],answer:'x = 9.'},
      {level:'advanced',prompt:'Zbir tri uzastopna prirodna broja je 78. Postavi jednačinu i odredi ta tri broja.',hint:'Označimo najmanji broj sa x; sledeća dva uzastopna broja su x + 1 i x + 2.',steps:['Postavljamo jednačinu: x + (x + 1) + (x + 2) = 78.','Sredimo levu stranu: 3 · x + 3 = 78.','3 · x = 75 ⇒ x = 25.','Tri broja su 25, 26 i 27 (provera: 25 + 26 + 27 = 78).'],answer:'25, 26 i 27.'}
    ]
  },

  pridruzivanje:{
    summary:'Pridruživanje povezuje elemente dva skupa po određenom pravilu, u tabeli, dijagramom ili formulom.',
    goals:['Da prepoznaš pravilo pridruživanja iz tabele ili streličastog dijagrama','Da izračunaš pridružene vrednosti za date ulazne brojeve','Da pronađeš nepoznati ulaz kada je poznat izlaz i pravilo'],
    keyIdea:'Pridruživanje svakom elementu prvog skupa dodeljuje odgovarajući element drugog skupa po jasnom pravilu.',
    formula:'x  ↦  a · x + b   (npr. x ↦ 2 · x + 3)',
    keyFacts:['Pridruživanje možemo zapisati rečima, tabelom, streličastim dijagramom ili formulom.','Za dati ulaz x, izlaz y dobijamo direktnim računanjem po pravilu.','Ako je dat izlaz y, ulaz x nalazimo rešavanjem jednačine.'],
    strategy:['Uporedi parove (x, y) u tabeli i uoči za koliko se y menja kada se x poveća za 1.','Proveri pretpostavljeno pravilo na svim parovima u tabeli, ne samo na prvom!','Za traženje ulaza iz izlaza, postavi i reši jednačinu.'],
    pitfall:'Učenici često pogode pravilo na prvom paru (npr. 2 ↦ 6 kao +4), ali zaborave da provere drugi par (3 ↦ 9 nije +4, već ·3)!',
    remember:'Pravilo pridruživanja je tačno tek kada važi za svaki par brojeva u tabeli.',
    examples:[
      {
        title:'Popunjavanje tabele i obrnuti korak',
        statement:'Dato je pravilo pridruživanja x ↦ 3 · x − 2. Odredi izlaze za x = 2, 5, 8, a zatim odredi x ako je izlaz 28.',
        steps:['Za x = 2: 3 · 2 − 2 = 4.','Za x = 5: 3 · 5 − 2 = 13.','Za x = 8: 3 · 8 − 2 = 22.','Za izlaz 28 rešavamo: 3 · x − 2 = 28 ⇒ 3 · x = 30 ⇒ x = 10.'],
        answer:'Izlazi su 4, 13, 22; za izlaz 28 je x = 10.'
      },
      {
        title:'Otkrivanje pravila iz tabele',
        statement:'U tabeli su dati parovi (x, y): (1, 5), (2, 9), (3, 13), (4, 17). Otkrij pravilo i odredi y za x = 15.',
        steps:['Kada x poraste za 1, y poraste za 4 (9 − 5 = 4, 13 − 9 = 4), pa pravilo sadrži 4 · x.','Za x = 1 je 4 · 1 = 4, a treba 5, pa dodajemo 1: pravilo je x ↦ 4 · x + 1.','Provera za x = 4: 4 · 4 + 1 = 17 (tačno!).','Za x = 15: y = 4 · 15 + 1 = 61.'],
        answer:'Pravilo je x ↦ 4 · x + 1; za x = 15 dobija se y = 61.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Pravilo pridruživanja je „broju x pridruži broj za 7 veći“. Popuni u svesci tabelu za x ∈ {3, 8, 15, 24}.',hint:'Svakom broju x dodaj 7.',steps:['Pravilo zapisujemo formulom y = x + 7 (svakom ulazu x dodajemo 7).','Izračunamo izlaze redom: 3 + 7 = 10;  8 + 7 = 15;  15 + 7 = 22;  24 + 7 = 31.'],answer:'10, 15, 22 i 31.'},
      {level:'basic',prompt:'Dato je pravilo x ↦ 4 · x. Izračunaj izlaze za x = 5, 9 i 12.',hint:'Pomnoži svaki ulaz sa 4.',steps:['Svaku vrednost ulaza x zamenjujemo u pravilo 4 · x i množimo sa 4.','Za x = 5: 4 · 5 = 20;  za x = 9: 4 · 9 = 36;  za x = 12: 4 · 12 = 48.'],answer:'20, 36 i 48.'},
      {level:'medium',prompt:'Pravilo pridruživanja je x ↦ 2 · x + 5. Odredi izlaze za x = 4 i x = 11, a zatim ulaz x za koji je izlaz 33.',hint:'Za izlaz 33 postavi jednačinu 2 · x + 5 = 33.',steps:['Za x = 4: 2 · 4 + 5 = 13;  za x = 11: 2 · 11 + 5 = 27.','2 · x + 5 = 33 ⇒ 2 · x = 28 ⇒ x = 14.'],answer:'Izlazi: 13 i 27; ulaz za 33 je x = 14.'},
      {level:'medium',prompt:'Otkrij pravilo pridruživanja za parove (2, 7), (3, 10), (4, 13), (5, 16) i odredi izlaz za x = 10.',hint:'Posmatraj za koliko se izlaz povećava kada se ulaz poveća za 1.',steps:['Razlika uzastopnih izlaza je 3, pa probamo 3 · x + 1.','Provera: 3·2+1=7, 3·3+1=10, 3·4+1=13, 3·5+1=16.','Za x = 10: 3 · 10 + 1 = 31.'],answer:'x ↦ 3 · x + 1; za x = 10 je y = 31.'},
      {level:'advanced',prompt:'Svakom prirodnom broju n pridružujemo obim kvadrata stranice n cm, uvećan za 6 cm. Napiši formulu pridruživanja i odredi kolika je stranica n ako je dobijena vrednost 54 cm.',hint:'Obim kvadrata stranice n je 4 · n.',steps:['Formula je n ↦ 4 · n + 6.','Postavljamo jednačinu: 4 · n + 6 = 54 ⇒ 4 · n = 48 ⇒ n = 12.'],answer:'n ↦ 4 · n + 6; stranica je n = 12 cm.'},
      {level:'advanced',prompt:'Broj x prvo prolazi kroz pravilo A: x ↦ 2 · x + 1, a dobijeni rezultat odmah kroz pravilo B: y ↦ 3 · y − 4. Koji je konačni izlaz za x = 6, i za koji ulaz x je konačni izlaz 35?',hint:'Za drugi deo idi unazad: prvo izračunaj y iz 3 · y − 4 = 35, pa zatim x.',steps:['Za x = 6: A daje y = 2 · 6 + 1 = 13; B daje 3 · 13 − 4 = 35.','Za izlaz 35: 3 · y − 4 = 35 ⇒ 3 · y = 39 ⇒ y = 13; zatim 2 · x + 1 = 13 ⇒ x = 6.'],answer:'Za x = 6 izlaz je 35; za izlaz 35 ulaz je x = 6.'}
    ]
  },

  'skupovi-ds':{
    summary:'Skup delilaca D(n) je uvek konačan, dok je skup sadržalaca S(n) beskonačan skup prirodnih brojeva.',
    goals:['Da zapišeš sve delioce broja n u paru da nijednog ne preskočiš','Da zapišeš prve elemente beskonačnog skupa sadržalaca S(n)','Da odrediš zajedničke delioce i zajedničke sadržaoce dva broja'],
    keyIdea:'Delioci dele dati broj bez ostatka (najviše ih je do n), a sadržaoci se dobijaju množenjem broja n prirodnim brojevima 1, 2, 3, ...',
    formula:'D(12) = {1, 2, 3, 4, 6, 12}   |   S(12) = {12, 24, 36, 48, ...}',
    keyFacts:['Broj 1 je delilac svakog prirodnog broja, a svaki broj je delilac samog sebe.','Skup D(n) je konačan, a skup S(n) je beskonačan.','Ako je a delilac broja b, onda je b sadržalac broja a.'],
    strategy:['Delioce traži u parovima: 1 · n, 2 · (n:2), 3 · (n:3)... dok se parovi ne sretnu.','Sadržaoce piši redom: 1·n, 2·n, 3·n... i obavezno stavi tri tačke (...).','Za zajedničke delioce pronađi presek D(a) ∩ D(b).'],
    pitfall:'Učenici često mešaju pojmove delilac i sadržalac (npr. za D(6) napišu 6, 12, 18... umesto 1, 2, 3, 6). Pamti: delilac je manji ili jednak broju, sadržalac je veći ili jednak broju.',
    remember:'D(n) je konačan i kreće od 1 do n; S(n) je beskonačan i kreće od n naviše.',
    examples:[
      {
        title:'Traženje delilaca u parovima',
        statement:'Odredi skup svih delilaca broja 36 i prebroj koliko ih ima.',
        steps:['Tražimo parove čiji je proizvod 36: 1 · 36, 2 · 18, 3 · 12, 4 · 9, 6 · 6.','Poređamo ih rastuće (6 pišemo jednom): D(36) = {1, 2, 3, 4, 6, 9, 12, 18, 36}.','Ukupno ima 9 delilaca.'],
        answer:'D(36) = {1, 2, 3, 4, 6, 9, 12, 18, 36} (9 delilaca).'
      },
      {
        title:'Presek skupova delilaca i sadržalaca',
        statement:'Odredi D(24) ∩ D(30) i prva tri elementa skupa S(8) ∩ S(12).',
        steps:['D(24) = {1, 2, 3, 4, 6, 8, 12, 24}, D(30) = {1, 2, 3, 5, 6, 10, 15, 30}.','Zajednički delioci: D(24) ∩ D(30) = {1, 2, 3, 6}.','S(8) = {8, 16, 24, 32, 40, 48, 56, 64, 72, ...}, S(12) = {12, 24, 36, 48, 60, 72, ...}.','Prva tri zajednička sadržaoca su 24, 48 i 72.'],
        answer:'D(24) ∩ D(30) = {1, 2, 3, 6}; prvi elementi S(8) ∩ S(12) su 24, 48, 72.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši u svesci skupove delilaca D(18) i D(28).',hint:'Piši delioce u parovima koji daju proizvod 18, odnosno 28.',steps:['18 = 1·18 = 2·9 = 3·6 ⇒ D(18) = {1, 2, 3, 6, 9, 18}.','28 = 1·28 = 2·14 = 4·7 ⇒ D(28) = {1, 2, 4, 7, 14, 28}.'],answer:'D(18) = {1, 2, 3, 6, 9, 18}; D(28) = {1, 2, 4, 7, 14, 28}.'},
      {level:'basic',prompt:'Zapiši prvih šest elemenata skupova S(7) i S(15).',hint:'Pomnoži zadati broj redom sa 1, 2, 3, 4, 5 i 6.',steps:['S(7) = {7, 14, 21, 28, 35, 42, ...}.','S(15) = {15, 30, 45, 60, 75, 90, ...}.'],answer:'S(7): 7, 14, 21, 28, 35, 42; S(15): 15, 30, 45, 60, 75, 90.'},
      {level:'medium',prompt:'Odredi skup D(32) ∩ D(48) i imenuj najveći element tog preseka.',hint:'Ispiši oba skupa delilaca i izdvoj zajedničke.',steps:['D(32) = {1, 2, 4, 8, 16, 32}; D(48) = {1, 2, 3, 4, 6, 8, 12, 16, 24, 48}.','Presek je {1, 2, 4, 8, 16}, a najveći element je 16.'],answer:'{1, 2, 4, 8, 16}; najveći je 16.'},
      {level:'medium',prompt:'Odredi sve dvocifrene brojeve koji pripadaju skupu S(14).',hint:'Množi 14 sa 1, 2, 3... dok proizvod ne pređe 99.',steps:['Množimo 14 redom prirodnim brojevima: 14 · 1 = 14, 14 · 2 = 28, 14 · 3 = 42, 14 · 4 = 56, 14 · 5 = 70, 14 · 6 = 84, 14 · 7 = 98.','Sledeći sadržalac je 14 · 8 = 112 (trocifren), pa ga ne uključujemo.'],answer:'{14, 28, 42, 56, 70, 84, 98}.'},
      {level:'advanced',prompt:'Odredi sve prirodne brojeve n za koje je broj n + 3 delilac broja 18.',hint:'Izraz n + 3 mora biti element skupa D(18), ali i veći od 3 (jer je n ≥ 1).',steps:['D(18) = {1, 2, 3, 6, 9, 18}.','Pošto je n ≥ 1, mora biti n + 3 ≥ 4, pa n + 3 ∈ {6, 9, 18}.','Oduzimanjem 3 dobijamo n ∈ {3, 6, 15}.'],answer:'n ∈ {3, 6, 15}.'},
      {level:'advanced',prompt:'Koji najmanji prirodan broj ima tačno 6 delilaca?',hint:'Proveri brojeve redom od 1 (12 ima delioce 1, 2, 3, 4, 6, 12).',steps:['Proverimo brojeve manje od 12: 6 ima 4 delioca, 8 ima 4, 10 ima 4.','Broj 12 ima D(12) = {1, 2, 3, 4, 6, 12}, što je tačno 6 delilaca.'],answer:'12.'}
    ]
  },

  lekcija:{
    summary:'Svojstva deljivosti zbira, razlike i proizvoda omogućavaju da bez računanja utvrdimo da li je izraz deljiv datim brojem.',
    goals:['Da primenjuješ svojstvo deljivosti zbira i razlike','Da primenjuješ svojstvo deljivosti proizvoda','Da obrazložiš u svesci zašto je neki složeni izraz deljiv ili nije deljiv datim brojem'],
    keyIdea:'Ako d deli oba sabirka, onda d deli i njihov zbir i razliku. Ako d deli bar jedan činilac, onda d deli ceo proizvod.',
    formula:'d | a  i  d | b  ⇒  d | (a + b)  i  d | (a − b)   |   d | a  ⇒  d | (a · k)',
    keyFacts:['Ako je jedan sabirak deljiv sa d, a drugi nije, zbir NIJE deljiv sa d.','Ako nijedan sabirak nije deljiv sa d, zbir ipak MOŽE biti deljiv sa d (npr. 5 + 7 = 12 deljivo sa 3).','Deljivost je tranzitivna: ako a | b i b | c, onda a | c.'],
    strategy:['Ne računaj odmah ogromne zbirove i proizvode — prvo ispitaj deljivost svakog sabirka ili činioca.','Ako broj možeš da rastaviš na zbir deljivih delova, zaključi direktno.','Zapiši kratko obrazloženje u jednoj jasnoj rečenici u svesci.'],
    pitfall:'Česta zabluda je tvrdnja: „Ni 7 ni 5 nisu deljivi sa 4, pa ni 7 + 5 nije deljivo sa 4“ — to je NETAČNO jer je 7 + 5 = 12 deljivo sa 4! Zbir dva nedeljiva broja može biti deljiv.',
    remember:'Dovoljno je da JEDAN činilac bude deljiv sa d pa da ceo proizvod bude deljiv sa d.',
    examples:[
      {
        title:'Ispitivanje deljivosti bez računanja',
        statement:'Bez izračunavanja proizvoda i zbira proveri da li je izraz 14 · 37 + 21 · 53 deljiv brojem 7.',
        steps:['U prvom sabirku je 7 | 14, pa 7 deli proizvod 14 · 37.','U drugom sabirku je 7 | 21, pa 7 deli proizvod 21 · 53.','Pošto su oba sabirka deljiva sa 7, i njihov zbir je deljiv brojem 7.'],
        answer:'Da, izraz je deljiv brojem 7.'
      },
      {
        title:'Određivanje ostatka primenom svojstava deljivosti',
        statement:'Da li je izraz 36 · 19 + 45 − 10 deljiv brojem 9? Ako nije, koliki ostatak daje pri deljenju sa 9?',
        steps:['9 | 36 ⇒ 9 | (36 · 19).','9 | 45, pa je zbir 36 · 19 + 45 deljiv sa 9.','Broj 10 nije deljiv sa 9 (10 = 9 + 1), pa izraz nije deljiv sa 9.','Oduzimanjem 10 od broja deljivog sa 9 dobijamo ostatak 9 − 1 = 8.'],
        answer:'Nije deljiv sa 9; ostatak pri deljenju sa 9 je 8.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Bez računanja utvrdi i obrazloži u svesci da li su sledeći izrazi deljivi sa 5: a) 35 + 60;  b) 40 + 23;  c) 15 · 89.',hint:'Proveri deljivost pojedinačnih brojeva brojem 5.',steps:['a) 5 | 35 i 5 | 60 ⇒ zbir je deljiv sa 5.','b) 5 | 40, ali 5 ne deli 23 ⇒ zbir nije deljiv sa 5.','c) 5 | 15 ⇒ ceo proizvod 15 · 89 je deljiv sa 5.'],answer:'a) Da;  b) Ne;  c) Da.'},
      {level:'basic',prompt:'Ako je 6 | 18 i 18 | 90, šta zaključuješ o deljivosti broja 90 brojem 6?',hint:'Primeni svojstvo prenosa deljivosti (tranzitivnost).',steps:['Primenjujemo svojstvo tranzitivnosti deljivosti: ako a | b i b | c, onda je i a | c.','Pošto 6 | 18 i 18 | 90, zaključujemo da 6 | 90 (provera: 90 = 6 · 15).'],answer:'6 deli 90.'},
      {level:'medium',prompt:'Bez izračunavanja proveri da li je izraz 24 · 17 − 12 · 19 + 36 deljiv brojem 12.',hint:'Proveri da li je svaki od tri člana deljiv sa 12.',steps:['12 | 24 ⇒ 12 | (24 · 17).','12 | 12 ⇒ 12 | (12 · 19).','12 | 36. Pošto su svi članovi deljivi sa 12, i ceo izraz je deljiv sa 12.'],answer:'Da, izraz je deljiv sa 12.'},
      {level:'medium',prompt:'Navedi primer dva prirodna broja od kojih nijedan nije deljiv sa 6, ali je njihov zbir deljiv sa 6.',hint:'Uzmi dva broja čiji ostaci pri deljenju sa 6 daju zbir 6 (npr. 1 i 5, ili 2 i 4).',steps:['Izaberemo dva broja čiji su ostaci pri deljenju sa 6 u zbiru jednaki 6 (npr. 1 i 5): 7 = 6 · 1 + 1 i 11 = 6 · 1 + 5.','Nijedan od njih nije deljiv sa 6, ali je njihov zbir 7 + 11 = 18 = 6 · 3 deljiv sa 6!'],answer:'Primer: 7 i 11 (ili 8 i 10, 13 i 5...).'},
      {level:'advanced',prompt:'Dokaži da je zbir svaka tri uzastopna prirodna broja deljiv brojem 3.',hint:'Zapiši tri uzastopna broja kao n, n + 1 i n + 2, pa ih saberi.',steps:['Zbir je n + (n + 1) + (n + 2) = 3 · n + 3 = 3 · (n + 1).','Pošto je jedan činilac 3, proizvod 3 · (n + 1) je uvek deljiv brojem 3.'],answer:'Zbir iznosi 3 · (n + 1), što je uvek deljivo sa 3.'},
      {level:'advanced',prompt:'Broj a pri deljenju sa 7 daje ostatak 3, a broj b pri deljenju sa 7 daje ostatak 4. Dokaži da je zbir a + b deljiv brojem 7.',hint:'Zapiši a = 7 · k + 3 i b = 7 · m + 4, pa ih saberi.',steps:['a + b = (7 · k + 3) + (7 · m + 4) = 7 · k + 7 · m + 7 = 7 · (k + m + 1).','Pošto je svaki sabirak deljiv sa 7, i a + b je deljiv brojem 7.'],answer:'a + b = 7 · (k + m + 1), dakle deljivo je sa 7.'}
    ]
  },

  'kriterijumi-2-5-10':{
    summary:'Deljivost brojevima 2, 5, 10, 100 i 1 000 određujemo isključivo na osnovu završnih cifara broja.',
    goals:['Da prepoznaš brojeve deljive sa 2, 5 i dekadnim jedinicama bez deljenja','Da odrediš nepoznatu poslednju cifru tako da broj zadovolji više uslova','Da rešiš kombinatorne zadatke sastavljanja brojeva sa uslovima deljivosti'],
    keyIdea:'Svaki broj možemo napisati kao zbir desetica (deljivih sa 10, pa i sa 2 i 5) i poslednje cifre jedinica.',
    formula:'2 | n ⇔ kraj ∈ {0,2,4,6,8}   |   5 | n ⇔ kraj ∈ {0,5}   |   10 | n ⇔ kraj = 0',
    keyFacts:['Broj je deljiv sa 10 ako i samo ako je deljiv i sa 2 i sa 5.','Broj je deljiv sa 100 ako se završava sa dve nule (00), a sa 1 000 sa tri nule (000).','Nula je parna cifra!'],
    strategy:['Gledaj samo poslednju cifru za 2, 5 i 10.','Za 100 gledaj poslednje dve cifre, za 1 000 poslednje tri.','Kada zadatak traži deljivost sa 2 i 5 istovremeno, poslednja cifra mora biti 0.'],
    pitfall:'Učenici ponekad zaborave da je broj koji se završava cifrom 0 deljiv i sa 2 i sa 5 (ne samo sa 10).',
    remember:'Poslednja cifra odlučuje za 2, 5 i 10; broj nula na kraju odlučuje za 100 i 1 000.',
    examples:[
      {
        title:'Razvrstavanje brojeva po deljivosti',
        statement:'Iz skupa {240, 315, 408, 700, 1 255, 4 000} izdvoj brojeve deljive sa: a) 2; b) 5; c) 10; d) 100.',
        steps:['a) Parna poslednja cifra (0, 8): 240, 408, 700, 4 000.','b) Završavaju se na 0 ili 5: 240, 315, 700, 1 255, 4 000.','c) Završavaju se na 0: 240, 700, 4 000.','d) Završavaju se sa 00: 700, 4 000.'],
        answer:'a) 240, 408, 700, 4 000; b) 240, 315, 700, 1 255, 4 000; c) 240, 700, 4 000; d) 700, 4 000.'
      },
      {
        title:'Sastavljanje brojeva sa zadatim ciframa',
        statement:'Od cifara 0, 3, 5, 8 (bez ponavljanja) sastavi najveći četvorocifren broj deljiv sa 5, ali NE deljiv sa 2.',
        steps:['Da bi bio deljiv sa 5, a ne sa 2, mora se završavati cifrom 5 (ne sme 0 jer bi onda bio deljiv sa 2).','Preostale cifre 8, 3, 0 ređamo od najveće ka najmanjoj na prva tri mesta: 8, 3, 0.','Dobijamo broj 8 305.'],
        answer:'8 305.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Koji od brojeva 134, 275, 890, 1 402, 3 500 su deljivi sa 2, koji sa 5, a koji sa 10?',hint:'Proveri samo poslednju cifru svakog broja.',steps:['Sa 2: 134, 890, 1 402, 3 500.','Sa 5: 275, 890, 3 500.','Sa 10: 890, 3 500.'],answer:'Sa 2: 134, 890, 1 402, 3 500; sa 5: 275, 890, 3 500; sa 10: 890, 3 500.'},
      {level:'basic',prompt:'Zapiši u svesci sve cifre koje možeš staviti umesto zvezdice u broju 4 72* tako da broj bude deljiv sa 2.',hint:'Zvezdica je na mestu jedinica — tu stoje sve parne cifre.',steps:['Broj je deljiv sa 2 ako i samo ako mu je poslednja cifra (cifra jedinica) parna.','Zato umesto zvezdice u broju 4 72* mogu stajati cifre 0, 2, 4, 6 ili 8.'],answer:'0, 2, 4, 6 ili 8.'},
      {level:'medium',prompt:'U broju 58 3*0 odredi cifru * tako da broj bude deljiv sa 100. Postoji li više rešenja?',hint:'Za deljivost sa 100 poslednje dve cifre moraju biti 00.',steps:['Poslednja cifra je već 0, pa i pretposlednja cifra * mora biti 0.','Jedino rešenje je 58 300.'],answer:'* = 0 (jedinstveno rešenje: 58 300).'},
      {level:'medium',prompt:'Koji je najmanji četvorocifreni broj sa različitim ciframa koji je deljiv sa 5?',hint:'Na mesto hiljada stavi 1, na stotine 0, na desetice 2, a na jedinice najmanju preostalu cifru za deljivost sa 5.',steps:['Da bi broj bio što manji, počinjemo sa 1, 0, 2.','Poslednja cifra mora biti 0 ili 5; pošto je 0 već iskorišćeno, stavljamo 5 → 1 025.'],answer:'1 025.'},
      {level:'advanced',prompt:'Koliko ima trocifrenih brojeva deljivih sa 5, a koji NISU deljivi sa 2, čije su sve cifre iz skupa {1, 2, 5, 0} (bez ponavljanja cifara)?',hint:'Poslednja cifra mora biti 5, a prva cifra ne sme biti 0.',steps:['Poslednja cifra je obavezno 5.','Za prvu cifru biramo iz {1, 2} (2 izbora, jer 0 ne može na početak).','Za srednju cifru biramo od preostale 2 cifre (2 izbora).','Brojevi su: 105, 125, 205, 215 — ukupno 4 broja.'],answer:'4 broja (105, 125, 205, 215).'},
      {level:'advanced',prompt:'Dokaži da je proizvod svaka dva uzastopna prirodna broja deljiv sa 2, a da je proizvod 5 uzastopnih prirodnih brojeva uvek deljiv sa 10.',hint:'Među 2 uzastopna broja jedan je paran, a među 5 uzastopnih jedan je deljiv sa 5 i bar dva su parna.',steps:['Od n i n + 1 jedan broj je paran (deljiv sa 2), pa je n · (n + 1) deljivo sa 2.','Među 5 uzastopnih brojeva postoji bar jedan deljiv sa 2 i tačno jedan deljiv sa 5, pa je njihov proizvod deljiv sa 2 · 5 = 10.'],answer:'Proizvod ima činilac deljiv sa 2 i činilac deljiv sa 5, pa je deljiv sa 10.'}
    ]
  },

  'kriterijumi-4-25':{
    summary:'Pošto je 100 = 4 · 25, za deljivost sa 4 i sa 25 posmatramo isključivo dvocifreni završetak broja.',
    goals:['Da proveriš deljivost velikih brojeva sa 4 i sa 25 gledajući samo poslednje dve cifre','Da odrediš nepoznatu cifru u dvocifrenom završetku','Da rešiš zadatke sa zajedničkom deljivošću sa 4 i 25 (deljivost sa 100)'],
    keyIdea:'Svaki broj je zbir celih stotina (koje su uvek deljive i sa 4 i sa 25) i broja koji čine poslednje dve cifre.',
    formula:'4 | n ⇔ 4 | (poslednje dve cifre)   |   25 | n ⇔ završetak ∈ {00, 25, 50, 75}',
    keyFacts:['Dvocifreni završeci deljivi sa 25 su samo 00, 25, 50 i 75.','Broj deljiv i sa 4 i sa 25 završava se na 00 (deljiv je sa 100).','Svaki broj deljiv sa 4 je paran, ali nije svaki paran broj deljiv sa 4 (npr. 14).'],
    strategy:['Precrtaj u mislima sve cifre osim poslednje dve.','Za deljivost sa 4 podeli taj dvocifreni broj sa 4 (ili dvaput sa 2).','Za deljivost sa 25 proveri da li je završetak 00, 25, 50 ili 75.'],
    pitfall:'Učenici ponekad misle da je broj deljiv sa 4 ako se završava cifrom 4 (npr. 314) — to nije tačno jer 14 nije deljivo sa 4!',
    remember:'Sto je deljivo i sa 4 i sa 25 — zato su dovoljne samo poslednje dve cifre!',
    examples:[
      {
        title:'Brza provera velikih brojeva',
        statement:'Bez deljenja celog broja utvrdi da li su brojevi 84 736 i 91 575 deljivi sa 4 i sa 25.',
        steps:['Za 84 736 gledamo 36: 36 = 4 · 9, pa je deljiv sa 4; ne završava se na 00/25/50/75, pa nije deljiv sa 25.','Za 91 575 gledamo 75: 75 nije deljivo sa 4 (neparan je), ali jeste deljivo sa 25 (75 = 25 · 3).'],
        answer:'84 736 je deljiv sa 4 (ne sa 25); 91 575 je deljiv sa 25 (ne sa 4).'
      },
      {
        title:'Određivanje nepoznate cifre u završetku',
        statement:'Odredi sve cifre x tako da broj 73 4x6 bude deljiv sa 4.',
        steps:['Posmatramo dvocifreni broj x6.','Proveravamo redom za x = 0..9: 06 (ne), 16 (da), 26 (ne), 36 (da), 46 (ne), 56 (da), 66 (ne), 76 (da), 86 (ne), 96 (da).','Rešenja su sve neparne cifre: 1, 3, 5, 7, 9.'],
        answer:'x ∈ {1, 3, 5, 7, 9}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izdvoj iz skupa {412, 518, 1 300, 2 725, 6 448, 9 050} brojeve deljive sa 4 i brojeve deljive sa 25.',hint:'Posmatraj samo poslednje dve cifre svakog broja.',steps:['Izdvajamo dvocifrene završetke svakog broja: 12, 18, 00, 25, 48, 50.','Deljivi sa 4 su završeci 12, 00 i 48 (brojevi 412, 1 300, 6 448), a sa 25 završeci 00, 25 i 50 (brojevi 1 300, 2 725, 9 050).'],answer:'Sa 4: 412, 1 300, 6 448; sa 25: 1 300, 2 725, 9 050.'},
      {level:'basic',prompt:'Koji najmanji prirodan broj treba dodati broju 4 718 da bi zbir bio deljiv sa 4?',hint:'Gledaj završetak 18 i pronađi prvi veći broj deljiv sa 4.',steps:['Prvi broj veći od 18 deljiv sa 4 je 20.','Razlika je 20 − 18 = 2 (4 720 je deljivo sa 4).'],answer:'2.'},
      {level:'medium',prompt:'Odredi sve cifre * tako da broj 62 83* bude deljiv sa 4.',hint:'Proveri sve dvocifrene brojeve oblika 3* (od 30 do 39).',steps:['Broj 62 83* je deljiv sa 4 ako je njegov dvocifreni završetak 3* deljiv sa 4.','Od brojeva od 30 do 39 sa 4 su deljivi samo 32 i 36, pa je * ∈ {2, 6}.'],answer:'* ∈ {2, 6}.'},
      {level:'medium',prompt:'Odredi cifre a i b tako da broj 4 7ab bude deljiv i sa 4 i sa 25, a zatim odredi koliko ukupno takvih brojeva postoji ako se menja samo cifra stotina.',hint:'Broj deljiv sa 4 i sa 25 mora se završavati na 00.',steps:['Završetak ab mora biti 00, pa je a = 0 i b = 0 (broj 4 700).','Ako se menja samo cifra stotina (0 do 9), postoji tačno 10 brojeva: 4 000, 4 100, ..., 4 900.'],answer:'a = 0, b = 0; ukupno 10 brojeva.'},
      {level:'advanced',prompt:'Odredi sve četvorocifrene brojeve oblika 5a2b koji su deljivi sa 25, a pri deljenju sa 4 daju ostatak 1.',hint:'Završetak 2b deljiv sa 25 može biti samo 25!',steps:['Da bi broj bio deljiv sa 25, završetak 2b mora biti 25 (b = 5).','Proverimo ostatak pri deljenju 25 sa 4: 25 = 4 · 6 + 1, dakle ostatak jeste 1 za svaku cifru a!','Cifra a može biti bilo koja cifra od 0 do 9.'],answer:'b = 5, a ∈ {0, 1, 2, 3, 4, 5, 6, 7, 8, 9} (ukupno 10 brojeva: 5025, 5125, ..., 5925).'},
      {level:'advanced',prompt:'Godina je prestupna ako je deljiva sa 4 (a vekovne godine samo ako su deljive sa 400). Koje od godina 1998, 2000, 2024, 2026, 2028, 2100 su prestupne?',hint:'Proveri poslednje dve cifre za 4, a za 2000 i 2100 proveri deljivost sa 400.',steps:['1998 (98 nije deljivo sa 4) — ne.','2000 (deljivo sa 400) — da.','2024 (24 | 4) — da; 2026 (26 ne) — ne; 2028 (28 | 4) — da.','2100 (vekovna, nije deljiva sa 400) — ne.'],answer:'2000, 2024 i 2028.'}
    ]
  },

  'kriterijumi-3-9':{
    summary:'Deljivost brojevima 3 i 9 zavisi od zbira svih cifara broja — bez obzira na njihov redosled.',
    goals:['Da proveriš deljivost sa 3 i sa 9 sabiranjem cifara','Da odrediš sve moguće vrednosti nepoznate cifre u broju','Da rešiš kombinovane uslove deljivosti (npr. sa 6, 15, 18 ili 45)'],
    keyIdea:'Broj je deljiv sa 3 (odnosno 9) ako i samo ako je zbir njegovih cifara deljiv sa 3 (odnosno 9).',
    formula:'3 | n ⇔ 3 | (zbir cifara)   |   9 | n ⇔ 9 | (zbir cifara)',
    keyFacts:['Svaki broj deljiv sa 9 je automatski deljiv i sa 3, ali obrnuto ne važi (npr. 15).','Ako promenimo redosled cifara broja, njegova deljivost sa 3 i 9 se ne menja.','Ostatak pri deljenju broja sa 9 jednak je ostatku zbira njegovih cifara pri deljenju sa 9.'],
    strategy:['Saberi sve poznate cifre broja.','Dodaj nepoznatu cifru * i proveri za koje vrednosti 0–9 je zbir deljiv sa 3 ili 9.','Kod kombinovanih zadataka (npr. deljiv sa 2 i 9), uvek prvo odredi poslednju cifru, pa tek onda zbir cifara!'],
    pitfall:'Učenici često provere samo poslednju cifru za 3 ili 9 (npr. misle da je 13 deljiv sa 3 jer se završava na 3) — za 3 i 9 uvek sabiramo SVE cifre!',
    remember:'Za 3 i 9 sabiraj sve cifre; kod kombinovanih uslova prvo reši kraj broja (2, 4, 5, 10), pa zbir cifara.',
    examples:[
      {
        title:'Određivanje nepoznate cifre za deljivost sa 3 i 9',
        statement:'Odredi sve cifre * tako da broj 5*42 bude deljiv sa 3, a za koje je deljiv i sa 9.',
        steps:['Sabiramo poznate cifre: 5 + 4 + 2 = 11.','Zbir 11 + * je deljiv sa 3 za * ∈ {1, 4, 7} (zbirovi 12, 15, 18).','Od njih je zbir deljiv sa 9 samo za * = 7 (11 + 7 = 18).'],
        answer:'Za 3: * ∈ {1, 4, 7}; za 9: * = 7.'
      },
      {
        title:'Kombinovani uslov (deljivost sa 2 i 9)',
        statement:'Odredi sve četvorocifrene brojeve oblika 3a5b koji su deljivi sa 9 i parni, a pri tome je a = b.',
        steps:['Pošto je broj paran, b ∈ {0, 2, 4, 6, 8}, a pošto je a = b, zbir cifara je 3 + 5 + 2·b = 8 + 2·b.','Proveravamo b ∈ {0, 2, 4, 6, 8}: za b=0 → 8; b=2 → 12; b=4 → 16; b=6 → 20; b=8 → 24 — nijedan nije deljiv sa 9!','Ako je uslov „deljiv sa 3 i paran sa a = b“, onda za b = 2 (zbir 12) i b = 8 (zbir 24) dobijamo 3252 i 3858.','A za deljivost sa 9 bez uslova a = b, za b = 0 je a = 1 (3150), itd. Ovde vidimo koliko je važna provera svih slučajeva!'],
        answer:'Za deljivost sa 9 uz a = b nema rešenja; za deljivost sa 3 uz a = b rešenja su 3 252 i 3 858.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Proveri u svesci koji od brojeva 417, 628, 1 359, 4 701, 8 928 su deljivi sa 3, a koji sa 9.',hint:'Za svaki broj izračunaj zbir cifara.',steps:['Izračunamo zbir cifara za svaki broj: 417 → 12;  628 → 16;  1 359 → 18;  4 701 → 12;  8 928 → 27.','Zbir deljiv sa 3 imaju 417, 1 359, 4 701 i 8 928; zbir deljiv sa 9 imaju 1 359 (18) i 8 928 (27).'],answer:'Sa 3: 417, 1 359, 4 701, 8 928; sa 9: 1 359, 8 928.'},
      {level:'basic',prompt:'Zameni zvezdicu cifrom u broju 7 2*5 tako da broj bude deljiv sa 9.',hint:'Saberi 7 + 2 + 5 = 14 i dopuni do prvog sadržaoca broja 9.',steps:['Sabiramo poznate cifre broja 7 2*5: 7 + 2 + 5 = 14.','Najbliži sadržalac broja 9 veći od 14 je 18, pa je * = 18 − 14 = 4 (provera: 7 + 2 + 4 + 5 = 18).'],answer:'* = 4 (broj 7 245).'},
      {level:'medium',prompt:'Odredi sve cifre x tako da broj 2x74 bude deljiv sa 3, ali NE i sa 9.',hint:'Izračunaj 2 + 7 + 4 = 13, pronađi sve x za deljivost sa 3, pa izbaci onu za 9.',steps:['13 + x deljivo sa 3 za x ∈ {2, 5, 8} (zbirovi 15, 18, 21).','Zbir 18 je deljiv sa 9 (za x = 5), pa njega izbacujemo.'],answer:'x ∈ {2, 8}.'},
      {level:'medium',prompt:'Odredi najveći četvorocifreni broj deljiv sa 9 čije su sve cifre različite.',hint:'Počni od 9, 8, 7 pa odredi poslednju cifru tako da zbir bude deljiv sa 9.',steps:['Prve tri cifre: 9 + 8 + 7 = 24.','Najveća moguća poslednja cifra manja od 7 takva da je 24 + d deljivo sa 9 je d = 3 (zbir 27).'],answer:'9 873.'},
      {level:'advanced',prompt:'Odredi sve brojeve oblika 4a2b koji su deljivi sa 45 (tj. i sa 5 i sa 9).',hint:'Prvo odredi b ∈ {0, 5}, pa za svaki slučaj pronađi odgovarajuću cifru a.',steps:['Da bi broj bio deljiv sa 5, mora biti b = 0 ili b = 5.','Ako je b = 0: 4 + a + 2 + 0 = 6 + a deljivo sa 9 ⇒ a = 3 → broj 4 320.','Ako je b = 5: 4 + a + 2 + 5 = 11 + a deljivo sa 9 ⇒ a = 7 → broj 4 725.'],answer:'4 320 i 4 725.'},
      {level:'advanced',prompt:'Bez deljenja odredi ostatak pri deljenju broja 7 854 326 brojem 9.',hint:'Saberi sve cifre broja i podeli taj zbir brojem 9.',steps:['Zbir cifara: 7 + 8 + 5 + 4 + 3 + 2 + 6 = 35.','35 = 9 · 3 + 8, pa je ostatak pri deljenju sa 9 jednak 8.'],answer:'Ostatak je 8.'}
    ]
  },

  'kriterijumi-pregled':{
    summary:'Objedinjeni pregled svih pravila deljivosti omogućava rešavanje složenih zadataka sa više istovremenih uslova (6, 12, 15, 18, 36, 45).',
    goals:['Da izabereš pravo pravilo za svaki delilac (2, 3, 4, 5, 9, 10, 25)','Da rastaviš složen uslov deljivosti (npr. sa 6 na 2 i 3; sa 15 na 3 i 5)','Da sistematski ispitaš sve slučajeve u svesci bez preskakanja rešenja'],
    keyIdea:'Složene uslove deljivosti razlažemo na uzajamno proste delioce: 6 = 2·3, 12 = 3·4, 15 = 3·5, 18 = 2·9, 45 = 5·9.',
    formula:'6 ⇔ (2 i 3)  |  12 ⇔ (3 i 4)  |  15 ⇔ (3 i 5)  |  18 ⇔ (2 i 9)  |  45 ⇔ (5 i 9)',
    keyFacts:['Pravila za 2, 5, 10 gledaju 1 cifru; za 4 i 25 gledaju 2 cifre; za 3 i 9 zbir svih cifara.','Deljivost sa 2 i 4 NE znači deljivost sa 8 (jer 2 i 4 nisu uzajamno prosti!).','Redosled rešavanja: uvek prvo uslov za poslednje cifre, a na kraju zbir cifara.'],
    strategy:['Razloži traženi delilac na par uzajamno prostih brojeva čija pravila znaš.','Prvo ograniči poslednju (ili poslednje dve) cifre.','Za svaku dobijenu mogućnost odredi preostalu cifru preko zbira cifara.','Na kraju zapiši spisak svih dobijenih brojeva.'],
    pitfall:'Velika greška je proveravati deljivost sa 12 preko 2 i 6 — broj 18 je deljiv i sa 2 i sa 6, a NIJE deljiv sa 12! Za 12 moramo proveravati 3 i 4.',
    remember:'Uvek razlaži na uzajamno proste delioce (3 i 4 za 12; 4 i 9 za 36; 5 i 9 za 45).',
    examples:[
      {
        title:'Deljivost sa 12 (3 i 4)',
        statement:'Odredi sve četvorocifrene brojeve oblika 6a3b koji su deljivi sa 12.',
        steps:['Deljivost sa 12 znači deljivost i sa 4 i sa 3.','Prvo uslov za 4 (završetak 3b): b ∈ {2, 6}.','Za b = 2: zbir cifara 6 + a + 3 + 2 = 11 + a deljiv sa 3 za a ∈ {1, 4, 7} → 6132, 6432, 6732.','Za b = 6: zbir cifara 6 + a + 3 + 6 = 15 + a deljiv sa 3 za a ∈ {0, 3, 6, 9} → 6036, 6336, 6636, 6936.'],
        answer:'6 132, 6 432, 6 732, 6 036, 6 336, 6 636 i 6 936.'
      },
      {
        title:'Deljivost sa 15 i 18',
        statement:'Koja je najmanja vrednost broja 2a4b ako je deljiv sa 18?',
        steps:['Deljivost sa 18 znači deljivost sa 2 i sa 9.','Da bi broj bio najmanji, prvo biramo najmanje moguće a, počevši od a = 0.','Za a = 0: zbir cifara 2 + 0 + 4 + b = 6 + b deljiv sa 9 daje b = 3 (neparan — otpada!).','Za a = 1: 7 + b deljiv sa 9 ⇒ b = 2 (paran — odgovara!). Dobijamo 2 142.'],
        answer:'2 142.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Koji od brojeva 126, 255, 348, 540, 712 su deljivi sa 6, a koji sa 15?',hint:'Za 6 proveri 2 i 3; za 15 proveri 3 i 5.',steps:['Sa 6 (parni + zbir deljiv sa 3): 126, 348, 540.','Sa 15 (kraj 0 ili 5 + zbir deljiv sa 3): 255, 540.'],answer:'Sa 6: 126, 348, 540; sa 15: 255, 540.'},
      {level:'basic',prompt:'Navedi jedan trocifreni broj koji je deljiv sa 2, 3, 4 i 5 istovremeno.',hint:'Najmanji zajednički sadržalac za 2, 3, 4 i 5 je 60 — uzmi njegov trocifreni sadržalac.',steps:['Traženi broj mora biti deljiv sa NZS(2, 3, 4, 5) = 60.','Trocifreni sadržaoci broja 60 su 120, 180, 240, ..., pa je npr. 120 deljiv sa 2, 3, 4 i 5 istovremeno.'],answer:'120 (ili bilo koji trocifreni sadržalac broja 60: 180, 240, ...).'},
      {level:'medium',prompt:'Odredi sve cifre * tako da broj 7 4*2 bude deljiv sa 6.',hint:'Broj je već paran, pa je dovoljno da zbir cifara bude deljiv sa 3.',steps:['Zbir cifara: 7 + 4 + * + 2 = 13 + *.','13 + * je deljivo sa 3 za * ∈ {2, 5, 8}.'],answer:'* ∈ {2, 5, 8}.'},
      {level:'medium',prompt:'Odredi sve brojeve oblika 5a0b koji su deljivi sa 15.',hint:'Prvo b ∈ {0, 5}, pa za svaki slučaj proveri deljivost sa 3.',steps:['Za b = 0: 5 + a + 0 + 0 = 5 + a ⇒ a ∈ {1, 4, 7} (5100, 5400, 5700).','Za b = 5: 5 + a + 0 + 5 = 10 + a ⇒ a ∈ {2, 5, 8} (5205, 5505, 5805).'],answer:'5 100, 5 400, 5 700, 5 205, 5 505, 5 805.'},
      {level:'advanced',prompt:'Odredi sve brojeve oblika 3a2b koji su deljivi sa 36.',hint:'Deljivost sa 36 je isto što i deljivost sa 4 i sa 9 istovremeno.',steps:['Za deljivost sa 4 završetak 2b daje b ∈ {0, 4, 8}.','b = 0: 5 + a deljivo sa 9 ⇒ a = 4 (3 420).','b = 4: 9 + a deljivo sa 9 ⇒ a ∈ {0, 9} (3 024, 3 924).','b = 8: 13 + a deljivo sa 9 ⇒ a = 5 (3 528).'],answer:'3 420, 3 024, 3 924 i 3 528.'},
      {level:'advanced',prompt:'Na računu za 9 jednakih svezaka jedna cifra se zamrljala pa piše 1 *46 dinara. Koliko košta jedna sveska?',hint:'Ukupna cena mora biti deljiva sa 9 jer je kupljeno 9 jednakih svezaka.',steps:['Zbir cifara 1 + * + 4 + 6 = 11 + * mora biti deljiv sa 9, pa je * = 7.','Ukupna cena je 1 746 dinara.','Cena jedne sveske: 1 746 : 9 = 194 dinara.'],answer:'Jedna sveska košta 194 dinara.'}
    ]
  },

  prosti:{
    summary:'Prosti brojevi su osnovni „gradivni blokovi“ svih prirodnih brojeva većih od 1.',
    goals:['Da razlikuješ proste brojeve, složene brojeve i broj 1','Da prepoznaš sve proste brojeve do 50','Da ispitaš da li je dvocifreni ili trocifreni broj prost'],
    keyIdea:'Prirodan broj veći od 1 je prost ako ima tačno dva delioca (1 i samog sebe), a složen ako ima više od dva delioca.',
    formula:'Prosti brojevi: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, ...',
    keyFacts:['Broj 1 nije NI prost NI složen (ima samo jednog delioca).','Broj 2 je JEDINI paran prost broj.','Svi prosti brojevi veći od 5 završavaju se cifrom 1, 3, 7 ili 9.'],
    strategy:['Prvo primeni pravila deljivosti sa 2, 3 i 5.','Zatim proveri deljivost sa 7, 11, 13... dok kvadrat delioca ne pređe ispitivani broj.','Ako nema nijednog delioca osim 1 i samog sebe — broj je prost!'],
    pitfall:'Brojevi 51 (= 3 · 17), 57 (= 3 · 19), 87 (= 3 · 29) i 91 (= 7 · 13) često „glume“ proste brojeve! Uvek proveri zbir cifara (za 3) i deljivost sa 7!',
    remember:'1 nije ni prost ni složen; 2 je jedini paran prost broj; čuvaj se „lažnih prostih“ kao što su 51, 57, 87 i 91.',
    examples:[
      {
        title:'Provera „lažnih prostih“ brojeva',
        statement:'Ispitaj koji su od brojeva 51, 67, 87, 91 i 97 prosti, a za složene zapiši proizvod dva činioca veća od 1.',
        steps:['51: zbir cifara 5 + 1 = 6 ⇒ deljiv sa 3 (51 = 3 · 17, složen).','67: nije deljiv sa 2, 3, 5, 7 (7² = 49, 11² = 121 > 67) ⇒ PROST.','87: zbir cifara 15 ⇒ deljiv sa 3 (87 = 3 · 29, složen).','91 = 7 · 13 ⇒ složen.','97: nije deljiv sa 2, 3, 5, 7 (sledeći 11² = 121 > 97) ⇒ PROST.'],
        answer:'Prosti: 67 i 97; složeni: 51 = 3·17, 87 = 3·29, 91 = 7·13.'
      },
      {
        title:'Zbir dva prosta broja (Goldbahov problem na primeru)',
        statement:'Zapiši parne brojeve 24, 36 i 50 kao zbir dva prosta broja (pronađi po dva različita načina za 36).',
        steps:['24 = 5 + 19 = 7 + 17 = 11 + 13.','36 = 5 + 31 = 7 + 29 = 13 + 23 = 17 + 19.','50 = 3 + 47 = 7 + 43 = 13 + 37 = 19 + 31.'],
        answer:'Npr. 24 = 11 + 13; 36 = 7 + 29 = 17 + 19; 50 = 19 + 31.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Razvrstaj brojeve 1, 2, 9, 13, 19, 21, 27, 29, 33, 37 u tri grupe: prosti, složeni i ni prost ni složen.',hint:'Za svaki broj proveri da li ima delilac osim 1 i sebe.',steps:['Ni prost ni složen: 1.','Prosti: 2, 13, 19, 29, 37.','Složeni: 9=3·3, 21=3·7, 27=3·9, 33=3·11.'],answer:'Prosti: 2, 13, 19, 29, 37; složeni: 9, 21, 27, 33; posebno: 1.'},
      {level:'basic',prompt:'Ispiši sve proste brojeve između 30 i 50.',hint:'Proveri neparne brojeve 31, 33, 35, 37, 39, 41, 43, 45, 47, 49.',steps:['Izbacujemo deljive sa 3 (33, 39, 45), sa 5 (35) i sa 7 (49).','Ostaju: 31, 37, 41, 43, 47.'],answer:'31, 37, 41, 43 i 47.'},
      {level:'medium',prompt:'Ispitaj da li su brojevi 111, 113, 119 i 127 prosti ili složeni.',hint:'Proveri deljivost sa 2, 3, 5, 7 i 11.',steps:['111 = 3 · 37 (složen).','113 nije deljiv sa 2, 3, 5, 7 (11²=121>113) ⇒ prost.','119 = 7 · 17 (složen).','127 nije deljiv sa 2, 3, 5, 7, 11 (13²=169>127) ⇒ prost.'],answer:'Prosti: 113 i 127; složeni: 111 = 3·37 i 119 = 7·17.'},
      {level:'medium',prompt:'Prosti blizanci su parovi prostih brojeva čija je razlika 2 (npr. 3 i 5). Pronađi sve parove prostih blizanaca manje od 45.',hint:'Pregledaj niz prostih brojeva do 45 i uoči one sa razlikom 2.',steps:['Ispišemo sve proste brojeve manje od 45: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43.','Izdvojimo susedne parove čija je razlika 2: (3, 5), (5, 7), (11, 13), (17, 19), (29, 31) i (41, 43).'],answer:'(3, 5), (5, 7), (11, 13), (17, 19), (29, 31) i (41, 43).'},
      {level:'advanced',prompt:'Zbir dva prosta broja je 39. Odredi ta dva prosta broja.',hint:'Zbir dva neparna broja je uvek paran! Da bi zbir bio neparan (39), jedan od prostih brojeva mora biti paran.',steps:['Jedini paran prost broj je 2.','Drugi broj je 39 − 2 = 37.','Provera: 37 je prost broj, a 2 + 37 = 39.'],answer:'2 i 37.'},
      {level:'advanced',prompt:'Pronađi tri različita prosta broja čiji je proizvod 165, a zatim izračunaj njihov zbir.',hint:'Primetimo da se 165 završava na 5 (dakle jedan prost činilac je 5), a zbir cifara je 12 (deljiv sa 3).',steps:['165 : 5 = 33.','33 = 3 · 11, pa je 165 = 3 · 5 · 11.','Zbir tih prostih brojeva je 3 + 5 + 11 = 19.'],answer:'Brojevi su 3, 5 i 11; njihov zbir je 19.'}
    ]
  },

  sito:{
    summary:'Eratostenovo sito je starogrčki algoritam kojim sistematski izdvajamo sve proste brojeve do zadate granice.',
    goals:['Da primeniš korake Eratostenovog sita za tabelu od 1 do 100','Da razumeš zašto za tabelu do 100 dovoljno precrtavati sadržaoce samo za 2, 3, 5 i 7','Da odrediš koliko ima prostih brojeva u pojedinim deseticama'],
    keyIdea:'Precrtamo 1, zadržimo najmanji neprecrtani broj kao prost, pa precrtamo sve njegove veće sadržaoce.',
    formula:'Za proste brojeve do 100 dovoljno je prosejati sadržaoce od 2, 3, 5 i 7 (jer je 11 · 11 = 121 > 100).',
    keyFacts:['Prvi neprecrtani složeni sadržalac prostog broja p uvek je p · p.','Od 1 do 100 postoji tačno 25 prostih brojeva.','Poslednji broj koji se precrtava pri prosejavanju do 100 je 91 (= 7 · 13) i 77 (= 7 · 11) i 49 (= 7 · 7).'],
    strategy:['Precrtaj broj 1 (nije prost).','Zaokruži 2, precrtaj 4, 6, 8, ...','Zaokruži 3, precrtaj 9, 15, 21, ... (kreni od 3 · 3).','Ponovi za 5 (od 25) i za 7 (od 49); svi preostali neprecrtani brojevi do 100 su prosti!'],
    pitfall:'Učenici često greškom precrtaju i sam prost broj (2, 3, 5 ili 7) umesto samo njegovih većih sadržalaca.',
    remember:'U situ za prost broj p prvi novi složeni broj za precrtavanje je uvek p · p.',
    examples:[
      {
        title:'Prosejavanje brojeva od 1 do 30',
        statement:'Nacrtaj u svesci tabelu brojeva od 1 do 30 i primeni Eratostenovo sito.',
        steps:['Precrtamo 1.','Zaokružimo 2, precrtamo sve parne veće od 2.','Zaokružimo 3, precrtamo 9, 15, 21, 27.','Zaokružimo 5, precrtamo 25 (5 · 5 = 25; sledeći 7 · 7 = 49 > 30 pa stajemo!).','Neprecrtani ostaju: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 (ukupno 10 prostih brojeva).'],
        answer:'2, 3, 5, 7, 11, 13, 17, 19, 23, 29.'
      },
      {
        title:'Koji brojevi ostaju za precrtavanje brojem 7?',
        statement:'U tabeli od 1 do 100, pošto smo već precrtali sadržaoce brojeva 2, 3 i 5, koji su JEDINI brojevi koji se tek sada precrtavaju kao sadržaoci broja 7?',
        steps:['Manji sadržaoci od 7 · 7 = 49 već su precrtani (14, 21, 28, 35, 42).','Proveravamo 7 · 7 = 49 (nov!), 7 · 8 (paran), 7 · 9 (deljiv sa 3), 7 · 10 (paran/5), 7 · 11 = 77 (nov!), 7 · 12 (paran), 7 · 13 = 91 (nov!), 7 · 14 = 98 (paran).','Dakle samo tri broja: 49, 77 i 91!'],
        answer:'Samo 49, 77 i 91.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'U tabeli od 1 do 40 ispiši sve brojeve koji ostaju neprecrtani posle Eratostenovog sita.',hint:'Dovoljno je precrtati sadržaoce od 2, 3 i 5 (jer je 7 · 7 = 49 > 40).',steps:['Precrtamo broj 1, a zatim sve prave sadržaoce brojeva 2, 3 i 5 (pošto je 7 · 7 = 49 > 40, dalje precrtavanje nije potrebno).','Neprecrtani ostaju prosti brojevi do 40: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31 i 37 (ukupno 12 brojeva).'],answer:'12 prostih brojeva: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37.'},
      {level:'basic',prompt:'Koji je prvi broj koji se precrtava kada u Eratostenovom situ dođemo do prostog broja 5, a koji kada dođemo do 11?',hint:'Prvi neprecrtani sadržalac prostog broja p je p · p.',steps:['U Eratostenovom situ za svaki prost broj p svi njegovi manji sadržaoci su već precrtani, pa je prvi novi precrtani broj p · p.','Zato je za p = 5 prvi broj 5 · 5 = 25, a za p = 11 prvi broj 11 · 11 = 121.'],answer:'Za 5: 25; za 11: 121.'},
      {level:'medium',prompt:'Koliko ima prostih brojeva u deseticama: a) od 50 do 60; b) od 80 do 90; c) od 90 do 100?',hint:'Proveri neparne brojeve koji se ne završavaju na 5 i nisu deljivi sa 3 ni sa 7.',steps:['a) 53 i 59 (2 broja; 51=3·17, 57=3·19).','b) 83 i 89 (2 broja; 81=9·9, 87=3·29).','c) Samo 97 (1 broj; 91=7·13, 93=3·31, 99=9·11).'],answer:'a) 2 (53, 59); b) 2 (83, 89); c) 1 (97).'},
      {level:'medium',prompt:'Ako bismo pravili Eratostenovo sito za sve brojeve od 1 do 200, za koje proste brojeve je dovoljno precrtati sadržaoce?',hint:'Tražimo sve proste brojeve p takve da je p · p ≤ 200.',steps:['13 · 13 = 169 ≤ 200, a 17 · 17 = 289 > 200.','Dovoljno je prosejati za: 2, 3, 5, 7, 11 i 13.'],answer:'2, 3, 5, 7, 11 i 13.'},
      {level:'advanced',prompt:'Pronađi najduži niz uzastopnih složenih brojeva manjih od 100.',hint:'Posmatraj razmake između uzastopnih prostih brojeva do 100 (pogledaj između 89 i 97!).',steps:['Pregledom razmaka između uzastopnih prostih brojeva manjih od 100 nalazimo najveći razmak između 89 i 97.','Između njih su složeni brojevi 90, 91, 92, 93, 94, 95 i 96 — ukupno 7 uzastopnih složenih brojeva!'],answer:'90, 91, 92, 93, 94, 95, 96 (7 uzastopnih složenih brojeva).'},
      {level:'advanced',prompt:'U tabeli od 1 do 150, koji su svi brojevi koji se tek u koraku za prost broj 11 prvi put precrtavaju?',hint:'Množi 11 prostim brojevima ≥ 11 dok proizvod ne pređe 150.',steps:['11 · 11 = 121 ≤ 150.','11 · 13 = 143 ≤ 150.','Sledeći je 11 · 17 = 187 > 150.'],answer:'121 i 143.'}
    ]
  },

  cinioci:{
    summary:'Svaki složeni prirodan broj može se na jedinstven način zapisati kao proizvod prostih brojeva.',
    goals:['Da rastaviš dvocifrene i trocifrene brojeve vertikalnom crtom na proste činioce','Da zapišeš ponovljene proste činioce pomoću stepena (npr. 2³ · 3²)','Da koristiš rastavljanje za nalaženje broja delilaca i rešavanje jednačina'],
    keyIdea:'Delimo broj redom najmanjim mogućim prostim brojevima (2, 3, 5, 7, ...) sve dok količnik ne postane 1.',
    formula:'60 = 2 · 2 · 3 · 5 = 2² · 3 · 5',
    keyFacts:['Osnovna teorema aritmetike garantuje da je rastavljanje jedinstveno (do na redosled činilaca).','U rastavljanju smeju stajati ISKLJUČIVO prosti brojevi (nikada 4, 6, 9, 10).','Završna provera: proizvod svih činilaca mora dati početni broj.'],
    strategy:['Nacrtaj vertikalnu crtu u svesci: levo piši broj, desno najmanji prosti delilac.','Ako se broj završava nulom, možeš odmah podeliti sa 2 i 5.','Na kraju zapiši rezultat i u razvijenom obliku i pomoću stepena.'],
    pitfall:'Učenici često stanu prerano i napišu 72 = 2 · 2 · 2 · 9, zaboravljajući da 9 nije prost broj (9 = 3 · 3)!',
    remember:'Desno od vertikalne crte smeju stajati samo prosti brojevi: 2, 3, 5, 7, 11, 13, ...',
    examples:[
      {
        title:'Rastavljanje broja 360 na proste činioce',
        statement:'Rastavi broj 360 na proste činioce i zapiši rezultat u obliku stepena.',
        steps:['360 : 2 = 180; 180 : 2 = 90; 90 : 2 = 45.','45 : 3 = 15; 15 : 3 = 5; 5 : 5 = 1.','Dakle 360 = 2 · 2 · 2 · 3 · 3 · 5 = 2³ · 3² · 5.'],
        answer:'360 = 2³ · 3² · 5.'
      },
      {
        title:'Pronalaženje najmanjeg činioca da proizvod postane kvadrat',
        statement:'Kojim najmanjim prirodnim brojem treba pomnožiti broj 72 da bi proizvod bio kvadrat nekog prirodnog broja?',
        steps:['Rastavimo 72 na proste činioce: 72 = 2 · 2 · 2 · 3 · 3 = 2³ · 3².','Da bi broj bio potpun kvadrat, svaki prost činilac mora se javljati paran broj puta.','Trojka se javlja 2 puta (parno), a dvojka 3 puta (neparno) — fali još jedna dvojka!','Provera: 72 · 2 = 144 = 12².'],
        answer:'Brojem 2 (dobija se 144 = 12²).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Rastavi na proste činioce u svesci brojeve: a) 48;  b) 84;  c) 105.',hint:'Deli redom sa 2, 3, 5, 7 dok ne dobiješ 1.',steps:['a) 48 = 2 · 2 · 2 · 2 · 3 = 2⁴ · 3.','b) 84 = 2 · 2 · 3 · 7 = 2² · 3 · 7.','c) 105 = 3 · 5 · 7.'],answer:'a) 2⁴ · 3;  b) 2² · 3 · 7;  c) 3 · 5 · 7.'},
      {level:'basic',prompt:'Koji broj ima rastavljanje na proste činioce 2³ · 3 · 5?',hint:'Izračunaj 8 · 3 · 5.',steps:['Prvo izračunamo stepen: 2³ = 2 · 2 · 2 = 8.','Zatim pomnožimo sve činioce: 8 · 3 · 5 = 24 · 5 = 120.'],answer:'120.'},
      {level:'medium',prompt:'Rastavi na proste činioce brojeve 252 i 450 i zapiši ih pomoću stepena.',hint:'Za 450 prvo podeli sa 2 i 5 (ili 10 = 2 · 5).',steps:['252 = 2 · 126 = 2² · 63 = 2² · 3² · 7.','450 = 2 · 225 = 2 · 3² · 5².'],answer:'252 = 2² · 3² · 7;  450 = 2 · 3² · 5².'},
      {level:'medium',prompt:'Koliko različitih prostih činilaca, a koliko ukupno prostih činilaca (sa ponavljanjem) ima broj 540?',hint:'Rastavi 540 = 54 · 10 = (2 · 3³) · (2 · 5).',steps:['540 = 2² · 3³ · 5.','Različitih prostih činilaca ima 3 (to su 2, 3 i 5).','Ukupno činilaca (zbir izložilaca): 2 + 3 + 1 = 6.'],answer:'3 različita (2, 3, 5); ukupno 6 činilaca.'},
      {level:'advanced',prompt:'Kojim najmanjim prirodnim brojem treba pomnožiti broj 180 da bi rezultat bio kvadrat nekog prirodnog broja?',hint:'Rastavi 180 na proste činioce i dopuni neparne izložiocima do parnih.',steps:['180 = 2² · 3² · 5.','Dvojka i trojka su u parnom broju, a petica samo jednom — fali još jedna 5.','180 · 5 = 900 = 30².'],answer:'Brojem 5 (dobija se 900 = 30²).'},
      {level:'advanced',prompt:'Proizvod dva uzastopna prirodna broja je 240. Rastavljanjem broja 240 na proste činioce pronađi ta dva broja.',hint:'Rastavi 240 na proste činioce pa ih grupiši u dva bliska broja čija je razlika 1.',steps:['240 = 2⁴ · 3 · 5 = (2⁴) · (3 · 5) = 16 · 15.','Dva uzastopna broja su 15 i 16.'],answer:'15 i 16.'}
    ]
  },

  nzd:{
    summary:'Najveći zajednički delilac NZD(a, b) je najveći prirodan broj koji bez ostatka deli oba data broja.',
    goals:['Da izračunaš NZD(a, b) pomoću prostih činilaca i za dva i za tri broja','Da prepoznaš uzajamno proste brojeve (NZD = 1)','Da rešiš praktične tekstualne zadatke o podeli na najveći broj jednakih paketića'],
    keyIdea:'Za NZD uzimamo SAMO zajedničke proste činioce sa MANJIM izložiocem i množimo ih.',
    formula:'a = 2³ · 3²,  b = 2² · 3 · 5  ⇒  NZD(a, b) = 2² · 3 = 12',
    keyFacts:['Ako je NZD(a, b) = 1, brojevi a i b su uzajamno prosti (npr. 8 i 15).','NZD(a, b) je uvek manji ili jednak manjem od dva broja.','Ako a deli b, tada je NZD(a, b) = a.'],
    strategy:['Rastavi oba (ili sva tri) broja na proste činioce ili deli zajedničkim prostim deliocima pored jedne crte.','Pomnoži samo ZAJEDNIČKE proste činioce (sa najmanjim izložiocem).','Kod tekstualnih zadataka ključne reči za NZD su: „najviše jednakih paketa“, „najveća moguća dužina bez ostatka“.'],
    pitfall:'Učenici često pomešaju pravila za NZD i NZS i uzmu veći izložilac umesto manjeg. Pamti: Delilac je „manji“ → uzimamo samo zajedničke sa manjim izložiocem!',
    remember:'NZD = samo zajednički prosti činioci sa najmanjim izložiocem.',
    examples:[
      {
        title:'NZD za tri broja',
        statement:'Odredi NZD(48, 72, 120).',
        steps:['48 = 2⁴ · 3;  72 = 2³ · 3²;  120 = 2³ · 3 · 5.','Zajednički prosti činioci za sva tri broja su 2 i 3.','Najmanji izložioci su 2³ i 3¹, pa je NZD = 2³ · 3 = 8 · 3 = 24.'],
        answer:'NZD(48, 72, 120) = 24.'
      },
      {
        title:'Tekstualni zadatak — paketići za učenike',
        statement:'Učiteljica ima 54 olovke, 72 sveske i 90 gumica. Želi da napravi što više potpuno jednakih paketića tako da ništa ne ostane. Koliko paketića može napraviti i šta će biti u svakom?',
        steps:['Tražimo najveći zajednički delilac: NZD(54, 72, 90).','54 = 2 · 3³;  72 = 2³ · 3²;  90 = 2 · 3² · 5 ⇒ NZD = 2 · 3² = 18 paketića.','U svakom paketiću biće: 54 : 18 = 3 olovke, 72 : 18 = 4 sveske i 90 : 18 = 5 gumica.'],
        answer:'18 paketića; u svakom su 3 olovke, 4 sveske i 5 gumica.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi u svesci: a) NZD(24, 36);  b) NZD(45, 75).',hint:'Rastavi brojeve na proste činioce i pomnoži zajedničke.',steps:['a) 24 = 2³·3, 36 = 2²·3² ⇒ NZD = 2²·3 = 12.','b) 45 = 3²·5, 75 = 3·5² ⇒ NZD = 3·5 = 15.'],answer:'a) 12;  b) 15.'},
      {level:'basic',prompt:'Koji parovi brojeva su uzajamno prosti: (9, 14), (12, 21), (15, 28), (16, 25)?',hint:'Dva broja su uzajamno prosta ako im je NZD jednak 1 (nemaju zajedničkog prostog činioca).',steps:['Proverimo NZD za svaki par: NZD(9, 14) = 1;  NZD(12, 21) = 3;  NZD(15, 28) = 1;  NZD(16, 25) = 1.','Uzajamno prosti su parovi kod kojih je NZD = 1: (9, 14), (15, 28) i (16, 25).'],answer:'(9, 14), (15, 28) i (16, 25).'},
      {level:'medium',prompt:'Izračunaj NZD(60, 90, 150).',hint:'Rastavi sva tri broja na proste činioce.',steps:['60 = 2²·3·5; 90 = 2·3²·5; 150 = 2·3·5².','NZD = 2 · 3 · 5 = 30.'],answer:'30.'},
      {level:'medium',prompt:'Tri letve dužine 96 cm, 120 cm i 144 cm treba iseći na jednake delove najveće moguće dužine bez otpadaka. Kolika je dužina jednog dela i koliko se delova ukupno dobija?',hint:'Dužina jednog dela je NZD(96, 120, 144).',steps:['96 = 2⁵·3, 120 = 2³·3·5, 144 = 2⁴·3² ⇒ NZD = 2³·3 = 24 cm.','Ukupno delova: 96:24 + 120:24 + 144:24 = 4 + 5 + 6 = 15 delova.'],answer:'Dužina dela je 24 cm; ukupno 15 delova.'},
      {level:'advanced',prompt:'Pravougaonik dimenzija 84 cm × 60 cm treba bez ostatka popločati što većim jednakim kvadratnim pločicama. Kolika je stranica pločice i koliko pločica je potrebno?',hint:'Stranica pločice je NZD(84, 60), a broj pločica je (84 : d) · (60 : d).',steps:['NZD(84, 60) = 12 cm (84 = 2²·3·7, 60 = 2²·3·5).','Po dužini staje 84 : 12 = 7 pločica, po širini 60 : 12 = 5 pločica.','Ukupno: 7 · 5 = 35 pločica.'],answer:'Stranica pločice je 12 cm; potrebno je 35 pločica.'},
      {level:'advanced',prompt:'Koji je najveći prirodan broj kojim se mogu podeliti brojevi 77 i 113 tako da u oba slučaja ostatak bude 5?',hint:'Ako je ostatak 5, traženi broj bez ostatka deli brojeve 77 − 5 i 113 − 5 (i mora biti veći od 5).',steps:['77 − 5 = 72;  113 − 5 = 108.','NZD(72, 108) = 36 (72 = 2³·3², 108 = 2²·3³).','Provera: 36 > 5; 77 = 36·2 + 5 i 113 = 36·3 + 5.'],answer:'36.'}
    ]
  },

  euklid:{
    summary:'Euklidov algoritam brzo nalazi NZD velikih brojeva uzastopnim deljenjem sa ostatkom, bez rastavljanja na činioce.',
    goals:['Da primenjuješ Euklidov algoritam na parove velikih brojeva','Da koristiš činjenicu da je NZD(a, b) = NZD(b, r)','Da upotrebiš Euklidov algoritam za skraćivanje velikih razlomaka'],
    keyIdea:'Ako je a = b · q + r, onda svaki zajednički delilac za a i b deli i r, pa je NZD(a, b) = NZD(b, r).',
    formula:'a = b · q + r  ⇒  NZD(a, b) = NZD(b, r)   (poslednji nenulti ostatak = NZD)',
    keyFacts:['Algoritam se uvek završava jer su ostaci sve manji nenegativni brojevi.','Kada je ostatak 0, trenutni delilac (tj. prethodni nenulti ostatak) jeste NZD.','Posebno je brz kada su brojevi veliki ili imaju velike proste činioce (npr. 221 i 323).'],
    strategy:['Podeli veći broj manjim i zapiši jednakost a = b · q + r.','U sledećem redu deli prethodni delilac dobijenim ostatkom.','Ponavljaj dok ne dobiješ ostatak 0.','Poslednji nenulti ostatak (ili poslednji delilac) jeste NZD!'],
    pitfall:'Učenici ponekad umesto poslednjeg nenultog ostatka kao rezultat napišu poslednji KOLIČNIK! Uvek zaokruži ostatak u pretposlednjem redu.',
    remember:'Poslednji nenulti ostatak u Euklidovom postupku uvek je traženi NZD.',
    examples:[
      {
        title:'NZD velikih brojeva Euklidovim algoritmom',
        statement:'Primenom Euklidovog algoritma odredi NZD(252, 105).',
        steps:['252 = 105 · 2 + 42.','105 = 42 · 2 + 21.','42 = 21 · 2 + 0.','Poslednji nenulti ostatak je 21 ⇒ NZD(252, 105) = 21.'],
        answer:'NZD(252, 105) = 21.'
      },
      {
        title:'Skraćivanje razlomka sa velikim prostim činiocima',
        statement:'Skrati razlomak 221/299 do neskrativog oblika koristeći Euklidov algoritam.',
        steps:['299 = 221 · 1 + 78.','221 = 78 · 2 + 65.','78 = 65 · 1 + 13.','65 = 13 · 5 + 0 ⇒ NZD(221, 299) = 13.','Skratimo brojilac i imenilac sa 13: ~221^17/~299_23 = 17/23.'],
        answer:'17/23.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Primenom Euklidovog algoritma izračunaj: a) NZD(96, 36);  b) NZD(112, 42).',hint:'Deli veći broj manjim i ponavljaj sa deliocem i ostatkom.',steps:['a) 96 = 36·2 + 24; 36 = 24·1 + 12; 24 = 12·2 + 0 ⇒ 12.','b) 112 = 42·2 + 28; 42 = 28·1 + 14; 28 = 14·2 + 0 ⇒ 14.'],answer:'a) 12;  b) 14.'},
      {level:'basic',prompt:'Primenom Euklidovog algoritma proveri da li su brojevi 85 i 32 uzajamno prosti.',hint:'Ako poslednji nenulti ostatak bude 1, brojevi su uzajamno prosti.',steps:['Primenimo uzastopna deljenja: 85 = 32 · 2 + 21;  32 = 21 · 1 + 11;  21 = 11 · 1 + 10.','Nastavljamo do nultog ostatka: 11 = 10 · 1 + 1;  10 = 1 · 10 + 0 ⇒ NZD(85, 32) = 1, pa su brojevi uzajamno prosti.'],answer:'Da, NZD(85, 32) = 1 (uzajamno su prosti).'},
      {level:'medium',prompt:'Odredi NZD(462, 273) primenom Euklidovog algoritma.',hint:'Prvi korak je 462 = 273 · 1 + 189.',steps:['Prva dva deljenja: 462 = 273 · 1 + 189;  273 = 189 · 1 + 84.','Završna deljenja: 189 = 84 · 2 + 21;  84 = 21 · 4 + 0 ⇒ poslednji nenulti ostatak je NZD(462, 273) = 21.'],answer:'21.'},
      {level:'medium',prompt:'Izračunaj NZD(595, 340) Euklidovim algoritmom.',hint:'595 = 340 · 1 + 255.',steps:['Prva dva deljenja: 595 = 340 · 1 + 255;  340 = 255 · 1 + 85.','Završno deljenje: 255 = 85 · 3 + 0 ⇒ poslednji nenulti ostatak je NZD(595, 340) = 85.'],answer:'85.'},
      {level:'advanced',prompt:'Skrati razlomak 323/437 do neskrativog oblika pomoću Euklidovog algoritma.',hint:'Pronađi NZD(437, 323) pa podeli oba broja tim NZD-om.',steps:['437 = 323·1 + 114; 323 = 114·2 + 95; 114 = 95·1 + 19; 95 = 19·5 + 0 ⇒ NZD = 19.','323 : 19 = 17, 437 : 19 = 23 ⇒ 17/23.'],answer:'17/23.'},
      {level:'advanced',prompt:'Odredi NZD(408, 612, 510) tako što prvo izračunaš d = NZD(408, 612), a zatim NZD(d, 510).',hint:'Za tri broja važi NZD(a, b, c) = NZD(NZD(a, b), c).',steps:['612 = 408·1 + 204; 408 = 204·2 + 0 ⇒ d = 204.','510 = 204·2 + 102; 204 = 102·2 + 0 ⇒ NZD = 102.'],answer:'102.'}
    ]
  },

  nzs:{
    summary:'Najmanji zajednički sadržalac NZS(a, b) je najmanji prirodan broj deljiv i sa a i sa b.',
    goals:['Da izračunaš NZS za dva i tri broja rastavljanjem na proste činioce','Da rešiš tekstualne probleme sa periodičnim susretima (autobusi, svetla, trkači)','Da primenjuješ NZS za svođenje razlomaka na zajednički imenilac'],
    keyIdea:'Za NZS uzimamo SVE proste činioce koji se javljaju bar u jednom broju, sa njihovim NAJVEĆIM izložiocem.',
    formula:'a = 2³ · 3,  b = 2² · 3² · 5  ⇒  NZS(a, b) = 2³ · 3² · 5 = 360',
    keyFacts:['Ako su a i b uzajamno prosti, tada je NZS(a, b) = a · b.','Ako a deli b, tada je NZS(a, b) = b.','NZS(a, b) je uvek veći ili jednak većem od dva broja.'],
    strategy:['Rastavi brojeve na proste činioce ili koristi zajedničku vertikalnu crtu (deli dok svi brojevi ne postanu 1).','Pomnoži sve proste činioce uz najveći izložilac.','Kod tekstualnih zadataka ključne reči za NZS su: „kada će se ponovo sresti“, „najmanji broj koji je deljiv sa...“.'],
    pitfall:'Kada kod tri broja (npr. 4, 6, 9) delimo sa 2, broj 9 koji nije deljiv sa 2 samo se prepisuje u sledeći red — ne ostavlja se ostatak!',
    remember:'NZS = svi prosti činioci (i zajednički i nezajednički) sa najvećim izložiocem.',
    examples:[
      {
        title:'NZS tri broja',
        statement:'Izračunaj NZS(12, 18, 30).',
        steps:['12 = 2² · 3;  18 = 2 · 3²;  30 = 2 · 3 · 5.','Uzimamo sve proste činioce sa najvećim izložiocima: 2², 3², 5.','NZS = 4 · 9 · 5 = 180.'],
        answer:'NZS(12, 18, 30) = 180.'
      },
      {
        title:'Susret autobusa na polaznoj stanici',
        statement:'Sa iste stanice u 7:00 ujutro kreću dva autobusa. Prvi se vraća na stanicu svakih 24 minuta, a drugi svakih 36 minuta. U koliko sati će ponovo zajedno krenuti sa stanice?',
        steps:['Ponovni zajednički polazak je posle NZS(24, 36) minuta.','24 = 2³ · 3;  36 = 2² · 3² ⇒ NZS = 2³ · 3² = 72 minuta.','72 minuta = 1 sat i 12 minuta.','7:00 + 1 h 12 min = 8:12.'],
        answer:'Ponovo će zajedno krenuti u 8:12.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi u svesci: a) NZS(8, 12);  b) NZS(15, 20);  c) NZS(9, 14).',hint:'Za uzajamno proste brojeve 9 i 14, NZS je prosto njihov proizvod.',steps:['a) 8=2³, 12=2²·3 ⇒ NZS = 24.','b) 15=3·5, 20=2²·5 ⇒ NZS = 60.','c) NZD(9,14)=1 ⇒ NZS = 9·14 = 126.'],answer:'a) 24;  b) 60;  c) 126.'},
      {level:'basic',prompt:'Izračunaj NZS(6, 10, 15).',hint:'Rastavi sva tri broja na proste činioce.',steps:['Rastavimo sva tri broja na proste činioce: 6 = 2 · 3,  10 = 2 · 5,  15 = 3 · 5.','Uzimamo sve proste činioce sa najvećim izložiocima: NZS(6, 10, 15) = 2 · 3 · 5 = 30.'],answer:'30.'},
      {level:'medium',prompt:'Tri svetiljke na semaforu za dekoraciju trepere redom na svakih 12 s, 16 s i 20 s. Ako su zasvetlele istovremeno u 20:00:00, u koliko sati će sledeći put zasvetleti sve tri zajedno?',hint:'Nađi NZS(12, 16, 20) u sekundama pa pretvori u minute.',steps:['12=2²·3, 16=2⁴, 20=2²·5 ⇒ NZS = 2⁴·3·5 = 240 sekundi.','240 s = 4 minuta ⇒ u 20:04:00.'],answer:'U 20:04:00 (posle 4 minuta).'},
      {level:'medium',prompt:'Koliko najmanje kvadratnih pločica stranice x nije potrebno — već: pravougaone pločice dimenzija 15 cm × 12 cm slažemo jednu do druge bez sečenja da dobijemo najmanji mogući kvadrat. Kolika je stranica tog kvadrata i koliko je pločica potrebno?',hint:'Stranica kvadrata je NZS(15, 12).',steps:['NZS(15, 12) = 60 cm.','Po jednoj strani staje 60 : 15 = 4, po drugoj 60 : 12 = 5 ⇒ ukupno 4 · 5 = 20 pločica.'],answer:'Stranica je 60 cm; potrebno je 20 pločica.'},
      {level:'advanced',prompt:'Koji je najmanji prirodan broj veći od 2 koji pri deljenju sa 6, 8 i 10 uvek daje ostatak 2?',hint:'Traženi broj je za 2 veći od NZS(6, 8, 10).',steps:['NZS(6, 8, 10) = 2³ · 3 · 5 = 120.','Dodamo ostatak 2: 120 + 2 = 122.','Provera: 122 = 6·20+2 = 8·15+2 = 10·12+2.'],answer:'122.'},
      {level:'advanced',prompt:'Koji najmanji prirodan broj pri deljenju sa 4 daje ostatak 3, pri deljenju sa 5 daje ostatak 4, a pri deljenju sa 6 daje ostatak 5?',hint:'Primeti da u svakom deljenju broju nedostaje TAČNO 1 da bi bio deljiv bez ostatka!',steps:['Ako broju n dodamo 1, dobijeni broj n + 1 je deljiv sa 4, 5 i 6.','Najmanji takav je NZS(4, 5, 6) = 60.','Dakle n + 1 = 60 ⇒ n = 59.'],answer:'59.'}
    ]
  },

  'veza-nzd-nzs':{
    summary:'Proizvod najvećeg zajedničkog delioca i najmanjeg zajedničkog sadržaoca dva broja uvek je jednak proizvodu ta dva broja.',
    goals:['Da primenjuješ formulu NZD(a, b) · NZS(a, b) = a · b','Da izračunaš NZS čim nađeš NZD (ili obrnuto) bez novog rastavljanja','Da pronađeš nepoznati broj b ako znaš a, NZD i NZS'],
    keyIdea:'Svaki prost činilac u a · b podeljen je između NZD (manji izložilac) i NZS (veći izložilac), pa je njihov proizvod isti.',
    formula:'NZD(a, b) · NZS(a, b) = a · b',
    keyFacts:['Ova formula važi za SVA dva prirodna broja a i b.','OPREZ: Ne važi opšte za tri broja (NZD(a,b,c) · NZS(a,b,c) ≠ a·b·c)!','Za računanje NZS zgodnije je deliti pre množenja: NZS = (a : NZD) · b.'],
    strategy:['Zapiši osnovnu formulu NZD(a, b) · NZS(a, b) = a · b.','Uvrsti tri poznate veličine i reši jednostavnu jednačinu za četvrtu.','Kod velikih brojeva prvo podeli sa NZD, pa tek onda množi da izbegneš velike brojeve.'],
    pitfall:'Učenici ponekad pokušaju da primene formulu na tri broja (npr. 2, 4, 6: NZD=2, NZS=12, 2·12=24 ≠ 2·4·6=48). Formula važi samo za par brojeva!',
    remember:'Za svaka dva prirodna broja: NZD · NZS = a · b.',
    examples:[
      {
        title:'Određivanje nepoznatog broja iz NZD i NZS',
        statement:'Za dva prirodna broja je NZD(a, b) = 6, NZS(a, b) = 180, a jedan od brojeva je a = 30. Odredi drugi broj b.',
        steps:['Primenimo formulu NZD · NZS = a · b: 6 · 180 = 30 · b.','Izrazimo b i skratimo 180 i 30 sa 30: b = (6 · ~180^6)/~30_1 = 6 · 6 = 36.','Provera: NZD(30, 36) = 6 i NZS(30, 36) = 180.'],
        answer:'b = 36.'
      },
      {
        title:'Brzo računanje NZS velikih brojeva pomoću Euklidovog algoritma',
        statement:'Izračunaj NZS(119, 153) bez rastavljanja na proste činioce.',
        steps:['Euklidovim algoritmom nađemo NZD: 153 = 119 · 1 + 34; 119 = 34 · 3 + 17; 34 = 17 · 2 + 0 ⇒ NZD = 17.','Zapišemo NZS = (a · b)/NZD i skratimo 119 sa 17: (~119^7 · 153)/~17_1.','Pomnožimo preostale brojeve: 7 · 153 = 1 071.'],
        answer:'NZS(119, 153) = 1 071.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Ako je NZD(18, 42) = 6, izračunaj NZS(18, 42) primenom formule.',hint:'NZS = (18 : 6) · 42.',steps:['Primenimo formulu NZD(a, b) · NZS(a, b) = a · b, odakle je NZS = (a · b) : NZD.','Prvo podelimo 18 : 6 = 3 da račun bude lakši: NZS(18, 42) = (18 : 6) · 42 = 3 · 42 = 126.'],answer:'126.'},
      {level:'basic',prompt:'Proizvod dva broja je 432, a njihov NZD je 12. Koliki je njihov NZS?',hint:'NZS = (a · b) : NZD.',steps:['Iz veze NZD · NZS = a · b sledi da je NZS = (a · b) : NZD.','Zamenimo date vrednosti: NZS = 432 : 12 = 36.'],answer:'36.'},
      {level:'medium',prompt:'Poznato je da je NZD(a, 45) = 9 i NZS(a, 45) = 270. Odredi broj a.',hint:'9 · 270 = a · 45.',steps:['a = (9 · 270) : 45 = 9 · 6 = 54.','Provera: NZD(54, 45) = 9, NZS(54, 45) = 270.'],answer:'a = 54.'},
      {level:'medium',prompt:'Proizvod dva uzajamno prosta broja je 143. Koliki je njihov NZS?',hint:'Uzajamno prosti brojevi imaju NZD = 1.',steps:['Pošto su brojevi uzajamno prosti, njihov najveći zajednički delilac iznosi NZD = 1.','Iz formule NZD · NZS = a · b sledi 1 · NZS = 143 ⇒ NZS = 143.'],answer:'143.'},
      {level:'advanced',prompt:'Odredi sve parove prirodnih brojeva (a, b) (a ≤ b) za koje je NZD(a, b) = 8 i NZS(a, b) = 96.',hint:'Zapiši a = 8 · m i b = 8 · n gde su m i n uzajamno prosti i m · n = 96 : 8 = 12.',steps:['m · n = 96 : 8 = 12, pri čemu je NZD(m, n) = 1 i m ≤ n.','Parovi uzajamno prostih činilaca broja 12 su (1, 12) i (3, 4) (par (2, 6) otpada jer NZD(2,6)=2).','Množenjem sa 8 dobijamo parove: (8, 96) i (24, 32).'],answer:'(8, 96) i (24, 32).'},
      {level:'advanced',prompt:'Zbir dva prirodna broja je 90, a njihov NZD je 15. Pronađi sve takve parove brojeva (a ≤ b) i za svaki izračunaj NZS.',hint:'Zapiši a = 15 · m i b = 15 · n gde je m + n = 6 i NZD(m, n) = 1.',steps:['15·m + 15·n = 90 ⇒ m + n = 6, sa NZD(m, n) = 1 i m ≤ n.','Mogući parovi za (m, n) su samo (1, 5) (jer (2, 4) i (3, 3) nisu uzajamno prosti).','Jedini par brojeva je a = 15, b = 75, a NZS(15, 75) = 75.'],answer:'(15, 75), sa NZS = 75.'}
    ]
  },

  skupovi:{
    summary:'Skup je osnovni matematički pojam kojim objedinjujemo elemente sa zajedničkim svojstvom.',
    goals:['Da zapišeš skup nabrajanjem elemenata i pomoću karakterističnog svojstva','Da pravilno koristiš oznake pripadnosti ∈ i ∉','Da razlikuješ konačan, beskonačan i prazan skup ∅'],
    keyIdea:'Skup je potpuno određen svojim elementima; redosled zapisivanja nije važan, a isti element se piše samo jednom.',
    formula:'A = {2, 4, 6, 8}  ⇔  A = {x ∈ N | x je paran i x < 10}',
    keyFacts:['Skupove označavamo velikim slovima (A, B, C), a elemente malim slovima ili brojevima.','Znak ∈ znači „pripada skupu“, a ∉ „ne pripada skupu“.','Prazan skup ∅ nema nijedan element (nije isto što i {0}!).'],
    strategy:['Kada zadaješ skup svojstvom, pažljivo proveri znakove < i ≤ (da li je granica uključena).',['Svaki element napiši samo jednom (npr. slova reči „MATEMATIKA“ daju {m, a, t, e, i, k}).','Сваки елемент напиши само једном (нпр. слова речи „МАТЕМАТИКА“ дају {м, а, т, е, и, к}).'],'Prebroj elemente |A| ili n(A) nakon što ih ispišeš.'],
    pitfall:'Česta greška je mešanje praznog skupa ∅ i skupa {0}: skup {0} ima JEDAN element (broj nula), dok ∅ ima NULA elemenata!',
    remember:'U skupu se nijedan element ne ponavlja, a prazan skup ∅ nema nijedan element.',
    examples:[
      {
        title:'Prelazak iz opisa svojstvom u nabrajanje',
        statement:'Zapiši nabrajanjem skup A = {x ∈ N | 4 ≤ x < 11 i x je neparan} i odredi broj njegovih elemenata.',
        steps:['Prirodni brojevi koji zadovoljavaju 4 ≤ x < 11 su 4, 5, 6, 7, 8, 9, 10.','Od njih izdvajamo samo neparne: 5, 7, 9.','Dakle A = {5, 7, 9} i ima 3 elementa.'],
        answer:'A = {5, 7, 9}; broj elemenata je 3.'
      },
      {
        title:'Skup slova i provera pripadnosti',
        statement:['Neka je S skup svih slova reči „GEOMETRIJA“. Zapiši S nabrajanjem i ubaci ∈ ili ∉: E __ S, K __ S, A __ S.','Нека је S скуп свих слова речи „ГЕОМЕТРИЈА“. Запиши S набрајањем и убаци ∈ или ∉: Е __ S, К __ S, А __ S.'],
        steps:[
          ['Slova reči GEOMETRIJA bez ponavljanja su: G, E, O, M, T, R, I, J, A (slovo E se javlja dvaput, ali ga pišemo jednom).','Слова речи ГЕОМЕТРИЈА без понављања су: Г, Е, О, М, Т, Р, И, Ј, А (слово Е се јавља двапут, али га пишемо једном).'],
          ['S = {G, E, O, M, T, R, I, J, A} (9 elemenata).','S = {Г, Е, О, М, Т, Р, И, Ј, А} (9 елемената).'],
          ['E ∈ S, K ∉ S, A ∈ S.','Е ∈ S, К ∉ S, А ∈ S.']
        ],
        answer:['S = {G, E, O, M, T, R, I, J, A}; E ∈ S, K ∉ S, A ∈ S.','S = {Г, Е, О, М, Т, Р, И, Ј, А}; Е ∈ S, К ∉ S, А ∈ S.']
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši nabrajanjem skupove: a) A = {x ∈ N | x < 6};  b) B = {x ∈ N₀ | x ≤ 4}.',hint:'Seti se da N počinje od 1, a N₀ od 0.',steps:['a) A = {1, 2, 3, 4, 5}.','b) B = {0, 1, 2, 3, 4}.'],answer:'a) {1, 2, 3, 4, 5};  b) {0, 1, 2, 3, 4}.'},
      {level:'basic',prompt:'Dat je skup M = {3, 6, 9, 12, 15}. Popuni prazna mesta znacima ∈ ili ∉: 6 __ M, 8 __ M, 15 __ M, 0 __ M.',hint:'Proveri da li se broj nalazi na spisku elemenata skupa M.',steps:['Proveravamo da li se svaki dati broj nalazi među elementima skupa M = {3, 6, 9, 12, 15}.','Brojevi 6 i 15 jesu u skupu (6 ∈ M, 15 ∈ M), dok 8 i 0 nisu u skupu (8 ∉ M, 0 ∉ M).'],answer:'6 ∈ M, 8 ∉ M, 15 ∈ M, 0 ∉ M.'},
      {level:'medium',prompt:'Zapiši pomoću karakterističnog svojstva skup K = {5, 10, 15, 20, 25}.',hint:'Svi elementi su sadržaoci broja 5 manji od 30.',steps:['Uočavamo zajedničku osobinu: svi elementi 5, 10, 15, 20, 25 su prirodni brojevi deljivi sa 5 i ne prelaze 25.','Zapisujemo pomoću svojstva: K = {x ∈ N | x je deljiv sa 5 i x ≤ 25} (ili x < 30).'],answer:'K = {x ∈ N | 5 | x i x ≤ 25}.'},
      {level:'medium',prompt:'Odredi da li su sledeći skupovi konačni, beskonačni ili prazni: a) P = {x ∈ N | x + 5 = 3};  b) Q = {x ∈ N | x > 100};  c) R = skup cifara broja 2026.',hint:'Proveri da li jednačina x + 5 = 3 ima rešenje u N.',steps:['a) Nema prirodnog broja za x + 5 = 3 ⇒ P = ∅ (prazan, konačan).','b) Postoji beskonačno mnogo brojeva većih od 100 ⇒ Q je beskonačan.','c) R = {0, 2, 6} ⇒ konačan (3 elementa).'],answer:'a) prazan;  b) beskonačan;  c) konačan ({0, 2, 6}).'},
      {level:'advanced',prompt:'Zapiši nabrajanjem skup T = {x ∈ N | 2 · x + 3 < 16 i x je složen broj}.',hint:'Prvo reši nejednačinu 2 · x + 3 < 16, pa od rešenja izaberi samo složene brojeve.',steps:['2 · x < 13 ⇒ x ∈ {1, 2, 3, 4, 5, 6}.','1 nije ni prost ni složen; 2, 3, 5 su prosti; složeni su 4 i 6.'],answer:'T = {4, 6}.'},
      {level:'advanced',prompt:'Koliko elemenata ima skup svih dvocifrenih prirodnih brojeva čiji je zbir cifara jednak 6? Ispiši taj skup u svesci.',hint:'Prva cifra može biti od 1 do 6, a druga je 6 minus prva cifra.',steps:['Parovi cifara čiji je zbir 6 (prva ≠ 0): 15, 24, 33, 42, 51, 60.','Ukupno 6 elemenata.'],answer:'{15, 24, 33, 42, 51, 60} (6 elemenata).'}
    ]
  },

  podskup:{
    summary:'Skup A je podskup skupa B ako svaki element skupa A pripada i skupu B; jednaki skupovi imaju potpuno iste elemente.',
    goals:['Da pravilno razlikuješ oznake ∈ (element skupa) i ⊂ (podskup skupa)','Da utvrdiš jednakost dva skupa zadata na različite načine','Da ispišeš sve podskupove malog skupa (uključujući ∅ i sam skup)'],
    keyIdea:'Znak ⊂ povezuje DVA SKUPA (svaki element prvog nalazi se u drugom), a znak ∈ povezuje ELEMENT i SKUP.',
    formula:'A ⊂ B  ⇔  (x ∈ A ⇒ x ∈ B)   |   A = B  ⇔  A ⊂ B i B ⊂ A',
    keyFacts:['Prazan skup ∅ je podskup svakog skupa (∅ ⊂ A).','Svaki skup je podskup samog sebe (A ⊂ A).','Skup sa n elemenata ima tačno 2ⁿ podskupova (za 2 elementa → 4, za 3 elementa → 8).'],
    strategy:['Kada biraš između ∈ i ⊂, pogledaj levu stranu: ima li vitičaste zagrade { } ili naziv skupa? Ako da, ide ⊂ ili ⊄; ako je pojedinačan broj, ide ∈ ili ∉.','Za proveru A ⊂ B, proveri redom svaki element skupa A da li je u B.','Kada ispisuješ sve podskupove, grupiši ih po broju elemenata: 0, 1, 2, 3...'],
    pitfall:'Najčešća greška na kontrolnom: napisati 3 ⊂ {1, 2, 3} umesto 3 ∈ {1, 2, 3}, ili {3} ∈ {1, 2, 3} umesto {3} ⊂ {1, 2, 3}!',
    remember:'Element ∈ skup, a skup ⊂ skup! Prazan skup ∅ je podskup svakog skupa.',
    examples:[
      {
        title:'Pravilna upotreba oznaka ∈, ∉, ⊂, ⊄',
        statement:'Dat je skup B = {2, 4, 6, 8}. Ubaci tačnu oznaku između: 4 __ B, {4} __ B, {2, 5} __ B, ∅ __ B.',
        steps:['4 je pojedinačni element u B ⇒ 4 ∈ B.','{4} je skup čiji jedini element 4 jeste u B ⇒ {4} ⊂ B.','{2, 5} je skup, ali 5 nije u B ⇒ {2, 5} ⊄ B.','Prazan skup je podskup svakog skupa ⇒ ∅ ⊂ B.'],
        answer:'4 ∈ B;  {4} ⊂ B;  {2, 5} ⊄ B;  ∅ ⊂ B.'
      },
      {
        title:'Ispisivanje svih podskupova tročlanog skupa',
        statement:'Ispiši sve podskupove skupa A = {1, 2, 3} i prebroj ih.',
        steps:['Sa 0 elemenata: ∅.','Sa 1 elementom: {1}, {2}, {3}.','Sa 2 elementa: {1, 2}, {1, 3}, {2, 3}.','Sa 3 elementa: {1, 2, 3}.','Ukupno: 1 + 3 + 3 + 1 = 8 podskupova.'],
        answer:'∅, {1}, {2}, {3}, {1, 2}, {1, 3}, {2, 3}, {1, 2, 3} (ukupno 8).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Neka je A = {1, 3, 5, 7}. Odredi koja tvrđenja su tačna: a) 3 ∈ A; b) {1, 5} ⊂ A; c) 7 ⊂ A; d) {3, 4} ⊂ A.',hint:'Pazi na razliku između elementa i skupa.',steps:['a) Tačno (3 je element).','b) Tačno (i 1 i 5 su u A).','c) Netačno (7 je element, treba 7 ∈ A).','d) Netačno (4 nije u A).'],answer:'Tačna su a) i b); netačna c) i d).'},
      {level:'basic',prompt:'Proveri da li su skupovi A = {x ∈ N | x < 5} i B = {4, 2, 1, 3} jednaki.',hint:'Ispiši A nabrajanjem i uporedi elemente bez obzira na redosled.',steps:['Zapišemo skup A nabrajanjem: A = {1, 2, 3, 4} (prirodni brojevi manji od 5).','Uporedimo sa B = {4, 2, 1, 3}: redosled elemenata u skupu nije bitan, oba imaju iste elemente ⇒ A = B.'],answer:'Da, A = B.'},
      {level:'medium',prompt:'Ispiši sve podskupove skupa M = {a, b}. Koliko ih ima?',hint:'Grupiši ih po broju elemenata: 0, 1 i 2.',steps:['Nabrajamo podskupove po broju elemenata: 0 elemenata → ∅;  1 element → {a}, {b};  2 elementa → {a, b}.','Ukupno ima 4 podskupa (od toga 3 prava podskupa).'],answer:'∅, {a}, {b}, {a, b} (4 podskupa).'},
      {level:'medium',prompt:'Odredi nepoznati broj x tako da skupovi A = {3, 7, x + 2} i B = {7, 11, 3} budu jednaki.',hint:'Jedini element iz B koji još nije uparen je 11.',steps:['Elementi 3 i 7 već se podudaraju u oba skupa, pa preostali elementi moraju biti jednaki: x + 2 = 11.','Rešimo jednačinu: x = 11 − 2 = 9 (provera: A = {3, 7, 11} = B).'],answer:'x = 9.'},
      {level:'advanced',prompt:'Odredi sve skupove X za koje važi {2, 4} ⊂ X ⊂ {1, 2, 3, 4}.',hint:'Skup X mora sadržati 2 i 4, a od elemenata 1 i 3 možeš izabrati nijedan, jedan ili oba.',steps:['Mogući dodaci iz {1, 3} su: ništa, samo 1, samo 3, ili i 1 i 3.','Dakle X može biti: {2, 4}, {1, 2, 4}, {2, 3, 4}, {1, 2, 3, 4}.'],answer:'4 skupa: {2, 4}, {1, 2, 4}, {2, 3, 4} i {1, 2, 3, 4}.'},
      {level:'advanced',prompt:'Ako je A = D(12), B = D(24) i C = D(18), proveri da li važi A ⊂ B i da li važi A ⊂ C. Obrazloži u svesci.',hint:'Ispiši D(12), D(24) i D(18) ili upotrebi svojstvo deljivosti (12 | 24).',steps:['Pošto 12 deli 24, svaki delilac broja 12 deli i 24 ⇒ D(12) ⊂ D(24) (tačno!).','Broj 4 ∈ D(12), ali 4 ∉ D(18) ⇒ A ⊄ C (netačno!).'],answer:'A ⊂ B je tačno; A ⊂ C je netačno (jer 4 ∈ A, a 4 ∉ C).'}
    ]
  },

  'unija-presek':{
    summary:'Unija A ∪ B spaja sve elemente oba skupa, dok presek A ∩ B izdvaja samo zajedničke elemente.',
    goals:['Da odrediš A ∪ B i A ∩ B za skupove zadate nabrajanjem i svojstvom','Da prikažeš uniju i presek na Venovom dijagramu','Da primenjuješ formulu za broj elemenata unije |A ∪ B|'],
    keyIdea:'Unija znači „u A ILI u B“ (sve zajedno, bez ponavljanja); presek znači „i u A I u B“ (samo zajednički).',
    formula:'|A ∪ B| = |A| + |B| − |A ∩ B|',
    keyFacts:['Ako je A ∩ B = ∅, skupovi A i B su disjunktni (nemaju zajedničkih elemenata).','Unija i presek su komutativni i asocijativni: A ∪ B = B ∪ A i A ∩ B = B ∩ A.','Ako je A ⊂ B, onda je A ∩ B = A i A ∪ B = B.'],
    strategy:['Za presek A ∩ B pronađi prvo zajedničke elemente i upiši ih u sredinu Venovog dijagrama.','Za uniju A ∪ B prepiši ceo skup A, pa dopiši samo one elemente iz B koji već nisu zapisani.','Uvek proveri da se u uniji nijedan element ne ponavlja!'],
    pitfall:'Učenici često pomešaju znakove ∪ i ∩! Pomoć za pamćenje: ∪ izgleda kao posuda (čaša) koja skuplja SVE (Unija), a ∩ kao kapija koja propušta samo zajedničke (Presek).',
    remember:'∪ (Unija) = sve zajedno bez ponavljanja; ∩ (Presek) = samo zajednički elementi.',
    examples:[
      {
        title:'Unija i presek skupova delilaca',
        statement:'Neka je A = D(12) i B = D(18). Odredi A ∩ B i A ∪ B i nacrtaj Venov dijagram u svesci.',
        steps:['A = {1, 2, 3, 4, 6, 12};  B = {1, 2, 3, 6, 9, 18}.','Zajednički elementi: A ∩ B = {1, 2, 3, 6}.','Svi elementi zajedno: A ∪ B = {1, 2, 3, 4, 6, 9, 12, 18}.'],
        answer:'A ∩ B = {1, 2, 3, 6};  A ∪ B = {1, 2, 3, 4, 6, 9, 12, 18}.'
      },
      {
        title:'Operacije sa tri skupa',
        statement:'Dati su A = {1, 2, 3, 4}, B = {3, 4, 5, 6} i C = {2, 4, 6, 8}. Odredi (A ∪ B) ∩ C i A ∪ (B ∩ C).',
        steps:['Prvo: A ∪ B = {1, 2, 3, 4, 5, 6}, pa (A ∪ B) ∩ C = {2, 4, 6}.','Drugo: B ∩ C = {4, 6}, pa A ∪ (B ∩ C) = {1, 2, 3, 4, 6}.','Zagrade menjaju rezultat — uvek prvo računaj ono što je u zagradi!'],
        answer:'(A ∪ B) ∩ C = {2, 4, 6};  A ∪ (B ∩ C) = {1, 2, 3, 4, 6}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Za skupove A = {2, 4, 6, 8, 10} i B = {4, 8, 12, 16} odredi A ∪ B i A ∩ B.',hint:'Prvo izdvoj zajedničke elemente, pa onda sve zajedno bez ponavljanja.',steps:['A ∩ B = {4, 8}.','A ∪ B = {2, 4, 6, 8, 10, 12, 16}.'],answer:'A ∩ B = {4, 8};  A ∪ B = {2, 4, 6, 8, 10, 12, 16}.'},
      {level:'basic',prompt:'Ako je P = {1, 3, 5} i Q = {2, 4, 6}, odredi P ∩ Q i P ∪ Q. Kako nazivamo skupove P i Q?',hint:'Imaju li P i Q zajedničkih elemenata?',steps:['P ∩ Q = ∅ (disjunktni skupovi).','P ∪ Q = {1, 2, 3, 4, 5, 6}.'],answer:'P ∩ Q = ∅ (disjunktni); P ∪ Q = {1, 2, 3, 4, 5, 6}.'},
      {level:'medium',prompt:'Neka je A = {x ∈ N | 3 ≤ x ≤ 8} i B = {x ∈ N | x je paran i x ≤ 10}. Zapiši A i B nabrajanjem, pa odredi A ∩ B i A ∪ B.',hint:'Ispiši prvo oba skupa pojedinačno u svesci.',steps:['A = {3, 4, 5, 6, 7, 8};  B = {2, 4, 6, 8, 10}.','A ∩ B = {4, 6, 8}.','A ∪ B = {2, 3, 4, 5, 6, 7, 8, 10}.'],answer:'A ∩ B = {4, 6, 8};  A ∪ B = {2, 3, 4, 5, 6, 7, 8, 10}.'},
      {level:'medium',prompt:'Skup A ima 14 elemenata, skup B ima 11 elemenata, a njihov presek ima 5 elemenata. Koliko elemenata ima A ∪ B?',hint:'Primeni formulu |A ∪ B| = |A| + |B| − |A ∩ B|.',steps:['Koristimo formulu za broj elemenata unije: |A ∪ B| = |A| + |B| − |A ∩ B|.','Zamenimo date brojeve: |A ∪ B| = 14 + 11 − 5 = 25 − 5 = 20.'],answer:'20 elemenata.'},
      {level:'advanced',prompt:'Za skupove A = {1, 2, 5, 7}, B = {2, 3, 5, 8} i C = {1, 5, 8, 9} izračunaj: a) (A ∩ B) ∪ C;  b) A ∩ (B ∪ C).',hint:'Uvek prvo izračunaj operaciju u zagradi.',steps:['a) A ∩ B = {2, 5} ⇒ (A ∩ B) ∪ C = {1, 2, 5, 8, 9}.','b) B ∪ C = {1, 2, 3, 5, 8, 9} ⇒ A ∩ (B ∪ C) = {1, 2, 5}.'],answer:'a) {1, 2, 5, 8, 9};  b) {1, 2, 5}.'},
      {level:'advanced',prompt:'Poznato je da je A ∪ B = {1, 2, 3, 4, 5, 6}, A ∩ B = {3, 5} i A = {1, 3, 5, 6}. Odredi skup B.',hint:'U skupu B obavezno su elementi preseka {3, 5} i svi elementi unije koji nisu u A.',steps:['Elementi unije koji nisu u A su {2, 4} — oni moraju pripadati B.','Dodajemo zajedničke elemente iz preseka {3, 5}.','Dakle B = {2, 3, 4, 5}.'],answer:'B = {2, 3, 4, 5}.'}
    ]
  },

  'razlika-skupova':{
    summary:'Razlika skupova A ∖ B sadrži elemente koji pripadaju skupu A, ali NE pripadaju skupu B.',
    goals:['Da odrediš A ∖ B i B ∖ A i uočiš da u opštem slučaju nisu jednaki','Da čitaš sva tri područja Venovog dijagrama (A ∖ B, A ∩ B, B ∖ A)','Da odrediš skupove iz poznatih razlika i preseka'],
    keyIdea:'Kod razlike A ∖ B uzimamo prvi skup A i iz njega „izbacujemo“ sve elemente koje deli sa B.',
    formula:'A ∖ B = {x | x ∈ A i x ∉ B}   |   |A ∖ B| = |A| − |A ∩ B|',
    keyFacts:['Razlika skupova NIJE komutativna: uglavnom je A ∖ B ≠ B ∖ A.','Unija A ∪ B sastoji se od tri disjunktna dela: A ∖ B, A ∩ B i B ∖ A.','Ako je A ⊂ B, onda je A ∖ B = ∅.'],
    strategy:['Nacrtaj Venov dijagram i prvo popuni sredinu (A ∩ B).','U levi deo (A ∖ B) upiši preostale elemente iz A.','U desni deo (B ∖ A) upiši preostale elemente iz B.'],
    pitfall:'Učenici često pogrešno misle da u A ∖ B ulaze i elementi koji su samo u B — u A ∖ B mogu biti SAMO elementi iz prvog skupa A!',
    remember:'A ∖ B čitamo „samo u A“ (u A, a ne u B); redosled A i B je presudan!',
    examples:[
      {
        title:'Upoređivanje A ∖ B i B ∖ A',
        statement:'Za A = {1, 2, 4, 6, 8} i B = {2, 3, 6, 9} odredi A ∖ B, B ∖ A i (A ∖ B) ∪ (B ∖ A).',
        steps:['Zajednički elementi su A ∩ B = {2, 6}.','Iz A izbacimo {2, 6} ⇒ A ∖ B = {1, 4, 8}.','Iz B izbacimo {2, 6} ⇒ B ∖ A = {3, 9}.','Njihova unija (simetrična razlika) je {1, 3, 4, 8, 9}.'],
        answer:'A ∖ B = {1, 4, 8};  B ∖ A = {3, 9};  unija = {1, 3, 4, 8, 9}.'
      },
      {
        title:'Rekonstrukcija skupova sa Venovog dijagrama',
        statement:'Poznato je da je A ∖ B = {1, 7}, B ∖ A = {4, 9, 10} i A ∩ B = {3, 5}. Odredi skupove A, B i A ∪ B.',
        steps:['Skup A čine A ∖ B i A ∩ B: A = {1, 3, 5, 7}.','Skup B čine B ∖ A i A ∩ B: B = {3, 4, 5, 9, 10}.','Unija je A ∪ B = {1, 3, 4, 5, 7, 9, 10}.'],
        answer:'A = {1, 3, 5, 7};  B = {3, 4, 5, 9, 10};  A ∪ B = {1, 3, 4, 5, 7, 9, 10}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Za A = {a, b, c, d, e} i B = {c, e, f, g} odredi A ∖ B i B ∖ A.',hint:'Za A ∖ B iz skupa A precrtaj slova koja se nalaze i u B.',steps:['Zajednička su c i e.','A ∖ B = {a, b, d};  B ∖ A = {f, g}.'],answer:'A ∖ B = {a, b, d};  B ∖ A = {f, g}.'},
      {level:'basic',prompt:'Ako je M = {2, 4, 6} i N = {1, 2, 3, 4, 5, 6}, odredi M ∖ N i N ∖ M.',hint:'Primetimo da je M ⊂ N.',steps:['Svaki element M je u N ⇒ M ∖ N = ∅.','N ∖ M = {1, 3, 5}.'],answer:'M ∖ N = ∅;  N ∖ M = {1, 3, 5}.'},
      {level:'medium',prompt:'Skup A ima 18 elemenata, skup B ima 13 elemenata, a |A ∩ B| = 6. Odredi |A ∖ B|, |B ∖ A| i |A ∪ B|.',hint:'Od broja elemenata svakog skupa oduzmi broj elemenata preseka.',steps:['|A ∖ B| = 18 − 6 = 12.','|B ∖ A| = 13 − 6 = 7.','|A ∪ B| = 12 + 6 + 7 = 25.'],answer:'|A ∖ B| = 12, |B ∖ A| = 7, |A ∪ B| = 25.'},
      {level:'medium',prompt:'Dati su A = D(16) i B = D(24). Odredi A ∖ B i B ∖ A.',hint:'Ispiši prvo oba skupa delilaca.',steps:['A = {1, 2, 4, 8, 16};  B = {1, 2, 3, 4, 6, 8, 12, 24}.','A ∖ B = {16};  B ∖ A = {3, 6, 12, 24}.'],answer:'A ∖ B = {16};  B ∖ A = {3, 6, 12, 24}.'},
      {level:'advanced',prompt:'Za A = {1, 2, 3, 4, 5}, B = {2, 4, 6, 8} i C = {1, 4, 7, 8} izračunaj (A ∪ B) ∖ C i (A ∖ C) ∪ (B ∖ C). Šta primećuješ?',hint:'Izračunaj oba izraza posebno pa uporedi dobijene skupove.',steps:['A ∪ B = {1,2,3,4,5,6,8} ⇒ (A ∪ B) ∖ C = {2, 3, 5, 6}.','A ∖ C = {2, 3, 5}; B ∖ C = {2, 6} ⇒ njihova unija je {2, 3, 5, 6}.','Dobijeni skupovi su jednaki!'],answer:'Oba izraza daju {2, 3, 5, 6} (skupovi su jednaki).'},
      {level:'advanced',prompt:'Ako je |A ∖ B| = 9, |B ∖ A| = 11 i |A ∪ B| = 26, odredi |A ∩ B|, |A| i |B|.',hint:'Unija se sastoji od tri disjunktna dela: A ∖ B, A ∩ B i B ∖ A.',steps:['|A ∩ B| = 26 − (9 + 11) = 6.','|A| = 9 + 6 = 15;  |B| = 11 + 6 = 17.'],answer:'|A ∩ B| = 6, |A| = 15, |B| = 17.'}
    ]
  },

  'primena-skupova':{
    summary:'Venovi dijagrami i formule za broj elemenata skupova rešavaju realne tekstualne zadatke iz škole i svakodnevnog života.',
    goals:['Da prevedeš tekstualni zadatak u skupove i Venov dijagram u svesci','Da koristiš princip uključenja i isključenja za dva skupa','Da rešiš zadatke sa učenicima koji ne pripadaju nijednom od dva skupa'],
    keyIdea:'Uvek prvo upiši u sredinu Venovog dijagrama one koji pripadaju OBAMA skupovima, pa oduzimanjem popuni delove „samo A“ i „samo B“.',
    formula:'|A ∪ B| = |A| + |B| − |A ∩ B|   |   Ukupno = |A ∪ B| + (nijedan)',
    keyFacts:['„Bar jedan“ znači unija A ∪ B.','„Oba“ znači presek A ∩ B.','„Samo prvi“ znači razlika A ∖ B, a „nijedan“ stoji izvan oba kruga u pravougaoniku.'],
    strategy:['Nacrtaj u svesci pravougaonik (svi učenici) i dva kruga A i B koja se seku.','Upiši prvo poznati presek u sredinu (ili ga označi sa x ako je nepoznat).','Popuni „samo A“ = |A| − x i „samo B“ = |B| − x.','Proveri zbir svih delova da se poklapa sa ukupnim brojem.'],
    pitfall:'Najčešća greška je sabiranje |A| + |B| bez oduzimanja preseka — tada se učenici koji idu na obe sekcije broje dvaput!',
    remember:'Na Venovom dijagramu uvek počni od sredine (preseka), a „nijedan“ zapiši van oba kruga.',
    examples:[
      {
        title:'Odeljenje sa dva strana jezika',
        statement:'U odeljenju od 28 učenika 17 uči engleski, 14 uči nemački, a 6 učenika uči oba jezika. Koliko učenika uči samo engleski, koliko samo nemački, a koliko ne uči nijedan od ta dva jezika?',
        steps:['U sredinu upisujemo 6 (oba jezika).','Samo engleski: 17 − 6 = 11; samo nemački: 14 − 6 = 8.','Bar jedan jezik: 11 + 6 + 8 = 25 učenika.','Nijedan od ta dva jezika: 28 − 25 = 3 učenika.'],
        answer:'Samo engleski: 11; samo nemački: 8; nijedan: 3 učenika.'
      },
      {
        title:'Određivanje nepoznatog preseka',
        statement:'Na letnjem kampu je 35 dece. Njih 22 pliva, 19 vozi bicikl, a 4 deteta ne učestvuju ni u jednoj od te dve aktivnosti. Koliko dece radi OBE aktivnosti?',
        steps:['Bar jednu aktivnost radi: 35 − 4 = 31 dete (|A ∪ B| = 31).','Iz formule |A ∪ B| = |A| + |B| − |A ∩ B| sledi: 31 = 22 + 19 − x.','31 = 41 − x ⇒ x = 10 dece.'],
        answer:'10 dece i pliva i vozi bicikl.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'U razredu 15 učenika trenira odbojku, 12 rukomet, a 5 trenira oba sporta. Koliko učenika trenira bar jedan od ova dva sporta?',hint:'Primeni formulu 15 + 12 − 5.',steps:['Primenimo formulu za uniju dva skupa: |A ∪ B| = |A| + |B| − |A ∩ B|.','Zamenimo podatke: |A ∪ B| = 15 + 12 − 5 = 22 učenika trenira bar jedan sport.'],answer:'22 učenika.'},
      {level:'basic',prompt:'Od 20 učenika koji idu na sekcije, 14 ide na matematičku, a 11 na informatičku sekciju. Koliko učenika ide na obe sekcije?',hint:'Saberi 14 + 11 i oduzmi ukupan broj 20.',steps:['Iz formule |A ∪ B| = |A| + |B| − |A ∩ B| sledi da je |A ∩ B| = |A| + |B| − |A ∪ B|.','Izračunamo presek: |A ∩ B| = 14 + 11 − 20 = 25 − 20 = 5 učenika ide na obe sekcije.'],answer:'5 učenika.'},
      {level:'medium',prompt:'U jednom odeljenju ima 30 učenika. 18 voli picu, 15 voli palačinke, a 7 voli oba jela. Nacrtaj Venov dijagram i odredi koliko učenika ne voli nijedno od ta dva jela.',hint:'Prvo izračunaj koliko učenika voli bar jedno jelo.',steps:['Bar jedno jelo: 18 + 15 − 7 = 26.','Nijedno: 30 − 26 = 4 učenika.'],answer:'4 učenika.'},
      {level:'medium',prompt:'Među prvih 30 prirodnih brojeva (od 1 do 30), koliko ih je deljivo sa 2 ili sa 3?',hint:'Prebroj deljive sa 2 (30:2), deljive sa 3 (30:3) i oduzmi deljive sa 6 (30:6).',steps:['Deljivih sa 2 ima 15; deljivih sa 3 ima 10; deljivih sa 6 (i sa 2 i sa 3) ima 5.','15 + 10 − 5 = 20 brojeva.'],answer:'20 brojeva.'},
      {level:'advanced',prompt:'U školi jezika 24 polaznika uči španski, 19 italijanski, 8 uči oba jezika, a 5 polaznika ne uči nijedan od ova dva jezika. Koliko ukupno polaznika ima škola i koliko njih uči TAČNO jedan od ova dva jezika?',hint:'Tačno jedan jezik = samo španski + samo italijanski.',steps:['Samo španski: 24 − 8 = 16; samo italijanski: 19 − 8 = 11.','Tačno jedan jezik: 16 + 11 = 27 polaznika.','Ukupno u školi: 16 + 8 + 11 + 5 = 40 polaznika.'],answer:'Ukupno 40 polaznika; tačno jedan jezik uči 27 polaznika.'},
      {level:'advanced',prompt:'Koliko prirodnih brojeva od 1 do 100 NIJE deljivo ni sa 2 ni sa 5?',hint:'Izračunaj koliko ih jeste deljivo sa 2 ili 5 (koristi NZS(2, 5) = 10), pa oduzmi od 100.',steps:['Deljivih sa 2 ima 50; deljivih sa 5 ima 20; deljivih sa 10 ima 10.','Deljivih sa 2 ili 5 ima 50 + 20 − 10 = 60.','Nije deljivo ni sa 2 ni sa 5: 100 − 60 = 40 brojeva.'],answer:'40 brojeva.'}
    ]
  }
});
})();
