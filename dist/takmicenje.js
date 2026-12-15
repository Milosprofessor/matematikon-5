(function(){
const H=window.MatematikONWorkbookHelpers;
if(!H)return;
const {pair,pairs}=H;
const STORE_KEY='matematikon-olympiad-v1';

const AREA_LABELS={
  prirodni:pair('Prirodni brojevi'),
  deljivost:pair('Deljivost'),
  skupovi:pair('Skupovi'),
  razlomci:pair('Razlomci'),
  geometrija:pair('Geometrija')
};

const RAW_TASKS=[
  {
    id:'ol-01',area:'prirodni',rank:'opstinsko',
    title:'Tri uzastopna neparna broja i ostatak',
    prompt:'Zbir tri uzastopna neparna prirodna broja je 147. Ako najveći od ta tri broja podelimo brojem 12, koliki su količnik i ostatak?',
    hint1:'Uzastopni neparni brojevi razlikuju se za 2: obeleži srednji broj sa n, pa su brojevi n − 2, n i n + 2.',
    hint2:'Sabiranjem (n − 2) + n + (n + 2) dobijaš tačno 3 · n = 147!',
    steps:[
      'Neka je srednji neparan broj n. Tada su tri uzastopna neparna broja n − 2, n i n + 2.',
      'Njihov zbir je (n − 2) + n + (n + 2) = 3 · n = 147 ⇒ n = 147 : 3 = 49.',
      'Traženi brojevi su 47, 49 i 51, pa je najveći broj 51.',
      'Podelimo 51 sa 12: 51 = 12 · 4 + 3 (količnik je 4, ostatak je 3).'
    ],
    answer:'Količnik je 4, a ostatak je 3 (najveći broj je 51).'
  },
  {
    id:'ol-02',area:'prirodni',rank:'opstinsko',
    title:'Dvocifren broj i zamenjene cifre',
    prompt:[
      'Zbir dvocifrenog broja ab i broja ba dobijenog zamenom njegovih cifara iznosi 143. Ako je cifra desetica a za 3 veća od cifre jedinica b, odredi broj ab.',
      'Збир двоцифреног броја ab и броја ba добијеног заменом његових цифара износи 143. Ако је цифра десетица a за 3 већа од цифре јединица b, одреди број ab.'
    ],
    hint1:[
      'Zapiši oba broja u dekadnom obliku: ab = 10 · a + b i ba = 10 · b + a.',
      'Запиши оба броја у декадном облику: ab = 10 · a + b и ba = 10 · b + a.'
    ],
    hint2:[
      'Njihov zbir je 11 · (a + b) = 143, odakle odmah dobijaš a + b = 13.',
      'Њихов збир је 11 · (a + b) = 143, одакле одмах добијаш a + b = 13.'
    ],
    steps:[
      ['Dekadni zapis: ab = 10 · a + b i ba = 10 · b + a.','Декадни запис: ab = 10 · a + b и ba = 10 · b + a.'],
      ['Saberemo: (10 · a + b) + (10 · b + a) = 11 · a + 11 · b = 11 · (a + b) = 143.','Саберемо: (10 · a + b) + (10 · b + a) = 11 · a + 11 · b = 11 · (a + b) = 143.'],
      ['Podelimo sa 11: a + b = 143 : 11 = 13. Po uslovu je a = b + 3.','Поделимо са 11: a + b = 143 : 11 = 13. По услову је a = b + 3.'],
      ['Zamenimo: (b + 3) + b = 13 ⇒ 2 · b = 10 ⇒ b = 5 i a = 8. Provera: 85 + 58 = 143.','Заменимо: (b + 3) + b = 13 ⇒ 2 · b = 10 ⇒ b = 5 и a = 8. Провера: 85 + 58 = 143.']
    ],
    answer:'Traženi dvocifreni broj je 85.'
  },
  {
    id:'ol-03',area:'prirodni',rank:'okruzno',
    title:'Gausov zbir i pametno uparivanje',
    prompt:'Izračunaj bez digitrona vrednost izraza:<br>(2 + 4 + 6 + ... + 100) − (1 + 3 + 5 + ... + 99) + (1 + 2 + 3 + ... + 40).',
    hint1:'U prve dve zagrade ima po 50 sabiraka — upari prvi sa prvim (2 − 1), drugi sa drugim (4 − 3)...',
    hint2:'Za zbir 1 + 2 + ... + 40 upari prvi i poslednji (1 + 40 = 41), drugi i pretposlednji (2 + 39 = 41) — koliko takvih parova ima?',
    steps:[
      'U prvoj zagradi je 50 parnih brojeva, a u drugoj 50 neparnih. Uparujemo ih redom: (2 − 1) + (4 − 3) + ... + (100 − 99).',
      'Svaki od 50 parova daje razliku 1, pa je razlika prve dve zagrade jednaka 50 · 1 = 50.',
      'Za zbir 1 + 2 + ... + 40 primenjujemo Gausovo uparivanje: (1 + 40) + (2 + 39) + ... + (20 + 21) = 20 · 41 = 820.',
      'Konačan zbir: 50 + 820 = 870.'
    ],
    answer:'870.'
  },
  {
    id:'ol-04',area:'deljivost',rank:'opstinsko',
    title:'Kombinovana deljivost sa 36',
    prompt:[
      'Odredi sve četvorocifrene brojeve oblika 3a4b koji su deljivi brojem 36.',
      'Одреди све четвороцифрене бројеве облика 3a4b који су дељиви бројем 36.'
    ],
    hint1:'Pošto je 36 = 4 · 9 i NZD(4, 9) = 1, broj mora biti istovremeno deljiv sa 4 i sa 9.',
    hint2:[
      'Iz deljivosti sa 4 dvocifreni završetak 4b može biti 40, 44 ili 48 — za svako b odredi cifru a tako da zbir cifara bude deljiv sa 9.',
      'Из дељивости са 4 двоцифрени завршетак 4b може бити 40, 44 или 48 — за свако b одреди цифру a тако да збир цифара буде дељив са 9.'
    ],
    steps:[
      ['Broj 3a4b deljiv je sa 36 ako i samo ako je deljiv sa 4 i sa 9 (jer su 4 i 9 uzajamno prosti).','Број 3a4b дељив је са 36 ако и само ако је дељив са 4 и са 9 (јер су 4 и 9 узајамно прости).'],
      ['Deljivost sa 4 traži da 4b bude deljivo sa 4 ⇒ b ∈ {0, 4, 8}.','Дељивост са 4 тражи да 4b буде дељиво са 4 ⇒ b ∈ {0, 4, 8}.'],
      ['Za b = 0: zbir cifara 3 + a + 4 + 0 = 7 + a deljiv sa 9 ⇒ a = 2 (broj 3 240).','За b = 0: збир цифара 3 + a + 4 + 0 = 7 + a дељив са 9 ⇒ a = 2 (број 3 240).'],
      ['Za b = 4: 11 + a deljiv sa 9 ⇒ a = 7 (broj 3 744). Za b = 8: 15 + a deljiv sa 9 ⇒ a = 3 (broj 3 348).','За b = 4: 11 + a дељив са 9 ⇒ a = 7 (број 3 744). За b = 8: 15 + a дељив са 9 ⇒ a = 3 (број 3 348).']
    ],
    answer:'Tri broja: 3 240, 3 348 i 3 744.'
  },
  {
    id:'ol-05',area:'deljivost',rank:'okruzno',
    title:'Isti ostatak pri deljenju sa 6, 8 i 9',
    prompt:'Odredi najmanji trocifreni prirodan broj koji pri deljenju brojevima 6, 8 i 9 uvek daje ostatak 5.',
    hint1:'Ako od traženog broja n oduzmemo ostatak 5, broj n − 5 je deljiv bez ostatka sa 6, 8 i 9!',
    hint2:'Pronađi NZS(6, 8, 9) = 72, pa traži najmanji trocifreni broj oblika 72 · k + 5.',
    steps:[
      'Pošto broj n pri deljenju sa 6, 8 i 9 daje ostatak 5, razlika n − 5 je zajednički sadržalac za 6, 8 i 9.',
      'Izračunamo NZS(6, 8, 9): 6 = 2 · 3, 8 = 2³, 9 = 3² ⇒ NZS = 2³ · 3² = 72.',
      'Zato je n = 72 · k + 5. Za k = 1 dobijamo 77 (dvocifren), a za k = 2 dobijamo 72 · 2 + 5 = 149.',
      'Provera: 149 = 6 · 24 + 5 = 8 · 18 + 5 = 9 · 16 + 5 (sva tri ostatka su 5!).'
    ],
    answer:'149.'
  },
  {
    id:'ol-06',area:'deljivost',rank:'okruzno',
    title:'Koliko nula ima proizvod na kraju?',
    prompt:'Koliko se nula nalazi na kraju proizvoda svih prirodnih brojeva od 1 do 30 (tj. proizvoda 1 · 2 · 3 · ... · 30)?',
    hint1:'Svaka nula na kraju proizvoda nastaje od jednog para činilaca 2 · 5 = 10.',
    hint2:'Činilaca 2 ima mnogo više nego činilaca 5 — prebroj koliko se puta prost činilac 5 javlja u brojevima od 1 do 30 (pazi na broj 25!).',
    steps:[
      'Broj nula na kraju jednak je broju parova (2 · 5) u rastavljanju proizvoda na proste činioce.',
      'Pošto svaki paran broj daje bar jednu dvojku, broj nula zavisi samo od toga koliko puta se javlja prost činilac 5.',
      'Brojevi od 1 do 30 deljivi sa 5 su: 5, 10, 15, 20, 25 i 30 (svaki daje bar po jednu peticu → 6 petica).',
      'Broj 25 = 5 · 5 daje JOŠ JEDNU dodatnu peticu ⇒ ukupno 6 + 1 = 7 petica ⇒ proizvod se završava sa 7 nula!'
    ],
    answer:'Proizvod se završava sa tačno 7 nula.'
  },
  {
    id:'ol-07',area:'skupovi',rank:'opstinsko',
    title:'Najmanji i najveći mogući presek dva skupa',
    prompt:'U odeljenju od 35 učenika 24 učenika zna engleski, a 19 zna nemački jezik. Koliki je NAJMANJI, a koliki NAJVEĆI mogući broj učenika koji znaju oba jezika?',
    hint1:'Za najmanji presek pretpostavi da su svi učenici u uniji (|E ∪ N| = 35).',
    hint2:'Za najveći presek pretpostavi da je manji skup u potpunosti podskup većeg (N ⊂ E).',
    steps:[
      'Obeležimo E (engleski, |E| = 24) i N (nemački, |N| = 19). Ukupan broj učenika je 35, pa je |E ∪ N| ≤ 35.',
      'Iz formule |E ∩ N| = |E| + |N| − |E ∪ N| sledi da je presek najmanji kada je unija najveća (35): 24 + 19 − 35 = 8.',
      'Presek je najveći kada svi koji znaju nemački znaju i engleski (N ⊂ E): tada |E ∩ N| = 19.',
      'Provera: pri preseku 19, ukupno bar jedan jezik zna 24 učenika, a 11 ne zna nijedan (što je dozvoljeno).'
    ],
    answer:'Najmanje 8, a najviše 19 učenika.'
  },
  {
    id:'ol-08',area:'skupovi',rank:'opstinsko',
    title:'Broj podskupova skupa',
    prompt:'Skup A ima ukupno 32 podskupa, a skup B ima 2 elementa više od skupa A. Koliko ukupno podskupova ima skup B, a koliko pravih podskupova?',
    hint1:'Skup sa n elemenata ima tačno 2ⁿ podskupova (za n = 1 → 2, n = 2 → 4, n = 3 → 8, ...).',
    hint2:'Iz 2ⁿ = 32 pronađi broj elemenata skupa A, dodaj 2 za skup B i izračunaj 2ᵐ (pravi podskupovi su svi osim samog skupa B).',
    steps:[
      'Koristimo pravilo da skup od n elemenata ima 2ⁿ podskupova.',
      'Pošto je 2⁵ = 2 · 2 · 2 · 2 · 2 = 32, skup A ima |A| = 5 elemenata.',
      'Skup B ima 2 elementa više: |B| = 5 + 2 = 7 elemenata.',
      'Broj podskupova skupa B iznosi 2⁷ = 128, a broj pravih podskupova je 128 − 1 = 127.'
    ],
    answer:'128 podskupova, od čega 127 pravih podskupova.'
  },
  {
    id:'ol-09',area:'skupovi',rank:'okruzno',
    title:'Tri časopisa (Venov dijagram sa 3 skupa)',
    prompt:'U školi 45 petaka čita bar jedan od tri časopisa (M — matematički, N — naučni, S — sportski). M čita 22, N čita 21, S čita 20 učenika; M i N čita 8, M i S čita 7, a N i S čita 6 učenika. Koliko učenika čita SVA TRI časopisa?',
    hint1:'Kada sabereš |M| + |N| + |S|, preseke po dva si sabrao dvaput, pa ih oduzmi — ali tada si centralni presek sva tri oduzeo previše puta!',
    hint2:'Primeni formulu uključenja i isključenja za 3 skupa: |M ∪ N ∪ S| = |M| + |N| + |S| − |M∩N| − |M∩S| − |N∩S| + |M∩N∩S|.',
    steps:[
      'Neka je x = |M ∩ N ∩ S| broj učenika koji čitaju sva tri časopisa.',
      'Primenjujemo formulu za uniju tri skupa: 45 = 22 + 21 + 20 − 8 − 7 − 6 + x.',
      'Izračunamo: 22 + 21 + 20 = 63 i 8 + 7 + 6 = 21 ⇒ 45 = 63 − 21 + x = 42 + x.',
      'Odavde je x = 45 − 42 = 3 učenika.'
    ],
    answer:'3 učenika čitaju sva tri časopisa.'
  },
  {
    id:'ol-10',area:'razlomci',rank:'opstinsko',
    title:'Teleskopski zbir razlomaka',
    prompt:'Izračunaj na najlakši način bez svođenja svih sabiraka na zajednički imenilac:<br>1/(1 · 2) + 1/(2 · 3) + 1/(3 · 4) + ... + 1/(9 · 10).',
    hint1:'Proveri jednakost 1/2 − 1/3 = 3/6 − 2/6 = 1/6 = 1/(2 · 3)!',
    hint2:'Zapiši svaki sabirak kao razliku dva razlomka 1/k − 1/(k + 1) i posmatraj kako se susedni članovi potiru!',
    steps:[
      'Primetimo ključnu osobinu: za svaki prirodan broj k važi 1/(k · (k + 1)) = 1/k − 1/(k + 1).',
      'Zamenimo svaki sabirak u zbiru: (1/1 − 1/2) + (1/2 − 1/3) + (1/3 − 1/4) + ... + (1/9 − 1/10).',
      'Svi srednji članovi (−1/2 + 1/2, −1/3 + 1/3, ..., −1/9 + 1/9) međusobno se potiru!',
      'Ostaju samo prvi i poslednji član: 1 − 1/10 = 10/10 − 1/10 = 9/10.'
    ],
    answer:'9/10.'
  },
  {
    id:'ol-11',area:'razlomci',rank:'opstinsko',
    title:'Jabuke u korpi (metoda rada unazad)',
    prompt:'Iz korpe je prvo uzeta polovina svih jabuka i još 1 jabuka. Zatim je od ostatka uzeta polovina i još 1 jabuka, posle čega su u korpi ostale 4 jabuke. Koliko je jabuka bilo u korpi na početku?',
    hint1:'Kreni od kraja (4 jabuke) i vraćaj svaku radnju unazad suprotnom operacijom!',
    hint2:'Pre nego što je uzeta „još 1 jabuka” bilo je 4 + 1 = 5 jabuka — to je bila druga polovina ostatka!',
    steps:[
      'Radimo unazad od kraja: ostale su 4 jabuke.',
      'Vratimo poslednju uzetu jabuku: 4 + 1 = 5 jabuka predstavlja polovinu prvog ostatka ⇒ prvi ostatak je bio 5 · 2 = 10 jabuka.',
      'Vratimo 1 jabuku iz prvog uzimanja: 10 + 1 = 11 jabuka predstavlja polovinu početnog broja ⇒ na početku je bilo 11 · 2 = 22 jabuke.',
      'Provera: od 22 uzmemo 11 + 1 = 12 (ostaje 10), pa od 10 uzmemo 5 + 1 = 6 (ostaju 4 jabuke — tačno!).'
    ],
    answer:'Na početku su bile 22 jabuke.'
  },
  {
    id:'ol-12',area:'razlomci',rank:'okruzno',
    title:'Jednačina sa složenim (spratnim) razlomkom',
    prompt:'Reši jednačinu u svesci:<br>1 + 1/(2 + 1/x) = 13/9.',
    hint1:'Prvo oduzmi 1 od obe strane da dobiješ vrednost razlomka 1/(2 + 1/x).',
    hint2:'Ako je 1/A = 4/9, onda je recipročna vrednost A jednaka 9/4 = 2 1/4!',
    steps:[
      'Oduzmemo 1 od desne strane: 1/(2 + 1/x) = 13/9 − 1 = 13/9 − 9/9 = 4/9.',
      'Pošto su razlomci jednaki, jednake su i njihove recipročne vrednosti: 2 + 1/x = 9/4.',
      'Pretvorimo 9/4 u mešoviti broj: 2 + 1/x = 2 1/4 ⇒ 1/x = 2 1/4 − 2 = 1/4.',
      'Odmah sledi x = 4. Provera: 2 + 1/4 = 9/4, recipročno je 4/9, a 1 + 4/9 = 13/9 (tačno!).'
    ],
    answer:'x = 4.'
  },
  {
    id:'ol-13',area:'geometrija',rank:'opstinsko',
    title:'Ugao između kazaljki sata u 3:20',
    prompt:'Koliki manji ugao zaklapaju mala (satna) i velika (minutna) kazaljka sata tačno u 3 sata i 20 minuta?',
    hint1:'Pazi na zamku: mala kazaljka u 3:20 NIJE tačno na broju 3 — pomerila se za jednu trećinu puta ka broju 4!',
    hint2:'Velika kazaljka prelazi 6° za 1 minut, a mala 30° za 1 sat (tj. 0,5° za 1 minut).',
    steps:[
      'Pun krug ima 360°, pa razmak između dva susedna broja na satu iznosi 360° : 12 = 30°.',
      'Velika (minutna) kazaljka je na 20. minutu (tačno na broju 4): njen ugao od broja 12 je 4 · 30° = 120°.',
      'Mala (satna) kazaljka za 3 sata pređe 3 · 30° = 90°, a za dodatnih 20 minuta (= 1/3 sata) još 30° : 3 = 10° ⇒ ukupno 90° + 10° = 100°.',
      'Manji ugao između kazaljki je razlika: 120° − 100° = 20°.'
    ],
    answer:'20°.'
  },
  {
    id:'ol-14',area:'geometrija',rank:'opstinsko',
    title:'Pravougaonik sastavljen od 4 kvadrata',
    prompt:'Pravougaonik je sastavljen od jednog većeg kvadrata stranice 12 cm i tri jednaka manja kvadrata poređana jedan ispod drugog uz desnu stranicu velikog kvadrata. Izračunaj obim i površinu celog pravougaonika.',
    hint1:'Tri mala kvadrata poređana uz stranicu od 12 cm imaju ukupan zbir tri svoje stranice jednak 12 cm!',
    hint2:'Stranica malog kvadrata je 12 : 3 = 4 cm, pa su stranice velikog pravougaonika 12 + 4 = 16 cm i 12 cm.',
    steps:[
      'Pošto tri jednaka mala kvadrata tačno pokrivaju stranicu velikog kvadrata od 12 cm, stranica jednog malog kvadrata je 12 : 3 = 4 cm.',
      'Dužina celog pravougaonika je a = 12 + 4 = 16 cm, a njegova širina je b = 12 cm.',
      'Obim pravougaonika: O = 2 · (16 + 12) = 2 · 28 = 56 cm.',
      'Površina pravougaonika: P = 16 · 12 = 192 cm² (provera zbirom kvadrata: 12 · 12 + 3 · 4 · 4 = 144 + 48 = 192 cm²).'
    ],
    answer:'Obim je 56 cm, a površina je 192 cm².'
  },
  {
    id:'ol-15',area:'geometrija',rank:'okruzno',
    title:'Paralelogram i simetrala ugla',
    prompt:'U paralelogramu ABCD simetrala ugla kod temena A seče stranicu CD u tački E, pri čemu je |DE| = 7 cm i |EC| = 4 cm. Izračunaj obim paralelograma ABCD.',
    hint1:'Stranicu CD znaš odmah: |CD| = |DE| + |EC|. Ostaje da otkriješ kakav je trougao ADE!',
    hint2:'Pošto su AB i CD paralelne, uglovi ∠BAE i ∠DEA su jednaki (naizmenični). Uporedi to sa simetralom ∠DAE = ∠BAE!',
    steps:[
      'Izračunamo dužinu stranice CD: |CD| = |DE| + |EC| = 7 + 4 = 11 cm, pa je i naspramna stranica |AB| = 11 cm.',
      'Pošto je AE simetrala ugla kod temena A, važi ∠DAE = ∠BAE.',
      'Pošto su prave AB i CD paralelne, a prava AE ih seče, uglovi ∠BAE i ∠DEA su jednaki ⇒ ∠DAE = ∠DEA.',
      'Trougao ADE ima dva jednaka ugla, pa je jednakokrak: |AD| = |DE| = 7 cm (pa i |BC| = 7 cm). Obim: O = 2 · (11 + 7) = 36 cm.'
    ],
    answer:'Obim paralelograma ABCD je 36 cm.'
  }
];

const TASKS=RAW_TASKS.map(t=>({
  id:t.id,area:t.area,rank:t.rank,
  title:pair(t.title),prompt:pair(t.prompt),
  hint1:pair(t.hint1),hint2:pair(t.hint2),
  steps:pairs(t.steps),answer:pair(t.answer)
}));

let activeArea='all',activeRank='all';
const openH1=new Set(),openH2=new Set(),openSol=new Set();

function sc(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(a,b){return sc()==='latn'?a:b}
function pick(p){return Array.isArray(p)?p[sc()==='latn'?0:1]:String(p||'')}
function fmt(str){return window.MatematikONLessonStudio?.formatMath?window.MatematikONLessonStudio.formatMath(str,false):String(str||'')}

function readDone(){try{const v=JSON.parse(localStorage.getItem(STORE_KEY));return v&&v.done?v:{done:{}}}catch(e){return{done:{}}}}
function writeDone(v){try{localStorage.setItem(STORE_KEY,JSON.stringify(v))}catch(e){}}

function render(){
  const root=document.getElementById('olymp-root');
  if(!root)return;
  const st=readDone();
  const doneCount=TASKS.filter(t=>st.done[t.id]).length;
  const pct=Math.round(doneCount/TASKS.length*100);
  const shown=TASKS.filter(t=>(activeArea==='all'||t.area===activeArea)&&(activeRank==='all'||t.rank===activeRank));

  document.title=tx('Takmičarski kutak — 5. razred — MatematikON','Такмичарски кутак — 5. разред — MatematikON');

  root.innerHTML=`
    <div class="olymp-print-head">
      <strong>MatematikON 5 — ${tx('Takmičarski kutak (Opštinsko i Okružno takmičenje)','Такмичарски кутак (Општинско и Окружно такмичење)')}</strong>
      <p>${tx('5. razred osnovne škole · Zadaci za dodatnu nastavu i rad u svesci','5. разред основне школе · Задаци за додатну наставу и рад у свесци')}</p>
    </div>

    <nav class="breadcrumbs" aria-label="${tx('Putanja stranice','Путања странице')}">
      <a href="/">${tx('Početna','Почетна')}</a><span>›</span><strong>${tx('Takmičarski kutak','Такмичарски кутак')}</strong>
    </nav>

    <section class="olymp-hero">
      <div class="olymp-hero-copy">
        <p class="eyebrow">${tx('ZA DAROVITE I DODATNU NASTAVU · 5. RAZRED','ЗА ДАРОВИТЕ И ДОДАТНУ НАСТАВУ · 5. РАЗРЕД')}</p>
        <h1>🏆 ${tx('Takmičarski kutak','Такмичарски кутак')}</h1>
        <p>${tx('15 pažljivo odabranih autorskih zadataka ranga Opštinskog i Okružnog takmičenja iz svih 5 oblasti — sa po 2 postupna nagoveštaja i detaljnim dokazom za svesku.','15 пажљиво одабраних ауторских задатака ранга Општинског и Окружног такмичења из свих 5 области — са по 2 поступна наговештаја и детаљним доказом за свеску.')}</p>
        <div class="olymp-hero-stats">
          <span>🏅 ${TASKS.filter(t=>t.rank==='opstinsko').length} ${tx('Opštinski nivo','Општински ниво')}</span>
          <span>🏆 ${TASKS.filter(t=>t.rank==='okruzno').length} ${tx('Okružni nivo','Окружни ниво')}</span>
          <span>💡 2 ${tx('postupna nagoveštaja po zadatku','поступна наговештаја по задатку')}</span>
        </div>
      </div>
      <div class="olymp-hero-actions">
        <div class="olymp-progress-box">
          <div class="olymp-progress-top">
            <span>${tx('Rešeno takmičarskih','Решено такмичарских')}</span>
            <strong>${doneCount}/${TASKS.length} (${pct}%)</strong>
          </div>
          <div class="olymp-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
        </div>
        <button type="button" class="olymp-print-btn" data-olymp-print>🖨️ ${tx('Odštampaj komplet za sekciju (PDF)','Одштампај комплет за секцију (PDF)')}</button>
      </div>
    </section>

    <section class="olymp-filters" aria-label="${tx('Filteri takmičarskih zadataka','Филтери такмичарских задатака')}">
      <div class="olymp-filter-group">
        <button type="button" class="olymp-chip ${activeArea==='all'?'active':''}" data-ol-area="all">${tx('Sve oblasti','Све области')} (15)</button>
        ${Object.entries(AREA_LABELS).map(([k,lbl])=>`<button type="button" class="olymp-chip ${activeArea===k?'active':''}" data-ol-area="${k}">${pick(lbl)} (3)</button>`).join('')}
      </div>
      <div class="olymp-filter-group">
        <button type="button" class="olymp-chip ${activeRank==='all'?'active':''}" data-ol-rank="all">${tx('Svi rangovi','Сви рангови')}</button>
        <button type="button" class="olymp-chip ${activeRank==='opstinsko'?'active':''}" data-ol-rank="opstinsko">🏅 ${tx('Opštinski','Општински')}</button>
        <button type="button" class="olymp-chip ${activeRank==='okruzno'?'active':''}" data-ol-rank="okruzno">🏆 ${tx('Okružni','Окружни')}</button>
      </div>
    </section>

    <div class="olymp-list">
      ${shown.map((t,i)=>{
        const isDone=Boolean(st.done[t.id]);
        const h1=openH1.has(t.id),h2=openH2.has(t.id),sol=openSol.has(t.id);
        return `
          <article class="olymp-card rank-${t.rank} ${isDone?'is-done':''}">
            <div class="olymp-card-top">
              <div class="olymp-card-meta">
                <span class="olymp-num">#${String(TASKS.indexOf(t)+1).padStart(2,'0')}</span>
                <span class="olymp-rank-pill ${t.rank}">${t.rank==='okruzno'?'🏆 '+tx('Okružni nivo','Окружни ниво'):'🏅 '+tx('Opštinski nivo','Општински ниво')}</span>
                <span class="olymp-area-pill">${pick(AREA_LABELS[t.area])}</span>
              </div>
              <label class="olymp-done-lbl">
                <input type="checkbox" data-ol-done="${t.id}" ${isDone?'checked':''}>
                <span>${isDone?tx('Rešeno ✓','Решено ✓'):tx('Označi kao rešeno','Означи као решено')}</span>
              </label>
            </div>
            <h2>${pick(t.title)}</h2>
            <p class="olymp-prompt">${fmt(pick(t.prompt))}</p>
            <div class="olymp-actions">
              <button type="button" class="olymp-btn" data-ol-h1="${t.id}" aria-expanded="${h1}">💡 ${tx('Nagoveštaj 1 (ideja)','Наговештај 1 (идеја)')}</button>
              <button type="button" class="olymp-btn" data-ol-h2="${t.id}" aria-expanded="${h2}">🔑 ${tx('Nagoveštaj 2 (ključni korak)','Наговештај 2 (кључни корак)')}</button>
              <button type="button" class="olymp-btn sol" data-ol-sol="${t.id}" aria-expanded="${sol}">${sol?tx('✕ Sakrij rešenje','✕ Сакриј решење'):tx('✓ Prikaži kompletan dokaz i rešenje','✓ Прикажи комплетан доказ и решење')}</button>
            </div>
            <div class="olymp-panel hint" ${h1?'':'hidden'}><b>💡 ${tx('Ideja','Идеја')}:</b> ${fmt(pick(t.hint1))}</div>
            <div class="olymp-panel hint" ${h2?'':'hidden'}><b>🔑 ${tx('Ključni korak','Кључни корак')}:</b> ${fmt(pick(t.hint2))}</div>
            <div class="olymp-panel sol" ${sol?'':'hidden'}>
              <strong>✍️ ${tx('Kompletan postupak u svesci:','Комплетан поступак у свесци:')}</strong>
              <ol>${t.steps.map(s=>`<li>${fmt(pick(s))}</li>`).join('')}</ol>
              <p class="olymp-ans"><b>${tx('Tačan odgovor','Тачан одговор')}:</b> ${fmt(pick(t.answer))}</p>
            </div>
          </article>
        `;
      }).join('')}
    </div>
  `;

  root.querySelector('[data-olymp-print]')?.addEventListener('click',()=>window.print());
  root.querySelectorAll('[data-ol-area]').forEach(b=>b.addEventListener('click',()=>{activeArea=b.dataset.olArea;render()}));
  root.querySelectorAll('[data-ol-rank]').forEach(b=>b.addEventListener('click',()=>{activeRank=b.dataset.olRank;render()}));
  root.querySelectorAll('[data-ol-done]').forEach(cb=>cb.addEventListener('change',()=>{
    const s=readDone();
    if(cb.checked)s.done[cb.dataset.olDone]=new Date().toISOString();
    else delete s.done[cb.dataset.olDone];
    writeDone(s);
    render();
  }));
  const toggleSet=(set,id)=>{if(set.has(id))set.delete(id);else set.add(id);render()};
  root.querySelectorAll('[data-ol-h1]').forEach(b=>b.addEventListener('click',()=>toggleSet(openH1,b.dataset.olH1)));
  root.querySelectorAll('[data-ol-h2]').forEach(b=>b.addEventListener('click',()=>toggleSet(openH2,b.dataset.olH2)));
  root.querySelectorAll('[data-ol-sol]').forEach(b=>b.addEventListener('click',()=>toggleSet(openSol,b.dataset.olSol)));
}

window.renderRouteText=render;
if(document.getElementById('olymp-root'))render();
window.MatematikONOlympiad={TASKS,render,STORE_KEY};
})();
