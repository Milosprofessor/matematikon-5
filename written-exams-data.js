(function(){
const H=window.MatematikONWorkbookHelpers;
if(!H)return;
const {pair,pairs}=H;

function mapTasks(list){
  return (list||[]).map(t=>({
    level:t.level,
    points:t.points,
    topic:pair(t.topic),
    prompt:pair(t.prompt),
    hint:pair(t.hint),
    steps:pairs(t.steps),
    rubric:pair(t.rubric),
    answer:pair(t.answer)
  }));
}

function registerExams(map){
  const store=window.MatematikONWrittenExams||(window.MatematikONWrittenExams={});
  for(const [id,raw] of Object.entries(map)){
    const tasksA=mapTasks(raw.tasks);
    const tasksB=mapTasks(raw.tasksB);
    store[id]={
      title:pair(raw.title),
      subtitle:pair(raw.subtitle),
      durationMin:raw.durationMin||45,
      tools:pair(raw.tools),
      advice:pair(raw.advice),
      tasks:tasksA,
      tasksB:tasksB,
      groups:{A:tasksA,B:tasksB}
    };
  }
}

registerExams({
  'zavrsni-test':{
    title:'Pismeni test za svesku — Prirodni brojevi i deljivost',
    subtitle:'Ozbiljna provera kao pravi školski kontrolni/pismeni: izrazi, jednačine, kombinovana deljivost, Euklidov algoritam, NZD i NZS.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'Svaki zadatak radi uredno u svesci korak po korak. Kod jednačina uradi proveru, a kod deljivosti ispiši sve slučajeve za nepoznate cifre.',
    tasks:[
      {
        level:'basic',
        points:12,
        topic:'Brojevni izraz i deljenje sa ostatkom',
        prompt:'a) Izračunaj vrednost izraza: 240 − 6 · (35 − 84 : 7) + 18.<br>b) Pri deljenju broja a brojem 17 dobijen je količnik 14 i najveći mogući ostatak. Odredi broj a.',
        hint:'U a) prvo deljenje u zagradi; u b) najveći ostatak pri deljenju sa 17 je za 1 manji od delioca (r = 16).',
        steps:[
          'a) Prvo računamo u zagradi: 84 : 7 = 12, zatim 35 − 12 = 23.',
          'a) Množenje, pa oduzimanje i sabiranje sleva nadesno: 6 · 23 = 138;  240 − 138 + 18 = 102 + 18 = 120.',
          'b) Najveći mogući ostatak pri deljenju sa 17 je r = 17 − 1 = 16.',
          'b) Primenimo formulu a = b · q + r: a = 17 · 14 + 16 = 238 + 16 = 254.'
        ],
        rubric:'6 poena tačan izraz u a) + 2 poena određen najveći ostatak r = 16 + 4 poena tačan broj a = 254.',
        answer:'a) 120;  b) a = 254.'
      },
      {
        level:'basic',
        points:14,
        topic:'Jednačina i nejednačina u skupu N',
        prompt:'a) Reši jednačinu i uradi proveru: 7 · (2 · x − 5) + 19 = 68.<br>b) Odredi skup rešenja nejednačine u skupu N: 4 · y − 3 ≤ 21.',
        hint:'U a) prvo odvoji ceo proizvod 7 · (2 · x − 5); u b) ne zaboravi da skup prirodnih brojeva N počinje od 1!',
        steps:[
          'a) Odvojimo nepoznati sabirak: 7 · (2 · x − 5) = 68 − 19 = 49.',
          'a) Podelimo sa 7: 2 · x − 5 = 49 : 7 = 7 ⇒ 2 · x = 7 + 5 = 12 ⇒ x = 12 : 2 = 6.',
          'a) Provera: 7 · (2 · 6 − 5) + 19 = 7 · 7 + 19 = 49 + 19 = 68 (tačno!).',
          'b) 4 · y ≤ 21 + 3 ⇒ 4 · y ≤ 24 ⇒ y ≤ 24 : 4 ⇒ y ≤ 6 ⇒ u skupu N: S = {1, 2, 3, 4, 5, 6}.'
        ],
        rubric:'8 poena jednačina sa proverom u a) + 6 poena tačan postupak i skup rešenja u b).',
        answer:'a) x = 6;  b) S = {1, 2, 3, 4, 5, 6}.'
      },
      {
        level:'medium',
        points:16,
        topic:'Kombinovana deljivost (sa 15)',
        prompt:'Odredi sve četvorocifrene brojeve oblika 5a2b koji su deljivi brojem 15. U svesci uredno razdvoj slučajeve za cifru b i ispiši sve dobijene brojeve.',
        hint:'Broj je deljiv sa 15 ako je istovremeno deljiv sa 5 (poslednja cifra b ∈ {0, 5}) i sa 3 (zbir cifara deljiv sa 3).',
        steps:[
          'Pošto je 15 = 3 · 5 i NZD(3, 5) = 1, broj 5a2b mora biti deljiv i sa 5 i sa 3.',
          'Iz deljivosti sa 5 sledi da poslednja cifra b može biti samo 0 ili 5.',
          'Slučaj 1 (b = 0): zbir cifara je 5 + a + 2 + 0 = 7 + a. Da bi 7 + a bilo deljivo sa 3, sledi a ∈ {2, 5, 8} → brojevi: 5 220, 5 520, 5 820.',
          'Slučaj 2 (b = 5): zbir cifara je 5 + a + 2 + 5 = 12 + a. Da bi 12 + a bilo deljivo sa 3, sledi a ∈ {0, 3, 6, 9} → brojevi: 5 025, 5 325, 5 625, 5 925.'
        ],
        rubric:'4 poena uslov deljivosti sa 3 i 5 + 6 poena slučaj b = 0 (3 broja) + 6 poena slučaj b = 5 (4 broja).',
        answer:'Ukupno 7 brojeva: 5 220, 5 520, 5 820, 5 025, 5 325, 5 625 i 5 925.'
      },
      {
        level:'medium',
        points:18,
        topic:'Rastavljanje na proste činioce, NZD, NZS i Euklidov algoritam',
        prompt:'a) Rastavljanjem na proste činioce odredi NZD(72, 120, 180) i NZS(72, 120, 180).<br>b) Primenom Euklidovog algoritma odredi NZD(391, 253), a zatim skrati razlomak 253/391 do neskrativog oblika.',
        hint:'Za NZD uzmi samo zajedničke proste činioce sa najmanjim izložiocima; u b) deli veći broj manjim dok ostatak ne bude 0.',
        steps:[
          'a) Rastavimo na proste činioce: 72 = 2³ · 3²;  120 = 2³ · 3 · 5;  180 = 2² · 3² · 5.',
          'a) NZD = 2² · 3 = 12;  NZS = 2³ · 3² · 5 = 8 · 9 · 5 = 360.',
          'b) Euklidov algoritam: 391 = 253 · 1 + 138;  253 = 138 · 1 + 115;  138 = 115 · 1 + 23;  115 = 23 · 5 + 0 ⇒ NZD(391, 253) = 23.',
          'b) Skratimo razlomak sa 23: ~253^11/~391_17 = 11/17.'
        ],
        rubric:'9 poena rastavljanje, NZD i NZS u a) + 6 poena Euklidov algoritam + 3 poena skraćivanje razlomka.',
        answer:'a) NZD = 12, NZS = 360;  b) NZD = 23, 253/391 = 11/17.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Tekstualni problemi sa NZD i NZS',
        prompt:'a) Cvećarka ima 84 bele, 126 crvenih i 168 žutih ruža. Želi da napravi najveći mogući broj potpuno jednakih buketa tako da iskoristi sve ruže. Koliko buketa može napraviti i koliko ruža svake boje ide u jedan buket?<br>b) Sa stanice u 7:30 istovremeno polaze tri autobusa: prvi na svakih 15 min, drugi na 20 min, a treći na 25 min. U koliko sati će ponovo krenuti zajedno?',
        hint:'U a) tražimo najveći broj jednakih delova (NZD); u b) tražimo sledeći zajednički trenutak (NZS u minutima, pa pretvori u sate).',
        steps:[
          'a) Broj buketa je NZD(84, 126, 168): 84 = 2² · 3 · 7;  126 = 2 · 3² · 7;  168 = 2³ · 3 · 7 ⇒ NZD = 2 · 3 · 7 = 42 buketa.',
          'a) U svakom buketu biće: 84 : 42 = 2 bele, 126 : 42 = 3 crvene i 168 : 42 = 4 žute ruže.',
          'b) Period zajedničkog polaska je NZS(15, 20, 25): 15 = 3 · 5;  20 = 2² · 5;  25 = 5² ⇒ NZS = 2² · 3 · 5² = 300 minuta.',
          'b) Pretvorimo u sate: 300 : 60 = 5 sati ⇒ 7:30 + 5 h = 12:30.'
        ],
        rubric:'10 poena tačan NZD i sastav buketa u a) + 10 poena tačan NZS i vreme ponovnog polaska u b).',
        answer:'a) 42 buketa (po 2 bele, 3 crvene i 4 žute ruže);  b) u 12:30.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Veza NZD i NZS — pronalaženje svih parova brojeva',
        prompt:'Za dva prirodna broja a i b (a < b) važi da je NZD(a, b) = 12 i NZS(a, b) = 144. Odredi sve moguće parove (a, b) koji zadovoljavaju ove uslove i obrazloži zašto neki parovi otpadaju.',
        hint:'Zapiši a = 12 · m i b = 12 · n, gde su m i n uzajamno prosti (NZD(m, n) = 1) i m < n.',
        steps:[
          'Pošto je NZD(a, b) = 12, možemo zapisati a = 12 · m i b = 12 · n, gde su m i n uzajamno prosti brojevi (NZD(m, n) = 1) i m < n.',
          'Iz formule NZD · NZS = a · b sledi: 12 · 144 = (12 · m) · (12 · n) ⇒ m · n = (~12^1 · ~~144^12)/(~12_1 · ~~12_1) = 12.',
          'Svi parovi činilaca broja 12 (m < n) su: (1, 12), (2, 6) i (3, 4). Par (2, 6) otpada jer NZD(2, 6) = 2 ≠ 1!',
          'Za preostale uzajamno proste parove (1, 12) i (3, 4) množimo sa 12: dobijamo (12, 144) i (36, 48). Provera: NZD(36, 48) = 12, NZS(36, 48) = 144.'
        ],
        rubric:'5 poena zapis a = 12m, b = 12n + 5 poena m · n = 12 + 5 poena odbacivanje para (2, 6) + 5 poena oba tačna para.',
        answer:'Svi mogući parovi su (12, 144) i (36, 48).'
      }
    ],
    tasksB:[
      {
        level:'basic',
        points:12,
        topic:'Brojevni izraz i deljenje sa ostatkom',
        prompt:'a) Izračunaj vrednost izraza: 310 − 7 · (42 − 96 : 8) + 24.<br>b) Pri deljenju broja a brojem 19 dobijen je količnik 13 i najveći mogući ostatak. Odredi broj a.',
        hint:'U a) prvo deljenje u zagradi; u b) najveći ostatak pri deljenju sa 19 iznosi 19 − 1 = 18.',
        steps:[
          'a) Prvo računamo u zagradi: 96 : 8 = 12, zatim 42 − 12 = 30.',
          'a) Množenje, pa oduzimanje i sabiranje sleva nadesno: 7 · 30 = 210;  310 − 210 + 24 = 100 + 24 = 124.',
          'b) Najveći mogući ostatak pri deljenju sa 19 je r = 19 − 1 = 18.',
          'b) Primenimo formulu a = b · q + r: a = 19 · 13 + 18 = 247 + 18 = 265.'
        ],
        rubric:'6 poena tačan izraz u a) + 2 poena određen najveći ostatak r = 18 + 4 poena tačan broj a = 265.',
        answer:'a) 124;  b) a = 265.'
      },
      {
        level:'basic',
        points:14,
        topic:'Jednačina i nejednačina u skupu N',
        prompt:'a) Reši jednačinu i uradi proveru: 6 · (3 · x − 4) + 17 = 65.<br>b) Odredi skup rešenja nejednačine u skupu N: 5 · y − 7 ≤ 18.',
        hint:'U a) prvo izdvoj proizvod 6 · (3 · x − 4); u b) skup prirodnih brojeva N ne sadrži nulu!',
        steps:[
          'a) Odvojimo nepoznati sabirak: 6 · (3 · x − 4) = 65 − 17 = 48.',
          'a) Podelimo sa 6: 3 · x − 4 = 48 : 6 = 8 ⇒ 3 · x = 8 + 4 = 12 ⇒ x = 12 : 3 = 4.',
          'a) Provera: 6 · (3 · 4 − 4) + 17 = 6 · 8 + 17 = 48 + 17 = 65 (tačno!).',
          'b) 5 · y ≤ 18 + 7 ⇒ 5 · y ≤ 25 ⇒ y ≤ 25 : 5 ⇒ y ≤ 5 ⇒ u skupu N: S = {1, 2, 3, 4, 5}.'
        ],
        rubric:'8 poena jednačina sa proverom u a) + 6 poena tačan postupak i skup rešenja u b).',
        answer:'a) x = 4;  b) S = {1, 2, 3, 4, 5}.'
      },
      {
        level:'medium',
        points:16,
        topic:'Kombinovana deljivost (sa 15)',
        prompt:'Odredi sve četvorocifrene brojeve oblika 4a7b koji su deljivi brojem 15. U svesci uredno razdvoj slučajeve za cifru b i ispiši sve dobijene brojeve.',
        hint:'Broj je deljiv sa 15 ako je deljiv i sa 5 (b ∈ {0, 5}) i sa 3 (zbir cifara deljiv sa 3).',
        steps:[
          'Pošto je 15 = 3 · 5 i NZD(3, 5) = 1, broj 4a7b mora biti istovremeno deljiv sa 5 i sa 3.',
          'Iz deljivosti sa 5 sledi da poslednja cifra b može biti samo 0 ili 5.',
          'Slučaj 1 (b = 0): zbir cifara je 4 + a + 7 + 0 = 11 + a. Za deljivost sa 3 sledi a ∈ {1, 4, 7} → brojevi: 4 170, 4 470, 4 770.',
          'Slučaj 2 (b = 5): zbir cifara je 4 + a + 7 + 5 = 16 + a. Za deljivost sa 3 sledi a ∈ {2, 5, 8} → brojevi: 4 275, 4 575, 4 875.'
        ],
        rubric:'4 poena uslov deljivosti sa 3 i 5 + 6 poena slučaj b = 0 (3 broja) + 6 poena slučaj b = 5 (3 broja).',
        answer:'Ukupno 6 brojeva: 4 170, 4 470, 4 770, 4 275, 4 575 i 4 875.'
      },
      {
        level:'medium',
        points:18,
        topic:'Rastavljanje na proste činioce, NZD, NZS i Euklidov algoritam',
        prompt:'a) Rastavljanjem na proste činioce odredi NZD(60, 90, 150) i NZS(60, 90, 150).<br>b) Primenom Euklidovog algoritma odredi NZD(437, 299), a zatim skrati razlomak 299/437 do neskrativog oblika.',
        hint:'Za NZD uzmi zajedničke činioce sa najmanjim izložiocima; u b) deli veći broj manjim dok ostatak ne bude 0.',
        steps:[
          'a) Rastavimo na proste činioce: 60 = 2² · 3 · 5;  90 = 2 · 3² · 5;  150 = 2 · 3 · 5².',
          'a) NZD = 2 · 3 · 5 = 30;  NZS = 2² · 3² · 5² = 4 · 9 · 25 = 900.',
          'b) Euklidov algoritam: 437 = 299 · 1 + 138;  299 = 138 · 2 + 23;  138 = 23 · 6 + 0 ⇒ NZD(437, 299) = 23.',
          'b) Skratimo razlomak sa 23: ~299^13/~437_19 = 13/19.'
        ],
        rubric:'9 poena rastavljanje, NZD i NZS u a) + 6 poena Euklidov algoritam + 3 poena skraćivanje razlomka.',
        answer:'a) NZD = 30, NZS = 900;  b) NZD = 23, 299/437 = 13/19.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Tekstualni problemi sa NZD i NZS',
        prompt:'a) Poslastičar ima 72 čokoladna, 108 vanilin i 144 voćna kolača. Želi da spakuje najveći mogući broj potpuno jednakih kutija tako da iskoristi sve kolače. Koliko kutija može napraviti i koliko kolača svake vrste ide u jednu kutiju?<br>b) Tri svetionika bljesnu istovremeno u 8:15. Prvi bljesne na svakih 12 min, drugi na 18 min, a treći na 24 min. U koliko sati će ponovo bljesnuti zajedno?',
        hint:'U a) tražimo najveći broj jednakih kutija (NZD); u b) tražimo sledeći zajednički trenutak (NZS u minutima, pa pretvori u sate i minute).',
        steps:[
          'a) Broj kutija je NZD(72, 108, 144): 72 = 2³ · 3²;  108 = 2² · 3³;  144 = 2⁴ · 3² ⇒ NZD = 2² · 3² = 36 kutija.',
          'a) U svakoj kutiji biće: 72 : 36 = 2 čokoladna, 108 : 36 = 3 vanilin i 144 : 36 = 4 voćna kolača.',
          'b) Period zajedničkog bljeska je NZS(12, 18, 24): 12 = 2² · 3;  18 = 2 · 3²;  24 = 2³ · 3 ⇒ NZS = 2³ · 3² = 72 minuta.',
          'b) Pretvorimo 72 min = 1 h 12 min ⇒ 8:15 + 1 h 12 min = 9:27.'
        ],
        rubric:'10 poena tačan NZD i sastav kutije u a) + 10 poena tačan NZS i vreme sledećeg bljeska u b).',
        answer:'a) 36 kutija (po 2 čokoladna, 3 vanilin i 4 voćna kolača);  b) u 9:27.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Veza NZD i NZS — pronalaženje svih parova brojeva',
        prompt:'Za dva prirodna broja a i b (a < b) važi da je NZD(a, b) = 10 i NZS(a, b) = 180. Odredi sve moguće parove (a, b) koji zadovoljavaju ove uslove i obrazloži zašto neki parovi otpadaju.',
        hint:'Zapiši a = 10 · m i b = 10 · n, gde su m i n uzajamno prosti (NZD(m, n) = 1) i m < n.',
        steps:[
          'Pošto je NZD(a, b) = 10, zapisujemo a = 10 · m i b = 10 · n, gde su m i n uzajamno prosti (NZD(m, n) = 1) i m < n.',
          'Iz formule NZD · NZS = a · b sledi: 10 · 180 = (10 · m) · (10 · n) ⇒ m · n = (~10^1 · ~~180^18)/(~10_1 · ~~10_1) = 18.',
          'Svi parovi činilaca broja 18 (m < n) su: (1, 18), (2, 9) i (3, 6). Par (3, 6) otpada jer NZD(3, 6) = 3 ≠ 1!',
          'Za preostale uzajamno proste parove (1, 18) i (2, 9) množimo sa 10: dobijamo (10, 180) i (20, 90). Provera: NZD(20, 90) = 10, NZS(20, 90) = 180.'
        ],
        rubric:'5 poena zapis a = 10m, b = 10n + 5 poena m · n = 18 + 5 poena odbacivanje para (3, 6) + 5 poena oba tačna para.',
        answer:'Svi mogući parovi su (10, 180) i (20, 90).'
      }
    ]
  },

  'test-skupovi':{
    title:'Pismeni test za svesku — Skupovi',
    subtitle:'Ozbiljna školska provera: zapisivanje skupova, svi podskupovi, jednačine iz jednakosti skupova, složene operacije sa 3 skupa i Venovi dijagrami.',
    durationMin:45,
    tools:'Sveska, olovka i bojice za senčenje Venovih dijagrama',
    advice:'Na svakom Venovom dijagramu obavezno obeleži svaki element zasebnom tačkicom (bez zareza!). Kod jednakosti skupova proveri sve moguće slučajeve.',
    tasks:[
      {
        level:'basic',
        points:12,
        topic:'Zapisivanje skupova nabrajanjem i pripadnost',
        prompt:'Dati su skupovi: A = {x ∈ N | 3 ≤ x < 9},  B = {x ∈ N | x deli broj 12} i  C = {x ∈ N | x je paran i x ≤ 10}.<br>a) Zapiši sva tri skupa nabrajanjem i odredi broj njihovih elemenata.<br>b) Ubaci tačan znak (∈ ili ∉): 6 __ A,  9 __ A,  4 __ B,  10 __ C.',
        hint:'Pazi na razliku između ≤ (uključuje granicu) i < (strogo manje, ne uključuje granicu!).',
        steps:[
          'a) A = {3, 4, 5, 6, 7, 8} ⇒ |A| = 6 elemenata (9 ne ulazi jer je x < 9).',
          'a) Delioci broja 12 su: B = {1, 2, 3, 4, 6, 12} ⇒ |B| = 6 elemenata.',
          'a) Parni prirodni brojevi do 10: C = {2, 4, 6, 8, 10} ⇒ |C| = 5 elemenata.',
          'b) Proverom elemenata dobijamo: 6 ∈ A,  9 ∉ A,  4 ∈ B,  10 ∈ C.'
        ],
        rubric:'8 poena tačno zapisana sva tri skupa sa brojem elemenata + 4 poena tačni znaci ∈ / ∉.',
        answer:'A = {3,4,5,6,7,8}, B = {1,2,3,4,6,12}, C = {2,4,6,8,10};  6 ∈ A, 9 ∉ A, 4 ∈ B, 10 ∈ C.'
      },
      {
        level:'basic',
        points:14,
        topic:'Podskupovi i jednakost skupova',
        prompt:'a) Napiši sve podskupove skupa M = {2, 5, 8}. Koliko ih ukupno ima, a koliko pravih podskupova?<br>b) Odredi prirodne brojeve a i b tako da skupovi P = {4, a + 2, 11} i Q = {4, 7, 2 · b + 1} budu jednaki.',
        hint:'U a) ne zaboravi prazan skup ∅ i sam skup M! U b) oba skupa moraju imati potpuno iste elemente: 4, 7 i 11.',
        steps:[
          'a) Podskupovi skupa M po broju elemenata: ∅;  {2}, {5}, {8};  {2, 5}, {2, 8}, {5, 8};  {2, 5, 8}.',
          'a) Ukupno ima 8 podskupova, od toga 7 pravih podskupova (svi osim samog skupa M).',
          'b) Da bi skupovi P = {4, a + 2, 11} i Q = {4, 7, 2 · b + 1} bili jednaki, oba moraju sadržati elemente 4, 7 i 11.',
          'b) Zato mora važiti a + 2 = 7 ⇒ a = 5, i istovremeno 2 · b + 1 = 11 ⇒ 2 · b = 10 ⇒ b = 5. Provera: P = Q = {4, 7, 11}.'
        ],
        rubric:'8 poena svih 8 podskupova i broj pravih podskupova u a) + 6 poena postupak i tačne vrednosti a = 5, b = 5 u b).',
        answer:'a) 8 podskupova (7 pravih);  b) a = 5 i b = 5 (P = Q = {4, 7, 11}).'
      },
      {
        level:'medium',
        points:16,
        topic:'Unija, presek, razlika i Venov dijagram',
        prompt:'Dati su skupovi A = {1, 3, 4, 6, 8, 9} i B = {2, 4, 6, 7, 9, 10}.<br>a) Nacrtaj Venov dijagram u svesci i rasporedi sve elemente pomoću tačkica.<br>b) Odredi A ∪ B, A ∩ B, A ∖ B i B ∖ A i proveri formulu |A ∪ B| = |A| + |B| − |A ∩ B|.',
        hint:'Prvo izdvoj zajedničke elemente (A ∩ B) i upiši ih sa tačkicama u preklopu dva kruga.',
        steps:[
          'Prvo nalazimo zajedničke elemente (presek): A ∩ B = {4, 6, 9}.',
          'Elementi koji su samo u A: A ∖ B = {1, 3, 8}; elementi koji su samo u B: B ∖ A = {2, 7, 10}.',
          'Unija (svi elementi bez ponavljanja): A ∪ B = {1, 2, 3, 4, 6, 7, 8, 9, 10}.',
          'Provera formule: |A| + |B| − |A ∩ B| = 6 + 6 − 3 = 9, što je jednako |A ∪ B| = 9 (tačno!).'
        ],
        rubric:'4 poena uredan Venov dijagram sa tačkicama + 8 poena sve 4 operacije + 4 poena provera formule.',
        answer:'A ∩ B = {4,6,9}; A ∖ B = {1,3,8}; B ∖ A = {2,7,10}; A ∪ B = {1,2,3,4,6,7,8,9,10}.'
      },
      {
        level:'medium',
        points:18,
        topic:'Složene skupovne operacije sa tri skupa',
        prompt:'Dati su skupovi A = {1, 2, 4, 5, 7},  B = {2, 3, 5, 6, 8} i  C = {4, 5, 6, 7, 9}. Odredi postupno u svesci:<br>a) (A ∪ B) ∩ C;<br>b) (A ∖ B) ∪ (C ∖ A);<br>c) A ∖ (B ∩ C).',
        hint:'Uvek prvo izračunaj skup unutar svake zagrade, pa tek onda spoljašnju operaciju!',
        steps:[
          'a) Prvo A ∪ B = {1, 2, 3, 4, 5, 6, 7, 8}; zatim presek sa C = {4, 5, 6, 7, 9} daje {4, 5, 6, 7}.',
          'b) Prva zagrada: A ∖ B = {1, 4, 7}; druga zagrada: C ∖ A = {6, 9}.',
          'b) Unija dve zagrade: {1, 4, 7} ∪ {6, 9} = {1, 4, 6, 7, 9}.',
          'c) Prvo zagrada: B ∩ C = {5, 6}; zatim iz A uklonimo elemente iz {5, 6}: A ∖ {5, 6} = {1, 2, 4, 7}.'
        ],
        rubric:'6 poena tačan postupak i rezultat za svaki deo (a, b i c).',
        answer:'a) {4, 5, 6, 7};  b) {1, 4, 6, 7, 9};  c) {1, 2, 4, 7}.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Rekonstrukcija nepoznatih skupova iz operacija',
        prompt:'Odredi skupove A i B ako je poznato: A ∪ B = {1, 2, 3, 4, 5, 6, 7, 8},  A ∩ B = {3, 6} i  A ∖ B = {1, 4, 7}. Prikaži rešenje i na Venovom dijagramu sa tačkicama.',
        hint:'Skup A sastoji se od dva dela: onoga što je samo u A (A ∖ B) i preseka (A ∩ B). Sve ostalo iz unije pripada skupu B ∖ A!',
        steps:[
          'Skup A dobijamo spajanjem (A ∖ B) i (A ∩ B): A = {1, 4, 7} ∪ {3, 6} = {1, 3, 4, 6, 7}.',
          'Svi preostali elementi iz unije A ∪ B čine razliku B ∖ A: {1, 2, 3, 4, 5, 6, 7, 8} ∖ {1, 3, 4, 6, 7} = {2, 5, 8}.',
          'Skup B dobijamo spajanjem (B ∖ A) i (A ∩ B): B = {2, 5, 8} ∪ {3, 6} = {2, 3, 5, 6, 8}.',
          'Provera: A ∪ B = {1,2,3,4,5,6,7,8}, A ∩ B = {3, 6}, A ∖ B = {1, 4, 7} (svi uslovi važe!).'
        ],
        rubric:'6 poena tačan skup A + 6 poena tačan B ∖ A + 5 poena tačan skup B + 3 poena Venov dijagram i provera.',
        answer:'A = {1, 3, 4, 6, 7};  B = {2, 3, 5, 6, 8}.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Tekstualni problem sa Venovim dijagramom',
        prompt:'U odeljenju od 32 učenika njih 4 ne pohađa nijednu sekciju. Na matematičku sekciju ide 18 učenika, a na informatičku 17 učenika.<br>a) Nacrtaj Venov dijagram i odredi koliko učenika ide na OBE sekcije.<br>b) Koliko učenika ide na TAČNO jednu sekciju?',
        hint:'Prvo oduzmi 4 učenika koji ne idu ni na jednu sekciju da dobiješ broj učenika u uniji |M ∪ I|.',
        steps:[
          'Broj učenika koji idu bar na jednu sekciju (unija): |M ∪ I| = 32 − 4 = 28 učenika.',
          'a) Broj učenika koji idu na OBE sekcije (presek): |M ∩ I| = 18 + 17 − 28 = 35 − 28 = 7 učenika.',
          'b) Samo matematika: 18 − 7 = 11 učenika; samo informatika: 17 − 7 = 10 učenika.',
          'b) Tačno jedna sekcija: 11 + 10 = 21 učenik. Provera zbirom svih oblasti: 11 + 7 + 10 + 4 = 32.'
        ],
        rubric:'4 poena određena unija (28) + 6 poena presek (7) + 6 poena tačno jedna sekcija (21) + 4 poena Venov dijagram i provera.',
        answer:'a) 7 učenika ide na obe sekcije;  b) 21 učenik ide na tačno jednu sekciju.'
      }
    ],
    tasksB:[
      {
        level:'basic',
        points:12,
        topic:'Zapisivanje skupova nabrajanjem i pripadnost',
        prompt:'Dati su skupovi: A = {x ∈ N | 4 < x ≤ 10},  B = {x ∈ N | x deli broj 18} i  C = {x ∈ N | x je neparan i x < 11}.<br>a) Zapiši sva tri skupa nabrajanjem i odredi broj njihovih elemenata.<br>b) Ubaci tačan znak (∈ ili ∉): 4 __ A,  10 __ A,  6 __ B,  11 __ C.',
        hint:'Pazi na granice: 4 < x isključuje 4, a x ≤ 10 uključuje 10.',
        steps:[
          'a) A = {5, 6, 7, 8, 9, 10} ⇒ |A| = 6 elemenata (4 ne ulazi, 10 ulazi).',
          'a) Delioci broja 18 su: B = {1, 2, 3, 6, 9, 18} ⇒ |B| = 6 elemenata.',
          'a) Neparni prirodni brojevi manji od 11: C = {1, 3, 5, 7, 9} ⇒ |C| = 5 elemenata.',
          'b) Proverom elemenata dobijamo: 4 ∉ A,  10 ∈ A,  6 ∈ B,  11 ∉ C.'
        ],
        rubric:'8 poena tačno zapisana sva tri skupa sa brojem elemenata + 4 poena tačni znaci ∈ / ∉.',
        answer:'A = {5,6,7,8,9,10}, B = {1,2,3,6,9,18}, C = {1,3,5,7,9};  4 ∉ A, 10 ∈ A, 6 ∈ B, 11 ∉ C.'
      },
      {
        level:'basic',
        points:14,
        topic:'Podskupovi i jednakost skupova',
        prompt:'a) Napiši sve podskupove skupa K = {3, 6, 9}. Koliko ih ukupno ima, a koliko pravih podskupova?<br>b) Odredi prirodne brojeve a i b tako da skupovi P = {5, a − 3, 13} i Q = {5, 9, 3 · b + 1} budu jednaki.',
        hint:'U a) ne zaboravi ∅ i sam skup K! U b) oba skupa moraju sadržati iste brojeve: 5, 9 i 13.',
        steps:[
          'a) Podskupovi skupa K po broju elemenata: ∅;  {3}, {6}, {9};  {3, 6}, {3, 9}, {6, 9};  {3, 6, 9}.',
          'a) Ukupno ima 8 podskupova, od toga 7 pravih podskupova (svi osim samog skupa K).',
          'b) Da bi skupovi P = {5, a − 3, 13} i Q = {5, 9, 3 · b + 1} bili jednaki, oba moraju imati elemente 5, 9 i 13.',
          'b) Sledi a − 3 = 9 ⇒ a = 12, i istovremeno 3 · b + 1 = 13 ⇒ 3 · b = 12 ⇒ b = 4. Provera: P = Q = {5, 9, 13}.'
        ],
        rubric:'8 poena svih 8 podskupova i broj pravih u a) + 6 poena postupak i tačne vrednosti a = 12, b = 4 u b).',
        answer:'a) 8 podskupova (7 pravih);  b) a = 12 i b = 4 (P = Q = {5, 9, 13}).'
      },
      {
        level:'medium',
        points:16,
        topic:'Unija, presek, razlika i Venov dijagram',
        prompt:'Dati su skupovi A = {2, 3, 5, 7, 8, 11} i B = {1, 3, 5, 6, 8, 10}.<br>a) Nacrtaj Venov dijagram u svesci i rasporedi sve elemente pomoću tačkica.<br>b) Odredi A ∪ B, A ∩ B, A ∖ B i B ∖ A i proveri formulu |A ∪ B| = |A| + |B| − |A ∩ B|.',
        hint:'Najpre pronađi zajedničke elemente A ∩ B i upiši ih sa tačkicama u zajednički deo krugova.',
        steps:[
          'Zajednički elementi (presek): A ∩ B = {3, 5, 8}.',
          'Samo u A: A ∖ B = {2, 7, 11}; samo u B: B ∖ A = {1, 6, 10}.',
          'Unija (svi elementi bez ponavljanja): A ∪ B = {1, 2, 3, 5, 6, 7, 8, 10, 11}.',
          'Provera formule: |A| + |B| − |A ∩ B| = 6 + 6 − 3 = 9, što je jednako |A ∪ B| = 9 (tačno!).'
        ],
        rubric:'4 poena uredan Venov dijagram sa tačkicama + 8 poena sve 4 operacije + 4 poena provera formule.',
        answer:'A ∩ B = {3,5,8}; A ∖ B = {2,7,11}; B ∖ A = {1,6,10}; A ∪ B = {1,2,3,5,6,7,8,10,11}.'
      },
      {
        level:'medium',
        points:18,
        topic:'Složene skupovne operacije sa tri skupa',
        prompt:'Dati su skupovi A = {1, 3, 4, 6, 8},  B = {2, 3, 6, 7, 9} i  C = {4, 6, 7, 8, 10}. Odredi postupno u svesci:<br>a) (A ∩ B) ∪ C;<br>b) (B ∖ A) ∪ (A ∖ C);<br>c) C ∖ (A ∩ B).',
        hint:'U svakom delu prvo izračunaj skup unutar zagrada, pa tek onda izvrši spoljašnju operaciju.',
        steps:[
          'a) Prvo A ∩ B = {3, 6}; zatim unija sa C = {4, 6, 7, 8, 10} daje {3, 4, 6, 7, 8, 10}.',
          'b) Prva zagrada: B ∖ A = {2, 7, 9}; druga zagrada: A ∖ C = {1, 3}.',
          'b) Unija dve zagrade: {2, 7, 9} ∪ {1, 3} = {1, 2, 3, 7, 9}.',
          'c) Koristimo već nađeni presek A ∩ B = {3, 6}: C ∖ {3, 6} = {4, 7, 8, 10}.'
        ],
        rubric:'6 poena tačan postupak i rezultat za svaki deo (a, b i c).',
        answer:'a) {3, 4, 6, 7, 8, 10};  b) {1, 2, 3, 7, 9};  c) {4, 7, 8, 10}.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Rekonstrukcija nepoznatih skupova iz operacija',
        prompt:'Odredi skupove A i B ako je poznato: A ∪ B = {2, 4, 6, 8, 10, 12, 14, 16},  A ∩ B = {6, 12} i  B ∖ A = {4, 10, 16}. Prikaži rešenje i na Venovom dijagramu sa tačkicama.',
        hint:'Skup B dobijaš spajanjem (B ∖ A) i (A ∩ B), a sve preostalo iz unije čini razliku A ∖ B!',
        steps:[
          'Skup B dobijamo spajanjem (B ∖ A) i (A ∩ B): B = {4, 10, 16} ∪ {6, 12} = {4, 6, 10, 12, 16}.',
          'Preostali elementi iz unije A ∪ B čine razliku A ∖ B: {2, 4, 6, 8, 10, 12, 14, 16} ∖ {4, 6, 10, 12, 16} = {2, 8, 14}.',
          'Skup A dobijamo spajanjem (A ∖ B) i (A ∩ B): A = {2, 8, 14} ∪ {6, 12} = {2, 6, 8, 12, 14}.',
          'Provera: A ∪ B = {2,4,6,8,10,12,14,16}, A ∩ B = {6, 12}, B ∖ A = {4, 10, 16} (tačno!).'
        ],
        rubric:'6 poena tačan skup B + 6 poena tačan A ∖ B + 5 poena tačan skup A + 3 poena Venov dijagram i provera.',
        answer:'A = {2, 6, 8, 12, 14};  B = {4, 6, 10, 12, 16}.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Tekstualni problem sa Venovim dijagramom',
        prompt:'U odeljenju od 30 učenika njih 3 ne trenira nijedan sport. Odbojku trenira 16 učenika, a košarku 19 učenika.<br>a) Nacrtaj Venov dijagram i odredi koliko učenika trenira OBA sporta.<br>b) Koliko učenika trenira TAČNO jedan sport?',
        hint:'Prvo od ukupnog broja učenika (30) oduzmi 3 koja ne treniraju nijedan sport da dobiješ uniju |O ∪ K|.',
        steps:[
          'Broj učenika koji treniraju bar jedan sport (unija): |O ∪ K| = 30 − 3 = 27 učenika.',
          'a) Broj učenika koji treniraju OBA sporta (presek): |O ∩ K| = 16 + 19 − 27 = 35 − 27 = 8 učenika.',
          'b) Samo odbojku trenira 16 − 8 = 8 učenika, a samo košarku 19 − 8 = 11 učenika.',
          'b) Tačno jedan sport: 8 + 11 = 19 učenika. Provera zbirom svih oblasti: 8 + 8 + 11 + 3 = 30.'
        ],
        rubric:'4 poena određena unija (27) + 6 poena presek (8) + 6 poena tačno jedan sport (19) + 4 poena Venov dijagram i provera.',
        answer:'a) 8 učenika trenira oba sporta;  b) 19 učenika trenira tačno jedan sport.'
      }
    ]
  },

  'test-razlomci':{
    title:'Pismeni test za svesku — Razlomci i decimalni brojevi',
    subtitle:'Pravi pismeni zadatak za 5. razred: skraćivanje, sabiranje/oduzimanje mešovitih brojeva, množenje i deljenje sa precrtavanjem, složeni izraz, jednačina i problem sa ostatkom.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'U svakom zadatku obavezno prikaži pretvaranje mešovitih brojeva, skraćivanje pre množenja i konačan rezultat kao neskrativ razlomak ili mešoviti broj.',
    tasks:[
      {
        level:'basic',
        points:12,
        topic:'Skraćivanje razlomaka i upoređivanje',
        prompt:'a) Skrati do neskrativog oblika razlomke: 48/72 i 135/180.<br>b) Poređaj od najmanjeg ka najvećem: 0,72,  3/4,  7/10,  17/25,  0,705.',
        hint:'U a) nađi NZD (ili skraćuj postepeno); u b) pretvori sve razlomke u decimalne brojeve sa 3 decimale.',
        steps:[
          'a) Za 48/72 delimo sa NZD(48, 72) = 24: ~48^2/~72_3 = 2/3. Za 135/180 delimo sa 45: ~135^3/~180_4 = 3/4.',
          'b) Pretvorimo razlomke u decimalne: 3/4 = (3 · 25)/(4 · 25) = 75/100 = 0,750;  7/10 = 0,700;  17/25 = (17 · 4)/(25 · 4) = 68/100 = 0,680.',
          'b) Izjednačimo na 3 decimale: 0,720;  0,750;  0,700;  0,680;  0,705.',
          'b) Poređamo rastuće: 0,680 < 0,700 < 0,705 < 0,720 < 0,750 ⇒ 17/25 < 7/10 < 0,705 < 0,72 < 3/4.'
        ],
        rubric:'6 poena tačno skraćena oba razlomka u a) + 6 poena pretvaranje i tačan redosled u b).',
        answer:'a) 2/3 i 3/4;  b) 17/25 < 7/10 < 0,705 < 0,72 < 3/4.'
      },
      {
        level:'basic',
        points:14,
        topic:'Sabiranje i oduzimanje mešovitih brojeva',
        prompt:'Izračunaj u svesci (rezultat zapiši kao neskrativ mešoviti broj):<br>a) 3 5/6 + 2 3/4;<br>b) 6 1/4 − 2 7/10.',
        hint:'Nađi NZS imenilaca: u a) 12, u b) 20. U b) pozajmi 1 celo jer je 5 < 14!',
        steps:[
          'a) NZS(6, 4) = 12 ⇒ 3 (5 · 2)/(6 · 2) + 2 (3 · 3)/(4 · 3) = 3 10/12 + 2 9/12.',
          'a) (3 + 2) + (10 + 9)/12 = 5 + 19/12 = 5 + 1 7/12 = 6 7/12.',
          'b) NZS(4, 10) = 20 ⇒ 6 (1 · 5)/(4 · 5) − 2 (7 · 2)/(10 · 2) = 6 5/20 − 2 14/20.',
          'b) Pozajmljujemo 1 celo (= 20/20): 5 25/20 − 2 14/20 = 3 11/20.'
        ],
        rubric:'7 poena tačan postupak i rezultat u a) + 7 poena svođenje, pozajmljivanje i tačan rezultat u b).',
        answer:'a) 6 7/12;  b) 3 11/20.'
      },
      {
        level:'medium',
        points:16,
        topic:'Množenje i deljenje mešovitih brojeva sa skraćivanjem',
        prompt:'Izračunaj u svesci uz obavezno skraćivanje pre množenja:<br>a) 2 4/7 · 1 3/4;<br>b) 4 2/3 : 1 5/9.',
        hint:'Prvo pretvori mešovite brojeve u neprave; u b) tek pošto : pretvoriš u · i okreneš drugi razlomak smeš da skraćuješ!',
        steps:[
          'a) Pretvorimo u neprave: 2 4/7 = (2 · 7 + 4)/7 = 18/7 i 1 3/4 = (1 · 4 + 3)/4 = 7/4.',
          'a) Unakrsno skratimo (18 i 4 sa 2; 7 i 7 sa 7): ~18^9/~~7_1 · ~~7^1/~4_2 = (9 · 1)/(1 · 2) = 9/2 = 4 1/2.',
          'b) Pretvorimo u neprave: 4 2/3 = (4 · 3 + 2)/3 = 14/3 i 1 5/9 = (1 · 9 + 5)/9 = 14/9.',
          'b) Okrenemo drugi razlomak i skratimo (14 i 14 sa 14; 9 i 3 sa 3): 14/3 : 14/9 = ~14^1/~~3_1 · ~~9^3/~14_1 = (1 · 3)/(1 · 1) = 3.'
        ],
        rubric:'8 poena postupak sa precrtavanjem u a) + 8 poena postupak sa recipročnim i precrtavanjem u b).',
        answer:'a) 4 1/2;  b) 3.'
      },
      {
        level:'medium',
        points:18,
        topic:'Složeni brojevni izraz (razlomci i decimalni brojevi)',
        prompt:'Izračunaj vrednost brojevnog izraza u svesci:<br>(2 1/6 − 0,75) : 17/12 + 0,6 · 2 1/2.',
        hint:'U zagradi imamo šestine (1/6), pa zagradu računamo u razlomcima (0,75 = 3/4); za drugi deo možeš raditi i u decimalnom zapisu (0,6 · 2,5)!',
        steps:[
          'Prvo zagrada u razlomcima: 2 1/6 = 13/6 i 0,75 = ~75^3/~100_4 = 3/4.',
          'Svedemo na NZS(6, 4) = 12: 13/6 − 3/4 = 26/12 − 9/12 = 17/12.',
          'Deljenje sa skraćivanjem: 17/12 : 17/12 = ~17^1/~~12_1 · ~~12^1/~17_1 = 1.',
          'Množenje: 0,6 · 2 1/2 = 0,6 · 2,5 = 1,5 (ili 3/~5_1 · ~5^1/2 = 3/2 = 1,5). Zbir: 1 + 1,5 = 2,5 (= 2 1/2).'
        ],
        rubric:'6 poena tačna zagrada (17/12) + 5 poena deljenje (1) + 4 poena množenje (1,5) + 3 poena konačan zbir.',
        answer:'2,5 (tj. 2 1/2).'
      },
      {
        level:'advanced',
        points:20,
        topic:'Višestepena jednačina sa razlomcima i decimalnim brojevima',
        prompt:'Reši jednačinu u svesci i uradi proveru:<br>2,4 · (x − 1 3/4) + 1 1/5 = 4,8.',
        hint:'Svi razlomci imaju lep decimalan zapis: 1 3/4 = 1,75 i 1 1/5 = 1,2. Prvo odvoji proizvod 2,4 · (x − 1,75).',
        steps:[
          'Pretvorimo mešovite brojeve u decimalne: 1 3/4 = 1,75 i 1 1/5 = 1,2.',
          'Odvojimo nepoznati sabirak: 2,4 · (x − 1,75) = 4,8 − 1,2 = 3,6.',
          'Odredimo zagradu deljenjem (pomerimo zarez i skratimo sa 12): x − 1,75 = 3,6 : 2,4 = ~36^3/~24_2 = 3/2 = 1,5.',
          'Nađemo x: x = 1,5 + 1,75 = 3,25 (= 3 1/4). Provera: 2,4 · (3,25 − 1,75) + 1,2 = 2,4 · 1,5 + 1,2 = 3,6 + 1,2 = 4,8 (tačno!).'
        ],
        rubric:'4 poena pretvaranje + 5 poena izdvajanje zagrade + 6 poena deljenje 3,6 : 2,4 = 1,5 + 5 poena rešenje i provera.',
        answer:'x = 3,25 (tj. 3 1/4).'
      },
      {
        level:'advanced',
        points:20,
        topic:'Tekstualni zadatak — deo od ostatka i cena',
        prompt:'U skladištu je bilo 120 kg jabuka. Prvog dana prodato je 3/8 ukupne količine, drugog dana 2/5 OSTATKA, a trećeg dana preostale jabuke po ceni od 145,50 dinara za kilogram.<br>a) Koliko kilograma jabuka je prodato svakog dana?<br>b) Koliko je novca dobijeno za jabuke prodate trećeg dana?',
        hint:'Pažljivo: drugog dana računaš 2/5 od onoga što je OSTALO posle prvog dana, a ne od 120 kg!',
        steps:[
          'Prvog dana prodato je 3/8 od 120 kg: 3/~8_1 · ~120^15 = 3 · 15 = 45 kg.',
          'Ostatak posle prvog dana: 120 − 45 = 75 kg.',
          'Drugog dana prodato je 2/5 ostatka: 2/~5_1 · ~75^15 = 2 · 15 = 30 kg ⇒ trećeg dana ostaje 75 − 30 = 45 kg.',
          'b) Prihod trećeg dana: 45 · 145,50 = 45 · 145 + 45 · 0,5 = 6 525 + 22,50 = 6 547,50 dinara.'
        ],
        rubric:'4 poena prvi dan (45 kg) + 5 poena ostatak i drugi dan (30 kg) + 4 poena treći dan (45 kg) + 7 poena tačna cena.',
        answer:'a) 1. dan 45 kg, 2. dan 30 kg, 3. dan 45 kg;  b) 6 547,50 dinara.'
      }
    ],
    tasksB:[
      {
        level:'basic',
        points:12,
        topic:'Skraćivanje razlomaka i upoređivanje',
        prompt:'a) Skrati do neskrativog oblika razlomke: 54/90 i 105/140.<br>b) Poređaj od najmanjeg ka najvećem: 0,62,  5/8,  3/5,  16/25,  0,608.',
        hint:'U a) podeli sa NZD (18, odnosno 35); u b) pretvori sve razlomke u decimalne brojeve sa 3 decimale.',
        steps:[
          'a) Za 54/90 delimo sa NZD(54, 90) = 18: ~54^3/~90_5 = 3/5. Za 105/140 delimo sa 35: ~105^3/~140_4 = 3/4.',
          'b) Pretvorimo razlomke u decimalne: 5/8 = 5 : 8 = 0,625;  3/5 = 6/10 = 0,600;  16/25 = (16 · 4)/(25 · 4) = 64/100 = 0,640.',
          'b) Izjednačimo na 3 decimale: 0,620;  0,625;  0,600;  0,640;  0,608.',
          'b) Poređamo rastuće: 0,600 < 0,608 < 0,620 < 0,625 < 0,640 ⇒ 3/5 < 0,608 < 0,62 < 5/8 < 16/25.'
        ],
        rubric:'6 poena tačno skraćena oba razlomka u a) + 6 poena pretvaranje i tačan redosled u b).',
        answer:'a) 3/5 i 3/4;  b) 3/5 < 0,608 < 0,62 < 5/8 < 16/25.'
      },
      {
        level:'basic',
        points:14,
        topic:'Sabiranje i oduzimanje mešovitih brojeva',
        prompt:'Izračunaj u svesci (rezultat zapiši kao neskrativ mešoviti broj):<br>a) 4 7/8 + 1 5/6;<br>b) 7 1/6 − 3 5/8.',
        hint:'Za oba podzadatka NZS(8, 6) = 24. U b) pozajmi 1 celo jer je 4 < 15!',
        steps:[
          'a) NZS(8, 6) = 24 ⇒ 4 (7 · 3)/(8 · 3) + 1 (5 · 4)/(6 · 4) = 4 21/24 + 1 20/24.',
          'a) (4 + 1) + (21 + 20)/24 = 5 + 41/24 = 5 + 1 17/24 = 6 17/24.',
          'b) NZS(6, 8) = 24 ⇒ 7 (1 · 4)/(6 · 4) − 3 (5 · 3)/(8 · 3) = 7 4/24 − 3 15/24.',
          'b) Pozajmljujemo 1 celo (= 24/24): 6 28/24 − 3 15/24 = 3 13/24.'
        ],
        rubric:'7 poena tačan postupak i rezultat u a) + 7 poena svođenje, pozajmljivanje i tačan rezultat u b).',
        answer:'a) 6 17/24;  b) 3 13/24.'
      },
      {
        level:'medium',
        points:16,
        topic:'Množenje i deljenje mešovitih brojeva sa skraćivanjem',
        prompt:'Izračunaj u svesci uz obavezno skraćivanje pre množenja:<br>a) 3 1/5 · 1 7/8;<br>b) 3 3/4 : 1 7/8.',
        hint:'Prvo pretvori mešovite brojeve u neprave; u b) tek posle zamene znaka : u · i okretanja drugog razlomka smeš da skraćuješ!',
        steps:[
          'a) Pretvorimo u neprave: 3 1/5 = (3 · 5 + 1)/5 = 16/5 i 1 7/8 = (1 · 8 + 7)/8 = 15/8.',
          'a) Unakrsno skratimo (16 i 8 sa 8; 15 i 5 sa 5): ~16^2/~~5_1 · ~~15^3/~8_1 = (2 · 3)/(1 · 1) = 6.',
          'b) Pretvorimo u neprave: 3 3/4 = (3 · 4 + 3)/4 = 15/4 i 1 7/8 = 15/8.',
          'b) Okrenemo drugi razlomak i skratimo (15 i 15 sa 15; 8 i 4 sa 4): 15/4 : 15/8 = ~15^1/~~4_1 · ~~8^2/~15_1 = (1 · 2)/(1 · 1) = 2.'
        ],
        rubric:'8 poena postupak sa precrtavanjem u a) + 8 poena postupak sa recipročnim i precrtavanjem u b).',
        answer:'a) 6;  b) 2.'
      },
      {
        level:'medium',
        points:18,
        topic:'Složeni brojevni izraz (razlomci i decimalni brojevi)',
        prompt:'Izračunaj vrednost brojevnog izraza u svesci:<br>(3 1/4 − 1,5) : 7/8 + 0,4 · 3 3/4.',
        hint:'Pretvori brojeve u zagradi u četvrtine (1,5 = 6/4), a pri deljenju sa 7/8 množi sa 8/7 i skrati!',
        steps:[
          'Prvo zagrada u razlomcima: 3 1/4 = 13/4 i 1,5 = 3/2 = 6/4 ⇒ 13/4 − 6/4 = 7/4.',
          'Deljenje sa skraćivanjem: 7/4 : 7/8 = ~7^1/~~4_1 · ~~8^2/~7_1 = 2.',
          'Množenje: 0,4 · 3 3/4 = ~2^1/~~5_1 · ~~15^3/~4_2 = 3/2 = 1,5 (ili 0,4 · 3,75 = 1,5).',
          'Konačan zbir: 2 + 1,5 = 3,5 (= 3 1/2).'
        ],
        rubric:'6 poena tačna zagrada (7/4) + 5 poena deljenje (2) + 4 poena množenje (1,5) + 3 poena konačan zbir.',
        answer:'3,5 (tj. 3 1/2).'
      },
      {
        level:'advanced',
        points:20,
        topic:'Višestepena jednačina sa razlomcima i decimalnim brojevima',
        prompt:'Reši jednačinu u svesci i uradi proveru:<br>1,8 · (x − 2 1/4) + 1 3/5 = 4,3.',
        hint:'Pretvori razlomke u decimalne brojeve: 2 1/4 = 2,25 i 1 3/5 = 1,6. Prvo izdvoj proizvod 1,8 · (x − 2,25).',
        steps:[
          'Pretvorimo mešovite brojeve u decimalne: 2 1/4 = 2,25 i 1 3/5 = 1,6.',
          'Odvojimo nepoznati sabirak: 1,8 · (x − 2,25) = 4,3 − 1,6 = 2,7.',
          'Odredimo zagradu deljenjem (pomerimo zarez i skratimo sa 9): x − 2,25 = 2,7 : 1,8 = ~27^3/~18_2 = 3/2 = 1,5.',
          'Nađemo x: x = 1,5 + 2,25 = 3,75 (= 3 3/4). Provera: 1,8 · (3,75 − 2,25) + 1,6 = 1,8 · 1,5 + 1,6 = 2,7 + 1,6 = 4,3 (tačno!).'
        ],
        rubric:'4 poena pretvaranje + 5 poena izdvajanje zagrade + 6 poena deljenje 2,7 : 1,8 = 1,5 + 5 poena rešenje i provera.',
        answer:'x = 3,75 (tj. 3 3/4).'
      },
      {
        level:'advanced',
        points:20,
        topic:'Tekstualni zadatak — deo od ostatka i cena',
        prompt:'U cisterni je bilo 150 litara soka. Prvog dana istočeno je 2/5 ukupne količine, drugog dana 5/9 OSTATKA, a trećeg dana preostali sok prodat je po ceni od 162,50 dinara za litar.<br>a) Koliko litara soka je istočeno svakog dana?<br>b) Koliko je novca dobijeno za sok prodat trećeg dana?',
        hint:'Drugog dana računaš 5/9 od onoga što je OSTALO posle prvog dana (150 − 60 = 90 litara)!',
        steps:[
          'Prvog dana istočeno je 2/5 od 150 litara: 2/~5_1 · ~150^30 = 2 · 30 = 60 litara.',
          'Ostatak posle prvog dana: 150 − 60 = 90 litara.',
          'Drugog dana istočeno je 5/9 ostatka: 5/~9_1 · ~90^10 = 5 · 10 = 50 litara ⇒ trećeg dana ostaje 90 − 50 = 40 litara.',
          'b) Prihod trećeg dana: 40 · 162,50 = 40 · 162 + 40 · 0,5 = 6 480 + 20 = 6 500 dinara.'
        ],
        rubric:'4 poena prvi dan (60 L) + 5 poena ostatak i drugi dan (50 L) + 4 poena treći dan (40 L) + 7 poena tačna cena.',
        answer:'a) 1. dan 60 L, 2. dan 50 L, 3. dan 40 L;  b) 6 500 dinara.'
      }
    ]
  },

  'test-geometrija':{
    title:'Pismeni test za svesku — Geometrija',
    subtitle:'Pravi školski pismeni iz geometrije: računanje duži, stepeni i minuti, unakrsni/uporedni uglovi, kružnica i prava, konstrukcija simetrale i paralelogram.',
    durationMin:45,
    tools:'Sveska, naoštrena olovka, lenjir, dva trougla, šestar i uglomer',
    advice:'Kod svakog geometrijskog zadatka prvo nacrtaj čistu skicu i označi sve tačke latiničnim slovima. U konstrukcijama ne briši lukove šestara!',
    tasks:[
      {
        level:'basic',
        points:12,
        topic:'Tačke na pravoj i dužine duži',
        prompt:'Na pravoj p redom leže tačke A, B, C i D tako da je |AD| = 26 cm, |AC| = 17 cm i |BD| = 15 cm. Nacrtaj skicu u svesci i izračunaj dužine duži CD, BC i AB.',
        hint:'Kreni od |CD| = |AD| − |AC|, a zatim iz |BD| = |BC| + |CD| pronađi |BC|.',
        steps:[
          'Pošto tačke leže redom A − B − C − D, važi |AD| = |AC| + |CD|.',
          'Izračunamo |CD|: |CD| = |AD| − |AC| = 26 − 17 = 9 cm.',
          'Iz |BD| = |BC| + |CD| sledi: |BC| = 15 − 9 = 6 cm.',
          'Iz |AC| = |AB| + |BC| sledi: |AB| = 17 − 6 = 11 cm. Provera: 11 + 6 + 9 = 26 cm (tačno!).'
        ],
        rubric:'3 poena uredna skica + 3 poena |CD| = 9 cm + 3 poena |BC| = 6 cm + 3 poena |AB| = 11 cm.',
        answer:'|CD| = 9 cm,  |BC| = 6 cm,  |AB| = 11 cm.'
      },
      {
        level:'basic',
        points:14,
        topic:'Računanje sa uglovima u stepenima i minutima',
        prompt:'Dati su uglovi α = 48° 37′ i β = 26° 45′. Izračunaj postupno u svesci:<br>a) α + β;<br>b) α − β;<br>c) suplementni ugao ugla α (180° − α).',
        hint:'Zapamti: 1° = 60′! Kada minuti pređu 60′, prebaci 60′ u 1°; kod oduzimanja pozajmi 1° kao 60′.',
        steps:[
          'a) α + β = (48° + 26°) (37′ + 45′) = 74° 82′ = 75° 22′ (jer je 82′ = 1° 22′).',
          'b) Pošto je 37′ < 45′, pozajmljujemo 1° (= 60′): α = 47° 97′.',
          'b) α − β = 47° 97′ − 26° 45′ = 21° 52′.',
          'c) Zapišemo 180° = 179° 60′ ⇒ 179° 60′ − 48° 37′ = 131° 23′.'
        ],
        rubric:'4 poena tačan zbir u a) + 5 poena pozajmljivanje i razlika u b) + 5 poena tačan suplement u c).',
        answer:'a) 75° 22′;  b) 21° 52′;  c) 131° 23′.'
      },
      {
        level:'medium',
        points:16,
        topic:'Unakrsni, uporedni uglovi i simetrala ugla',
        prompt:'Dve prave a i b seku se u tački O tako da je jedan od dobijenih uglova α = 54° 28′.<br>a) Nacrtaj skicu i izračunaj sva četiri ugla oko tačke O.<br>b) Izračunaj ugao koji simetrala tupog ugla β gradi sa jednim njegovim krakom.',
        hint:'Uporedni uglovi daju 180°, a unakrsni su jednaki. Pri deljenju 125° 32′ sa 2, neparan stepen 1° pretvori u 60′!',
        steps:[
          'a) Uporedni ugao uz α je β = 180° − 54° 28′ = 179° 60′ − 54° 28′ = 125° 32′.',
          'a) Unakrsni uglovi su jednaki, pa su sva četiri ugla: 54° 28′, 125° 32′, 54° 28′ i 125° 32′.',
          'b) Simetrala deli ugao β na dva jednaka dela: 125° 32′ : 2.',
          'b) Pošto je 125 neparno, pišemo 125° 32′ = 124° 92′ ⇒ (124° 92′) : 2 = 62° 46′.'
        ],
        rubric:'8 poena skica i sva 4 ugla u a) + 8 poena pretvaranje 124° 92′ i tačna polovina u b).',
        answer:'a) 54° 28′, 125° 32′, 54° 28′, 125° 32′;  b) 62° 46′.'
      },
      {
        level:'medium',
        points:18,
        topic:'Položaj prave i kružnice i odnos dve kružnice',
        prompt:'a) Kružnica k(O, r) ima prečnik d = 14 cm. Odredi međusobni položaj kružnice k i prave p (i broj zajedničkih tačaka) ako je: 1) d(O, p) = 5,5 cm;  2) d(O, p) = 7 cm;  3) d(O, p) = 8,2 cm.<br>b) Dve kružnice k₁(O₁, 4 cm) i k₂(O₂, 7 cm) dodiruju se spolja, a zatim iznutra. Odredi rastojanje |O₁O₂| u oba slučaja.',
        hint:'Oprez u a): dat je PREČNIK d = 14 cm — prvo izračunaj poluprečnik r = d : 2!',
        steps:[
          'a) Poluprečnik kružnice je r = 14 : 2 = 7 cm.',
          'a) Poredimo d(O, p) sa r = 7 cm: 1) 5,5 < 7 ⇒ prava je SEČICA (2 zajedničke tačke); 2) 7 = 7 ⇒ TANGENTA (1 tačka); 3) 8,2 > 7 ⇒ NEMA zajedničkih tačaka (0 tačaka).',
          'b) Pri spoljašnjem dodiru centri su udaljeni za zbir poluprečnika: |O₁O₂| = r₁ + r₂ = 4 + 7 = 11 cm.',
          'b) Pri unutrašnjem dodiru centri su udaljeni za razliku poluprečnika: |O₁O₂| = r₂ − r₁ = 7 − 4 = 3 cm.'
        ],
        rubric:'3 poena poluprečnik r = 7 cm + 9 poena sva tri slučaja u a) + 6 poena oba rastojanja u b).',
        answer:'a) 1) sečica (2), 2) tangenta (1), 3) spoljašnja prava (0);  b) spolja 11 cm, iznutra 3 cm.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Konstrukcija simetrale duži i osna simetrija',
        prompt:'a) U svesci konstruiši šestarom i lenjirom duž AB dužine 6 cm i njenu simetralu s (ostavi vidljive lukove!). Izaberi tačku P ∈ s tako da obim trougla PAB iznosi 18 cm i izračunaj |PA| i |PB|.<br>b) Tačka M udaljena je 4,5 cm od ose simetrije s, a tačka M′ je njena osnosimetrična slika. Odredi dužinu duži MM′.',
        hint:'Svaka tačka P na simetrali duži AB jednako je udaljena od oba kraja duži (|PA| = |PB|)!',
        steps:[
          'a) Konstrukcija: nacrtaj duž AB = 6 cm, otvori šestar na više od 3 cm (npr. 4 cm), opiši lukove iz A i B koji se seku u dve tačke i povuci pravu s kroz preseke.',
          'a) Pošto P ∈ s, važi |PA| = |PB|. Iz obima: |PA| + |PB| + |AB| = 18 cm ⇒ 2 · |PA| + 6 = 18.',
          'a) 2 · |PA| = 12 ⇒ |PA| = |PB| = 6 cm (trougao PAB je jednakostraničan!).',
          'b) Osa simetrije s je simetrala duži MM′, pa je |MM′| = 2 · 4,5 = 9 cm.'
        ],
        rubric:'8 poena uredna konstrukcija sa vidljivim lukovima + 7 poena račun |PA| = |PB| = 6 cm + 5 poena |MM′| = 9 cm.',
        answer:'a) |PA| = |PB| = 6 cm;  b) |MM′| = 9 cm.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Paralelogram — stranice, uglovi i dijagonale',
        prompt:'Obim paralelograma ABCD je 52 cm, a stranica a je za 4 cm duža od stranice b. Jedan ugao paralelograma je 68°, a presek dijagonala je tačka O, pri čemu je |AO| = 5,5 cm i |BO| = 4 cm.<br>Odredi: a) stranice a i b;  b) sve uglove paralelograma;  c) dužine dijagonala |AC| i |BD|.',
        hint:'Poluobim je a + b = O : 2; susedni uglovi su suplementni (180°); dijagonale paralelograma se međusobno polove!',
        steps:[
          'a) Poluobim: a + b = 52 : 2 = 26 cm. Zamenimo a = b + 4: (b + 4) + b = 26 ⇒ 2 · b = 22 ⇒ b = 11 cm, pa je a = 11 + 4 = 15 cm.',
          'a) Provera obima: 2 · (15 + 11) = 2 · 26 = 52 cm.',
          'b) Susedni uglovi paralelograma u zbiru daju 180°: β = 180° − 68° = 112°, a naspramni su jednaki ⇒ uglovi su 68°, 112°, 68°, 112°.',
          'c) Dijagonale se polove u tački O: |AC| = 2 · |AO| = 2 · 5,5 = 11 cm;  |BD| = 2 · |BO| = 2 · 4 = 8 cm.'
        ],
        rubric:'8 poena stranice a i b + 6 poena sva četiri ugla + 6 poena obe dijagonale.',
        answer:'a) a = 15 cm, b = 11 cm;  b) 68°, 112°, 68°, 112°;  c) |AC| = 11 cm, |BD| = 8 cm.'
      }
    ],
    tasksB:[
      {
        level:'basic',
        points:12,
        topic:'Tačke na pravoj i dužine duži',
        prompt:'Na pravoj p redom leže tačke A, B, C i D tako da je |AD| = 31 cm, |AC| = 21 cm i |BD| = 18 cm. Nacrtaj skicu u svesci i izračunaj dužine duži CD, BC i AB.',
        hint:'Kreni od |CD| = |AD| − |AC|, pa iz |BD| = |BC| + |CD| pronađi |BC|, a zatim |AB| = |AC| − |BC|.',
        steps:[
          'Pošto tačke leže redom A − B − C − D, važi |AD| = |AC| + |CD|.',
          'Izračunamo |CD|: |CD| = |AD| − |AC| = 31 − 21 = 10 cm.',
          'Iz |BD| = |BC| + |CD| sledi: |BC| = 18 − 10 = 8 cm.',
          'Iz |AC| = |AB| + |BC| sledi: |AB| = 21 − 8 = 13 cm. Provera: 13 + 8 + 10 = 31 cm (tačno!).'
        ],
        rubric:'3 poena uredna skica + 3 poena |CD| = 10 cm + 3 poena |BC| = 8 cm + 3 poena |AB| = 13 cm.',
        answer:'|CD| = 10 cm,  |BC| = 8 cm,  |AB| = 13 cm.'
      },
      {
        level:'basic',
        points:14,
        topic:'Računanje sa uglovima u stepenima i minutima',
        prompt:'Dati su uglovi α = 53° 42′ i β = 29° 51′. Izračunaj postupno u svesci:<br>a) α + β;<br>b) α − β;<br>c) komplementni ugao ugla β (90° − β).',
        hint:'Zapamti: 1° = 60′! U b) pozajmi 1° (= 60′) od 53°, a u c) zapiši 90° kao 89° 60′.',
        steps:[
          'a) α + β = (53° + 29°) (42′ + 51′) = 82° 93′ = 83° 33′ (jer je 93′ = 1° 33′).',
          'b) Pošto je 42′ < 51′, pozajmljujemo 1° (= 60′): α = 52° 102′.',
          'b) α − β = 52° 102′ − 29° 51′ = 23° 51′.',
          'c) Zapišemo 90° = 89° 60′ ⇒ 89° 60′ − 29° 51′ = 60° 9′.'
        ],
        rubric:'4 poena tačan zbir u a) + 5 poena pozajmljivanje i razlika u b) + 5 poena tačan komplement u c).',
        answer:'a) 83° 33′;  b) 23° 51′;  c) 60° 9′.'
      },
      {
        level:'medium',
        points:16,
        topic:'Unakrsni, uporedni uglovi i simetrala ugla',
        prompt:'Dve prave a i b seku se u tački O tako da je jedan od dobijenih uglova α = 63° 16′.<br>a) Nacrtaj skicu i izračunaj sva četiri ugla oko tačke O.<br>b) Izračunaj ugao koji simetrala oštrog ugla α gradi sa jednim njegovim krakom.',
        hint:'Uporedni uglovi daju 180°, a unakrsni su jednaki. Pri deljenju 63° 16′ sa 2, neparan stepen 1° pretvori u 60′!',
        steps:[
          'a) Uporedni ugao uz α je β = 180° − 63° 16′ = 179° 60′ − 63° 16′ = 116° 44′.',
          'a) Unakrsni uglovi su jednaki, pa su sva četiri ugla: 63° 16′, 116° 44′, 63° 16′ i 116° 44′.',
          'b) Simetrala deli oštar ugao α na dva jednaka dela: 63° 16′ : 2.',
          'b) Pošto je 63 neparno, pišemo 63° 16′ = 62° 76′ ⇒ (62° 76′) : 2 = 31° 38′.'
        ],
        rubric:'8 poena skica i sva 4 ugla u a) + 8 poena pretvaranje 62° 76′ i tačna polovina u b).',
        answer:'a) 63° 16′, 116° 44′, 63° 16′, 116° 44′;  b) 31° 38′.'
      },
      {
        level:'medium',
        points:18,
        topic:'Položaj prave i kružnice i odnos dve kružnice',
        prompt:'a) Kružnica k(O, r) ima prečnik d = 16 cm. Odredi međusobni položaj kružnice k i prave p (i broj zajedničkih tačaka) ako je: 1) d(O, p) = 8 cm;  2) d(O, p) = 6,4 cm;  3) d(O, p) = 9,5 cm.<br>b) Dve kružnice k₁(O₁, 5 cm) i k₂(O₂, 9 cm) dodiruju se spolja, a zatim iznutra. Odredi rastojanje |O₁O₂| u oba slučaja.',
        hint:'Oprez u a): dat je PREČNIK d = 16 cm — najpre izračunaj poluprečnik r = d : 2 = 8 cm!',
        steps:[
          'a) Poluprečnik kružnice je r = 16 : 2 = 8 cm.',
          'a) Poredimo d(O, p) sa r = 8 cm: 1) 8 = 8 ⇒ TANGENTA (1 tačka); 2) 6,4 < 8 ⇒ SEČICA (2 zajedničke tačke); 3) 9,5 > 8 ⇒ spoljašnja prava (0 tačaka).',
          'b) Pri spoljašnjem dodiru centri su udaljeni za zbir poluprečnika: |O₁O₂| = r₁ + r₂ = 5 + 9 = 14 cm.',
          'b) Pri unutrašnjem dodiru centri su udaljeni za razliku poluprečnika: |O₁O₂| = r₂ − r₁ = 9 − 5 = 4 cm.'
        ],
        rubric:'3 poena poluprečnik r = 8 cm + 9 poena sva tri slučaja u a) + 6 poena oba rastojanja u b).',
        answer:'a) 1) tangenta (1), 2) sečica (2), 3) spoljašnja prava (0);  b) spolja 14 cm, iznutra 4 cm.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Konstrukcija simetrale duži i osna simetrija',
        prompt:'a) U svesci konstruiši šestarom i lenjirom duž AB dužine 8 cm i njenu simetralu s (ostavi vidljive lukove!). Izaberi tačku P ∈ s tako da obim trougla PAB iznosi 22 cm i izračunaj |PA| i |PB|.<br>b) Tačka K udaljena je 3,8 cm od ose simetrije s, a tačka K′ je njena osnosimetrična slika. Odredi dužinu duži KK′.',
        hint:'Svaka tačka P na simetrali duži AB jednako je udaljena od oba kraja duži (|PA| = |PB|)!',
        steps:[
          'a) Konstrukcija: nacrtaj duž AB = 8 cm, otvori šestar na više od 4 cm (npr. 5 cm), opiši lukove iz A i B koji se seku u dve tačke i povuci pravu s kroz preseke.',
          'a) Pošto P ∈ s, važi |PA| = |PB|. Iz obima: |PA| + |PB| + |AB| = 22 cm ⇒ 2 · |PA| + 8 = 22.',
          'a) 2 · |PA| = 14 ⇒ |PA| = |PB| = 7 cm.',
          'b) Osa simetrije s je simetrala duži KK′, pa je |KK′| = 2 · 3,8 = 7,6 cm.'
        ],
        rubric:'8 poena uredna konstrukcija sa vidljivim lukovima + 7 poena račun |PA| = |PB| = 7 cm + 5 poena |KK′| = 7,6 cm.',
        answer:'a) |PA| = |PB| = 7 cm;  b) |KK′| = 7,6 cm.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Paralelogram — stranice, uglovi i dijagonale',
        prompt:'Obim paralelograma ABCD je 60 cm, a stranica a je za 6 cm duža od stranice b. Jedan ugao paralelograma je 118°, a presek dijagonala je tačka O, pri čemu je |AO| = 6,5 cm i |BO| = 4,5 cm.<br>Odredi: a) stranice a i b;  b) sve uglove paralelograma;  c) dužine dijagonala |AC| i |BD|.',
        hint:'Poluobim je a + b = O : 2; susedni uglovi daju 180°; dijagonale paralelograma se međusobno polove!',
        steps:[
          'a) Poluobim: a + b = 60 : 2 = 30 cm. Zamenimo a = b + 6: (b + 6) + b = 30 ⇒ 2 · b = 24 ⇒ b = 12 cm, pa je a = 12 + 6 = 18 cm.',
          'a) Provera obima: 2 · (18 + 12) = 2 · 30 = 60 cm.',
          'b) Susedni uglovi su suplementni: α = 180° − 118° = 62°, a naspramni su jednaki ⇒ uglovi su 118°, 62°, 118°, 62°.',
          'c) Dijagonale se polove u tački O: |AC| = 2 · |AO| = 2 · 6,5 = 13 cm;  |BD| = 2 · |BO| = 2 · 4,5 = 9 cm.'
        ],
        rubric:'8 poena stranice a i b + 6 poena sva četiri ugla + 6 poena obe dijagonale.',
        answer:'a) a = 18 cm, b = 12 cm;  b) 118°, 62°, 118°, 62°;  c) |AC| = 13 cm, |BD| = 9 cm.'
      }
    ]
  },

  'inicijalni-test':{
    title:'Inicijalni pismeni test za svesku (početak 5. razreda)',
    subtitle:'Kompletna dijagnostička provera znanja iz 4. razreda za rad u svesci: pisano računanje, zagrade, jednačine, merne jedinice, pravougaonik/kvadrat i tekstualni zadatak.',
    durationMin:45,
    tools:'Sveska u kvadratiće i olovka (bez digitrona)',
    advice:'Uradi sve račune potpisivanjem u svesci. Ovaj test jasno pokazuje koje temelje iz 4. razreda treba obnoviti pre petog razreda.',
    tasks:[
      {
        level:'basic',
        points:12,
        topic:'Pisano računanje (sve četiri operacije)',
        prompt:'Potpiši u svesci i izračunaj:<br>a) 4 875 + 2 648;   b) 7 032 − 3 486;   c) 346 · 27;   d) 2 856 : 12.',
        hint:'Pazi na pozajmljivanje preko nule u b) i uredno potpisivanje delimičnih proizvoda u c).',
        steps:[
          'a) 4 875 + 2 648 = 7 523.',
          'b) 7 032 − 3 486 = 3 546 (provera: 3 546 + 3 486 = 7 032).',
          'c) 346 · 20 = 6 920 i 346 · 7 = 2 422 ⇒ 6 920 + 2 422 = 9 342.',
          'd) 28 : 12 = 2 (ost. 4), 45 : 12 = 3 (ost. 9), 96 : 12 = 8 ⇒ 238 (provera: 238 · 12 = 2 856).'
        ],
        rubric:'Po 3 poena za svaku tačnu računsku operaciju sa postupkom u svesci.',
        answer:'a) 7 523;  b) 3 546;  c) 9 342;  d) 238.'
      },
      {
        level:'basic',
        points:14,
        topic:'Redosled računskih operacija i zagrade',
        prompt:'Izračunaj vrednost izraza korak po korak:<br>450 − 5 · (120 − 360 : 9) + 25.',
        hint:'Prvo deljenje u zagradi, pa oduzimanje u zagradi, zatim množenje sa 5, i tek na kraju oduzimanje i sabiranje sleva nadesno.',
        steps:[
          'Prvo deljenje unutar zagrade: 360 : 9 = 40.',
          'Zatim oduzimanje u zagradi: 120 − 40 = 80.',
          'Množenje ispred zagrade: 5 · 80 = 400.',
          'Oduzimanje pa sabiranje sleva nadesno: 450 − 400 + 25 = 50 + 25 = 75.'
        ],
        rubric:'4 poena deljenje u zagradi + 3 poena zagrada + 4 poena množenje + 3 poena tačan konačan rezultat.',
        answer:'75.'
      },
      {
        level:'medium',
        points:16,
        topic:'Jednačine sa dve operacije',
        prompt:'Reši jednačine u svesci i uradi proveru:<br>a) x · 8 − 34 = 62;<br>b) (95 − y) : 5 = 13.',
        hint:'U a) je x · 8 nepoznati umanjenik; u b) je zagrada (95 − y) nepoznati deljenik.',
        steps:[
          'a) x · 8 = 62 + 34 = 96 ⇒ x = 96 : 8 = 12.',
          'a) Provera: 12 · 8 − 34 = 96 − 34 = 62 (tačno!).',
          'b) 95 − y = 13 · 5 = 65 ⇒ y = 95 − 65 = 30.',
          'b) Provera: (95 − 30) : 5 = 65 : 5 = 13 (tačno!).'
        ],
        rubric:'8 poena za jednačinu a) sa proverom + 8 poena za jednačinu b) sa proverom.',
        answer:'a) x = 12;  b) y = 30.'
      },
      {
        level:'medium',
        points:18,
        topic:'Pretvaranje i računanje sa mernim jedinicama',
        prompt:'Izračunaj i izrazi u traženoj jedinici:<br>a) 3 m 45 cm + 1 m 85 cm (u cm);<br>b) 4 kg 250 g − 1 kg 680 g (u g);<br>c) 2 h 40 min + 1 h 35 min (u h i min).',
        hint:'1 m = 100 cm;  1 kg = 1 000 g;  1 h = 60 min.',
        steps:[
          'a) Pretvorimo u cm: 345 cm + 185 cm = 530 cm (tj. 5 m 30 cm).',
          'b) Pretvorimo u g: 4 250 g − 1 680 g = 2 570 g (tj. 2 kg 570 g).',
          'c) Saberemo sate i minute: (2 + 1) h (40 + 35) min = 3 h 75 min.',
          'c) Pošto je 75 min = 1 h 15 min, dobijamo 4 h 15 min.'
        ],
        rubric:'Po 6 poena za svaki tačan podzadatak sa postupkom pretvaranja.',
        answer:'a) 530 cm;  b) 2 570 g;  c) 4 h 15 min.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Pravougaonik i kvadrat — obim i površina',
        prompt:'Pravougaonik ima dužinu a = 18 cm, a njegova širina b je 3 puta manja od dužine.<br>a) Izračunaj obim i površinu pravougaonika.<br>b) Odredi dužinu stranice i površinu kvadrata koji ima ISTI obim kao ovaj pravougaonik.',
        hint:'Širina je 18 : 3; za kvadrat sa istim obimom O, stranica je O : 4.',
        steps:[
          'a) Širina pravougaonika: b = 18 : 3 = 6 cm.',
          'a) Obim: O = 2 · (18 + 6) = 2 · 24 = 48 cm;  površina: P = 18 · 6 = 108 cm².',
          'b) Kvadrat ima obim O = 48 cm, pa je njegova stranica: a = 48 : 4 = 12 cm.',
          'b) Površina kvadrata: P = 12 · 12 = 144 cm².'
        ],
        rubric:'4 poena širina + 6 poena obim i površina pravougaonika + 5 poena stranica kvadrata + 5 poena površina kvadrata.',
        answer:'a) O = 48 cm, P = 108 cm²;  b) stranica 12 cm, P = 144 cm².'
      },
      {
        level:'advanced',
        points:20,
        topic:'Višestepeni tekstualni problem (kupovina i kusur)',
        prompt:'U knjižari sveska košta 140 dinara, a pernica je 4 puta skuplja od sveske. Marko je kupio 3 sveske i 2 pernice i platio novčanicom od 2 000 dinara.<br>a) Koliki kusur je dobio?<br>b) Koliko još svesaka najviše može da kupi od tog kusura i koliko mu dinara ostaje?',
        hint:'Prvo izračunaj cenu jedne pernice, zatim ukupan račun, pa kusur, i na kraju podeli kusur cenom jedne sveske sa ostatkom.',
        steps:[
          'Cena jedne pernice: 4 · 140 = 560 dinara.',
          'Ukupan račun: 3 · 140 + 2 · 560 = 420 + 1 120 = 1 540 dinara.',
          'a) Kusur: 2 000 − 1 540 = 460 dinara.',
          'b) Delimo kusur cenom sveske: 460 : 140 = 3 (jer je 3 · 140 = 420) i ostaje 460 − 420 = 40 dinara.'
        ],
        rubric:'4 poena cena pernice + 5 poena ukupan račun + 5 poena kusur (460 din) + 6 poena dodatne sveske i ostatak.',
        answer:'a) Kusur je 460 dinara;  b) može kupiti još 3 sveske i ostaje mu 40 dinara.'
      }
    ],
    tasksB:[
      {
        level:'basic',
        points:12,
        topic:'Pisano računanje (sve četiri operacije)',
        prompt:'Potpiši u svesci i izračunaj:<br>a) 3 968 + 4 576;   b) 8 041 − 4 675;   c) 278 · 34;   d) 3 168 : 12.',
        hint:'Pazi na pozajmljivanje preko nule u b) i uredno potpisivanje delimičnih proizvoda u c).',
        steps:[
          'a) 3 968 + 4 576 = 8 544.',
          'b) 8 041 − 4 675 = 3 366 (provera: 3 366 + 4 675 = 8 041).',
          'c) 278 · 30 = 8 340 i 278 · 4 = 1 112 ⇒ 8 340 + 1 112 = 9 452.',
          'd) 31 : 12 = 2 (ost. 7), 76 : 12 = 6 (ost. 4), 48 : 12 = 4 ⇒ 264 (provera: 264 · 12 = 3 168).'
        ],
        rubric:'Po 3 poena za svaku tačnu računsku operaciju sa postupkom u svesci.',
        answer:'a) 8 544;  b) 3 366;  c) 9 452;  d) 264.'
      },
      {
        level:'basic',
        points:14,
        topic:'Redosled računskih operacija i zagrade',
        prompt:'Izračunaj vrednost izraza korak po korak:<br>520 − 6 · (115 − 420 : 7) + 35.',
        hint:'Prvo deljenje u zagradi, pa oduzimanje u zagradi, zatim množenje sa 6, i na kraju oduzimanje i sabiranje sleva nadesno.',
        steps:[
          'Prvo deljenje unutar zagrade: 420 : 7 = 60.',
          'Zatim oduzimanje u zagradi: 115 − 60 = 55.',
          'Množenje ispred zagrade: 6 · 55 = 330.',
          'Oduzimanje pa sabiranje sleva nadesno: 520 − 330 + 35 = 190 + 35 = 225.'
        ],
        rubric:'4 poena deljenje u zagradi + 3 poena zagrada + 4 poena množenje + 3 poena tačan konačan rezultat.',
        answer:'225.'
      },
      {
        level:'medium',
        points:16,
        topic:'Jednačine sa dve operacije',
        prompt:'Reši jednačine u svesci i uradi proveru:<br>a) x · 7 − 29 = 55;<br>b) (108 − y) : 6 = 14.',
        hint:'U a) je x · 7 nepoznati umanjenik; u b) je zagrada (108 − y) nepoznati deljenik.',
        steps:[
          'a) x · 7 = 55 + 29 = 84 ⇒ x = 84 : 7 = 12.',
          'a) Provera: 12 · 7 − 29 = 84 − 29 = 55 (tačno!).',
          'b) 108 − y = 14 · 6 = 84 ⇒ y = 108 − 84 = 24.',
          'b) Provera: (108 − 24) : 6 = 84 : 6 = 14 (tačno!).'
        ],
        rubric:'8 poena za jednačinu a) sa proverom + 8 poena za jednačinu b) sa proverom.',
        answer:'a) x = 12;  b) y = 24.'
      },
      {
        level:'medium',
        points:18,
        topic:'Pretvaranje i računanje sa mernim jedinicama',
        prompt:'Izračunaj i izrazi u traženoj jedinici:<br>a) 2 m 65 cm + 1 m 75 cm (u cm);<br>b) 5 kg 180 g − 2 kg 490 g (u g);<br>c) 3 h 45 min + 1 h 50 min (u h i min).',
        hint:'1 m = 100 cm;  1 kg = 1 000 g;  1 h = 60 min.',
        steps:[
          'a) Pretvorimo u cm: 265 cm + 175 cm = 440 cm (tj. 4 m 40 cm).',
          'b) Pretvorimo u g: 5 180 g − 2 490 g = 2 690 g (tj. 2 kg 690 g).',
          'c) Saberemo sate i minute: (3 + 1) h (45 + 50) min = 4 h 95 min.',
          'c) Pošto je 95 min = 1 h 35 min, dobijamo 5 h 35 min.'
        ],
        rubric:'Po 6 poena za svaki tačan podzadatak sa postupkom pretvaranja.',
        answer:'a) 440 cm;  b) 2 690 g;  c) 5 h 35 min.'
      },
      {
        level:'advanced',
        points:20,
        topic:'Pravougaonik i kvadrat — obim i površina',
        prompt:'Pravougaonik ima dužinu a = 24 cm, a njegova širina b je 4 puta manja od dužine.<br>a) Izračunaj obim i površinu pravougaonika.<br>b) Odredi dužinu stranice i površinu kvadrata koji ima ISTI obim kao ovaj pravougaonik.',
        hint:'Širina je 24 : 4; za kvadrat sa istim obimom O, stranica je O : 4.',
        steps:[
          'a) Širina pravougaonika: b = 24 : 4 = 6 cm.',
          'a) Obim: O = 2 · (24 + 6) = 2 · 30 = 60 cm;  površina: P = 24 · 6 = 144 cm².',
          'b) Kvadrat ima obim O = 60 cm, pa je njegova stranica: a = 60 : 4 = 15 cm.',
          'b) Površina kvadrata: P = 15 · 15 = 225 cm².'
        ],
        rubric:'4 poena širina + 6 poena obim i površina pravougaonika + 5 poena stranica kvadrata + 5 poena površina kvadrata.',
        answer:'a) O = 60 cm, P = 144 cm²;  b) stranica 15 cm, P = 225 cm².'
      },
      {
        level:'advanced',
        points:20,
        topic:'Višestepeni tekstualni problem (kupovina i kusur)',
        prompt:'U prodavnici tehnička olovka košta 120 dinara, a ranac za opremu je 5 puta skuplji od olovke. Ana je kupila 4 olovke i 2 ranca i platila novčanicom od 2 000 dinara.<br>a) Koliki kusur je dobila?<br>b) Koliko još olovaka najviše može da kupi od tog kusura i koliko joj dinara ostaje?',
        hint:'Prvo izračunaj cenu jednog ranca, zatim ukupan račun, pa kusur, i na kraju podeli kusur cenom olovke sa ostatkom.',
        steps:[
          'Cena jednog ranca: 5 · 120 = 600 dinara.',
          'Ukupan račun: 4 · 120 + 2 · 600 = 480 + 1 200 = 1 680 dinara.',
          'a) Kusur: 2 000 − 1 680 = 320 dinara.',
          'b) Delimo kusur cenom olovke: 320 : 120 = 2 (jer je 2 · 120 = 240) i ostaje 320 − 240 = 80 dinara.'
        ],
        rubric:'4 poena cena ranca + 5 poena ukupan račun + 5 poena kusur (320 din) + 6 poena dodatne olovke i ostatak.',
        answer:'a) Kusur je 320 dinara;  b) može kupiti još 2 olovke i ostaje joj 80 dinara.'
      }
    ]
  }
});
})();
