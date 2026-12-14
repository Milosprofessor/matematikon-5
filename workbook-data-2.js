(function(){
const R=window.MatematikONWorkbookHelpers?.register;
if(!R)return;

R({
  'pojam-razlomka':{
    summary:'Razlomak opisuje jednake delove celine, kao i količnik dva prirodna broja zapisan pomoću razlomačke crte.',
    goals:['Da razlikuješ brojilac, imenilac i značenje razlomačke crte','Da zapišeš količnik kao razlomak i deo celine kao razlomak','Da izračunaš razlomak od date veličine (cm, kg, din, sati) u svesci'],
    keyIdea:'Imenilac pokazuje na koliko JEDNAKIH delova je podeljena celina, a brojilac koliko smo tih delova uzeli.',
    formula:'a : b = a/b   (b ≠ 0)   |   a/b od M = (M : b)\u00A0·\u00A0a',
    keyFacts:['Imenilac nikada ne sme biti 0 (ne možemo deliti nulom).','Kada je brojilac jednak imeniocu (n/n), razlomak je jednak 1 celom.','Razlomačka crta ima potpuno isto značenje kao znak deljenja (:).'],
    strategy:['Uvek prvo proveri da li su delovi celine jednaki.','Da bi izračunao a/b od neke celine M, prvo podeli M sa b (jedan deo), pa pomnoži sa a.','U tekstualnim zadacima obavezno napiši jedinicu mere u odgovoru.'],
    pitfall:'Učenici često obrnu brojilac i imenilac (npr. za 3 od 5 delova napišu 5/3 umesto 3/5). Pamti: imenilac je dole i „imenuje“ na koliko delova je celina podeljena.',
    remember:'Brojilac broji uzete delove (gore), imenilac određuje veličinu dela (dole), a crta znači deljenje.',
    examples:[
      {
        title:'Deo od celine u svakodnevnoj situaciji',
        statement:'Knjiga ima 120 strana. Ana je pročitala 3/5 knjige. Koliko je strana pročitala, a koliko joj je ostalo?',
        steps:['Podelimo 120 strana na 5 jednakih delova: 1/5 knjige je 120 : 5 = 24 strane.','Ana je pročitala 3 takva dela: 3 · 24 = 72 strane.','Ostalo joj je: 120 − 72 = 48 strana (što je 2/5 knjige).'],
        answer:'Pročitala je 72 strane; ostalo joj je 48 strana.'
      },
      {
        title:'Određivanje celine na osnovu poznatog dela',
        statement:'Na putu od grada A do grada B automobil je prešao 3/7 celog puta, što iznosi 45 km. Koliko je dugačak ceo put?',
        steps:['Ako 3 sedmine iznose 45 km, onda je 1 sedmina: 45 : 3 = 15 km.','Ceo put ima 7 sedmina: 7 · 15 = 105 km.','Provera: 3/7 od 105 km = (105 : 7) · 3 = 15 · 3 = 45 km.'],
        answer:'Ceo put je dugačak 105 km.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši kao razlomak: a) količnik 5 : 8;  b) 7 minuta kao deo jednog sata;  c) 9 cm kao deo jednog metra.',hint:'1 sat = 60 minuta; 1 m = 100 cm.',steps:['a) 5/8.','b) 7/60 sata.','c) 9/100 metra.'],answer:'a) 5/8;  b) 7/60;  c) 9/100.'},
      {level:'basic',prompt:'Izračunaj u svesci: a) 3/4 od 36 cm;  b) 5/6 od 42 kg;  c) 2/9 od 63 dinara.',hint:'Podeli veličinu imeniocem, pa pomnoži brojiocem.',steps:['a) (36 : 4) · 3 = 9 · 3 = 27 cm.','b) (42 : 6) · 5 = 7 · 5 = 35 kg.','c) (63 : 9) · 2 = 7 · 2 = 14 dinara.'],answer:'a) 27 cm;  b) 35 kg;  c) 14 dinara.'},
      {level:'medium',prompt:'U odeljenju ima 28 učenika. Njih 4/7 su devojčice, a ostalo su dečaci. Koliko ima devojčica, a koliko dečaka?',hint:'Izračunaj 4/7 od 28, pa oduzmi od 28.',steps:['Devojčice: (28 : 7) · 4 = 4 · 4 = 16.','Dečaci: 28 − 16 = 12 (ili 3/7 od 28 = 12).'],answer:'16 devojčica i 12 dečaka.'},
      {level:'medium',prompt:'Marko je uštedeo 600 dinara, što čini 3/5 cene lopte koju želi da kupi. Koliko košta lopta?',hint:'Prvo izračunaj 1/5 cene tako što 600 podeliš sa 3.',steps:['1/5 cene = 600 : 3 = 200 dinara.','Cela cena (5/5) = 5 · 200 = 1 000 dinara.'],answer:'Lopta košta 1 000 dinara.'},
      {level:'advanced',prompt:'U buretu je bilo 90 litara soka. Prvog dana je prodato 2/5 soka, a drugog dana 1/3 OSTATKA. Koliko je litara soka ostalo u buretu?',hint:'Pažljivo: drugog dana se računa 1/3 od onoga što je OSTALO posle prvog dana, ne od 90!',steps:['Prvog dana prodato: (90 : 5) · 2 = 36 l.','Ostatak posle prvog dana: 90 − 36 = 54 l.','Drugog dana prodato: 54 : 3 = 18 l.','Na kraju ostalo: 54 − 18 = 36 l.'],answer:'Ostalo je 36 litara soka.'},
      {level:'advanced',prompt:'Zbir dva prirodna broja je 65, a manji broj iznosi 4/9 većeg broja. Odredi oba broja.',hint:'Ako je veći broj 9 delova, onda je manji 4 dela, pa njihov zbir čini 13 jednakih delova!',steps:['Ukupno delova: 9 + 4 = 13 delova iznosi 65.','Jedan deo: 65 : 13 = 5.','Veći broj: 9 · 5 = 45; manji broj: 4 · 5 = 20 (provera: 45 + 20 = 65).'],answer:'45 i 20.'}
    ]
  },

  'vrste-razlomaka':{
    summary:'Razlomke delimo na prave (manje od 1), prividne (jednake celom broju) i neprave (veće ili jednake 1), koje zapisujemo i kao mešovite brojeve.',
    goals:['Da prepoznaš pravi, nepravi i prividan razlomak','Da pretvoriš nepravi razlomak u mešoviti broj deljenjem sa ostatkom','Da pretvoriš mešoviti broj u nepravi razlomak'],
    keyIdea:'Pravi razlomak ima brojilac manji od imenioca (< 1); nepravi ima brojilac veći ili jednak imeniocu (≥ 1).',
    formula:'c a/b = (c · b + a)/b   |   23/5 = 4 3/5  (jer je 23 = 5 · 4 + 3)',
    keyFacts:['Ako je brojilac deljiv imeniocem, razlomak je prividan i predstavlja ceo broj (npr. 12/4 = 3).','Mešoviti broj se sastoji od celog dela i PRAVOG razlomka.','Razlomak n/n = 1 spada u neprave (i prividne) razlomke.'],
    strategy:['Za pretvaranje nepravog razlomka u mešoviti: podeli brojilac imeniocem — količnik je ceo deo, ostatak je novi brojilac, imenilac ostaje isti.','Za pretvaranje mešovitog u nepravi: pomnoži ceo deo sa imeniocem i dodaj brojilac.','Uvek proveri da li je razlomak uz mešoviti broj zaista pravi!'],
    pitfall:'Mešoviti broj 2 3/4 znači 2 + 3/4, a NE 2 · 3/4! Zato pri pretvaranju u nepravi računamo (2 · 4 + 3)/4 = 11/4.',
    remember:'Nepravi → deli sa ostatkom; mešoviti → (ceo · imenilac + brojilac) / imenilac.',
    examples:[
      {
        title:'Pretvaranje u oba smera',
        statement:'Pretvori neprave razlomke 29/6 i 35/7 u mešovite ili cele brojeve, a mešoviti broj 5 3/8 u nepravi razlomak.',
        steps:['29 : 6 = 4 i ostatak 5 ⇒ 29/6 = 4 5/6.','35 : 7 = 5 (ostatak 0) ⇒ 35/7 = 5 (prividan razlomak).','5 3/8 = (5 · 8 + 3)/8 = 43/8.'],
        answer:'29/6 = 4 5/6;  35/7 = 5;  5 3/8 = 43/8.'
      },
      {
        title:'Određivanje nepoznate vrednosti n za vrstu razlomka',
        statement:'Odredi sve prirodne brojeve n tako da razlomak n/7 bude pravi, a razlomak 5/n bude nepravi.',
        steps:['Da bi n/7 bio pravi: n < 7 ⇒ n ∈ {1, 2, 3, 4, 5, 6}.','Da bi 5/n bio nepravi: 5 ≥ n ⇒ n ≤ 5 ⇒ n ∈ {1, 2, 3, 4, 5}.','Oba uslova istovremeno ispunjavaju n ∈ {1, 2, 3, 4, 5}.'],
        answer:'n ∈ {1, 2, 3, 4, 5}.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Razvrstaj razlomke 3/8, 9/4, 12/6, 5/5, 7/10, 15/3 na prave, neprave i prividne (napiši u svesci).',hint:'Pravi: brojilac < imenilac; nepravi: brojilac ≥ imenilac; prividni: brojilac deljiv imeniocem.',steps:['Pravi: 3/8, 7/10.','Nepravi: 9/4, 12/6, 5/5, 15/3.','Prividni (posebni nepravi): 12/6 = 2, 5/5 = 1, 15/3 = 5.'],answer:'Pravi: 3/8, 7/10; nepravi: 9/4, 12/6, 5/5, 15/3 (prividni: 12/6, 5/5, 15/3).'},
      {level:'basic',prompt:'Pretvori u mešovite brojeve: a) 17/5;  b) 25/4;  c) 31/8.',hint:'Podeli brojilac imeniocem sa ostatkom.',steps:['a) 17 = 5·3 + 2 ⇒ 3 2/5.','b) 25 = 4·6 + 1 ⇒ 6 1/4.','c) 31 = 8·3 + 7 ⇒ 3 7/8.'],answer:'a) 3 2/5;  b) 6 1/4;  c) 3 7/8.'},
      {level:'medium',prompt:'Pretvori mešovite brojeve u neprave razlomke: a) 4 2/7;  b) 7 5/9;  c) 10 3/11.',hint:'Brojilac = ceo · imenilac + stari brojilac.',steps:['a) (4·7+2)/7 = 30/7.','b) (7·9+5)/9 = 68/9.','c) (10·11+3)/11 = 113/11.'],answer:'a) 30/7;  b) 68/9;  c) 113/11.'},
      {level:'medium',prompt:'Između koja dva uzastopna prirodna broja se nalaze razlomci: a) 19/4;  b) 47/6?',hint:'Pretvori razlomak u mešoviti broj da vidiš ceo deo.',steps:['a) 19/4 = 4 3/4 ⇒ između 4 i 5.','b) 47/6 = 7 5/6 ⇒ između 7 i 8.'],answer:'a) između 4 i 5;  b) između 7 i 8.'},
      {level:'advanced',prompt:'Odredi sve prirodne brojeve x za koje je razlomak (2 · x + 1)/9 pravi.',hint:'Postavi nejednačinu 2 · x + 1 < 9 u skupu N.',steps:['2 · x + 1 < 9 ⇒ 2 · x < 8 ⇒ x < 4.','Prirodni brojevi manji od 4 su 1, 2 i 3 (provera: 3/9, 5/9, 7/9).'],answer:'x ∈ {1, 2, 3}.'},
      {level:'advanced',prompt:'Odredi prirodan broj a tako da razlomak 18/(a + 2) bude prividan (tj. predstavlja prirodan broj).',hint:'Imenilac a + 2 mora biti delilac broja 18 veći od 2.',steps:['D(18) = {1, 2, 3, 6, 9, 18}.','Pošto je a ≥ 1, mora biti a + 2 ≥ 3 ⇒ a + 2 ∈ {3, 6, 9, 18}.','Oduzimanjem 2 dobijamo a ∈ {1, 4, 7, 16}.'],answer:'a ∈ {1, 4, 7, 16}.'}
    ]
  },

  'brojevna-poluprava':{
    summary:'Svakom razlomku i decimalnom broju odgovara tačno jedna tačka na brojevnoj polupravoj.',
    goals:['Da izabereš pogodnu jediničnu duž (npr. broj kvadratića = imenilac)','Da prikažeš prave razlomke, neprave razlomke i mešovite brojeve na polupravoj','Da očitaš tačnu koordinatu tačke sa date brojevne poluprave'],
    keyIdea:'Jediničnu duž od 0 do 1 delimo na onoliko jednakih delova koliki je imenilac, a od nule pravimo onoliko koraka koliki je brojilac.',
    formula:'a/b na polupravoj: podela jedinice na b delova → a koraka desno od 0',
    keyFacts:['Jednaki razlomci (npr. 1/2, 2/4, 3/6) odgovaraju POTPUNO ISTOJ tački na brojevnoj polupravoj.','Broj desno na polupravoj uvek je veći od broja levo.','Kada crtaš više razlomaka različitih imenilaca, za jediničnu duž uzmi njihov NZS kvadratića u svesci!'],
    strategy:['Pogledaj imenioce svih razlomaka koje treba nacrtati i izaberi jediničnu duž (npr. 12 kvadratića za polovine, trećine, četvrtine i šestine).','Označi tačke 0, 1, 2... jasno ispod poluprave.','Za očitavanje: prvo prebroj na koliko jednakih delića je podeljen razmak od 0 do 1 (to je imenilac!).'],
    pitfall:'Najčešća greška pri očitavanju: učenici broje CRTICE umesto RAZMAKA između 0 i 1! Ako su između 0 i 1 tri crtice, jedinična duž ima 4 jednaka razmaka (četvrtine).',
    remember:'Uvek broji RAZMAKE (podeoke) od 0 do 1 za imenilac, a za više razlomaka izaberi jediničnu duž = NZS imenilaca!',
    examples:[
      {
        title:'Prikazivanje razlomaka različitih imenilaca',
        statement:'Na istoj brojevnoj polupravoj u svesci prikaži tačke A(1/2), B(2/3), C(5/6) i D(1 1/3).',
        steps:['NZS(2, 3, 6) = 6, pa u svesci za jediničnu duž (od 0 do 1) izaberemo 6 kvadratića (1 kvadratić = 1/6).','A(1/2) = 3/6 → na 3. podeoku od 0.','B(2/3) = 4/6 → na 4. podeoku; C(5/6) → na 5. podeoku.','D(1 1/3) = 8/6 → 2 podeoka desno od 1 (8. podeok od 0).'],
        answer:'Jedinična duž = 6 kvadratića; položaji su 3, 4, 5 i 8 podeoka od 0.'
      },
      {
        title:'Rastojanje između dve tačke na polupravoj',
        statement:'Na brojevnoj polupravoj tačka M ima koordinatu 3/8, a tačka N koordinatu 1 5/8. Koliko je rastojanje između M i N i koja tačka je tačno na polovini između njih?',
        steps:['Pretvorimo mešoviti broj u nepravi: 1 5/8 = (1 · 8 + 5)/8 = 13/8.','Rastojanje: 13/8 − 3/8 = 10/8 = 1 2/8, pa skratimo sa 2: 1 ~2^1/~8_4 = 1 1/4.','Polovina rastojanja je 10/8 : 2 = 5/8, pa je središte na: 3/8 + 5/8 = 8/8 = 1.'],
        answer:'Rastojanje je 1 1/4 (tj. 10/8), a središte je tačka S(1).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Nacrtaj u svesci brojevnu polupravu sa jediničnom duži od 5 kvadratića i označi tačke A(1/5), B(3/5), C(5/5) i D(7/5).',hint:'Svaki kvadratić predstavlja 1/5.',steps:['Pošto je imenilac 5, jediničnu duž od 5 kvadratića delimo tako da svaki 1 kvadratić predstavlja 1/5.','Brojimo od nule: A(1/5) je na 1., B(3/5) na 3., C(5/5 = 1) na 5., a D(7/5 = 1 2/5) na 7. kvadratiću.'],answer:'Položaji: 1, 3, 5 (=1) i 7 (=1 2/5) kvadratića od 0.'},
      {level:'basic',prompt:'Između 0 i 1 na brojevnoj polupravoj jedinična duž je podeljena na 8 jednakih delova. Koje koordinate imaju 3., 6. i 11. podeok od nule?',hint:'Svaki podeok je 1/8.',steps:['Svaki podeok predstavlja 1/8, pa je k-ti podeok jednak razlomku k/8.','Dobijamo: 3. podeok = 3/8;  6. podeok = ~6^3/~8_4 = 3/4;  11. podeok = 11/8 = 1 3/8.'],answer:'3/8, 6/8 (= 3/4) i 11/8 (= 1 3/8).'},
      {level:'medium',prompt:'Izaberi u svesci najpogodniju jediničnu duž i na istoj brojevnoj polupravoj označi 1/4, 1/3, 3/4, 5/6 i 1 1/6.',hint:'NZS(4, 3, 6) = 12 — uzmi 12 kvadratića za jediničnu duž!',steps:['Najmanji zajednički sadržalac imenilaca 4, 3 i 6 je NZS(4, 3, 6) = 12, pa za jediničnu duž biramo 12 kvadratića (1 kvadratić = 1/12).','Proširimo sve razlomke na imenilac 12: 1/4 = 3/12,  1/3 = 4/12,  3/4 = 9/12,  5/6 = 10/12,  1 1/6 = 7/6 = 14/12, i obeležimo na 3., 4., 9., 10. i 14. kvadratiću.'],answer:'Jedinična duž = 12 kvadratića; podeoci 3, 4, 9, 10 i 14.'},
      {level:'medium',prompt:'Poređaj po veličini od najmanjeg ka najvećem brojeve 0,4, 3/5, 1/2, 0,85 i skiciraj njihov raspored između 0 i 1.',hint:'Pretvori sve u decimalne brojeve ili desetinke/stotinke.',steps:['0,4 = 0,40; 1/2 = 0,50; 3/5 = 0,60; 0,85 = 0,85.','Redosled: 0,4 < 1/2 < 3/5 < 0,85.'],answer:'0,4 < 1/2 < 3/5 < 0,85.'},
      {level:'advanced',prompt:'Tačka A ima koordinatu 2/5, a tačka B koordinatu 1 4/5. Koja tačka C leži tačno na polovini duži AB?',hint:'Pretvori 1 4/5 = 9/5, nađi rastojanje AB, pa dodaj polovinu rastojanja tački A (ili izračunaj (A + B) : 2).',steps:['A = 2/5 = 4/10; B = 9/5 = 18/10.','Rastojanje AB = 14/10, polovina je 7/10.','C = 4/10 + 7/10 = 11/10 = 1 1/10.'],answer:'C(1 1/10) ili C(1,1).'},
      {level:'advanced',prompt:'Na brojevnoj polupravoj tačka P(5/6) je središte duži KL. Ako je K(1/3), odredi koordinatu tačke L.',hint:'Rastojanje od K do P jednako je rastojanju od P do L.',steps:['K = 1/3 = 2/6; P = 5/6.','Rastojanje KP = 5/6 − 2/6 = 3/6.','L = P + 3/6 = 5/6 + 3/6 = 8/6 = 4/3 = 1 1/3.'],answer:'L(1 1/3) tj. L(4/3).'}
    ]
  },

  'prosirivanje-skracivanje':{
    summary:'Osnovno svojstvo razlomka kaže da se vrednost razlomka ne menja ako i brojilac i imenilac pomnožimo ili podelimo istim nenultim brojem.',
    goals:['Da proširiš razlomak do zadatog imenioca ili brojioca','Da skratiš razlomak do neskrativog oblika deljenjem sa NZD','Da rešiš jednačine sa jednakim razlomcima (npr. 3/5 = x/35)'],
    keyIdea:'Proširivanje „sitni“ podelu celine, a skraćivanje je „ukrupnjava“ — ali obojeni deo celine ostaje potpuno isti!',
    formula:'a/b = (a · k)/(b · k)   |   a/b = (a : d)/(b : d)   (k ≠ 0, d ≠ 0)',
    keyFacts:['Razlomak je neskrativ kada su mu brojilac i imenilac uzajamno prosti (NZD = 1).','Da bi razlomak odmah skratio do kraja, podeli i brojilac i imenilac njihovim NZD-om.','Svi razlomci dobijeni proširivanjem ili skraćivanjem predstavljaju isti racionalan broj.'],
    strategy:['Kod proširivanja: podeli novi imenilac starim da nađeš broj proširivanja k, pa pomnoži i brojilac sa k.','Kod skraćivanja: primeni pravila deljivosti (2, 3, 5, 9, 10) ili nađi NZD.','Kod jednakosti a/b = c/d uvek proveri da li si isti postupak uradio i gore i dole!'],
    pitfall:'Velika greška: dodavanje ili oduzimanje istog broja brojiocu i imeniocu (npr. 1/2 ≠ (1+3)/(2+3) = 4/5)! Sme samo MNOŽENJE ili DELJENJE!',
    remember:'Vrednost razlomka čuvaju samo MNOŽENJE i DELJENJE oba dela istim nenultim brojem.',
    examples:[
      {
        title:'Skraćivanje do neskrativog oblika',
        statement:'Skrati razlomke 42/60 i 72/108 do neskrativog oblika.',
        steps:['Za 42/60: NZD(42, 60) = 6, pa delimo i gore i dole sa 6: ~42^7/~60_10 = 7/10.','Za 72/108 možemo postepeno (prvo sa 12, pa sa 3): ~72^6/~108_9 = ~~6^2/~~9_3 = 2/3.','Ili odmah sa NZD(72, 108) = 36: ~72^2/~108_3 = 2/3 (oba razlomka su neskrativa).'],
        answer:'42/60 = 7/10;  72/108 = 2/3.'
      },
      {
        title:'Svođenje više razlomaka na najmanji zajednički imenilac',
        statement:'Svedi razlomke 3/4, 5/6 i 7/9 na najmanji zajednički imenilac.',
        steps:['Odredimo najmanji zajednički imenilac: NZS(4, 6, 9) = 36.','Nađemo brojeve proširivanja: 36 : 4 = 9;  36 : 6 = 6;  36 : 9 = 4.','Proširimo svaki razlomak: (3 · 9)/(4 · 9) = 27/36;  (5 · 6)/(6 · 6) = 30/36;  (7 · 4)/(9 · 4) = 28/36.'],
        answer:'27/36, 30/36 i 28/36.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Proširi razlomke: a) 2/5 do imenioca 20;  b) 4/7 do imenioca 28;  c) 3/8 do imenioca 40.',hint:'Podeli traženi imenilac starim imeniocem pa tim brojem pomnoži brojilac.',steps:['a) ·4 → (2 · 4)/(5 · 4) = 8/20.','b) ·4 → (4 · 4)/(7 · 4) = 16/28.','c) ·5 → (3 · 5)/(8 · 5) = 15/40.'],answer:'a) 8/20;  b) 16/28;  c) 15/40.'},
      {level:'basic',prompt:'Skrati do neskrativog oblika: a) 12/18;  b) 25/40;  c) 18/27.',hint:'Podeli i brojilac i imenilac njihovim NZD-om.',steps:['a) Sa 6: ~12^2/~18_3 = 2/3.','b) Sa 5: ~25^5/~40_8 = 5/8.','c) Sa 9: ~18^2/~27_3 = 2/3.'],answer:'a) 2/3;  b) 5/8;  c) 2/3.'},
      {level:'medium',prompt:'Odredi nepoznati prirodan broj x u jednakostima: a) 5/6 = x/42;  b) 36/48 = 3/x;  c) (x + 2)/15 = 4/5.',hint:'U c) prvo proširi 4/5 do imenioca 15!',steps:['a) 42 : 6 = 7 ⇒ x = 5 · 7 = 35.','b) 36 : 3 = 12 ⇒ x = 48 : 12 = 4.','c) 4/5 = 12/15 ⇒ x + 2 = 12 ⇒ x = 10.'],answer:'a) x = 35;  b) x = 4;  c) x = 10.'},
      {level:'medium',prompt:'Skrati razlomak (15 · 14)/(21 · 25) PRE nego što pomnožiš brojeve!',hint:'Skrati 15 i 25 sa 5, a 14 i 21 sa 7.',steps:['Skratimo 15 i 25 sa 5, a 14 i 21 sa 7: (~15^3 · ~~14^2)/(~~21_3 · ~25_5) = (3 · 2)/(3 · 5).','Zatim skratimo 3 i 3 sa 3: (~3^1 · 2)/(~3_1 · 5) = 2/5.'],answer:'2/5.'},
      {level:'advanced',prompt:'Odredi sve neskrative razlomke sa imeniocem 12 koji su veći od 1/3, a manji od 5/6.',hint:'Zapiši 1/3 = 4/12 i 5/6 = 10/12, pa od razlomaka između njih zadrži samo neskrative.',steps:['Razlomci između 4/12 i 10/12 su: 5/12, 6/12, 7/12, 8/12, 9/12.','6/12, 8/12 i 9/12 mogu da se skrate; neskrativi su samo 5/12 i 7/12.'],answer:'5/12 i 7/12.'},
      {level:'advanced',prompt:'Zbir brojioca i imenioca jednog razlomka jednakog 3/5 iznosi 64. Odredi taj razlomak.',hint:'Ako je razlomak 3k/5k, onda je zbir 3k + 5k = 8k = 64.',steps:['8 · k = 64 ⇒ k = 8.','Brojilac: 3 · 8 = 24; imenilac: 5 · 8 = 40 ⇒ razlomak je 24/40.'],answer:'24/40.'}
    ]
  },

  'uporedjivanje-razlomaka':{
    summary:'Razlomke upoređujemo svođenjem na zajednički imenilac, poređenjem sa 1/2 ili 1, ili preko zajedničkog brojioca.',
    goals:['Da uporediš razlomke sa istim imeniocem ili istim brojiocem bez računanja','Da uporediš proizvoljne razlomke svođenjem na NZS imenilaca','Da poređaš niz razlomaka i mešovitih brojeva rastuće ili opadajuće'],
    keyIdea:'Kod istog imenioca veći je razlomak sa većim brojiocem; kod istog brojioca veći je onaj sa MANJIM imeniocem.',
    formula:'a/c < b/c ⇔ a < b   |   a/b > a/d ⇔ b < d   |   a/b < c/d ⇔ a·d < b·c',
    keyFacts:['Pravi razlomak (< 1) uvek je manji od svakog nepravog razlomka (≥ 1).','Unakrsno množenje (a·d prema b·c) daje brzu proveru za svaka dva razlomka.','Između svaka dva različita razlomka postoji beskonačno mnogo drugih razlomaka!'],
    strategy:['Prvo proveri da li je jedan razlomak manji od 1, a drugi veći od 1 (ili uporedi sa 1/2).','Ako imaju iste brojioce, veći je onaj koji deli celinu na MANJE delova (manji imenilac).','U opštem slučaju svedi na NZS imenilaca u svesci.'],
    pitfall:'Kod istog brojioca (npr. 3/5 i 3/8) učenici često misle da je 3/8 veće jer je 8 > 5! Zamisli picu: 3 komada od 5 delova su mnogo veća nego 3 komada od 8 delova!',
    remember:'Isti imenioci → veći brojilac je veći; isti brojioci → manji imenilac je veći!',
    examples:[
      {
        title:'Ređanje četiri razlomka po veličini',
        statement:'Poređaj od najmanjeg ka najvećem razlomke: 2/3, 5/6, 3/4 i 7/12.',
        steps:['Odredimo zajednički imenilac: NZS(3, 6, 4, 12) = 12.','Proširujemo svaki razlomak: (2 · 4)/(3 · 4) = 8/12;  (5 · 2)/(6 · 2) = 10/12;  (3 · 3)/(4 · 3) = 9/12;  7/12 ostaje.','Uporedimo brojioce: 7 < 8 < 9 < 10.','Vratimo prvobitne razlomke: 7/12 < 2/3 < 3/4 < 5/6.'],
        answer:'7/12 < 2/3 < 3/4 < 5/6.'
      },
      {
        title:'Pronalaženje razlomka između dva bliska razlomka',
        statement:'Pronađi dva različita razlomka koji su veći od 3/5, a manji od 4/5.',
        steps:['Između 3 i 4 nema prirodnog broja, pa proširimo oba razlomka brojem 3: (3 · 3)/(5 · 3) = 9/15 i (4 · 3)/(5 · 3) = 12/15.','Između 9/15 i 12/15 jasno se nalaze 10/15 i 11/15.','Razlomak 10/15 možemo skratiti sa 5: ~10^2/~15_3 = 2/3, pa su rešenja 2/3 i 11/15.'],
        answer:'Npr. 10/15 (= 2/3) i 11/15 (ili proširivanjem sa 4: 13/20, 14/20, 15/20).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Uporedi bez svođenja na zajednički imenilac: a) 5/9 i 7/9;  b) 4/7 i 4/11;  c) 8/9 i 9/8.',hint:'Koristi pravilo za iste imenioce, iste brojioce i pravi vs. nepravi razlomak.',steps:['a) 5/9 < 7/9 (isti imenioci).','b) 4/7 > 4/11 (isti brojioci, 7 < 11).','c) 8/9 < 1 < 9/8 ⇒ 8/9 < 9/8.'],answer:'a) <;  b) >;  c) <.'},
      {level:'basic',prompt:'Uporedi svođenjem na zajednički imenilac: a) 3/4 i 4/5;  b) 5/6 i 7/8.',hint:'Nađi NZS imenilaca: za a) 20, za b) 24.',steps:['a) 15/20 < 16/20 ⇒ 3/4 < 4/5.','b) 20/24 < 21/24 ⇒ 5/6 < 7/8.'],answer:'a) 3/4 < 4/5;  b) 5/6 < 7/8.'},
      {level:'medium',prompt:'Poređaj od najvećeg ka najmanjem: 7/10, 2/3, 4/5, 11/15.',hint:'NZS(10, 3, 5, 15) = 30.',steps:['7/10 = 21/30; 2/3 = 20/30; 4/5 = 24/30; 11/15 = 22/30.','Opadajuće: 4/5 > 11/15 > 7/10 > 2/3.'],answer:'4/5 > 11/15 > 7/10 > 2/3.'},
      {level:'medium',prompt:'Odredi sve prirodne brojeve x za koje važi 1/4 < x/12 < 2/3.',hint:'Zapiši 1/4 = 3/12 i 2/3 = 8/12.',steps:['Proširimo granične razlomke na imenilac 12: 1/4 = 3/12 i 2/3 = 8/12.','Dobijamo 3/12 < x/12 < 8/12 ⇒ 3 < x < 8 ⇒ prirodni brojevi su x ∈ {4, 5, 6, 7}.'],answer:'x ∈ {4, 5, 6, 7}.'},
      {level:'advanced',prompt:'Uporedi razlomke 97/98 i 98/99 BEZ množenja velikih brojeva!',hint:'Izračunaj koliko svakom razlomku NEDOSTAJE do 1 celog!',steps:['Razlomku 97/98 do 1 nedostaje 1/98.','Razlomku 98/99 do 1 nedostaje 1/99.','Pošto je 1/99 < 1/98, broj 98/99 je bliži jedinici, pa je 98/99 > 97/98!'],answer:'97/98 < 98/99.'},
      {level:'advanced',prompt:'Dva biciklista voze istu stazu. Posle pola sata prvi je prešao 7/12 staze, a drugi 5/8 staze. Ko je bliži cilju i za koji deo staze?',hint:'Svedi na zajednički imenilac 24 i izračunaj razliku.',steps:['7/12 = 14/24;  5/8 = 15/24.','Drugi je prešao više (15/24 > 14/24), pa je bliži cilju za 15/24 − 14/24 = 1/24 staze.'],answer:'Drugi biciklista je bliži cilju za 1/24 staze.'}
    ]
  },

  'decimalni-zapis':{
    summary:'Decimalni brojevi su zapis dekadnih razlomaka (sa imeniocima 10, 100, 1 000...) pomoću decimalnog zareza i mesnih vrednosti.',
    goals:['Da pretvoriš dekadne i obične razlomke (sa imeniocima 2, 4, 5, 8, 20, 25...) u decimalan broj','Da pretvoriš decimalan broj u neskrativ razlomak ili mešoviti broj','Da uporediš decimalne brojeve cifru po cifru'],
    keyIdea:'Iza decimalnog zareza stoje redom desetinke (1/10), stotinke (1/100), hiljaditinke (1/1000)...; nule na samom kraju ne menjaju vrednost.',
    formula:'1/2 = 0,5  |  1/4 = 0,25  |  3/4 = 0,75  |  1/5 = 0,2  |  1/8 = 0,125',
    keyFacts:['Broj decimalnih mesta jednak je broju nula u dekadnom imeniocu (7/100 = 0,07 — 2 nule, 2 decimale!).','3,4 = 3,40 = 3,400 — dopisivanje nula na kraj pomaže pri upoređivanju.','Razlomak se može zapisati kao konačan decimalan broj ako neskrativ imenilac sadrži samo proste činioce 2 i 5.'],
    strategy:['Za pretvaranje u decimalan broj proširi imenilac do 10, 100 ili 1 000 (npr. 4·25=100, 8·125=1000).','Za pretvaranje decimalnog u razlomak zapiši sa 10/100/1000 pa obavezno SKRATI!','Pri upoređivanju izjednači broj decimala dopisivanjem nula, pa poredi redom sleva nadesno.'],
    pitfall:'Učenici često misle da je 4,18 veće od 4,2 jer je „18 > 2“! Kada dopišemo nulu: 4,2 = 4,20 > 4,18 (jer su 2 desetinke veće od 1 desetinke)!',
    remember:'Uvek izjednači broj decimala nulama pre upoređivanja; zapamti 1/4 = 0,25, 3/4 = 0,75 i 1/8 = 0,125.',
    examples:[
      {
        title:'Pretvaranje razlomaka u decimalne brojeve i obrnuto',
        statement:'Zapiši 7/25 i 3/8 kao decimalne brojeve, a 0,35 i 2,125 kao neskrative razlomke/mešovite brojeve.',
        steps:['7/25 proširimo sa 4 do stotinki: (7 · 4)/(25 · 4) = 28/100 = 0,28.','3/8 proširimo sa 125 do hiljaditinki: (3 · 125)/(8 · 125) = 375/1000 = 0,375.','0,35 = 35/100, skratimo sa 5: ~35^7/~100_20 = 7/20.','2,125 = 2 125/1000, skratimo sa 125: 2 ~125^1/~1000_8 = 2 1/8.'],
        answer:'7/25 = 0,28;  3/8 = 0,375;  0,35 = 7/20;  2,125 = 2 1/8.'
      },
      {
        title:'Upoređivanje mešovitog niza razlomaka i decimalnih brojeva',
        statement:'Poređaj rastuće: 0,68, 3/4, 0,7, 13/20, 0,705.',
        steps:['Pretvorimo razlomke u decimalne: 3/4 = (3 · 25)/(4 · 25) = 75/100 = 0,75;  13/20 = (13 · 5)/(20 · 5) = 65/100 = 0,65.','Izjednačimo sve na 3 decimale: 0,680;  0,750;  0,700;  0,650;  0,705.','Poređamo cifru po cifru: 0,650 < 0,680 < 0,700 < 0,705 < 0,750.'],
        answer:'13/20 < 0,68 < 0,7 < 0,705 < 3/4.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zapiši kao decimalne brojeve: a) 9/10;  b) 4/100;  c) 3 17/1000;  d) 3/5.',hint:'Pazi na nule koje čuvaju mesnu vrednost (4/100 ima DVE decimale!).',steps:['a) 0,9.','b) 0,04.','c) 3,017.','d) 3/5 = 6/10 = 0,6.'],answer:'a) 0,9;  b) 0,04;  c) 3,017;  d) 0,6.'},
      {level:'basic',prompt:'Uporedi (<, =, >): a) 5,4 i 5,39;  b) 2,70 i 2,7;  c) 0,085 i 0,12.',hint:'Dopiši nule na kraju da imaju isti broj decimala.',steps:['a) 5,40 > 5,39.','b) 2,70 = 2,70.','c) 0,085 < 0,120.'],answer:'a) >;  b) =;  c) <.'},
      {level:'medium',prompt:'Pretvori u neskrative razlomke (ili mešovite brojeve): a) 0,45;  b) 0,08;  c) 3,625.',hint:'Zapiši kao dekadni razlomak pa skrati sa NZD.',steps:['a) 45/100 = 9/20.','b) 8/100 = 2/25.','c) 3 625/1000 = 3 5/8.'],answer:'a) 9/20;  b) 2/25;  c) 3 5/8.'},
      {level:'medium',prompt:'Pretvori razlomke u decimalne brojeve proširivanjem do 100 ili 1 000: a) 9/20;  b) 11/25;  c) 5/8.',hint:'20·5=100, 25·4=100, 8·125=1000.',steps:['a) 45/100 = 0,45.','b) 44/100 = 0,44.','c) 625/1000 = 0,625.'],answer:'a) 0,45;  b) 0,44;  c) 0,625.'},
      {level:'advanced',prompt:'Napiši tri različita decimalna broja koja su strogo veća od 3,45, a manja od 3,46.',hint:'Zapiši granice sa tri decimale: 3,450 i 3,460!',steps:['Dopišemo nulu na mesto hiljaditinki da lakše vidimo prostor između brojeva: 3,45 = 3,450 i 3,46 = 3,460.','Između 3,450 i 3,460 nalaze se npr. 3,451, 3,452 i 3,455 (bilo koja tri od 3,451 do 3,459).'],answer:'Npr. 3,452, 3,455 i 3,458.'},
      {level:'advanced',prompt:'Izrazi u metrima kao decimalan broj i poređaj rastuće: 1 m 8 cm, 12 dm, 1 050 mm, 1,15 m.',hint:'1 m = 10 dm = 100 cm = 1 000 mm.',steps:['1 m 8 cm = 1,08 m;  12 dm = 1,20 m;  1 050 mm = 1,05 m;  1,15 m.','Redosled: 1 050 mm < 1 m 8 cm < 1,15 m < 12 dm.'],answer:'1 050 mm (1,05 m) < 1 m 8 cm (1,08 m) < 1,15 m < 12 dm (1,2 m).'}
    ]
  },

  'zaokruzivanje-decimalnih':{
    summary:'Zaokruživanje decimalnih brojeva daje približnu vrednost na zadatu mesnu vrednost (cele, desetinke, stotinke).',
    goals:['Da zaokružiš decimalan broj na najbliži ceo broj, jednu ili dve decimale','Da pravilno obradiš prelaz devetke (npr. 4,96 → 5,0)','Da odrediš opseg brojeva koji se zaokružuju na zadati broj'],
    keyIdea:'Podvuci cifru na mestu zaokruživanja i pogledaj PRVU cifru desno od nje: za 0–4 ostaje ista, za 5–9 povećava se za 1.',
    formula:'cifra desno ∈ {0,1,2,3,4} ⇒ ostaje   |   cifra desno ∈ {5,6,7,8,9} ⇒ +1',
    keyFacts:['Zaokruženu vrednost zapisujemo znakom približno jednako (≈).','Sve cifre desno od mesta zaokruživanja se odbacuju (kod decimala).','Ako na mestu zaokruživanja stoji 9 i treba +1, devetka postaje 0, a cifra levo od nje raste za 1!'],
    strategy:['Podvuci cifru na traženoj decimali.','Zaokruži samo prvu sledeću cifru desno (ostale dalje desno ne utiču!).','Primeni pravilo 0–4 / 5–9 i zapiši rezultat znakom ≈.'],
    pitfall:'Velika greška je „lančano zaokruživanje“ zdesna nalevo (npr. 3,448 na 1 decimalu: 3,448 → 3,45 → 3,5 je POGREŠNO! Gleda se samo cifra stotinki 4, pa je 3,448 ≈ 3,4!).',
    remember:'Uvek gledaj SAMO prvu cifru desno od podvučenog mesta — nikada ne zaokružuj u dva koraka!',
    examples:[
      {
        title:'Zaokruživanje na različite decimale i prelaz devetke',
        statement:'Zaokruži broj 6,954 na: a) najbliži ceo broj; b) jednu decimalu (desetinke); c) dve decimale (stotinke).',
        steps:['a) Na cele: desno je 9 (≥5) ⇒ 6,954 ≈ 7.','b) Na desetinke: podvučeno je 9, desno je 5 (≥5) ⇒ 9+1=10, prenosimo 1 na cele ⇒ 6,954 ≈ 7,0.','c) Na stotinke: podvučeno je 5, desno je 4 (<5) ⇒ 6,954 ≈ 6,95.'],
        answer:'a) ≈ 7;  b) ≈ 7,0;  c) ≈ 6,95.'
      },
      {
        title:'Koja je najveća i najmanja vrednost pre zaokruživanja?',
        statement:'Decimalan broj sa dve decimale nakon zaokruživanja na jednu decimalu iznosi 4,3. Koji je najmanji, a koji najveći takav broj?',
        steps:['Da bi se zaokružio nagore na 4,3, najmanji dvocifreni decimalni broj je 4,25.','Da bi se zaokružio nadole na 4,3, najveći dvocifreni decimalni broj je 4,34 (jer bi 4,35 dalo 4,4).'],
        answer:'Najmanji je 4,25, a najveći je 4,34.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Zaokruži na jednu decimalu: a) 3,42;  b) 8,67;  c) 12,05;  d) 0,94.',hint:'Gledaj cifru stotinki (drugu posle zareza).',steps:['Posmatramo drugu decimalu (cifru stotinki): ako je 0–4 ostavljamo prvu decimalu, ako je 5–9 uvećavamo je za 1.','a) 3,42 ≈ 3,4 (2 < 5);  b) 8,67 ≈ 8,7 (7 ≥ 5);  c) 12,05 ≈ 12,1 (5 ≥ 5);  d) 0,94 ≈ 0,9 (4 < 5).'],answer:'a) 3,4;  b) 8,7;  c) 12,1;  d) 0,9.'},
      {level:'basic',prompt:'Zaokruži na najbliži ceo broj: a) 4,49;  b) 7,51;  c) 19,8.',hint:'Gledaj samo prvu cifru posle zareza (desetinke).',steps:['Posmatramo prvu decimalu (cifru desetinki): ako je manja od 5 odbacujemo decimale, ako je 5 ili veća dodajemo 1 celom delu.','a) 4,49 ≈ 4 (jer je desetinka 4 < 5);  b) 7,51 ≈ 8 (5 ≥ 5);  c) 19,8 ≈ 20 (8 ≥ 5).'],answer:'a) 4;  b) 8;  c) 20.'},
      {level:'medium',prompt:'Zaokruži na dve decimale: a) 5,384;  b) 2,796;  c) 9,997.',hint:'U b) i c) pazi na prenos preko devetke!',steps:['a) ≈ 5,38.','b) 79 + 1 = 80 ⇒ ≈ 2,80.','c) 9,99 + 0,01 = 10,00 ⇒ ≈ 10,00.'],answer:'a) 5,38;  b) 2,80;  c) 10,00.'},
      {level:'medium',prompt:'Zašto je 4,449 zaokruženo na jednu decimalu jednako 4,4, a ne 4,5? Objasni u svesci.',hint:'Koju cifru posmatramo kada zaokružujemo na desetinke?',steps:['Pri zaokruživanju na jednu decimalu gledamo ISKLJUČIVO cifru stotinki (4), a ne zaokružujemo lančano od hiljaditinki!','Pošto je 4 < 5, cifra desetinki ostaje 4: 4,449 ≈ 4,4 (razdaljina do 4,4 je 0,049, a do 4,5 je 0,051).'],answer:'4,4 (jer je cifra stotinki 4 < 5).'},
      {level:'advanced',prompt:'Odredi sve cifre * tako da zaokruživanje broja 7,3*8 na jednu decimalu daje 7,4.',hint:'Cifra * je na mestu stotinki — koje cifre podižu desetinke za 1?',steps:['Da bi se desetinka 3 povećala na 4, cifra stotinki * mora biti ≥ 5.','Dakle * ∈ {5, 6, 7, 8, 9}.'],answer:'* ∈ {5, 6, 7, 8, 9}.'},
      {level:'advanced',prompt:'Masa paketa izmerena na dve decimale zaokružena na jednu decimalu iznosi 2,6 kg. Kolika je razlika između najveće i najmanje moguće tačne mase paketa?',hint:'Nađi najmanji (2,55) i najveći (2,64) broj sa dve decimale koji se zaokružuju na 2,6.',steps:['Najmanja moguća masa: 2,55 kg; najveća moguća masa: 2,64 kg.','Razlika: 2,64 − 2,55 = 0,09 kg (tj. 90 grama).'],answer:'0,09 kg (90 g).'}
    ]
  },

  'sabiranje-razlomaka':{
    summary:'Razlomke sabiramo tako što ih dovedemo na zajednički imenilac, saberemo brojioce i rezultat skratimo ili zapišemo kao mešoviti broj.',
    goals:['Da sabiraš razlomke sa jednakim i različitim imeniocima','Da sabiraš mešovite brojeve (uključujući prelaz preko celog)','Da primenjuješ sabiranje razlomaka u jednačinama i tekstualnim zadacima'],
    keyIdea:'Ne možemo sabirati različite delove celine dok ih ne pretvorimo u iste delove (NZS imenilaca)!',
    formula:'a/c + b/c = (a + b)/c   |   a/b + c/d → NZS(b, d) → saberi brojioce → skrati',
    keyFacts:['Uvek na kraju proveri da li se rezultat može skratiti i da li je nepravi razlomak (pretvori u mešoviti!).','Kod sabiranja mešovitih brojeva možeš sabrati posebno cele delove, a posebno razlomke.','Važe komutativnost i asocijativnost: grupiši prvo razlomke sa istim imeniocem!'],
    strategy:['Nađi NZS imenilaca i zapiši iznad svakog razlomka broj proširivanja.','Proširi oba razlomka i saberi samo brojioce, a imenilac prepiši.','Skrati dobijeni razlomak i pretvori ga u mešoviti broj ako je nepravi.'],
    pitfall:'Najčešća greška na svetu: sabiranje i brojilaca i imenilaca (npr. 1/2 + 1/3 = 2/5 je POTPUNO POGREŠNO! Tačno je 3/6 + 2/6 = 5/6)!',
    remember:'Imenioci se NIKADA ne sabiraju — prvo ih izjednači preko NZS, pa saberi samo brojioce!',
    examples:[
      {
        title:'Sabiranje mešovitih brojeva sa prelazom preko celog',
        statement:'Izračunaj u svesci: 2 5/6 + 1 3/4.',
        steps:['Nađemo NZS(6, 4) = 12 i proširimo (prvi sa 2, drugi sa 3): 2 (5 · 2)/(6 · 2) + 1 (3 · 3)/(4 · 3) = 2 10/12 + 1 9/12.','Saberemo posebno cele delove, a posebno brojioce: (2 + 1) + (10 + 9)/12 = 3 + 19/12.','Nepravi razlomak pretvorimo u mešoviti (19 : 12 = 1, ost. 7): 19/12 = 1 7/12.','Dodamo celom delu: 3 + 1 7/12 = 4 7/12.'],
        answer:'4 7/12.'
      },
      {
        title:'Tekstualni problem sa tri razlomka',
        statement:'Za pravljenje torte upotrebljeno je 3/4 kg brašna, 2/5 kg šećera i 1/2 kg oraha. Koliko kilograma ukupno teže ovi sastojci?',
        steps:['Tražimo zbir sva tri dela: 3/4 + 2/5 + 1/2, gde je NZS(4, 5, 2) = 20.','Proširujemo (sa 5, sa 4 i sa 10): (3 · 5)/(4 · 5) + (2 · 4)/(5 · 4) + (1 · 10)/(2 · 10) = 15/20 + 8/20 + 10/20.','Saberemo brojioce: (15 + 8 + 10)/20 = 33/20.','Pretvorimo u mešoviti broj (33 : 20 = 1, ost. 13): 33/20 = 1 13/20 kg (= 1,65 kg).'],
        answer:'1 13/20 kg (tj. 1,65 kg).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj i skrati rezultat: a) 3/8 + 1/8;  b) 2/5 + 3/10;  c) 1/3 + 1/4.',hint:'U b) je NZS = 10, u c) je NZS = 12.',steps:['a) 4/8 = 1/2.','b) 4/10 + 3/10 = 7/10.','c) 4/12 + 3/12 = 7/12.'],answer:'a) 1/2;  b) 7/10;  c) 7/12.'},
      {level:'basic',prompt:'Izračunaj: a) 1 2/7 + 3 4/7;  b) 2 1/2 + 1 1/4.',hint:'Saberi cele delove i razlomke posebno.',steps:['a) 4 6/7.','b) 2 2/4 + 1 1/4 = 3 3/4.'],answer:'a) 4 6/7;  b) 3 3/4.'},
      {level:'medium',prompt:'Izračunaj i zapiši kao neskrativ mešoviti broj: a) 5/6 + 7/9;  b) 3 3/4 + 2 5/6.',hint:'NZS(6,9)=18; NZS(4,6)=12.',steps:['a) 15/18 + 14/18 = 29/18 = 1 11/18.','b) 3 9/12 + 2 10/12 = 5 19/12 = 6 7/12.'],answer:'a) 1 11/18;  b) 6 7/12.'},
      {level:'medium',prompt:'Izračunaj pogodnim grupisanjem: (2/7 + 3/8) + (5/7 + 5/8).',hint:'Grupiši prvo razlomke koji već imaju isti imenilac!',steps:['Grupisanjem spajamo razlomke sa istim imeniocem: (2/7 + 5/7) + (3/8 + 5/8).','Svaka zagrada daje celinu: 7/7 + 8/8 = 1 + 1 = 2.'],answer:'2.'},
      {level:'advanced',prompt:'Reši jednačinu: x − 2 3/5 = 1 7/10.',hint:'Nepoznati umanjenik je zbir razlike i umanjioca.',steps:['Nepoznati umanjenik dobijamo sabiranjem razlike i umanjioca: x = 1 7/10 + 2 3/5.','Svedemo na imenilac 10: x = 1 7/10 + 2 6/10 = 3 13/10 = 4 3/10.'],answer:'x = 4 3/10.'},
      {level:'advanced',prompt:'Planinar je prvog sata prešao 2/9 staze, drugog sata 1/3 staze, a trećeg sata 1/6 staze. Koliki deo staze je ukupno prešao i koliki deo mu je još ostao do cilja?',hint:'Saberi sva tri dela (NZS = 18), pa oduzmi od 1 celog.',steps:['2/9 + 1/3 + 1/6 = 4/18 + 6/18 + 3/18 = 13/18 staze.','Ostalo mu je: 1 − 13/18 = 5/18 staze.'],answer:'Prešao je 13/18 staze; ostalo je 5/18 staze.'}
    ]
  },

  'oduzimanje-razlomaka':{
    summary:'Razlomke oduzimamo svođenjem na zajednički imenilac, a kod mešovitih brojeva po potrebi pozajmljujemo 1 celo.',
    goals:['Da oduzimaš razlomke sa jednakim i različitim imeniocima','Da oduzmeš razlomak od celog broja (npr. 5 − 2/7)','Da oduzimaš mešovite brojeve kada je prvi razlomak manji od drugog (pozajmljivanje 1 celog)'],
    keyIdea:'Kada u mešovitom broju ne možeš da oduzmeš razlomke, pozajmi 1 celo iz celog dela i dodaj ga razlomku (npr. 4 1/5 = 3 6/5).',
    formula:'a/c − b/c = (a − b)/c   |   n − a/b = (n − 1) (b − a)/b',
    keyFacts:['Kod oduzimanja redosled je strogo važan (a − b ≠ b − a).','Ako si nesiguran oko pozajmljivanja, uvek možeš oba mešovita broja pretvoriti u neprave razlomke!','Provera oduzimanja vrši se sabiranjem razlike i umanjioca.'],
    strategy:['Dovedi razlomke na NZS imenilaca.','Ako je prvi brojilac manji od drugog, pozajmi 1 celo (ili pretvori u neprave razlomke).','Skrati rezultat do kraja i uradi brzu proveru sabiranjem.'],
    pitfall:'Kod 5 − 2/7 učenici često napišu 5 2/7 ili 5 5/7 zaboravljajući da umanje ceo broj 5 za 1! Tačno je 5 = 4 7/7, pa 4 7/7 − 2/7 = 4 5/7.',
    remember:'Kada pozajmiš 1 celo za razlomak, obavezno smanji ceo broj za 1!',
    examples:[
      {
        title:'Oduzimanje mešovitih brojeva sa pozajmljivanjem',
        statement:'Izračunaj 5 1/4 − 2 5/6 na dva načina (pozajmljivanjem i preko nepravih razlomaka).',
        steps:['NZS(4, 6) = 12, pa proširimo (prvi sa 3, drugi sa 2): 5 (1 · 3)/(4 · 3) − 2 (5 · 2)/(6 · 2) = 5 3/12 − 2 10/12.','Pošto je 3 < 10, pozajmljujemo 1 celo (= 12/12): 5 3/12 = 4 + 12/12 + 3/12 = 4 15/12.','Oduzmemo cele delove i brojioce: (4 − 2) + (15 − 10)/12 = 2 5/12.','Provera preko nepravih: 21/4 − 17/6 = 63/12 − 34/12 = 29/12 = 2 5/12.'],
        answer:'2 5/12.'
      },
      {
        title:'Jednačina sa oduzimanjem razlomaka',
        statement:'Reši jednačinu 4 1/3 − x = 1 5/6.',
        steps:['Nepoznati umanjilac dobijamo oduzimanjem: x = 4 1/3 − 1 5/6.','Svedemo na imenilac 6 (prvi proširimo sa 2): x = 4 (1 · 2)/(3 · 2) − 1 5/6 = 4 2/6 − 1 5/6.','Pozajmimo 1 celo (= 6/6): x = 3 8/6 − 1 5/6 = 2 3/6.','Skratimo razlomak sa 3: x = 2 ~3^1/~6_2 = 2 1/2.'],
        answer:'x = 2 1/2.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj i skrati: a) 7/10 − 3/10;  b) 5/6 − 1/3;  c) 1 − 4/9.',hint:'U c) zapiši 1 = 9/9.',steps:['a) 4/10 = 2/5.','b) 5/6 − 2/6 = 3/6 = 1/2.','c) 9/9 − 4/9 = 5/9.'],answer:'a) 2/5;  b) 1/2;  c) 5/9.'},
      {level:'basic',prompt:'Izračunaj: a) 6 − 3/5;  b) 4 7/8 − 1 3/8.',hint:'6 = 5 5/5.',steps:['a) 5 5/5 − 3/5 = 5 2/5.','b) 3 4/8 = 3 1/2.'],answer:'a) 5 2/5;  b) 3 1/2.'},
      {level:'medium',prompt:'Izračunaj: a) 4 1/6 − 1 2/3;  b) 7 2/5 − 3 3/4.',hint:'Izjednači imenioce i pozajmi 1 celo kada je prvi brojilac manji.',steps:['a) 4 1/6 − 1 4/6 = 3 7/6 − 1 4/6 = 2 3/6 = 2 1/2.','b) 7 8/20 − 3 15/20 = 6 28/20 − 3 15/20 = 3 13/20.'],answer:'a) 2 1/2;  b) 3 13/20.'},
      {level:'medium',prompt:'Od žice dugačke 5 m odsečeno je najpre 1 3/4 m, a zatim 1 5/8 m. Koliko metara žice je ostalo?',hint:'Saberi oba odsečena dela pa oduzmi od 5 m.',steps:['Odsečeno: 1 6/8 + 1 5/8 = 2 11/8 = 3 3/8 m.','Ostalo: 5 − 3 3/8 = 4 8/8 − 3 3/8 = 1 5/8 m.'],answer:'Ostalo je 1 5/8 m žice.'},
      {level:'advanced',prompt:'Reši jednačinu: (x + 1 3/4) − 2 1/6 = 3 5/12.',hint:'Posmatraj (x + 1 3/4) kao nepoznati umanjenik.',steps:['x + 1 3/4 = 3 5/12 + 2 2/12 = 5 7/12.','x = 5 7/12 − 1 9/12 = 4 19/12 − 1 9/12 = 3 10/12 = 3 5/6.'],answer:'x = 3 5/6.'},
      {level:'advanced',prompt:'Obim trougla je 10 1/2 cm. Jedna stranica je 3 3/4 cm, a druga je za 5/6 cm kraća od prve. Odredi dužinu treće stranice.',hint:'Prvo izračunaj drugu stranicu, pa od obima oduzmi zbir prve dve.',steps:['Druga stranica: 3 3/4 − 5/6 = 3 9/12 − 10/12 = 2 21/12 − 10/12 = 2 11/12 cm.','Zbir prve dve: 3 9/12 + 2 11/12 = 5 20/12 = 6 8/12 = 6 2/3 cm.','Treća stranica: 10 1/2 − 6 2/3 = 10 3/6 − 6 4/6 = 9 9/6 − 6 4/6 = 3 5/6 cm.'],answer:'Treća stranica je dugačka 3 5/6 cm.'}
    ]
  },

  'mnozenje-razlomaka':{
    summary:'Razlomke množimo tako što množimo brojilac sa brojiocem i imenilac sa imeniocem — uz obavezno unakrsno skraćivanje PRE množenja!',
    goals:['Da množiš razlomke prirodnim brojem i drugim razlomkom','Da množiš mešovite brojeve pretvaranjem u neprave razlomke','Da primeniš skraćivanje pre množenja i zakon distributivnosti'],
    keyIdea:'Pre nego što pomnožiš, skrati bilo koji brojilac sa bilo kojim imeniocem — računanje postaje 10 puta lakše!',
    formula:'a/b · c/d = (a · c)/(b · d)   |   a/b · n = (a · n)/b',
    keyFacts:['Mešoviti brojevi se PRE množenja obavezno pretvaraju u neprave razlomke!','Prirodan broj n posmatramo kao razlomak n/1.','Proizvod dva broja koja su recipročna (npr. 3/4 · 4/3) uvek iznosi 1.'],
    strategy:['Ako ima mešovitih brojeva, pretvori ih u neprave razlomke.','Skrati unakrsno (i vertikalno) sve zajedničke činioce gore i dole.','Pomnoži preostale brojioce, zatim preostale imenioce.','Ako je rezultat nepravi razlomak, zapiši ga kao mešoviti broj.'],
    pitfall:'Velika greška kod mešovitih brojeva: 2 1/2 · 3 1/3 NIJE (2·3) + (1/2 · 1/3)! Mora se pretvoriti u neprave: 5/2 · 10/3 = 25/3 = 8 1/3!',
    remember:'Mešovite prvo u neprave → skrati pre množenja → gore sa gore, dole sa dole!',
    examples:[
      {
        title:'Množenje mešovitih brojeva sa skraćivanjem',
        statement:'Izračunaj: 2 2/5 · 1 7/8.',
        steps:['Pretvorimo mešovite brojeve u neprave: 2 2/5 = (2 · 5 + 2)/5 = 12/5 i 1 7/8 = (1 · 8 + 7)/8 = 15/8.','Unakrsno skraćujemo (12 i 8 sa 4; 15 i 5 sa 5): ~12^3/~~5_1 · ~~15^3/~8_2.','Pomnožimo preostale brojeve: (3 · 3)/(1 · 2) = 9/2.','Pretvorimo nepravi razlomak u mešoviti (9 : 2 = 4, ost. 1): 9/2 = 4 1/2.'],
        answer:'4 1/2.'
      },
      {
        title:'Površina pravougaonika sa razlomcima',
        statement:'Dužina pravougaonika je 4 1/2 cm, a širina čini 2/3 njegove dužine. Izračunaj širinu i površinu pravougaonika.',
        steps:['Dužinu pretvorimo u nepravi razlomak: a = 4 1/2 = (4 · 2 + 1)/2 = 9/2 cm.','Širina uz unakrsno skraćivanje (2 i 2 sa 2; 9 i 3 sa 3): b = ~2^1/~~3_1 · ~~9^3/~2_1 = (1 · 3)/(1 · 1) = 3 cm.','Površina pravougaonika: P = a · b = 9/2 · 3 = (9 · 3)/2 = 27/2 cm².','Pretvorimo u mešoviti broj (27 : 2 = 13, ost. 1): 27/2 = 13 1/2 cm² (= 13,5 cm²).'],
        answer:'Širina je 3 cm, a površina 13 1/2 cm².'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj uz skraćivanje pre množenja: a) 3/4 · 8/9;  b) 5/12 · 6;  c) 7/10 · 5/14.',hint:'Skrati unakrsno pre nego što pomnožiš.',steps:['a) ~3^1/~~4_1 · ~~8^2/~9_3 = (1 · 2)/(1 · 3) = 2/3.','b) 5/~12_2 · ~6^1 = 5/2 = 2 1/2.','c) ~7^1/~~10_2 · ~~5^1/~14_2 = (1 · 1)/(2 · 2) = 1/4.'],answer:'a) 2/3;  b) 2 1/2;  c) 1/4.'},
      {level:'basic',prompt:'Izračunaj: a) 3/5 od 25;  b) 4/7 od 21/16.',hint:'Reč „od“ u matematici znači množenje!',steps:['a) 3/~5_1 · ~25^5 = 3 · 5 = 15.','b) ~4^1/~~7_1 · ~~21^3/~16_4 = (1 · 3)/(1 · 4) = 3/4.'],answer:'a) 15;  b) 3/4.'},
      {level:'medium',prompt:'Izračunaj: a) 1 3/5 · 2 1/2;  b) 3 1/3 · 1 4/5.',hint:'Pretvori sve mešovite brojeve u neprave razlomke.',steps:['a) ~8^4/~~5_1 · ~~5^1/~2_1 = (4 · 1)/(1 · 1) = 4.','b) ~10^2/~~3_1 · ~~9^3/~5_1 = (2 · 3)/(1 · 1) = 6.'],answer:'a) 4;  b) 6.'},
      {level:'medium',prompt:'Izračunaj proizvod tri razlomka: (4/9) · (15/16) · (6/5).',hint:'Skrati sve zajedničke činioce gore i dole odjednom!',steps:['Prvo skratimo 4 i 16 sa 4, a 15 i 5 sa 5: ~4^1/9 · ~~15^3/~16_4 · 6/~~5_1 = (1 · 3 · 6)/(9 · 4 · 1).','Zatim skratimo 3 i 9 sa 3, pa 6 i 4 sa 2: (~3^1 · ~~6^3)/(~9_3 · ~~4_2) = ~3^1/(~3_1 · 2) = 1/2.'],answer:'1/2.'},
      {level:'advanced',prompt:'Izračunaj na najlakši način primenom zakona distributivnosti: (3/7) · 2 1/4 + (3/7) · 4 3/4.',hint:'Izvuci zajednički činilac 3/7 ispred zagrade!',steps:['Izvučemo zajednički činilac 3/7 ispred zagrade: (3/7) · (2 1/4 + 4 3/4).','Izračunamo zagradu (2 + 4 + 4/4 = 7) i skratimo 7 sa 7: (3/~7_1) · ~7^1 = 3.'],answer:'3.'},
      {level:'advanced',prompt:'Automobil za 1 sat pređe 72 km. Koliko kilometara pređe za 2 3/4 sata, a koliko za 40 minuta?',hint:'40 minuta je 40/60 = 2/3 sata.',steps:['Za 2 3/4 h: 72 · 11/4 = 18 · 11 = 198 km.','Za 40 min (2/3 h): 72 · 2/3 = 24 · 2 = 48 km.'],answer:'Za 2 3/4 h pređe 198 km; za 40 min pređe 48 km.'}
    ]
  },

  'deljenje-razlomaka':{
    summary:'Deljenje razlomkom svodimo na množenje njegovim recipročnim razlomkom (zamena brojioca i imenioca drugog razlomka).',
    goals:['Da odrediš recipročan broj za razlomak, prirodan i mešovit broj','Da deliš razlomke, prirodne i mešovite brojeve','Da rešiš jednačine i tekstualne probleme sa deljenjem razlomaka'],
    keyIdea:'Prvi razlomak se PREPISUJE, znak deljenja postaje MNOŽENJE, a drugi razlomak se OBRĆE (recipročni razlomak)!',
    formula:'a/b : c/d = a/b · d/c   (c ≠ 0)',
    keyFacts:['Recipročan broj za a/b je b/a; za prirodan broj n je 1/n; nula NEMA recipročan broj!','Skraćivanje se vrši TEK POŠTO deljenje pretvoriš u množenje!','Deljenjem brojem manjim od 1 (npr. : 1/2) rezultat postaje VEĆI od deljenika!'],
    strategy:['Mešovite brojeve prvo pretvori u neprave razlomke.','Prepiši prvi razlomak, promeni : u ·, i obrni DRUGI razlomak.','Tek sada skraćuj unakrsno, pa pomnoži!'],
    pitfall:'Česta greška: učenici skrate brojeve DOK još stoji znak deljenja (:), ili obrnu PRVI umesto drugog razlomka! Nikada ne skraćuj pre nego što pretvoriš : u ·!',
    remember:'Prepiši prvi · obrni drugi → tek onda skraćuj!',
    examples:[
      {
        title:'Deljenje mešovitih brojeva',
        statement:'Izračunaj: 3 3/4 : 1 7/8.',
        steps:['Pretvorimo mešovite brojeve u neprave: 3 3/4 = (3 · 4 + 3)/4 = 15/4 i 1 7/8 = (1 · 8 + 7)/8 = 15/8.','Deljenje pretvorimo u množenje recipročnim: 15/4 : 15/8 = 15/4 · 8/15.','Unakrsno skraćujemo (15 i 15 sa 15; 8 i 4 sa 4): ~15^1/~~4_1 · ~~8^2/~15_1.','Pomnožimo brojeve koji su ostali: (1 · 2)/(1 · 1) = 2/1 = 2.'],
        answer:'2.'
      },
      {
        title:'Sipanje soka u flaše (deljenje kao merenje)',
        statement:'U posudi ima 9 3/4 litra soka. Koliko flaša zapremine 3/4 litra se može napuniti ovim sokom?',
        steps:['Ukupnu količinu delimo zapreminom jedne flaše: 9 3/4 : 3/4.','Pretvorimo mešoviti broj u nepravi: 9 3/4 = (9 · 4 + 3)/4 = 39/4.','Deljenje pretvorimo u množenje recipročnim i skratimo (39 i 3 sa 3; 4 i 4 sa 4): 39/4 : 3/4 = ~39^13/~~4_1 · ~~4^1/~3_1.','Pomnožimo ostatke: (13 · 1)/(1 · 1) = 13/1 = 13 flaša.'],
        answer:'Može se napuniti 13 flaša.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Odredi recipročne brojeve za: a) 4/7;  b) 5;  c) 1/9;  d) 2 1/3.',hint:'Za mešoviti broj ga prvo pretvori u nepravi razlomak, pa obrni.',steps:['Za pravi/nepravi razlomak zamenimo brojilac i imenilac: a) 4/7 → 7/4 = 1 3/4;  b) 5 = 5/1 → 1/5;  c) 1/9 → 9/1 = 9.','Za mešoviti broj d) prvo pretvaramo u nepravi razlomak: 2 1/3 = (2 · 3 + 1)/3 = 7/3, pa je njegov recipročan broj 3/7.'],answer:'a) 7/4;  b) 1/5;  c) 9;  d) 3/7.'},
      {level:'basic',prompt:'Izračunaj: a) 3/5 : 9/10;  b) 4 : 2/3;  c) 6/7 : 3.',hint:'Prvi prepiši, : pretvori u ·, drugi obrni.',steps:['a) 3/5 · 10/9 = ~3^1/~~5_1 · ~~10^2/~9_3 = (1 · 2)/(1 · 3) = 2/3.','b) ~4^2 · 3/~2_1 = 2 · 3 = 6.','c) ~6^2/7 · 1/~3_1 = 2/7.'],answer:'a) 2/3;  b) 6;  c) 2/7.'},
      {level:'medium',prompt:'Izračunaj: a) 2 2/3 : 1 1/3;  b) 4 1/2 : 2 1/4.',hint:'Pretvori mešovite u neprave razlomke pre okretanja.',steps:['a) 8/3 : 4/3 = ~8^2/~~3_1 · ~~3^1/~4_1 = (2 · 1)/(1 · 1) = 2.','b) 9/2 : 9/4 = ~9^1/~~2_1 · ~~4^2/~9_1 = (1 · 2)/(1 · 1) = 2.'],answer:'a) 2;  b) 2.'},
      {level:'medium',prompt:'Reši jednačinu: (3/5) · x = 9/20.',hint:'Nepoznati činilac dobijamo deljenjem proizvoda poznatim činiocem.',steps:['Nepoznati činilac dobijamo deljenjem proizvoda poznatim činiocem: x = 9/20 : 3/5.','Množimo recipročnim razlomkom i unakrsno skratimo: x = ~9^3/~~20_4 · ~~5^1/~3_1 = (3 · 1)/(4 · 1) = 3/4.'],answer:'x = 3/4.'},
      {level:'advanced',prompt:'Reši jednačinu: (2 1/4) : x = 1 1/2.',hint:'Nepoznati delilac dobija se deljenjem deljenika količnikom!',steps:['Nepoznati delilac dobijamo deljenjem deljenika količnikom: x = 2 1/4 : 1 1/2 = 9/4 : 3/2.','Množimo recipročnim razlomkom i skratimo: x = ~9^3/~~4_2 · ~~2^1/~3_1 = 3/2 = 1 1/2.'],answer:'x = 1 1/2.'},
      {level:'advanced',prompt:'Pravougaonik ima površinu 11 1/4 cm², a jedna njegova stranica iznosi 3 3/4 cm. Izračunaj drugu stranicu i obim pravougaonika.',hint:'Druga stranica je P : a, a obim je 2 · (a + b).',steps:['b = 11 1/4 : 3 3/4 = 45/4 : 15/4 = ~45^3/~~4_1 · ~~4^1/~15_1 = 3 cm.','O = 2 · (3 3/4 + 3) = 2 · 6 3/4 = ~2^1 · 27/~4_2 = 27/2 = 13 1/2 cm.'],answer:'Druga stranica je 3 cm, a obim 13 1/2 cm.'}
    ]
  },

  'sabiranje-decimalnih':{
    summary:'Decimalne brojeve sabiramo potpisivanjem zareza tačno ispod zareza, uz dopisivanje nula za jednak broj decimala.',
    goals:['Da pravilno potpisuješ i sabiraš decimalne brojeve sa različitim brojem decimala','Da koristiš grupisanje pogodnih sabiraka za brzo računanje','Da rešavaš tekstualne zadatke sa cenama, dužinama i masama'],
    keyIdea:'Decimalni zarez je „sidro“: jedinice ispod jedinica, desetinke ispod desetinki, stotinke ispod stotinki.',
    formula:'3,75 + 2,6 = 3,75 + 2,60 = 6,35',
    keyFacts:['Prirodan broj ima „nevidljivi“ zarez na kraju (npr. 7 = 7,00).','Komutativnost i asocijativnost važe i za decimalne brojeve — grupiši brojeve koji daju cele brojeve (npr. 2,35 + 1,65 = 4)!','Uvek uradi brzu procenu celih delova da otkriješ grešku u mestu zareza.'],
    strategy:['Poravnaj zareze jedan ispod drugog.','Dopuni prazna mesta nulama na kraju.','Sabiraj kao prirodne brojeve i spusti zarez pravo naniže u rezultat.'],
    pitfall:'Česta greška je poravnavanje po DESNOJ ivici (npr. 3,75 + 2,6 sabrati kao 3,75 + 0,26 = 4,01 umesto 6,35)! Uvek poravnaj ZAREZE!',
    remember:'Zarez ispod zareza, dopuni nule, pa sabiraj i spusti zarez pravo dole!',
    examples:[
      {
        title:'Brzo sabiranje grupisanjem',
        statement:'Izračunaj na najlakši način: 4,37 + 8,6 + 5,63 + 1,4.',
        steps:['Grupišemo parove čiji decimalni delovi daju 1: (4,37 + 5,63) + (8,6 + 1,4).','4,37 + 5,63 = 10;  8,6 + 1,4 = 10.','10 + 10 = 20.'],
        answer:'20.'
      },
      {
        title:'Tekstualni zadatak — kupovina i obim',
        statement:'Učenik je kupio svesku za 145,50 dinara, olovku za 89,75 dinara i lenjir koji je za 34,25 dinara skuplji od olovke. Koliko je ukupno platio?',
        steps:['Prvo izračunamo cenu lenjira: 89,75 + 34,25 = 124,00 dinara.','Zatim saberemo cene sveske i olovke: 145,50 + 89,75 = 235,25 dinara.','Dodamo cenu lenjira: 235,25 + 124,00 = 359,25 dinara.'],
        answer:'Ukupno je platio 359,25 dinara.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Potpiši u svesci i izračunaj: a) 4,35 + 2,8;  b) 12 + 3,47;  c) 0,68 + 0,54.',hint:'Poravnaj zareze i dopiši nule (12 = 12,00).',steps:['a) 4,35 + 2,80 = 7,15.','b) 12,00 + 3,47 = 15,47.','c) 0,68 + 0,54 = 1,22.'],answer:'a) 7,15;  b) 15,47;  c) 1,22.'},
      {level:'basic',prompt:'Izračunaj obim trougla čije su stranice 4,5 cm, 6,25 cm i 5,75 cm.',hint:'Obim je zbir sve tri stranice.',steps:['Obim trougla je zbir dužina sve tri stranice: O = 4,5 + 6,25 + 5,75.','Prvo pogodno saberemo 6,25 + 5,75 = 12, a zatim dodamo 4,5: O = 12 + 4,5 = 16,5 cm.'],answer:'16,5 cm.'},
      {level:'medium',prompt:'Izračunaj pogodnim grupisanjem: a) 3,28 + 7,45 + 6,72 + 2,55;  b) 11,09 + 4,7 + 8,91 + 5,3.',hint:'Spoji brojeve koji zajedno daju cele brojeve.',steps:['a) (3,28 + 6,72) + (7,45 + 2,55) = 10 + 10 = 20.','b) (11,09 + 8,91) + (4,7 + 5,3) = 20 + 10 = 30.'],answer:'a) 20;  b) 30.'},
      {level:'medium',prompt:'Reši jednačinu: x − 4,85 = 7,6.',hint:'Nepoznati umanjenik je zbir razlike i umanjioca.',steps:['Nepoznati umanjenik dobijamo sabiranjem: x = 7,6 + 4,85.','Dopunimo nulom na dve decimale i potpišemo zarez ispod zareza: 7,60 + 4,85 = 12,45.'],answer:'x = 12,45.'},
      {level:'advanced',prompt:'Prvi broj je 14,75, drugi je za 3,8 veći od prvog, a treći je jednak zbiru prvog i drugog. Izračunaj zbir sva tri broja.',hint:'Izračunaj redom drugi, pa treći, pa saberi sva tri.',steps:['Drugi: 14,75 + 3,80 = 18,55.','Treći: 14,75 + 18,55 = 33,30.','Zbir sva tri: 14,75 + 18,55 + 33,30 = 66,60 (= 66,6).'],answer:'66,6.'},
      {level:'advanced',prompt:'Pravougaonik ima širinu 6,45 cm, a dužina je za 2,8 cm veća od širine. Izračunaj obim pravougaonika.',hint:'Nađi dužinu a = 6,45 + 2,8, pa O = a + a + b + b.',steps:['Dužina: a = 6,45 + 2,80 = 9,25 cm.','Zbir dve stranice: 9,25 + 6,45 = 15,70 cm.','Obim: 15,70 + 15,70 = 31,4 cm.'],answer:'31,4 cm.'}
    ]
  },

  'oduzimanje-decimalnih':{
    summary:'Decimalne brojeve oduzimamo potpisivanjem zareza ispod zareza i obaveznim dopunjavanjem nula u umanjeniku!',
    goals:['Da oduzimaš decimalne brojeve sa različitim brojem decimala','Da tačno oduzimaš decimalan broj od celog broja (npr. 10 − 3,64)','Da rešavaš jednačine i tekstualne probleme sa kusurima i razlikama'],
    keyIdea:'Nikada ne spuštaj cifre umanjioca „prazno“ — uvek dopiši nule iza zareza u umanjeniku i pozajmljuj uredno!',
    formula:'10 − 3,64 = 10,00 − 3,64 = 6,36',
    keyFacts:['Oduzimanje uvek možeš za 5 sekundi proveriti sabiranjem: razlika + umanjilac = umanjenik.','Kod celog broja obavezno stavi zarez i onoliko nula koliko ima decimala umanjilac.','Pazi kod pozajmljivanja preko više nula (10,00 → 9,9 i 10 stotinki).'],
    strategy:['Potpiši zarez tačno ispod zareza.','Dopuni prazna decimalna mesta nulama (posebno u gornjem broju!).','Oduzmi cifru po cifru zdesna nalevo i spusti zarez pravo naniže.','Proveri rezultat sabiranjem.'],
    pitfall:'Najčešća greška: 8 − 2,35 učenici napišu kao 6,35 (samo oduzmu 8 − 2 i prepišu ,35)! Tačno je 8,00 − 2,35 = 5,65!',
    remember:'Dopuni nule u gornjem broju, oduzmi, pa proveri sabiranjem!',
    examples:[
      {
        title:'Oduzimanje od celog broja sa proverom',
        statement:'Izračunaj 15 − 6,485 i proveri tačnost rezultata.',
        steps:['Zapišemo 15 kao 15,000 i potpišemo 6,485 ispod njega.','15,000 − 6,485 = 8,515.','Provera sabiranjem: 8,515 + 6,485 = 15,000 (tačno!).'],
        answer:'8,515.'
      },
      {
        title:'Kusur u prodavnici (višestepeni problem)',
        statement:'Sa novčanicom od 1 000 dinara kupio si knjigu od 485,50 dinara i dve olovke od po 92,75 dinara. Koliki kusur treba da dobiješ?',
        steps:['Dve olovke: 92,75 + 92,75 = 185,50 dinara.','Ukupan račun: 485,50 + 185,50 = 671,00 dinara.','Kusur: 1 000 − 671 = 329 dinara.'],
        answer:'Kusur je 329 dinara.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Potpiši u svesci i izračunaj: a) 9,8 − 3,4;  b) 7,5 − 2,38;  c) 10 − 4,65.',hint:'Dopuni nule: 7,50 i 10,00.',steps:['a) 6,4.','b) 7,50 − 2,38 = 5,12.','c) 10,00 − 4,65 = 5,35.'],answer:'a) 6,4;  b) 5,12;  c) 5,35.'},
      {level:'basic',prompt:'Za koliko je broj 12,4 veći od broja 8,75?',hint:'Izračunaj 12,40 − 8,75.',steps:['Razliku dobijamo oduzimanjem manjeg broja od većeg: 12,4 − 8,75.','Dopunimo nulom na dve decimale i oduzmemo: 12,40 − 8,75 = 3,65.'],answer:'Za 3,65.'},
      {level:'medium',prompt:'Reši jednačine i proveri: a) x + 5,68 = 11,2;  b) 14,3 − x = 6,85.',hint:'Za nepoznati umanjilac oduzimaj od 14,30.',steps:['a) x = 11,20 − 5,68 = 5,52.','b) x = 14,30 − 6,85 = 7,45.'],answer:'a) x = 5,52;  b) x = 7,45.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: 20 − (7,85 + 4,6) − 2,75.',hint:'Prvo saberi u zagradi.',steps:['7,85 + 4,60 = 12,45.','20,00 − 12,45 = 7,55.','7,55 − 2,75 = 4,80 (= 4,8).'],answer:'4,8.'},
      {level:'advanced',prompt:'Reši složeniju jednačinu: 18,4 − (x − 3,75) = 9,85.',hint:'Posmatraj celu zagradu (x − 3,75) kao nepoznati umanjilac.',steps:['x − 3,75 = 18,40 − 9,85 = 8,55.','x = 8,55 + 3,75 = 12,30 (= 12,3).'],answer:'x = 12,3.'},
      {level:'advanced',prompt:'Zbir tri broja je 30. Prvi broj je 8,65, a drugi je za 2,45 veći od prvog. Odredi treći broj.',hint:'Prvo izračunaj drugi broj, pa zbir prvog i drugog oduzmi od 30.',steps:['Drugi: 8,65 + 2,45 = 11,10.','Zbir prvog i drugog: 8,65 + 11,10 = 19,75.','Treći: 30,00 − 19,75 = 10,25.'],answer:'Treći broj je 10,25.'}
    ]
  },

  'mnozenje-decimalnih':{
    summary:'Decimalne brojeve množimo kao prirodne (bez zareza), a u proizvodu odvajamo zarezom zbir broja decimala oba činioca.',
    goals:['Da brzo množiš dekadnim jedinicama (10, 100, 1 000) pomeranjem zareza udesno','Da množiš decimalan broj prirodnim i drugim decimalnim brojem','Da primenjuješ zakon distributivnosti i rešavaš zadatke sa površinom i cenama'],
    keyIdea:'Pomnoži bez zareza, prebroj UKUPAN broj decimala oba činioca, i toliko mesta odvoj zdesna u proizvodu!',
    formula:'1,25 · 0,4  →  125 · 4 = 500  →  (2 + 1 = 3 decimale)  →  0,500 = 0,5',
    keyFacts:['Množenje sa 10, 100, 1 000 pomera zarez udesno za 1, 2, 3 mesta.','Množenje sa 0,1, 0,01, 0,001 pomera zarez ULEVO za 1, 2, 3 mesta!','Nule na kraju proizvoda brišemo TEK POŠTO odvojimo sve decimale (kod 500 prvo 0,500 pa 0,5)!'],
    strategy:['Pomnoži brojeve ignorišući zareze (ne moraš poravnavati zareze kao pri sabiranju!).','Prebroj decimale prvog + decimale drugog činioca.','Odvoj toliki broj cifara zdesna u proizvodu (ako fali cifara, dopiši nule ispred!).','Uradi brzu procenu da proveriš red veličine.'],
    pitfall:'Kod 0,4 · 0,5 učenici dobiju 20, precrtaju nulu na 2, pa odvoje 2 decimale na 0,02 (POGREŠNO!). Prvo odvoj 2 decimale od 20 → 0,20, pa tek onda skrati krajnju nulu → 0,2!',
    remember:'Prvo odvoj ukupan broj decimala, a tek potom izbriši krajnje nule!',
    examples:[
      {
        title:'Množenje dva decimalna broja sa malim proizvodom',
        statement:'Izračunaj u svesci: a) 3,25 · 1,4;  b) 0,08 · 0,15.',
        steps:['a) Množimo bez zareza: 325 · 14 = 325 · 10 + 325 · 4 = 3 250 + 1 300 = 4 550.','a) Odvojimo 2 + 1 = 3 decimale zdesna: 4,550 = 4,55.','b) Množimo bez zareza: 8 · 15 = 120; odvojimo 2 + 2 = 4 decimale (dopišemo nulu ispred): 0,0120 = 0,012.'],
        answer:'a) 4,55;  b) 0,012.'
      },
      {
        title:'Primenjivanje zakona distributivnosti',
        statement:'Izračunaj pametno bez dugačkog množenja: 6,75 · 4,8 + 6,75 · 5,2.',
        steps:['Izvučemo zajednički činilac 6,75 ispred zagrade: 6,75 · (4,8 + 5,2).','U zagradi: 4,8 + 5,2 = 10.','6,75 · 10 = 67,5.'],
        answer:'67,5.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj napamet: a) 3,47 · 10;  b) 0,85 · 100;  c) 14,5 · 0,1;  d) 6,2 · 1 000.',hint:'Množenje sa 10/100/1000 pomera zarez udesno, a sa 0,1 ulevo.',steps:['Pri množenju sa 10, 100, 1 000 pomeramo zarez udesno za 1, 2, odnosno 3 mesta; pri množenju sa 0,1 pomeramo ga ulevo za 1 mesto.','a) 3,47 · 10 = 34,7;  b) 0,85 · 100 = 85;  c) 14,5 · 0,1 = 1,45;  d) 6,2 · 1 000 = 6 200.'],answer:'a) 34,7;  b) 85;  c) 1,45;  d) 6 200.'},
      {level:'basic',prompt:'Izračunaj u svesci: a) 2,4 · 6;  b) 1,35 · 4;  c) 0,7 · 0,8.',hint:'Pomnoži kao prirodne brojeve i prebroj ukupne decimale.',steps:['a) 24·6 = 144 ⇒ 14,4.','b) 135·4 = 540 ⇒ 5,40 = 5,4.','c) 7·8 = 56 (2 decimale) ⇒ 0,56.'],answer:'a) 14,4;  b) 5,4;  c) 0,56.'},
      {level:'medium',prompt:'Izračunaj: a) 4,25 · 2,4;  b) 0,12 · 0,25.',hint:'Pazi na nule pre brisanja!',steps:['a) 425 · 24 = 10 200 (3 decimale) ⇒ 10,200 = 10,2.','b) 12 · 25 = 300 (4 decimale) ⇒ 0,0300 = 0,03.'],answer:'a) 10,2;  b) 0,03.'},
      {level:'medium',prompt:'Kilogram jabuka košta 145,50 dinara, a kilogram banana 210,40 dinara. Koliko košta 2,4 kg jabuka i 1,5 kg banana zajedno?',hint:'Izračunaj posebno jabuke, posebno banane, pa saberi.',steps:['Jabuke: 145,5 · 2,4 = 349,20 din.','Banane: 210,4 · 1,5 = 315,60 din.','Ukupno: 349,20 + 315,60 = 664,80 din.'],answer:'664,80 dinara.'},
      {level:'advanced',prompt:'Izračunaj primenom distributivnosti: 13,48 · 7,3 − 3,48 · 7,3.',hint:'Zajednički činilac je 7,3!',steps:['Izvučemo zajednički činilac 7,3 ispred zagrade: (13,48 − 3,48) · 7,3.','Razlika u zagradi je tačno 10, pa je proizvod: 10 · 7,3 = 73.'],answer:'73.'},
      {level:'advanced',prompt:'Pravougaona soba ima dužinu 5,6 m i širinu 4,25 m. Koliko košta postavljanje laminata ako 1 m² laminata košta 1 450 dinara?',hint:'Prvo izračunaj površinu sobe P = a · b, pa pomnoži cenom po kvadratnom metru.',steps:['P = 5,6 · 4,25 = 23,8 m².','Cena: 23,8 · 1 450 = 34 510 dinara.'],answer:'Površina je 23,8 m²; ukupna cena je 34 510 dinara.'}
    ]
  },

  'deljenje-decimalnih':{
    summary:'Deljenje decimalnim brojem uvek svodimo na deljenje PRIRODNIM brojem pomeranjem zareza udesno u oba broja za isti broj mesta.',
    goals:['Da brzo deliš dekadnim jedinicama (10, 100, 1 000) pomeranjem zareza ulevo','Da deliš decimalan broj prirodnim brojem','Da deliš decimalnim brojem oslobađanjem delioca od decimala'],
    keyIdea:'Ako pomnožimo i deljenik i delilac sa 10, 100 ili 1 000, količnik se NE MENJA, a delilac postaje prirodan broj!',
    formula:'4,32 : 1,2 = (4,32 · 10) : (1,2 · 10) = 43,2 : 12 = 3,6',
    keyFacts:['Deljenje sa 10, 100, 1 000 pomera zarez ULEVO za 1, 2, 3 mesta.','U pisanom deljenju, čim pređeš preko decimalnog zareza u deljeniku, odmah stavljaš zarez u količnik!','Deljenje brojem manjim od 1 (npr. : 0,5 = · 2) daje rezultat VEĆI od deljenika!'],
    strategy:['Prebroj koliko decimala ima DELILAC (drugi broj).','Pomeri zarez udesno za toliko mesta i u deliocu i u deljeniku (po potrebi dopiši nule deljeniku!).','Podeli prirodnim brojem i uradi brzu proveru množenjem.'],
    pitfall:'Učenici ponekad gledaju decimale DELJENIKA umesto DELIOCA, ili pomere zarez samo u deliocu a zaborave u deljeniku!',
    remember:'Uvek se oslobodi decimala u DELIOCU — pomeri zarez udesno u OBA broja za isti broj mesta!',
    examples:[
      {
        title:'Deljenje dva decimalna broja',
        statement:'Izračunaj u svesci: a) 7,56 : 1,8;  b) 9 : 0,25.',
        steps:['a) Delilac 1,8 ima 1 decimalu, pa množimo oba broja sa 10: 7,56 : 1,8 = 75,6 : 18.','a) Pisano deljenje: 75 : 18 = 4 (ost. 3), spuštamo 6 i stavljamo zarez: 36 : 18 = 2 ⇒ 4,2 (provera: 4,2 · 1,8 = 7,56).','b) Delilac 0,25 ima 2 decimale, pa množimo oba broja sa 100: 9 : 0,25 = 900 : 25 = 36.'],
        answer:'a) 4,2;  b) 36.'
      },
      {
        title:'Cena po kilogramu i poređenje ponuda',
        statement:'Pakovanje od 1,5 kg sira košta 1 260 dinara, a pakovanje od 0,8 kg drugog sira košta 704 dinara. Koji sir je jeftiniji po kilogramu i za koliko dinara?',
        steps:['Prvi sir: 1 260 : 1,5 = 12 600 : 15 = 840 din/kg.','Drugi sir: 704 : 0,8 = 7 040 : 8 = 880 din/kg.','Prvi sir je jeftiniji za 880 − 840 = 40 dinara po kilogramu.'],
        answer:'Prvi sir je jeftiniji za 40 dinara po kilogramu.'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj napamet: a) 45,6 : 10;  b) 328 : 100;  c) 7,4 : 100;  d) 12 : 0,5.',hint:'Za : 10 / : 100 pomeri zarez ulevo; : 0,5 je isto što i · 2.',steps:['Pri deljenju sa 10 i 100 pomeramo zarez ulevo za 1, odnosno 2 mesta: a) 4,56;  b) 3,28;  c) 0,074.','Za d) 12 : 0,5 oslobodimo delilac decimale množenjem oba broja sa 10: 120 : 5 = 24.'],answer:'a) 4,56;  b) 3,28;  c) 0,074;  d) 24.'},
      {level:'basic',prompt:'Podeli u svesci: a) 14,4 : 6;  b) 25,2 : 12;  c) 3,6 : 0,4.',hint:'U c) pomnoži oba broja sa 10: 36 : 4.',steps:['Za a) i b) delimo prirodnim brojem i upisujemo zarez čim pređemo na decimale: a) 14,4 : 6 = 2,4;  b) 25,2 : 12 = 2,1.','Za c) 3,6 : 0,4 pomerimo zarez za 1 mesto udesno kod oba broja: 36 : 4 = 9.'],answer:'a) 2,4;  b) 2,1;  c) 9.'},
      {level:'medium',prompt:'Izračunaj: a) 11,04 : 2,4;  b) 8,75 : 0,35.',hint:'Pomeri zarez za 1 mesto u a) i za 2 mesta u b).',steps:['a) 110,4 : 24 = 4,6.','b) 875 : 35 = 25.'],answer:'a) 4,6;  b) 25.'},
      {level:'medium',prompt:'Reši jednačinu: 2,5 · x = 18,75.',hint:'x = 18,75 : 2,5 = 187,5 : 25.',steps:['x = 187,5 : 25 = 7,5.','Provera: 2,5 · 7,5 = 18,75.'],answer:'x = 7,5.'},
      {level:'advanced',prompt:'Reši jednačinu: 10,8 : (x − 1,5) = 4,5.',hint:'Zagrada (x − 1,5) je nepoznati delilac: 10,8 : 4,5.',steps:['x − 1,5 = 10,8 : 4,5 = 108 : 45 = 2,4.','x = 2,4 + 1,5 = 3,9.'],answer:'x = 3,9.'},
      {level:'advanced',prompt:'Traka dugačka 15,6 m isečena je na jednake delove od po 0,65 m. Koliko se delova dobija, i kolika bi bila dužina svakog dela da je ista traka podeljena na 12 jednakih delova?',hint:'Prvo izračunaj 15,6 : 0,65 = 1 560 : 65, pa 15,6 : 12.',steps:['1 560 : 65 = 24 dela.','15,6 : 12 = 1,3 m po delu.'],answer:'24 dela od po 0,65 m; ili 1,3 m pri podeli na 12 delova.'}
    ]
  },

  'izrazi-razlomci-decimalni':{
    summary:'U mešovitim brojevnim izrazima kombinujemo razlomke, decimalne brojeve, zagrade i sve četiri računske operacije.',
    goals:['Da izabereš najpovoljniji zapis (sve u razlomke ili sve u decimalne brojeve)','Da strogo poštuješ redosled računskih operacija i zagrada','Da rešiš višestepene izraze i jednačine u svesci bez greške'],
    keyIdea:'Ako se u izrazu javljaju trećine, šestine, sedmine ili devetine (koje nemaju konačan decimalan zapis), obavezno prebaci SVE u razlomke!',
    formula:'Zagrade ( ) → [ ]  ⇒  Množenje i deljenje  ⇒  Sabiranje i oduzimanje',
    keyFacts:['Ako svi razlomci imaju imenioce 2, 4, 5, 8, 10, 20, 25..., često je brže raditi u decimalnom zapisu.','Ako postoji makar jedan razlomak poput 1/3, 2/7 ili 5/6 — radi u razlomcima!','Zapisuj svaki korak u novom redu ispod znaka = da lako pronađeš i sprečiš grešku.'],
    strategy:['Prvo pregledaj ceo izraz i odluči: razlomci ili decimalni brojevi?','Označi brojevima iznad znakova redosled operacija (1, 2, 3...).','Rešavaj uredno korak po korak u svesci — ne preskači pisanje zagrada!'],
    pitfall:'Najčešća greška je sabiranje pre množenja (npr. u 2,5 + 1,5 · 4 učenici prvo saberu 2,5 + 1,5 = 4 pa pomnože sa 4 = 16, umesto 2,5 + 6 = 8,5)!',
    remember:'Prvo odluči zapis (razlomci ako ima 1/3, 1/6, 1/7...), zatim redosled: zagrade → · i : → + i −.',
    examples:[
      {
        title:'Mešoviti izraz sa trećinama (prelazak u razlomke)',
        statement:'Izračunaj: (1 1/3 + 0,5) · 1,2 − 0,7.',
        steps:['Zbog 1/3 sve prebacimo u razlomke: 1 1/3 = 4/3;  0,5 = ~5^1/~10_2 = 1/2;  1,2 = ~12^6/~10_5 = 6/5.','Izračunamo zagradu (NZS = 6): 4/3 + 1/2 = (4 · 2)/(3 · 2) + (1 · 3)/(2 · 3) = 8/6 + 3/6 = 11/6.','Množenje sa skraćivanjem (6 i 6 sa 6): 11/~6_1 · ~6^1/5 = 11/5 = 2,2.','Oduzimanje: 2,2 − 0,7 = 1,5 (= 1 1/2).'],
        answer:'1,5 (tj. 1 1/2).'
      },
      {
        title:'Mešoviti izraz u decimalnom zapisu',
        statement:'Izračunaj: [6,4 − (1 3/4 + 2,25)] : 0,8 + 1/2.',
        steps:['Svi razlomci imaju lep decimalni zapis: 1 3/4 = 1,75; 1/2 = 0,5.','Mala zagrada: 1,75 + 2,25 = 4.','Velika zagrada: 6,4 − 4 = 2,4.','Deljenje: 2,4 : 0,8 = 3; sabiranje: 3 + 0,5 = 3,5.'],
        answer:'3,5 (tj. 3 1/2).'
      }
    ],
    tasks:[
      {level:'basic',prompt:'Izračunaj u svesci: a) 1/2 + 0,75;  b) 2,4 − 3/5;  c) 1,5 + 0,5 · 4.',hint:'1/2 = 0,5; 3/5 = 0,6; u c) prvo množenje!',steps:['a) 0,5 + 0,75 = 1,25.','b) 2,4 − 0,6 = 1,8.','c) 1,5 + 2 = 3,5.'],answer:'a) 1,25;  b) 1,8;  c) 3,5.'},
      {level:'basic',prompt:'Izračunaj: (3,6 − 1 1/5) : 0,6.',hint:'1 1/5 = 1,2.',steps:['3,6 − 1,2 = 2,4.','2,4 : 0,6 = 24 : 6 = 4.'],answer:'4.'},
      {level:'medium',prompt:'Izračunaj prelaskom u razlomke: (2/3 + 0,25) · 12/11.',hint:'0,25 = 1/4.',steps:['2/3 + 1/4 = 8/12 + 3/12 = 11/12.','(11/12) · (12/11) = 1.'],answer:'1.'},
      {level:'medium',prompt:'Izračunaj vrednost izraza: 4,5 : 1,5 + 2 1/4 · 0,8 − 1,3.',hint:'2 1/4 = 2,25; prvo izvrši deljenje i množenje.',steps:['4,5 : 1,5 = 3;  2,25 · 0,8 = 1,8.','3 + 1,8 − 1,3 = 3,5.'],answer:'3,5.'},
      {level:'advanced',prompt:'Izračunaj složeni izraz: [(2 1/6 − 0,75) : 17/12 + 0,4] · 2,5.',hint:'Zbog 1/6 radi u razlomcima: 0,75 = 3/4, 0,4 = 2/5, 2,5 = 5/2.',steps:['2 1/6 − 3/4 = 13/6 − 3/4 = 26/12 − 9/12 = 17/12.','(17/12) : (17/12) = 1.','1 + 0,4 = 1,4.','1,4 · 2,5 = 3,5.'],answer:'3,5 (tj. 3 1/2).'},
      {level:'advanced',prompt:'Reši jednačinu: 2,4 · (x − 3/4) + 1,2 = 6.',hint:'3/4 = 0,75; prvo odvoji 2,4 · (x − 0,75).',steps:['2,4 · (x − 0,75) = 6 − 1,2 = 4,8.','x − 0,75 = 4,8 : 2,4 = 2.','x = 2 + 0,75 = 2,75 (= 2 3/4).'],answer:'x = 2,75 (tj. 2 3/4).'}
    ]
  }
});
})();
