(function(){
const L=(a,b)=>[a,b];
const AREAS={
  prirodni:L('Prirodni brojevi','Природни бројеви'),
  deljivost:L('Deljivost','Дељивост'),
  skupovi:L('Skupovi','Скупови'),
  razlomci:L('Razlomci','Разломци'),
  geometrija:L('Geometrija','Геометрија'),
  testovi:L('Testovi','Тестови'),
  vezbanje:L('Pametno vežbanje','Паметно вежбање'),
  podsetnik:L('Podsetnik','Подсетник'),
  takmicenje:L('Takmičarski kutak','Такмичарски кутак'),
  izvestaj:L('Izveštaj','Извештај')
};

const CYR_TO_LAT={
  'а':'a','б':'b','в':'v','г':'g','д':'d','ђ':'dj','е':'e','ж':'z','з':'z','и':'i','ј':'j','к':'k',
  'л':'l','љ':'lj','м':'m','н':'n','њ':'nj','о':'o','п':'p','р':'r','с':'s','т':'t','ћ':'c','у':'u',
  'ф':'f','х':'h','ц':'c','ч':'c','џ':'dz','ш':'s'
};
function norm(str){
  let out='';
  for(const ch of String(str||'').toLowerCase()){
    if(CYR_TO_LAT[ch])out+=CYR_TO_LAT[ch];
    else if(ch==='č'||ch==='ć')out+='c';
    else if(ch==='ž')out+='z';
    else if(ch==='š')out+='s';
    else if(ch==='đ')out+='dj';
    else out+=ch;
  }
  return out.replace(/\s+/g,' ').trim();
}

const ITEMS=[
  /* Prirodni brojevi */
  {id:'ostatak',url:'/lekcija.html?id=ostatak',area:'prirodni',kind:'lesson',t:L('Deljenje sa ostatkom','Дељење са остатком'),k:'kolicnik delilac deljenik ostatak formula a b q r prirodni brojevi'},
  {id:'jednacine',url:'/lekcija.html?id=jednacine',area:'prirodni',kind:'lesson',t:L('Jednačine i nejednačine','Једначине и неједначине'),k:'jednacina nejednacina nepoznata x sabirak umanjenik umanjilac cinilac skup resenja'},
  {id:'pridruzivanje',url:'/lekcija.html?id=pridruzivanje',area:'prirodni',kind:'lesson',t:L('Pridruživanje','Придруживање'),k:'preslikavanje pravilo tabela strelice funkcija ulaz izlaz'},

  /* Deljivost */
  {id:'skupovi-ds',url:'/lekcija.html?id=skupovi-ds',area:'deljivost',kind:'lesson',t:L('Skupovi delilaca i sadržalaca','Скупови делилаца и садржалаца'),k:'delioci sadrzaoci D(n) S(n) deljivost'},
  {id:'lekcija',url:'/lekcija.html?id=lekcija',area:'deljivost',kind:'lesson',t:L('Deljivost prirodnih brojeva','Дељивост природних бројева'),k:'delilac sadrzalac deljivost bez ostatka zbir proizvod'},
  {id:'kriterijumi-2-5-10',url:'/lekcija.html?id=kriterijumi-2-5-10',area:'deljivost',kind:'lesson',t:L('Deljivost sa 2, 5 i dekadnim jedinicama','Дељивост са 2, 5 и декадним јединицама'),k:'kriterijumi pravila parni poslednja cifra 10 100 1000'},
  {id:'kriterijumi-4-25',url:'/lekcija.html?id=kriterijumi-4-25',area:'deljivost',kind:'lesson',t:L('Deljivost sa 4 i 25','Дељивост са 4 и 25'),k:'poslednje dve cifre dvocifreni zavrsetak 00 25 50 75'},
  {id:'kriterijumi-3-9',url:'/lekcija.html?id=kriterijumi-3-9',area:'deljivost',kind:'lesson',t:L('Deljivost sa 3 i 9','Дељивост са 3 и 9'),k:'zbir cifara pravilo deljivosti'},
  {id:'kriterijumi-pregled',url:'/lekcija.html?id=kriterijumi-pregled',area:'deljivost',kind:'lesson',t:L('Uslovi deljivosti — pregled','Услови дељивости — преглед'),k:'kombinovana deljivost 6 12 15 18 36 45 tabela pravila'},
  {id:'prosti',url:'/lekcija.html?id=prosti',area:'deljivost',kind:'lesson',t:L('Prosti i složeni brojevi','Прости и сложени бројеви'),k:'prost slozen broj 1 nije ni prost ni slozen dva delioca'},
  {id:'sito',url:'/lekcija.html?id=sito',area:'deljivost',kind:'lesson',t:L('Eratostenovo sito','Ератостеново сито'),k:'prosti brojevi do 100 tabela precrtavanje'},
  {id:'cinioci',url:'/lekcija.html?id=cinioci',area:'deljivost',kind:'lesson',t:L('Rastavljanje na proste činioce','Растављање на просте чиниоце'),k:'faktorizacija vertikalna crta stepen kanonski zapis'},
  {id:'nzd',url:'/lekcija.html?id=nzd',area:'deljivost',kind:'lesson',t:L('Najveći zajednički delilac (NZD)','Највећи заједнички делилац (НЗД)'),k:'nzd uzajamno prosti buketi paketi plocice'},
  {id:'euklid',url:'/lekcija.html?id=euklid',area:'deljivost',kind:'lesson',t:L('Euklidov algoritam','Еуклидов алгоритам'),k:'nzd velikih brojeva uzastopno deljenje ostatak skracivanje'},
  {id:'nzs',url:'/lekcija.html?id=nzs',area:'deljivost',kind:'lesson',t:L('Najmanji zajednički sadržalac (NZS)','Најмањи заједнички садржалац (НЗС)'),k:'nzs autobusi susret period zajednicki imenilac'},
  {id:'veza-nzd-nzs',url:'/lekcija.html?id=veza-nzd-nzs',area:'deljivost',kind:'lesson',t:L('Veza između NZD i NZS','Веза између НЗД и НЗС'),k:'nzd puta nzs jednako a puta b formula parovi'},

  /* Skupovi */
  {id:'skupovi',url:'/lekcija.html?id=skupovi',area:'skupovi',kind:'lesson',t:L('Skup i elementi skupa','Скуп и елементи скупа'),k:'pripada ne pripada prazan skup nabrajanje osobina viticaste zagrade'},
  {id:'podskup',url:'/lekcija.html?id=podskup',area:'skupovi',kind:'lesson',t:L('Podskup i jednakost skupova','Подскуп и једнакост скупова'),k:'pravi podskup jednaki skupovi inkluzija'},
  {id:'unija-presek',url:'/lekcija.html?id=unija-presek',area:'skupovi',kind:'lesson',t:L('Unija i presek skupova','Унија и пресек скупова'),k:'unija presek disjunktni venov dijagram'},
  {id:'razlika-skupova',url:'/lekcija.html?id=razlika-skupova',area:'skupovi',kind:'lesson',t:L('Razlika skupova i Venovi dijagrami','Разлика скупова и Венови дијаграми'),k:'razlika A bez B venov dijagram tackice'},
  {id:'primena-skupova',url:'/lekcija.html?id=primena-skupova',area:'skupovi',kind:'lesson',t:L('Primena skupova','Примена скупова'),k:'tekstualni zadaci odeljenje sport sekcije venov dijagram formula unije'},

  /* Razlomci i decimalni brojevi */
  {id:'pojam-razlomka',url:'/lekcija.html?id=pojam-razlomka',area:'razlomci',kind:'lesson',t:L('Pojam i delovi razlomka','Појам и делови разломка'),k:'brojilac imenilac razlomacka crta kolicnik deo celine'},
  {id:'vrste-razlomaka',url:'/lekcija.html?id=vrste-razlomaka',area:'razlomci',kind:'lesson',t:L('Vrste razlomaka i mešoviti brojevi','Врсте разломака и мешовити бројеви'),k:'pravi nepravi prividan mesoviti broj pretvaranje'},
  {id:'brojevna-poluprava',url:'/lekcija.html?id=brojevna-poluprava',area:'razlomci',kind:'lesson',t:L('Razlomci na brojevnoj polupravoj','Разломци на бројевној полуправој'),k:'jedinicna duz koordinata tacke podeoci'},
  {id:'prosirivanje-skracivanje',url:'/lekcija.html?id=prosirivanje-skracivanje',area:'razlomci',kind:'lesson',t:L('Proširivanje i skraćivanje razlomaka','Проширивање и скраћивање разломака'),k:'skratiti prosiriti skracuju neskrativ razlomak precrtavanje zajednicki imenilac nzd'},
  {id:'uporedjivanje-razlomaka',url:'/lekcija.html?id=uporedjivanje-razlomaka',area:'razlomci',kind:'lesson',t:L('Upoređivanje razlomaka','Упоређивање разломака'),k:'veci manji redjanje rastuce opadajuce unakrsno'},
  {id:'decimalni-zapis',url:'/lekcija.html?id=decimalni-zapis',area:'razlomci',kind:'lesson',t:L('Decimalni zapis razlomka','Децимални запис разломка'),k:'desetinke stotinke hiljaditinke dekadni razlomak zarez'},
  {id:'zaokruzivanje-decimalnih',url:'/lekcija.html?id=zaokruzivanje-decimalnih',area:'razlomci',kind:'lesson',t:L('Zaokruživanje decimalnih brojeva','Заокруживање децималних бројева'),k:'priblizno jednako zaokruzi desetinke stotinke'},
  {id:'sabiranje-razlomaka',url:'/lekcija.html?id=sabiranje-razlomaka',area:'razlomci',kind:'lesson',t:L('Sabiranje razlomaka','Сабирање разломака'),k:'zbir mesoviti brojevi nzs zajednicki imenilac'},
  {id:'oduzimanje-razlomaka',url:'/lekcija.html?id=oduzimanje-razlomaka',area:'razlomci',kind:'lesson',t:L('Oduzimanje razlomaka','Одузимање разломака'),k:'razlika pozajmljivanje celog mesoviti brojevi'},
  {id:'mnozenje-razlomaka',url:'/lekcija.html?id=mnozenje-razlomaka',area:'razlomci',kind:'lesson',t:L('Množenje razlomaka','Множење разломака'),k:'proizvod unakrsno skracivanje precrtavanje distributivnost'},
  {id:'deljenje-razlomaka',url:'/lekcija.html?id=deljenje-razlomaka',area:'razlomci',kind:'lesson',t:L('Deljenje razlomaka','Дељење разломака'),k:'reciprocan broj okretanje kolicnik skracivanje precrtavanje'},
  {id:'sabiranje-decimalnih',url:'/lekcija.html?id=sabiranje-decimalnih',area:'razlomci',kind:'lesson',t:L('Sabiranje decimalnih brojeva','Сабирање децималних бројева'),k:'zarez ispod zareza potpisivanje grupisanje'},
  {id:'oduzimanje-decimalnih',url:'/lekcija.html?id=oduzimanje-decimalnih',area:'razlomci',kind:'lesson',t:L('Oduzimanje decimalnih brojeva','Одузимање децималних бројева'),k:'dopunjavanje nula kusur pozajmljivanje'},
  {id:'mnozenje-decimalnih',url:'/lekcija.html?id=mnozenje-decimalnih',area:'razlomci',kind:'lesson',t:L('Množenje decimalnih brojeva','Множење децималних бројева'),k:'pomeranje zareza 10 100 1000 broj decimala'},
  {id:'deljenje-decimalnih',url:'/lekcija.html?id=deljenje-decimalnih',area:'razlomci',kind:'lesson',t:L('Deljenje decimalnih brojeva','Дељење децималних бројева'),k:'oslobadjanje delioca decimala pomeranje zareza'},
  {id:'izrazi-razlomci-decimalni',url:'/lekcija.html?id=izrazi-razlomci-decimalni',area:'razlomci',kind:'lesson',t:L('Brojevni izrazi (razlomci i decimalni)','Бројевни изрази (разломци и децимални)'),k:'redosled operacija zagrade mesoviti izrazi jednacine'},

  /* Geometrija */
  {id:'osnovni-geometrijski-pojmovi',url:'/lekcija.html?id=osnovni-geometrijski-pojmovi',area:'geometrija',kind:'lesson',t:L('Tačke i prave u ravni','Тачке и праве у равни'),k:'tacka prava poluprava duz ravan kolinearne'},
  {id:'polozaj-pravih',url:'/lekcija.html?id=polozaj-pravih',area:'geometrija',kind:'lesson',t:L('Odnos dve prave u ravni','Однос две праве у равни'),k:'paralelne normalne pod pravim uglom presek secice'},
  {id:'duz-i-duzina',url:'/lekcija.html?id=duz-i-duzina',area:'geometrija',kind:'lesson',t:L('Duž i dužina duži','Дуж и дужина дужи'),k:'srediste merenje lenjir rastojanje cm mm dm'},
  {id:'kruznica-i-krug',url:'/lekcija.html?id=kruznica-i-krug',area:'geometrija',kind:'lesson',t:L('Kružnica i krug','Кружница и круг'),k:'centar poluprecnik precnik tetiva luk sestar'},
  {id:'prenos-racunanje-duzi',url:'/lekcija.html?id=prenos-racunanje-duzi',area:'geometrija',kind:'lesson',t:L('Prenošenje, sabiranje i oduzimanje duži','Преношење, сабирање и одузимање дужи'),k:'sestar konstrukcija zbir razlika duzi'},
  {id:'centralna-simetrija',url:'/lekcija.html?id=centralna-simetrija',area:'geometrija',kind:'lesson',t:L('Centralna simetrija','Централна симетрија'),k:'centar simetrije prosireno gradivo slika tacke'},
  {id:'vektori',url:'/lekcija.html?id=vektori',area:'geometrija',kind:'lesson',t:L('Vektori','Вектори'),k:'pravac smer intenzitet jednaki suprotni prosireno'},
  {id:'translacija',url:'/lekcija.html?id=translacija',area:'geometrija',kind:'lesson',t:L('Translacija','Транслација'),k:'pomeranje vektor translacije prosireno gradivo'},
  {id:'paralelogram',url:'/lekcija.html?id=paralelogram',area:'geometrija',kind:'lesson',t:L('Paralelogram','Паралелограм'),k:'dijagonale naspramne stranice uglovi obim prosireno'},
  {id:'ugao-vrste-uglova',url:'/lekcija.html?id=ugao-vrste-uglova',area:'geometrija',kind:'lesson',t:L('Ugao i vrste uglova','Угао и врсте углова'),k:'ostar prav tup opruzen pun nekonveksan unakrsni uporedni'},
  {id:'merenje-crtanje-uglova',url:'/lekcija.html?id=merenje-crtanje-uglova',area:'geometrija',kind:'lesson',t:L('Merenje i crtanje uglova','Мерење и цртање углова'),k:'ugao ugla uglomer stepeni minuti 60 pretvaranje laboratorija'},
  {id:'racunanje-uglovima',url:'/lekcija.html?id=racunanje-uglovima',area:'geometrija',kind:'lesson',t:L('Računanje sa uglovima','Рачунање са угловима'),k:'komplement suplement sabiranje oduzimanje mnozenje deljenje stepeni minuti'},
  {id:'mnogougaona-linija-oblast',url:'/lekcija.html?id=mnogougaona-linija-oblast',area:'geometrija',kind:'lesson',t:L('Mnogougaona linija i oblast','Многоугаона линија и област'),k:'otvorena zatvorena izlomljena linija obim mnogougla'},
  {id:'polozaj-prave-i-kruznice',url:'/lekcija.html?id=polozaj-prave-i-kruznice',area:'geometrija',kind:'lesson',t:L('Položaj prave i kružnice','Положај праве и кружнице'),k:'tangenta secica rastojanje spoljasnja dodir kruznica'},
  {id:'osna-simetrija',url:'/lekcija.html?id=osna-simetrija',area:'geometrija',kind:'lesson',t:L('Osna simetrija','Осна симетрија'),k:'osa simetrije ogledalo slika figure'},
  {id:'simetrala-duzi',url:'/lekcija.html?id=simetrala-duzi',area:'geometrija',kind:'lesson',t:L('Simetrala duži','Симетрала дужи'),k:'konstrukcija sestarom normala polovi duz jednako udaljena'},
  {id:'simetrala-ugla',url:'/lekcija.html?id=simetrala-ugla',area:'geometrija',kind:'lesson',t:L('Simetrala ugla i konstrukcije','Симетрала угла и конструкције'),k:'polovi ugao 60 30 90 45 75 konstrukcija sestarom'},
  {id:'mesovito-geometrija',url:'/lekcija.html?id=mesovito-geometrija',area:'geometrija',kind:'practice',t:L('Mešovito vežbanje — Geometrija','Мешовито вежбање — Геометрија'),k:'ponavljanje geometrija zadaci'},

  /* Pripreme za pismene zadatke */
  {id:'priprema-prvi-pismeni',url:'/lekcija.html?id=priprema-prvi-pismeni',area:'testovi',kind:'practice',t:L('Priprema za prvi pismeni zadatak','Припрема за први писмени задатак'),k:'1. pismeni kontrolni prirodni skupovi osnovni pojmovi'},
  {id:'priprema-drugi-pismeni',url:'/lekcija.html?id=priprema-drugi-pismeni',area:'testovi',kind:'practice',t:L('Priprema za drugi pismeni zadatak','Припрема за други писмени задатак'),k:'2. pismeni kontrolni deljivost nzd nzs paralelogram razlomci'},
  {id:'priprema-treci-pismeni',url:'/lekcija.html?id=priprema-treci-pismeni',area:'testovi',kind:'practice',t:L('Priprema za treći pismeni zadatak','Припрема за трећи писмени задатак'),k:'3. pismeni kontrolni razlomci decimalni izrazi jednacine'},
  {id:'priprema-cetvrti-pismeni',url:'/lekcija.html?id=priprema-cetvrti-pismeni',area:'testovi',kind:'practice',t:L('Priprema za četvrti pismeni zadatak','Припрема за четврти писмени задатак'),k:'4. pismeni zavrsni kontrolni uglovi simetrala kruznica'},

  /* 5 Pismenih testova (45 min · 100 poena) */
  {id:'inicijalni-test',url:'/lekcija.html?id=inicijalni-test',area:'testovi',kind:'test',t:L('Inicijalni test (pismeni 45 min + kviz)','Иницијални тест (писмени 45 мин + квиз)'),k:'pocetak 5. razreda provera 4. razred 100 poena ocena obim povrsina pravougaonik kvadrat'},
  {id:'zavrsni-test',url:'/lekcija.html?id=zavrsni-test',area:'testovi',kind:'test',t:L('Završni test — Prirodni brojevi i deljivost','Завршни тест — Природни бројеви и дељивост'),k:'pismeni kontrolni 45 min 100 poena ocena nzd nzs deljivost'},
  {id:'test-skupovi',url:'/lekcija.html?id=test-skupovi',area:'testovi',kind:'test',t:L('Završni test — Skupovi','Завршни тест — Скупови'),k:'pismeni kontrolni 45 min 100 poena ocena venov dijagram unija presek'},
  {id:'test-razlomci',url:'/lekcija.html?id=test-razlomci',area:'testovi',kind:'test',t:L('Završni test — Razlomci i decimalni brojevi','Завршни тест — Разломци и децимални бројеви'),k:'pismeni kontrolni 45 min 100 poena ocena skracivanje izrazi'},
  {id:'test-geometrija',url:'/lekcija.html?id=test-geometrija',area:'testovi',kind:'test',t:L('Završni test — Geometrija','Завршни тест — Геометрија'),k:'pismeni kontrolni 45 min 100 poena ocena uglovi konstrukcije paralelogram'},

  /* Pametno vežbanje */
  {id:'sp-deljivost',url:'/pametno-vezbanje.html?oblast=deljivost',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Prirodni brojevi i deljivost','Паметно вежбање — Природни бројеви и дељивост'),k:'interaktivno vezbanje nivoi slabe tacke zadaci'},
  {id:'sp-skupovi',url:'/pametno-vezbanje.html?oblast=skupovi',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Skupovi','Паметно вежбање — Скупови'),k:'interaktivno vezbanje nivoi venov dijagram zadaci'},
  {id:'sp-razlomci',url:'/pametno-vezbanje.html?oblast=razlomci',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Razlomci i decimalni','Паметно вежбање — Разломци и децимални'),k:'interaktivno vezbanje nivoi slabe tacke zadaci'},
  {id:'sp-geometrija',url:'/pametno-vezbanje.html?oblast=geometrija',area:'vezbanje',kind:'smart',t:L('Pametno vežbanje — Geometrija','Паметно вежбање — Геометрија'),k:'interaktivno vezbanje nivoi uglovi kruznica zadaci'},

  /* Alati i podsetnici */
  {id:'podsetnik-formula',url:'/podsetnik.html',area:'podsetnik',kind:'tool',t:L('Podsetnik svih formula 5. razreda','Подсетник свих формула 5. разреда'),k:'formule podsetnik puskice pravila definicije stampa pdf sva pravila 5 razred obim povrsina'},
  {id:'takmicenje-5',url:'/takmicenje.html',area:'takmicenje',kind:'tool',t:L('Takmičarski kutak — 5. razred (15 zadataka)','Такмичарски кутак — 5. разред (15 задатака)'),k:'takmicenje opstinsko okruzno olimpijada mozgalice napredni daroviti tezi zadaci'},
  {id:'izvestaj-napretka',url:'/izvestaj.html',area:'izvestaj',kind:'tool',t:L('Moj izveštaj napretka (A4 štampa + kopija)','Мој извештај напретка (А4 штампа + копија)'),k:'izvestaj napredak ocene rezultati stampa pdf roditelji nastavnik export import kopija json sveska gresaka'}
];

const QUICK_CHIPS=[
  L('Formule','Формуле'),
  L('Takmičenje','Такмичење'),
  L('Izveštaj','Извештај'),
  L('Razlomci','Разломци'),
  L('Skraćivanje','Скраћивање'),
  L('NZD i NZS','НЗД и НЗС'),
  L('Venov dijagram','Венов дијаграм'),
  L('Uglovi','Углови'),
  L('Pismeni test','Писмени тест')
];

const STOP_WORDS=new Set(['kako','se','sta','je','su','za','od','u','i','na','sa','ili','da','li','koliko','koji','koje','koja','kad','kada','gde','svi','sve']);
function stemWord(w){
  if(w.startsWith('razlom'))return 'razlom';
  if(w.startsWith('skrat')||w.startsWith('skrac'))return 'skrac';
  if(w.startsWith('prosir'))return 'prosir';
  if(w.startsWith('jednac'))return 'jednac';
  if(w.startsWith('ugao')||w.startsWith('ugla')||w.startsWith('uglo'))return 'ugl';
  if(w.startsWith('povrsin'))return 'povrsin';
  if(w.startsWith('takmic'))return 'takmic';
  if(w.startsWith('simetr'))return 'simetr';
  if(w.startsWith('decimal'))return 'decimal';
  if(w.startsWith('deljiv')||w.startsWith('deljen'))return w.slice(0,5);
  return w;
}
function editDistLe1(a,b){
  if(a===b)return true;
  const la=a.length,lb=b.length;
  if(Math.abs(la-lb)>1)return false;
  if(la===lb){
    let diff=0;
    for(let i=0;i<la;i++){
      if(a[i]!==b[i]){
        if(i+1<la&&a[i]===b[i+1]&&a[i+1]===b[i]){diff++;i++;continue}
        diff++;
      }
      if(diff>1)return false;
    }
    return diff<=1;
  }
  const sh=la<lb?a:b,lg=la<lb?b:a;
  let i=0,j=0,diff=0;
  while(i<sh.length&&j<lg.length){
    if(sh[i]===lg[j]){i++;j++}
    else{diff++;j++;if(diff>1)return false}
  }
  return true;
}

const INDEX=ITEMS.map(item=>{
  const nTitle=norm(item.t[0]);
  const nArea=norm(AREAS[item.area][0]);
  const nAll=norm(`${item.t[0]} ${AREAS[item.area][0]} ${item.k}`);
  const tokens=Array.from(new Set(nAll.split(' ').filter(Boolean)));
  const stems=new Set(tokens.map(stemWord));
  return Object.assign({},item,{nTitle,nArea,nAll,tokens,stems});
});

function script(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(a,b){return script()==='latn'?a:b}
function pick(p){return Array.isArray(p)?p[script()==='latn'?0:1]:p}

function readJson(key){
  try{return JSON.parse(localStorage.getItem(key))||{}}catch(e){return{}}
}

function itemBadge(item){
  if(item.kind==='test'){
    const scores=readJson('matematikon-exams-v1').scores||{};
    const pts=[12,14,16,18,20,20];
    const calc=m=>{let earned=0,graded=0;pts.forEach((p,i)=>{const v=(m||{})[String(i)];if(v==='full'){earned+=p;graded++}else if(v==='half'){earned+=Math.round(p/2);graded++}else if(v==='zero'){graded++}});return{earned,graded,complete:graded===6,grade:earned>=85?5:earned>=70?4:earned>=55?3:earned>=40?2:1}};
    const a=calc(scores[item.id]),b=calc(scores[item.id+':B']);
    const best=(a.complete&&b.complete)?(b.earned>a.earned?b:a):(b.complete?b:(a.complete?a:(b.graded>a.graded?b:a)));
    if(best.complete)return `<span class="sr-prog">📝 ${best.earned}/100 · ${tx('Ocena','Оцена')} ${best.grade}</span>`;
    if(best.graded>0)return `<span class="sr-prog">📝 ${best.graded}/6</span>`;
    return '';
  }
  if(item.kind==='lesson'||item.kind==='practice'){
    const prog=readJson('matematikon-learning-v1').completed||{};
    const nb=readJson('matematikon-notebook-v1').done||{};
    let nbCnt=0;
    for(let i=0;i<6;i++)if(nb[`${item.id}:${i}`])nbCnt++;
    if(nbCnt>0)return `<span class="sr-prog">📓 ${nbCnt}/6</span>`;
    if(prog[item.id])return `<span class="sr-prog">✓ ${tx('Završeno','Завршено')}</span>`;
  }
  return '';
}

function wordMatchesItem(w,it){
  if(it.nAll.includes(w))return 2;
  const sw=stemWord(w);
  if(sw.length>=3&&(it.stems.has(sw)||it.nAll.includes(sw)))return 1.5;
  if(w.length>=5&&it.tokens.some(tk=>tk.length>=4&&editDistLe1(w,tk)))return 1;
  return 0;
}

function searchItems(rawQuery){
  const q=norm(rawQuery);
  if(!q)return INDEX.filter(it=>it.kind==='tool'||it.kind==='test'||it.kind==='smart').sort((a,b)=>(a.kind==='tool'?-1:b.kind==='tool'?1:0));
  const rawWords=q.split(' ').filter(Boolean);
  const meaningful=rawWords.filter(w=>!STOP_WORDS.has(w));
  const words=meaningful.length?meaningful:rawWords;
  const scored=[];
  for(const it of INDEX){
    let matchBonus=0,ok=true;
    for(const w of words){
      const m=wordMatchesItem(w,it);
      if(!m){ok=false;break}
      matchBonus+=m;
    }
    if(!ok)continue;
    let score=matchBonus*10;
    if(it.nTitle.startsWith(q))score+=100;
    else if(it.nTitle.includes(q))score+=60;
    else if(words.every(w=>it.nTitle.includes(w)||it.nTitle.includes(stemWord(w))))score+=40;
    else if(it.nArea.includes(q))score+=20;
    if(it.kind==='test'&&q.includes('test'))score+=15;
    if(it.kind==='tool'&&(q.includes('formul')||q.includes('takmic')))score+=25;
    scored.push({it,score});
  }
  scored.sort((a,b)=>b.score-a.score);
  return scored.slice(0,12).map(x=>x.it);
}

let modalBackdrop=null,inputEl=null,listEl=null,metaEl=null,chipsEl=null,activeIdx=0,lastResults=[],lastFocus=null;

function kindIcon(kind){
  if(kind==='tool')return '📐';
  if(kind==='test')return '📝';
  if(kind==='smart')return '✦';
  if(kind==='practice')return '✓';
  return '📘';
}
function kindLabel(kind){
  if(kind==='tool')return tx('ALAT / KUTAK','АЛАТ / КУТАК');
  if(kind==='test')return tx('PISMENI TEST','ПИСМЕНИ ТЕСТ');
  if(kind==='smart')return tx('VEŽBANJE','ВЕЖБАЊЕ');
  if(kind==='practice')return tx('PRIPREMA','ПРИПРЕМА');
  return tx('LEKCIJA','ЛЕКЦИЈА');
}

function renderResults(){
  if(!listEl||!inputEl)return;
  const q=inputEl.value.trim();
  lastResults=searchItems(q);
  activeIdx=0;
  if(metaEl){
    metaEl.textContent=q
      ?tx(`Pronađeno: ${lastResults.length}`,`Пронађено: ${lastResults.length}`)
      :tx('Preporučeno: pismeni testovi i pametno vežbanje','Препоручено: писмени тестови и паметно вежбање');
  }
  if(!lastResults.length){
    listEl.innerHTML=`<div class="search-empty"><strong>${tx('Nema rezultata za ovaj upit','Нема резултата за овај упит')}</strong><span>${tx('Probaj kraću reč, npr. „razlomci“, „NZS“, „skupovi“ ili „uglovi“.','Пробај краћу реч, нпр. „разломци“, „НЗС“, „скупови“ или „углови“.')}</span></div>`;
    return;
  }
  listEl.innerHTML=lastResults.map((it,i)=>`
    <a class="search-result-item ${i===activeIdx?'active':''}" href="${it.url}" data-sr-idx="${i}" role="option" aria-selected="${i===activeIdx}">
      <span class="sr-icon" aria-hidden="true">${kindIcon(it.kind)}</span>
      <div class="sr-body">
        <strong>${pick(it.t)}</strong>
        <small>${kindLabel(it.kind)} · ${pick(AREAS[it.area])}</small>
      </div>
      ${itemBadge(it)}
      <b class="sr-arrow" aria-hidden="true">→</b>
    </a>
  `).join('');
}

function syncActive(){
  if(!listEl)return;
  const rows=listEl.querySelectorAll('.search-result-item');
  rows.forEach((el,i)=>{
    const on=i===activeIdx;
    el.classList.toggle('active',on);
    el.setAttribute('aria-selected',String(on));
    if(on)el.scrollIntoView({block:'nearest'});
  });
}

function renderModalCopy(){
  if(!modalBackdrop)return;
  modalBackdrop.setAttribute('aria-label',tx('Pretraga sajta MatematikON 5','Претрага сајта MatematikON 5'));
  if(inputEl){
    inputEl.placeholder=tx('Pretraži lekcije, formule, pojmove ili testove (npr. skraćivanje, NZS, uglovi)…','Претражи лекције, формуле, појмове или тестове (нпр. скраћивање, НЗС, углови)…');
    inputEl.setAttribute('aria-label',tx('Pretraga lekcija i testova','Претрага лекција и тестова'));
  }
  const closeBtn=modalBackdrop.querySelector('[data-search-close]');
  if(closeBtn)closeBtn.setAttribute('aria-label',tx('Zatvori pretragu','Затвори претрагу'));
  const foot=modalBackdrop.querySelector('.search-modal-foot');
  if(foot)foot.innerHTML=`<span>↑↓ ${tx('izbor','избор')}</span><span>↵ ${tx('otvori','отвори')}</span><span>Esc ${tx('zatvori','затвори')}</span>`;
  if(chipsEl){
    chipsEl.innerHTML=QUICK_CHIPS.map(c=>`<button type="button" class="search-chip" data-search-chip="${pick(c)}">${pick(c)}</button>`).join('');
    chipsEl.querySelectorAll('[data-search-chip]').forEach(btn=>btn.addEventListener('click',()=>{
      if(!inputEl)return;
      inputEl.value=btn.dataset.searchChip;
      renderResults();
      inputEl.focus();
    }));
  }
  renderResults();
}

function ensureModal(){
  if(modalBackdrop)return;
  modalBackdrop=document.createElement('div');
  modalBackdrop.className='search-modal-backdrop';
  modalBackdrop.setAttribute('role','dialog');
  modalBackdrop.setAttribute('aria-modal','true');
  modalBackdrop.setAttribute('aria-label','Pretraga sajta MatematikON 5');
  modalBackdrop.innerHTML=`
    <div class="search-modal">
      <div class="search-modal-head">
        <span class="search-input-icon" aria-hidden="true">🔍</span>
        <input type="search" class="search-modal-input" autocomplete="off" spellcheck="false" aria-label="Pretraga lekcija i testova">
        <button type="button" class="search-close-btn" data-search-close>✕</button>
      </div>
      <div class="search-chips" data-search-chips></div>
      <div class="search-meta" data-search-meta></div>
      <div class="search-results" role="listbox" data-search-results></div>
      <div class="search-modal-foot"></div>
    </div>
  `;
  document.body.appendChild(modalBackdrop);
  inputEl=modalBackdrop.querySelector('.search-modal-input');
  listEl=modalBackdrop.querySelector('[data-search-results]');
  metaEl=modalBackdrop.querySelector('[data-search-meta]');
  chipsEl=modalBackdrop.querySelector('[data-search-chips]');

  modalBackdrop.addEventListener('click',e=>{if(e.target===modalBackdrop)closeSearch()});
  modalBackdrop.querySelector('[data-search-close]')?.addEventListener('click',closeSearch);
  inputEl.addEventListener('input',renderResults);
  inputEl.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'&&lastResults.length){e.preventDefault();activeIdx=(activeIdx+1)%lastResults.length;syncActive()}
    else if(e.key==='ArrowUp'&&lastResults.length){e.preventDefault();activeIdx=(activeIdx-1+lastResults.length)%lastResults.length;syncActive()}
    else if(e.key==='Enter'&&lastResults[activeIdx]){e.preventDefault();location.href=lastResults[activeIdx].url}
    else if(e.key==='Escape'){e.preventDefault();closeSearch()}
  });
  renderModalCopy();
}

function openSearch(prefill=''){
  ensureModal();
  lastFocus=document.activeElement;
  if(prefill&&inputEl)inputEl.value=prefill;
  renderModalCopy();
  modalBackdrop.classList.add('active');
  document.body.classList.add('search-open');
  setTimeout(()=>{inputEl?.focus();inputEl?.select()},20);
}

function closeSearch(){
  if(!modalBackdrop)return;
  modalBackdrop.classList.remove('active');
  document.body.classList.remove('search-open');
  if(lastFocus&&typeof lastFocus.focus==='function')lastFocus.focus();
}

let headerBtn=null,homeBar=null;

function mountUi(){
  const controls=document.querySelector('.site-controls');
  if(controls&&!controls.querySelector('.search-trigger')){
    headerBtn=document.createElement('button');
    headerBtn.type='button';
    headerBtn.className='search-trigger';
    headerBtn.addEventListener('click',()=>openSearch());
    controls.insertBefore(headerBtn,controls.firstChild);
  }
  const areaSection=document.querySelector('#oblasti .area-card-grid');
  if(areaSection&&!document.querySelector('.home-search-bar')){
    homeBar=document.createElement('button');
    homeBar.type='button';
    homeBar.className='home-search-bar';
    homeBar.addEventListener('click',()=>openSearch());
    areaSection.parentNode.insertBefore(homeBar,areaSection);
  }
  renderLabels();
}

function renderLabels(){
  if(headerBtn){
    const lbl=tx('Pretraga','Претрага');
    headerBtn.innerHTML=`<span aria-hidden="true">🔍</span><em>${lbl}</em><kbd>Ctrl K</kbd>`;
    headerBtn.setAttribute('aria-label',tx('Pretraži lekcije i testove (Ctrl+K)','Претражи лекције и тестове (Ctrl+K)'));
    headerBtn.setAttribute('title',tx('Pretraga (Ctrl+K)','Претрага (Ctrl+K)'));
  }
  if(homeBar){
    homeBar.innerHTML=`<span aria-hidden="true">🔍</span><strong>${tx('Brza pretraga: ukucaj lekciju, pojam ili test (npr. skraćivanje, NZS, paralelogram)…','Брза претрага: укуцај лекцију, појам или тест (нпр. скраћивање, НЗС, паралелограм)…')}</strong><kbd>Ctrl K</kbd>`;
  }
  if(modalBackdrop?.classList.contains('active'))renderModalCopy();
}

document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
    e.preventDefault();
    if(modalBackdrop?.classList.contains('active'))closeSearch();
    else openSearch();
    return;
  }
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
    const tag=(document.activeElement?.tagName||'').toLowerCase();
    if(tag!=='input'&&tag!=='textarea'&&!document.activeElement?.isContentEditable){
      e.preventDefault();
      openSearch();
    }
  }
  if(e.key==='Escape'&&modalBackdrop?.classList.contains('active')){
    e.preventDefault();
    closeSearch();
  }
});

window.renderSiteSearch=renderLabels;
window.MatematikONSearch={open:openSearch,close:closeSearch,search:searchItems,norm,ITEMS};
mountUi();
})();
