(function(){
const areas=window.MatematikONPracticeAreas;
if(!areas)return;
const L=(latn,cyrl)=>[latn,cyrl];
const choice=(value,latn,cyrl)=>({value,label:L(latn,cyrl)});
const numeric=(id,level,topic,variants,make)=>({id,level,topic,kind:'number',variants,make});
const select=(id,level,topic,variants,make)=>({id,level,topic,kind:'choice',variants,make});
const dec=n=>String(Number(n.toFixed(4))).replace('.',',');
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a};
const lcm=(a,b)=>a/gcd(a,b)*b;

function push(areaId,list){
  const cfg=areas[areaId];
  if(!cfg||!Array.isArray(cfg.templates))return;
  const existing=new Set(cfg.templates.map(t=>t.id));
  list.forEach(t=>{if(!existing.has(t.id))cfg.templates.push(t)});
}

/* ==================== GEOMETRIJA (11 slotova) ==================== */
push('geometrija',[
  numeric('lv-geom-ogp-adv','advanced','osnovni-geometrijski-pojmovi',[4,5,6,7],n=>({
    prompt:L(`Na jednoj pravoj označeno je <b>${n}</b> različitih tačaka. Koliko različitih duži one određuju?`,`На једној правој означено је <b>${n}</b> различитих тачака. Колико различитих дужи оне одређују?`),
    answer:n*(n-1)/2,
    hint:L('Svaki par različitih tačaka određuje tačno jednu duž: n · (n − 1) : 2.','Сваки пар различитих тачака одређује тачно једну дуж: n · (n − 1) : 2.'),
    steps:[
      L(`Iz svake od ${n} tačaka možemo izabrati drugu od preostalih ${n-1} tačaka, ali je svaka duž brojena dva puta.`,`Из сваке од ${n} тачака можемо изабрати другу од преосталих ${n-1} тачака, али је свака дуж бројена два пута.`),
      L(`Ukupno duži: ${n} · ${n-1} : 2 = ${n*(n-1)/2}.`,`Укупно дужи: ${n} · ${n-1} : 2 = ${n*(n-1)/2}.`)
    ]
  })),
  select('lv-geom-polozaj-med','medium','polozaj-pravih',[
    ['a ∥ b i b ∥ c','parallel','Paralelne su (a ∥ c)','Паралелне су (a ∥ c)'],
    ['a ⊥ c i b ⊥ c (različite prave u istoj ravni)','parallel','Paralelne su (a ∥ b)','Паралелне су (a ∥ b)'],
    ['a ∥ b i c ⊥ a','perpendicular','Normalne su (c ⊥ b)','Нормалне су (c ⊥ b)'],
    ['a i b se seku pod uglom od 90°','perpendicular','Normalne su (a ⊥ b)','Нормалне су (a ⊥ b)']
  ],v=>({
    prompt:L(`U istoj ravni važi: <b>${v[0]}</b>. Kakav je odnos traženih pravih?`,`У истој равни важи: <b>${v[0]}</b>. Какав је однос тражених правих?`),
    answer:v[1],
    choices:[
      choice('parallel','Paralelne su','Паралелне су'),
      choice('perpendicular','Normalne su','Нормалне су'),
      choice('skew','Mimoilazne su','Мимоилазне су')
    ],
    hint:L('Priseti se tranzitivnosti paralelnosti i pravila: dve prave normalne na treću u istoj ravni su paralelne.','Присети се транзитивности паралелности и правила: две праве нормалне на трећу у истој равни су паралелне.'),
    steps:[L(`Na osnovu datog uslova važi zaključak: ${v[2]}.`,`На основу датог услова важи закључак: ${v[3]}.`)]
  })),
  select('lv-geom-ugao-med','medium','ugao-vrste-uglova',[
    [40,55,'obtuse'],[35,55,'right'],[28,44,'acute'],[110,70,'straight']
  ],v=>{
    const s=v[0]+v[1];
    const name={acute:L('oštar','оштар'),right:L('prav','прав'),obtuse:L('tup','туп'),straight:L('opružen','опружен')}[v[2]];
    return{
      prompt:L(`Zbir dva ugla je <b>${v[0]}° + ${v[1]}°</b>. Kakve je vrste dobijeni ugao?`,`Збир два угла је <b>${v[0]}° + ${v[1]}°</b>. Какве је врсте добијени угао?`),
      answer:v[2],
      choices:[choice('acute','oštar','оштар'),choice('right','prav','прав'),choice('obtuse','tup','туп'),choice('straight','opružen','опружен')],
      hint:L('Prvo saberi mere uglova, pa zbir uporedi sa 90° i 180°.','Прво сабери мере углова, па збир упореди са 90° и 180°.'),
      steps:[
        L(`${v[0]}° + ${v[1]}° = ${s}°.`,`${v[0]}° + ${v[1]}° = ${s}°.`),
        L(`Pošto je mera ${s}°, dobijeni ugao je ${name[0]}.`,`Пошто је мера ${s}°, добијени угао је ${name[1]}.`)
      ]
    };
  }),
  numeric('lv-geom-ugao-adv','advanced','ugao-vrste-uglova',[
    [32,2],[25,3],[44,2],[18,4]
  ],v=>{
    const big=v[0]*v[1];
    return{
      prompt:L(`Ugao α ima <b>${v[0]}°</b>, a ugao β je <b>${v[1]} puta</b> veći od α. Za koliko stepeni je ugao β manji od opruženog ugla (180°)?`,`Угао α има <b>${v[0]}°</b>, а угао β је <b>${v[1]} пута</b> већи од α. За колико степени је угао β мањи од опруженог угла (180°)?`),
      answer:180-big,
      unit:'°',
      hint:L('Prvo izračunaj β, a zatim ga oduzmi od 180°.','Прво израчунај β, а затим га одузми од 180°.'),
      steps:[
        L(`β = ${v[1]} · ${v[0]}° = ${big}°.`,`β = ${v[1]} · ${v[0]}° = ${big}°.`),
        L(`180° − ${big}° = ${180-big}°.`,`180° − ${big}° = ${180-big}°.`)]
    };
  }),
  numeric('lv-geom-merenje-bas','basic','merenje-crtanje-uglova',[
    [2,120],[3,180],[4,240],[5,300]
  ],v=>({
    prompt:L(`Koliko lučnih minuta ima ugao od <b>${v[0]}°</b>?`,`Колико лучних минута има угао од <b>${v[0]}°</b>?`),
    answer:v[1],
    unit:"'",
    hint:L('Jedan stepen ima tačno 60 minuta (1° = 60′).','Један степен има тачно 60 минута (1° = 60′).'),
    steps:[L(`${v[0]}° = ${v[0]} · 60′ = ${v[1]}′.`,`${v[0]}° = ${v[0]} · 60′ = ${v[1]}′.`)]
  })),
  numeric('lv-geom-merenje-adv','advanced','merenje-crtanje-uglova',[
    [25,40,14,20],[38,45,21,15],[52,30,17,30],[46,50,13,10]
  ],v=>{
    const totalDeg=v[0]+v[2]+(v[1]+v[3])/60;
    return{
      prompt:L(`Saberi uglove <b>${v[0]}° ${v[1]}′</b> i <b>${v[2]}° ${v[3]}′</b>. Koliko stepeni iznosi njihov zbir?`,`Сабери углове <b>${v[0]}° ${v[1]}′</b> и <b>${v[2]}° ${v[3]}′</b>. Колико степени износи њихов збир?`),
      answer:totalDeg,
      unit:'°',
      hint:L('Saberi posebno stepene i posebno minute, pa 60′ pretvori u 1°.','Сабери посебно степене и посебно минуте, па 60′ претвори у 1°.'),
      steps:[
        L(`Stepeni: ${v[0]}° + ${v[2]}° = ${v[0]+v[2]}°. Minuti: ${v[1]}′ + ${v[3]}′ = 60′ = 1°.`,`Степени: ${v[0]}° + ${v[2]}° = ${v[0]+v[2]}°. Минути: ${v[1]}′ + ${v[3]}′ = 60′ = 1°.`),
        L(`Ukupno: ${v[0]+v[2]}° + 1° = ${totalDeg}°.`,`Укупно: ${v[0]+v[2]}° + 1° = ${totalDeg}°.`)]
    };
  }),
  numeric('lv-geom-racunanje-bas','basic','racunanje-uglovima',[
    [30,45],[25,60],[50,35],[42,48]
  ],v=>({
    prompt:L(`Izračunaj zbir uglova <b>${v[0]}° + ${v[1]}°</b>.`,`Израчунај збир углова <b>${v[0]}° + ${v[1]}°</b>.`),
    answer:v[0]+v[1],
    unit:'°',
    hint:L('Saberi brojne mere uglova izražene u stepenima.','Сабери бројне мере углова изражене у степенима.'),
    steps:[L(`${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`,`${v[0]}° + ${v[1]}° = ${v[0]+v[1]}°.`)]
  })),
  select('lv-geom-prkruz-bas','basic','polozaj-prave-i-kruznice',[
    ['nema zajedničkih tačaka sa kružnicom','нема заједничких тачака са кружницом','exterior'],
    ['ima tačno jednu zajedničku tačku sa kružnicom','има тачно једну заједничку тачку са кружницом','tangent'],
    ['ima tačno dve zajedničke tačke sa kružnicom','има тачно две заједничке тачке са кружницом','secant'],
    ['dodiruje kružnicu u jednoj tački','додирује кружницу у једној тачки','tangent']
  ],v=>({
    prompt:L(`Kako se naziva prava koja <b>${v[0]}</b>?`,`Како се назива права која <b>${v[1]}</b>?`),
    answer:v[2],
    choices:[
      choice('exterior','spoljašnja prava','спољашња права'),
      choice('tangent','tangenta','тангента'),
      choice('secant','sečica','сечица')
    ],
    hint:L('Prava bez preseka je spoljašnja, sa jednom tačkom je tangenta, a sa dve tačke sečica.','Права без пресека је спољашња, са једном тачком је тангента, а са две тачке сечица.'),
    steps:[L(`Prava koja ${v[0]} naziva se ${v[2]==='exterior'?'spoljašnja prava':v[2]==='tangent'?'tangenta':'sečica'}.`,`Права која ${v[1]} назива се ${v[2]==='exterior'?'спољашња права':v[2]==='tangent'?'тангента':'сечица'}.`)]
  })),
  numeric('lv-geom-osna-med','medium','osna-simetrija',[
    [6,4],[8,5],[10,7],[12,9]
  ],v=>({
    prompt:L(`Duž <span class="segment-symbol">AB</span> ima dužinu <b>${v[0]} cm</b>. Kolika je dužina njene osnosimetrične slike <span class="segment-symbol">A′B′</span>?`,`Дуж <span class="segment-symbol">AB</span> има дужину <b>${v[0]} cm</b>. Колика је дужина њене осносиметричне слике <span class="segment-symbol">A′B′</span>?`),
    answer:v[0],
    unit:'cm',
    hint:L('Osna simetrija čuva dužine duži — slika je podudarna originalu.','Осна симетрија чува дужине дужи — слика је подударна оригиналу.'),
    steps:[L(`Pošto osna simetrija čuva rastojanja, važi |A′B′| = |AB| = ${v[0]} cm.`,`Пошто осна симетрија чува растојања, важи |A′B′| = |AB| = ${v[0]} cm.`)]
  })),
  numeric('lv-geom-simduz-med','medium','simetrala-duzi',[5,7,9,11],d=>({
    prompt:L(`Tačka P pripada simetrali duži <span class="segment-symbol">AB</span>. Ako je rastojanje <b>|PA| = ${d} cm</b>, kolika je dužina <b>|PB|</b>?`,`Тачка P припада симетрали дужи <span class="segment-symbol">AB</span>. Ако је растојање <b>|PA| = ${d} cm</b>, колика је дужина <b>|PB|</b>?`),
    answer:d,
    unit:'cm',
    hint:L('Svaka tačka na simetrali duži podjednako je udaljena od njenih krajeva A i B.','Свака тачка на симетрали дужи подједнако је удаљена од њених крајева A и B.'),
    steps:[L(`Kako P pripada simetrali duži AB, važi |PB| = |PA| = ${d} cm.`,`Како P припада симетрали дужи AB, важи |PB| = |PA| = ${d} cm.`)]
  })),
  numeric('lv-geom-simugao-bas','basic','simetrala-ugla',[20,30,35,45],half=>({
    prompt:L(`Simetrala ugla α deli taj ugao na dva ugla od po <b>${half}°</b>. Koliki je ceo ugao α?`,`Симетрала угла α дели тај угао на два угла од по <b>${half}°</b>. Колики је цео угао α?`),
    answer:2*half,
    unit:'°',
    hint:L('Ceo ugao jednak je zbiru dva jednaka dela na koja ga deli simetrala.','Цео угао једнак је збиру два једнака дела на која га дели симетрала.'),
    steps:[L(`α = 2 · ${half}° = ${2*half}°.`,`α = 2 · ${half}° = ${2*half}°.`)]
  }))
]);

/* ==================== DELJIVOST (9 slotova) ==================== */
push('deljivost',[
  numeric('lv-delj-skupovi-adv','advanced','skupovi-ds',[
    [12,18],[16,24],[18,30],[20,30]
  ],v=>{
    const g=gcd(v[0],v[1]);
    let cnt=0;for(let i=1;i<=g;i++)if(g%i===0)cnt++;
    return{
      prompt:L(`Koliko elemenata ima presek skupova delilaca <b>D(${v[0]}) ∩ D(${v[1]})</b>?`,`Колико елемената има пресек скупова делилаца <b>D(${v[0]}) ∩ D(${v[1]})</b>?`),
      answer:cnt,
      hint:L('Zajednički delioci brojeva a i b su svi delioci njihovog NZD(a, b).','Заједнички делиоци бројева a и b су сви делиоци њиховог НЗД(a, b).'),
      steps:[
        L(`NZD(${v[0]}, ${v[1]}) = ${g}.`,`НЗД(${v[0]}, ${v[1]}) = ${g}.`),
        L(`Broj delilaca broja ${g} iznosi ${cnt}.`,`Број делилаца броја ${g} износи ${cnt}.`)
      ]
    };
  }),
  numeric('lv-delj-prosti-med','medium','prosti',[
    [10,20,4],[20,30,2],[30,40,2],[1,15,6]
  ],v=>({
    prompt:L(`Koliko ima prostih brojeva između <b>${v[0]}</b> i <b>${v[1]}</b>?`,`Колико има простих бројева између <b>${v[0]}</b> и <b>${v[1]}</b>?`),
    answer:v[2],
    hint:L('Ispiši brojeve u tom intervalu i proveri koji imaju tačno dva delioca: 1 i samog sebe.','Испиши бројеве у том интервалу и провери који имају тачно два делиоца: 1 и самог себе.'),
    steps:[L(`U intervalu između ${v[0]} i ${v[1]} ima tačno ${v[2]} prosta broja.`,`У интервалу између ${v[0]} и ${v[1]} има тачно ${v[2]} проста броја.`)]
  })),
  numeric('lv-delj-sito-med','medium','sito',[
    [5,25],[7,49],[3,9],[2,4]
  ],v=>({
    prompt:L(`U Eratostenovom situ za prost broj <b>${v[0]}</b>, koji je prvi složeni broj koji se precrtava kao njegov sadržalac (a da već nije precrtan manjim prostim brojevima)?`,`У Ератостеновом ситу за прост број <b>${v[0]}</b>, који је први сложени број који се прецртава као његов садржалац (а да већ није прецртан мањим простим бројевима)?`),
    answer:v[1],
    hint:L('Manji sadržaoci su već precrtani ranije, pa se kreće od p · p.','Мањи садржаоци су већ прецртани раније, па се креће од p · p.'),
    steps:[L(`Za prost broj ${v[0]} prvi neprecrtani sadržalac je ${v[0]} · ${v[0]} = ${v[1]}.`,`За прост број ${v[0]} први непрецртани садржалац је ${v[0]} · ${v[0]} = ${v[1]}.`)]
  })),
  select('lv-delj-cinioci-bas','basic','cinioci',[
    [12,'2·2·3','2·6','3·4'],
    [18,'2·3·3','2·9','3·6'],
    [20,'2·2·5','4·5','2·10'],
    [28,'2·2·7','4·7','2·14']
  ],v=>({
    prompt:L(`Koji zapis predstavlja rastavljanje broja <b>${v[0]}</b> na proste činioce?`,`Који запис представља растављање броја <b>${v[0]}</b> на просте чиниоце?`),
    answer:v[1],
    choices:[
      choice(v[1],v[1],v[1]),
      choice(v[2],v[2],v[2]),
      choice(v[3],v[3],v[3])
    ],
    hint:L('Svi činioci u proizvodu moraju biti prosti brojevi.','Сви чиниоци у производу морају бити прости бројеви.'),
    steps:[L(`Samo zapis ${v[1]} sadrži isključivo proste brojeve čiji je proizvod ${v[0]}.`,`Само запис ${v[1]} садржи искључиво просте бројеве чији је производ ${v[0]}.`)]
  })),
  numeric('lv-delj-cinioci-adv','advanced','cinioci',[
    [72,5],[96,6],[108,5],[120,5]
  ],v=>({
    prompt:L(`Kada broj <b>${v[0]}</b> rastaviš na proste činioce (računajući i ponavljanja, npr. 12 = 2 · 2 · 3 ima 3 činioca), koliko ukupno prostih činilaca dobijaš?`,`Када број <b>${v[0]}</b> раставиш на просте чиниоце (рачунајући и понављања, нпр. 12 = 2 · 2 · 3 има 3 чиниоца), колико укупно простих чинилаца добијаш?`),
    answer:v[1],
    hint:L('Deli broj redom prostim brojevima 2, 3, 5... dok ne dobiješ 1 i prebroj sve delioce.','Дели број редом простим бројевима 2, 3, 5... док не добијеш 1 и преброј све делиоце.'),
    steps:[L(`Rastavljanjem broja ${v[0]} na proste činioce dobija se ukupno ${v[1]} prostih činilaca.`,`Растављањем броја ${v[0]} на просте чиниоце добија се укупно ${v[1]} простих чинилаца.`)]
  })),
  numeric('lv-delj-nzd-bas','basic','nzd',[
    [8,12],[10,15],[12,18],[14,21]
  ],v=>({
    prompt:L(`Odredi <b>NZD(${v[0]}, ${v[1]})</b>.`,`Одреди <b>НЗД(${v[0]}, ${v[1]})</b>.`),
    answer:gcd(v[0],v[1]),
    hint:L('Pronađi najveći prirodan broj koji deli i prvi i drugi broj bez ostatka.','Пронађи највећи природан број који дели и први и други број без остатка.'),
    steps:[L(`Najveći zajednički delilac brojeva ${v[0]} i ${v[1]} je ${gcd(v[0],v[1])}.`,`Највећи заједнички делилац бројева ${v[0]} и ${v[1]} је ${gcd(v[0],v[1])}.`)]
  })),
  numeric('lv-delj-nzs-bas','basic','nzs',[
    [4,6],[6,9],[4,10],[6,8]
  ],v=>({
    prompt:L(`Odredi <b>NZS(${v[0]}, ${v[1]})</b>.`,`Одреди <b>НЗС(${v[0]}, ${v[1]})</b>.`),
    answer:lcm(v[0],v[1]),
    hint:L('Ispiši nekoliko prvih sadržalaca oba broja i pronađi najmanji zajednički.','Испиши неколико првих садржалаца оба броја и пронађи најмањи заједнички.'),
    steps:[L(`Najmanji zajednički sadržalac brojeva ${v[0]} i ${v[1]} je ${lcm(v[0],v[1])}.`,`Најмањи заједнички садржалац бројева ${v[0]} и ${v[1]} је ${lcm(v[0],v[1])}.`)]
  })),
  numeric('lv-delj-euklid-bas','basic','euklid',[
    [28,12,4],[34,10,4],[45,18,9],[50,14,8]
  ],v=>({
    prompt:L(`U prvom koraku Euklidovog algoritma za brojeve <b>${v[0]}</b> i <b>${v[1]}</b> delimo ${v[0]} sa ${v[1]}. Koliki je ostatak?`,`У првом кораку Еуклидовог алгоритма за бројеве <b>${v[0]}</b> и <b>${v[1]}</b> делимо ${v[0]} са ${v[1]}. Колики је остатак?`),
    answer:v[2],
    hint:L('Izračunaj ostatak pri deljenju većeg broja manjim.','Израчунај остатак при дељењу већег броја мањим.'),
    steps:[L(`${v[0]} = ${Math.floor(v[0]/v[1])} · ${v[1]} + ${v[2]}, pa je ostatak ${v[2]}.`,`${v[0]} = ${Math.floor(v[0]/v[1])} · ${v[1]} + ${v[2]}, па је остатак ${v[2]}.`)]
  })),
  numeric('lv-delj-euklid-med','medium','euklid',[
    [48,18],[56,21],[64,24],[84,36]
  ],v=>({
    prompt:L(`Primenom Euklidovog algoritma odredi <b>NZD(${v[0]}, ${v[1]})</b>.`,`Применом Еуклидовог алгоритма одреди <b>НЗД(${v[0]}, ${v[1]})</b>.`),
    answer:gcd(v[0],v[1]),
    hint:L('Ponavljaj deljenje prethodnog delioca dobijenim ostatkom dok ostatak ne bude 0. Poslednji nenulti ostatak je NZD.','Понављај дељење претходног делиоца добијеним остатком док остатак не буде 0. Последњи ненулти остатак је НЗД.'),
    steps:[L(`Poslednji nenulti ostatak u Euklidovom postupku daje NZD(${v[0]}, ${v[1]}) = ${gcd(v[0],v[1])}.`,`Последњи ненулти остатак у Еуклидовом поступку даје НЗД(${v[0]}, ${v[1]}) = ${gcd(v[0],v[1])}.`)]
  }))
]);

/* ==================== SKUPOVI (4 slota) ==================== */
push('skupovi',[
  numeric('lv-skup-osn-adv','advanced','skupovi',[
    ['A = {x ∈ N | 5 ≤ x < 12}',7],
    ['A = {x ∈ N | 3 < x ≤ 10}',7],
    ['A = {x ∈ N | x je paran i 2 ≤ x ≤ 12}',6],
    ['A = {x ∈ N | x je delilac broja 18}',6]
  ],v=>({
    prompt:L(`Koliko elemenata ima skup <b>${v[0]}</b>?`,`Колико елемената има скуп <b>${v[0]}</b>?`),
    answer:v[1],
    hint:L('Pažljivo obrati pažnju na znakove < i ≤ i ispiši sve elemente skupa.','Пажљиво обрати пажњу на знакове < и ≤ и испиши све елементе скупа.'),
    steps:[L(`Ispisivanjem svih elemenata koji ispunjavaju uslov dobija se tačno ${v[1]} elemenata.`,`Исписивањем свих елемената који испуњавају услов добија се тачно ${v[1]} елемената.`)]
  })),
  select('lv-skup-podskup-med','medium','podskup',[
    ['{2, 4} ⊂ {1, 2, 3, 4, 5}','true'],
    ['{1, 6} ⊂ {1, 2, 3, 4, 5}','false'],
    ['∅ ⊂ {3, 7, 9}','true'],
    ['{3, 4, 5} ⊂ {3, 4}','false']
  ],v=>({
    prompt:L(`Da li je tačan zapis <b>${v[0]}</b>?`,`Да ли је тачан запис <b>${v[0]}</b>?`),
    answer:v[1],
    choices:[choice('true','Tačno','Тачно'),choice('false','Netačno','Нетачно')],
    hint:L('Skup A je podskup skupa B ako svaki element skupa A pripada i skupu B. Prazan skup je podskup svakog skupa.','Скуп A је подскуп скупа B ако сваки елемент скупа A припада и скупу B. Празан скуп је подскуп сваког скупа.'),
    steps:[L(v[1]==='true'?`Zapis ${v[0]} je tačan.`:`Zapis ${v[0]} nije tačan jer prvi skup sadrži element koji nije u drugom.`,v[1]==='true'?`Запис ${v[0]} је тачан.`:`Запис ${v[0]} није тачан јер први скуп садржи елемент који није у другом.`)]
  })),
  numeric('lv-skup-razlika-adv','advanced','razlika-skupova',[
    [12,9,4],[15,11,5],[18,14,6],[20,13,7]
  ],v=>{
    const symDiff=(v[0]-v[2])+(v[1]-v[2]);
    return{
      prompt:L(`Skup A ima <b>${v[0]}</b> elemenata, skup B ima <b>${v[1]}</b> elemenata, a njihov presek A ∩ B ima <b>${v[2]}</b> elemenata. Koliko ukupno elemenata imaju <b>(A \\ B) ∪ (B \\ A)</b>?`,`Скуп A има <b>${v[0]}</b> елемената, скуп B има <b>${v[1]}</b> елемената, а њихов пресек A ∩ B има <b>${v[2]}</b> елемената. Колико укупно елемената имају <b>(A \\ B) ∪ (B \\ A)</b>?`),
      answer:symDiff,
      hint:L('Odredi posebno broj elemenata u A \\ B i u B \\ A, pa ih saberi.','Одреди посебно број елемената у A \\ B и у B \\ A, па их сабери.'),
      steps:[
        L(`|A \\ B| = ${v[0]} − ${v[2]} = ${v[0]-v[2]}; |B \\ A| = ${v[1]} − ${v[2]} = ${v[1]-v[2]}.`,`|A \\ B| = ${v[0]} − ${v[2]} = ${v[0]-v[2]}; |B \\ A| = ${v[1]} − ${v[2]} = ${v[1]-v[2]}.`),
        L(`Ukupno: ${v[0]-v[2]} + ${v[1]-v[2]} = ${symDiff}.`,`Укупно: ${v[0]-v[2]} + ${v[1]-v[2]} = ${symDiff}.`)
      ]
    };
  }),
  numeric('lv-skup-primena-bas','basic','primena-skupova',[
    [10,8,3],[12,9,4],[14,10,5],[11,7,2]
  ],v=>({
    prompt:L(`U odeljenju <b>${v[0]}</b> učenika trenira fudbal, <b>${v[1]}</b> košarku, a <b>${v[2]}</b> trenira oba sporta. Koliko učenika trenira bar jedan od ova dva sporta?`,`У одељењу <b>${v[0]}</b> ученика тренира фудбал, <b>${v[1]}</b> кошарку, а <b>${v[2]}</b> тренира оба спорта. Колико ученика тренира бар један од ова два спорта?`),
    answer:v[0]+v[1]-v[2],
    hint:L('Saberi oba skupa i oduzmi presek da učenike koji treniraju oba sporta ne bi brojao dvaput.','Сабери оба скупа и одузми пресек да ученике који тренирају оба спорта не би бројао двапут.'),
    steps:[L(`${v[0]} + ${v[1]} − ${v[2]} = ${v[0]+v[1]-v[2]}.`,`${v[0]} + ${v[1]} − ${v[2]} = ${v[0]+v[1]-v[2]}.`)]
  }))
]);

/* ==================== RAZLOMCI I DECIMALNI BROJEVI (21 slot) ==================== */
push('razlomci',[
  numeric('lv-raz-vrste-med','medium','vrste-razlomaka',[
    [2,3,5],[3,1,4],[4,2,5],[1,5,6]
  ],v=>({
    prompt:L(`Pretvori mešoviti broj <b>${v[0]} ${v[1]}/${v[2]}</b> u nepravi razlomak. Koliki je njegov brojilac?`,`Претвори мешовити број <b>${v[0]} ${v[1]}/${v[2]}</b> у неправи разломак. Колики је његов бројилац?`),
    answer:v[0]*v[2]+v[1],
    hint:L('Pomnoži ceo deo sa imeniocem i dodaj brojilac.','Помножи цео део са имениоцем и додај бројилац.'),
    steps:[L(`Brojilac = ${v[0]} · ${v[2]} + ${v[1]} = ${v[0]*v[2]+v[1]} (dobija se ${v[0]*v[2]+v[1]}/${v[2]}).`,`Бројилац = ${v[0]} · ${v[2]} + ${v[1]} = ${v[0]*v[2]+v[1]} (добија се ${v[0]*v[2]+v[1]}/${v[2]}).`)]
  })),
  numeric('lv-raz-vrste-adv','advanced','vrste-razlomaka',[
    [23,4,5],[31,6,5],[29,7,4],[41,8,5]
  ],v=>({
    prompt:L(`Zapiši nepravi razlomak <b>${v[0]}/${v[1]}</b> kao mešoviti broj. Koliki je njegov ceo deo?`,`Запиши неправи разломак <b>${v[0]}/${v[1]}</b> као мешовити број. Колики је његов цео део?`),
    answer:v[2],
    hint:L('Podeli brojilac imeniocem sa ostatkom — količnik je ceo deo mešovitog broja.','Подели бројилац имениоцем са остатком — количник је цео део мешовитог броја.'),
    steps:[L(`${v[0]} : ${v[1]} = ${v[2]} i ostatak ${v[0]%v[1]}, pa je ceo deo ${v[2]}.`,`${v[0]} : ${v[1]} = ${v[2]} и остатак ${v[0]%v[1]}, па је цео део ${v[2]}.`)]
  })),
  numeric('lv-raz-proskr-med','medium','prosirivanje-skracivanje',[
    [3,4,16,12],[2,5,25,10],[5,6,18,15],[4,7,21,12]
  ],v=>({
    prompt:L(`Proširi razlomak <b>${v[0]}/${v[1]}</b> tako da dobije imenilac <b>${v[2]}</b>. Koliki je novi brojilac?`,`Прошири разломак <b>${v[0]}/${v[1]}</b> тако да добије именилац <b>${v[2]}</b>. Колики је нови бројилац?`),
    answer:v[3],
    hint:L('Odredi kojim brojem je pomnožen imenilac, pa istim brojem pomnoži i brojilac.','Одреди којим бројем је помножен именилац, па истим бројем помножи и бројилац.'),
    steps:[
      L(`Proširujemo sa ${v[2]} : ${v[1]} = ${v[2]/v[1]}.`,`Проширујемо са ${v[2]} : ${v[1]} = ${v[2]/v[1]}.`),
      L(`Novi brojilac je ${v[0]} · ${v[2]/v[1]} = ${v[3]}.`,`Нови бројилац је ${v[0]} · ${v[2]/v[1]} = ${v[3]}.`)
    ]
  })),
  numeric('lv-raz-proskr-adv','advanced','prosirivanje-skracivanje',[
    [24,36,2],[18,45,2],[28,42,2],[30,48,5]
  ],v=>({
    prompt:L(`Skrati razlomak <b>${v[0]}/${v[1]}</b> do neskrativog oblika. Koliki je brojilac neskrativog razlomka?`,`Скрати разломак <b>${v[0]}/${v[1]}</b> до нескративог облика. Колики је бројилац нескративог разломка?`),
    answer:v[2],
    hint:L('Podeli i brojilac i imenilac njihovim najvećim zajedničkim deliocem (NZD).','Подели и бројилац и именилац њиховим највећим заједничким делиоцем (НЗД).'),
    steps:[
      L(`NZD(${v[0]}, ${v[1]}) = ${gcd(v[0],v[1])}.`,`НЗД(${v[0]}, ${v[1]}) = ${gcd(v[0],v[1])}.`),
      L(`${v[0]}/${v[1]} = ${v[2]}/${v[1]/gcd(v[0],v[1])}, pa je brojilac ${v[2]}.`,`${v[0]}/${v[1]} = ${v[2]}/${v[1]/gcd(v[0],v[1])}, па је бројилац ${v[2]}.`)
    ]
  })),
  select('lv-raz-upor-med','medium','uporedjivanje-razlomaka',[
    ['2/3','3/4','<'],['4/5','3/4','>'],['3/6','1/2','='],['5/8','2/3','<']
  ],v=>({
    prompt:L(`Uporedi razlomke: <b>${v[0]}</b> i <b>${v[1]}</b>. Koji znak stoji između njih?`,`Упореди разломке: <b>${v[0]}</b> и <b>${v[1]}</b>. Који знак стоји између њих?`),
    answer:v[2],
    choices:[choice('<','<','<'),choice('=','=','='),choice('>','>','>')],
    hint:L('Svedi oba razlomka na zajednički imenilac, pa uporedi njihove brojioce.','Сведи оба разломка на заједнички именилац, па упореди њихове бројиоце.'),
    steps:[L(`Svođenjem na zajednički imenilac dobijamo da važi ${v[0]} ${v[2]} ${v[1]}.`,`Свођењем на заједнички именилац добијамо да важи ${v[0]} ${v[2]} ${v[1]}.`)]
  })),
  numeric('lv-raz-sab-bas','basic','sabiranje-razlomaka',[
    [1,2,5,3],[2,3,7,5],[3,4,9,7],[1,5,11,6]
  ],v=>({
    prompt:L(`Izračunaj zbir <b>${v[0]}/${v[2]} + ${v[1]}/${v[2]}</b>. Koliki je brojilac zbira (sa imeniocem ${v[2]})?`,`Израчунај збир <b>${v[0]}/${v[2]} + ${v[1]}/${v[2]}</b>. Колики је бројилац збира (са имениоцем ${v[2]})?`),
    answer:v[3],
    hint:L('Kod razlomaka sa istim imeniocem sabiraju se samo brojioci, a imenilac se prepisuje.','Код разломака са истим имениоцем сабирају се само бројиоци, а именилац се преписује.'),
    steps:[L(`${v[0]}/${v[2]} + ${v[1]}/${v[2]} = ${v[3]}/${v[2]}, pa je brojilac ${v[3]}.`,`${v[0]}/${v[2]} + ${v[1]}/${v[2]} = ${v[3]}/${v[2]}, па је бројилац ${v[3]}.`)]
  })),
  numeric('lv-raz-odu-bas','basic','oduzimanje-razlomaka',[
    [6,2,7,4],[7,3,9,4],[8,5,11,3],[9,4,10,5]
  ],v=>({
    prompt:L(`Izračunaj razliku <b>${v[0]}/${v[2]} − ${v[1]}/${v[2]}</b>. Koliki je brojilac dobijenog razlomka (pre skraćivanja)?`,`Израчунај разлику <b>${v[0]}/${v[2]} − ${v[1]}/${v[2]}</b>. Колики је бројилац добијеног разломка (пре скраћивања)?`),
    answer:v[3],
    hint:L('Kada su imenioci isti, oduzmi brojioce, a imenilac prepiši.','Када су имениоци исти, одузми бројиоце, а именилац препиши.'),
    steps:[L(`${v[0]}/${v[2]} − ${v[1]}/${v[2]} = ${v[3]}/${v[2]}.`,`${v[0]}/${v[2]} − ${v[1]}/${v[2]} = ${v[3]}/${v[2]}.`)]
  })),
  numeric('lv-raz-odu-adv','advanced','oduzimanje-razlomaka',[
    [3,1,4,2.75],[5,1,2,4.5],[4,3,4,3.25],[2,2,5,1.6]
  ],v=>({
    prompt:L(`Izračunaj <b>${v[0]} − ${v[1]}/${v[2]}</b> i upiši rezultat kao decimalan broj (ili razlomak).`,`Израчунај <b>${v[0]} − ${v[1]}/${v[2]}</b> и упиши резултат као децималан број (или разломак).`),
    answer:v[3],
    hint:L('Pozajmi 1 celo i zapiši ga kao razlomak sa imeniocem drugog broja.','Позајми 1 цело и запиши га као разломак са имениоцем другог броја.'),
    steps:[
      L(`${v[0]} − ${v[1]}/${v[2]} = ${v[0]-1} ${v[2]-v[1]}/${v[2]}.`,`${v[0]} − ${v[1]}/${v[2]} = ${v[0]-1} ${v[2]-v[1]}/${v[2]}.`),
      L(`U decimalnom zapisu to je ${dec(v[3])}.`,`У децималном запису то је ${dec(v[3])}.`)
    ]
  })),
  numeric('lv-raz-mno-bas','basic','mnozenje-razlomaka',[
    [2,5,3,6],[3,7,2,6],[1,4,3,3],[2,9,4,8]
  ],v=>({
    prompt:L(`Izračunaj <b>${v[0]}/${v[1]} · ${v[2]}</b>. Koliki je brojilac rezultata (sa imeniocem ${v[1]})?`,`Израчунај <b>${v[0]}/${v[1]} · ${v[2]}</b>. Колики је бројилац резултата (са имениоцем ${v[1]})?`),
    answer:v[3],
    hint:L('Razlomak množimo prirodnim brojem tako što brojilac pomnožimo tim brojem, a imenilac prepišemo.','Разломак множимо природним бројем тако што бројилац помножимо тим бројем, а именилац препишемо.'),
    steps:[L(`${v[0]}/${v[1]} · ${v[2]} = ${v[3]}/${v[1]}.`,`${v[0]}/${v[1]} · ${v[2]} = ${v[3]}/${v[1]}.`)]
  })),
  numeric('lv-raz-mno-adv','advanced','mnozenje-razlomaka',[
    [2,3,15,10],[3,4,20,15],[4,5,25,20],[5,6,18,15]
  ],v=>({
    prompt:L(`Koliko iznosi <b>${v[0]}/${v[1]}</b> od <b>${v[2]}</b>?`,`Колико износи <b>${v[0]}/${v[1]}</b> од <b>${v[2]}</b>?`),
    answer:v[3],
    hint:L(`Deo od celine računa se množenjem: (${v[0]}/${v[1]}) · ${v[2]}, uz skraćivanje pre množenja.`,`Део од целине рачуна се множењем: (${v[0]}/${v[1]}) · ${v[2]}, уз скраћивање пре множења.`),
    steps:[L(`${v[0]}/${v[1]} · ${v[2]} = ${v[0]} · (${v[2]} : ${v[1]}) = ${v[0]} · ${v[2]/v[1]} = ${v[3]}.`,`${v[0]}/${v[1]} · ${v[2]} = ${v[0]} · (${v[2]} : ${v[1]}) = ${v[0]} · ${v[2]/v[1]} = ${v[3]}.`)]
  })),
  numeric('lv-raz-del-bas','basic','deljenje-razlomaka',[
    [4,5,2,2],[6,7,3,2],[8,9,4,2],[9,10,3,3]
  ],v=>({
    prompt:L(`Izračunaj <b>${v[0]}/${v[1]} : ${v[2]}</b>. Koliki je brojilac rezultata (sa imeniocem ${v[1]})?`,`Израчунај <b>${v[0]}/${v[1]} : ${v[2]}</b>. Колики је бројилац резултата (са имениоцем ${v[1]})?`),
    answer:v[3],
    hint:L('Kada je brojilac deljiv prirodnim brojem, dovoljno je podeliti brojilac, a imenilac prepisati.','Када је бројилац дељив природним бројем, довољно је поделити бројилац, а именилац преписати.'),
    steps:[L(`${v[0]}/${v[1]} : ${v[2]} = (${v[0]} : ${v[2]})/${v[1]} = ${v[3]}/${v[1]}.`,`${v[0]}/${v[1]} : ${v[2]} = (${v[0]} : ${v[2]})/${v[1]} = ${v[3]}/${v[1]}.`)]
  })),
  numeric('lv-raz-sabdec-bas','basic','sabiranje-decimalnih',[
    [1.2,2.5],[3.4,1.3],[2.6,4.2],[5.1,2.7]
  ],v=>{
    const ans=Number((v[0]+v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj: <b>${dec(v[0])} + ${dec(v[1])}</b>.`,`Израчунај: <b>${dec(v[0])} + ${dec(v[1])}</b>.`),
      answer:ans,
      hint:L('Poravnaj decimalne zareze i saberi posebno cele delove, a posebno desete delove.','Поравнај децималне зарезе и сабери посебно целе делове, а посебно десете делове.'),
      steps:[L(`${dec(v[0])} + ${dec(v[1])} = ${dec(ans)}.`,`${dec(v[0])} + ${dec(v[1])} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-sabdec-adv','advanced','sabiranje-decimalnih',[
    [3.75,4.6,1.25],[2.45,5.8,1.75],[6.35,2.9,0.75],[4.15,3.85,2.4]
  ],v=>{
    const ans=Number((v[0]+v[1]+v[2]).toFixed(4));
    return{
      prompt:L(`Izračunaj zbir tri decimalna broja: <b>${dec(v[0])} + ${dec(v[1])} + ${dec(v[2])}</b>.`,`Израчунај збир три децимална броја: <b>${dec(v[0])} + ${dec(v[1])} + ${dec(v[2])}</b>.`),
      answer:ans,
      hint:L('Grupiši prvo brojeve čiji decimalni delovi zajedno daju ceo broj.','Групиши прво бројеве чији децимални делови заједно дају цео број.'),
      steps:[L(`${dec(v[0])} + ${dec(v[1])} + ${dec(v[2])} = ${dec(ans)}.`,`${dec(v[0])} + ${dec(v[1])} + ${dec(v[2])} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-odudec-bas','basic','oduzimanje-decimalnih',[
    [4.8,1.3],[7.9,2.4],[6.5,3.2],[8.7,5.1]
  ],v=>{
    const ans=Number((v[0]-v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj: <b>${dec(v[0])} − ${dec(v[1])}</b>.`,`Израчунај: <b>${dec(v[0])} − ${dec(v[1])}</b>.`),
      answer:ans,
      hint:L('Potpiši zarez ispod zareza i oduzmi cifre istih mesnih vrednosti.','Потпиши зарез испод зареза и одузми цифре истих месних вредности.'),
      steps:[L(`${dec(v[0])} − ${dec(v[1])} = ${dec(ans)}.`,`${dec(v[0])} − ${dec(v[1])} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-odudec-med','medium','oduzimanje-decimalnih',[
    [5,1.45],[8,2.35],[10,3.62],[7.2,2.75]
  ],v=>{
    const ans=Number((v[0]-v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj: <b>${dec(v[0])} − ${dec(v[1])}</b>.`,`Израчунај: <b>${dec(v[0])} − ${dec(v[1])}</b>.`),
      answer:ans,
      hint:L('Dopuni nule iza decimalnog zareza (npr. 5 = 5,00) pre oduzimanja.','Допуни нуле иза децималног зареза (нпр. 5 = 5,00) пре одузимања.'),
      steps:[L(`${dec(v[0])} − ${dec(v[1])} = ${dec(ans)}.`,`${dec(v[0])} − ${dec(v[1])} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-mnodec-bas','basic','mnozenje-decimalnih',[
    [2.3,10],[0.45,10],[1.6,100],[0.7,10]
  ],v=>{
    const ans=Number((v[0]*v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj: <b>${dec(v[0])} · ${v[1]}</b>.`,`Израчунај: <b>${dec(v[0])} · ${v[1]}</b>.`),
      answer:ans,
      hint:L('Pri množenju sa 10 ili 100 decimalni zarez se pomera udesno za onoliko mesta koliko ima nula.','При множењу са 10 или 100 децимални зарез се помера удесно за онолико места колико има нула.'),
      steps:[L(`${dec(v[0])} · ${v[1]} = ${dec(ans)}.`,`${dec(v[0])} · ${v[1]} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-mnodec-med','medium','mnozenje-decimalnih',[
    [1.5,4],[2.4,3],[0.6,0.5],[1.2,0.4]
  ],v=>{
    const ans=Number((v[0]*v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj proizvod: <b>${dec(v[0])} · ${dec(v[1])}</b>.`,`Израчунај производ: <b>${dec(v[0])} · ${dec(v[1])}</b>.`),
      answer:ans,
      hint:L('Pomnoži brojeve kao prirodne, pa u rezultatu odvoj zarezom ukupan broj decimala oba činioca.','Помножи бројеве као природне, па у резултату одвој зарезом укупан број децимала оба чиниоца.'),
      steps:[L(`${dec(v[0])} · ${dec(v[1])} = ${dec(ans)}.`,`${dec(v[0])} · ${dec(v[1])} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-deldec-bas','basic','deljenje-decimalnih',[
    [4.8,2],[6.9,3],[8.4,4],[9.5,5]
  ],v=>{
    const ans=Number((v[0]/v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj: <b>${dec(v[0])} : ${v[1]}</b>.`,`Израчунај: <b>${dec(v[0])} : ${v[1]}</b>.`),
      answer:ans,
      hint:L('Podeli prvo ceo deo, stavi decimalni zarez u količnik, pa nastavi deljenje decimalnog dela.','Подели прво цео део, стави децимални зарез у количник, па настави дељење децималног дела.'),
      steps:[L(`${dec(v[0])} : ${v[1]} = ${dec(ans)}.`,`${dec(v[0])} : ${v[1]} = ${dec(ans)}.`)]
    };
  }),
  numeric('lv-raz-deldec-med','medium','deljenje-decimalnih',[
    [3.6,0.6],[4.5,0.5],[2.8,0.4],[6.3,0.9]
  ],v=>{
    const ans=Number((v[0]/v[1]).toFixed(4));
    return{
      prompt:L(`Izračunaj: <b>${dec(v[0])} : ${dec(v[1])}</b>.`,`Израчунај: <b>${dec(v[0])} : ${dec(v[1])}</b>.`),
      answer:ans,
      hint:L('Pomnoži i deljenik i delilac sa 10 da delilac postane prirodan broj.','Помножи и дељеник и делилац са 10 да делилац постане природан број.'),
      steps:[
        L(`${dec(v[0])} : ${dec(v[1])} = ${Math.round(v[0]*10)} : ${Math.round(v[1]*10)}.`,`${dec(v[0])} : ${dec(v[1])} = ${Math.round(v[0]*10)} : ${Math.round(v[1]*10)}.`),
        L(`Količnik je ${dec(ans)}.`,`Количник је ${dec(ans)}.`)
      ]
    };
  }),
  numeric('lv-raz-izrazi-bas','basic','izrazi-razlomci-decimalni',[
    [1.5,0.5,2],[2.4,0.6,3],[3.2,0.8,2],[1.2,0.4,5]
  ],v=>{
    const ans=Number((v[0]+v[1]*v[2]).toFixed(4));
    return{
      prompt:L(`Izračunaj vrednost izraza: <b>${dec(v[0])} + ${dec(v[1])} · ${v[2]}</b>.`,`Израчунај вредност израза: <b>${dec(v[0])} + ${dec(v[1])} · ${v[2]}</b>.`),
      answer:ans,
      hint:L('Množenje ima prednost u odnosu na sabiranje!','Множење има предност у односу на сабирање!'),
      steps:[
        L(`Prvo množenje: ${dec(v[1])} · ${v[2]} = ${dec(v[1]*v[2])}.`,`Прво множење: ${dec(v[1])} · ${v[2]} = ${dec(v[1]*v[2])}.`),
        L(`Zatim sabiranje: ${dec(v[0])} + ${dec(v[1]*v[2])} = ${dec(ans)}.`,`Затим сабирање: ${dec(v[0])} + ${dec(v[1]*v[2])} = ${dec(ans)}.`)
      ]
    };
  }),
  numeric('lv-raz-izrazi-med','medium','izrazi-razlomci-decimalni',[
    [2.5,0.5,2],[1.75,0.25,4],[3.5,1.5,2],[4.2,0.8,3]
  ],v=>{
    const ans=Number(((v[0]+v[1])*v[2]).toFixed(4));
    return{
      prompt:L(`Izračunaj vrednost izraza: <b>(${dec(v[0])} + ${dec(v[1])}) · ${v[2]}</b>.`,`Израчунај вредност израза: <b>(${dec(v[0])} + ${dec(v[1])}) · ${v[2]}</b>.`),
      answer:ans,
      hint:L('Prvo izračunaj zbir u zagradi, pa dobijeni broj pomnoži.','Прво израчунај збир у загради, па добијени број помножи.'),
      steps:[
        L(`U zagradi: ${dec(v[0])} + ${dec(v[1])} = ${dec(v[0]+v[1])}.`,`У загради: ${dec(v[0])} + ${dec(v[1])} = ${dec(v[0]+v[1])}.`),
        L(`Množenje: ${dec(v[0]+v[1])} · ${v[2]} = ${dec(ans)}.`,`Множење: ${dec(v[0]+v[1])} · ${v[2]} = ${dec(ans)}.`)
      ]
    };
  })
]);
})();
