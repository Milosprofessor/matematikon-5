(function(){
const NOTEBOOK_KEY='matematikon-notebook-v1';
const EXAM_KEY='matematikon-exams-v1';
let activeEntry=null,activeStage=null,currentSlide=0,activeFilter='all',mountedId=null,fsBound=false,pseudoFullscreen=false;
let openHints=new Set(),openSols=new Set();
let examSecondsLeft=45*60,examTimerId=null,examTimerRunning=false,examTimerForId=null,activeExamGroup='A',examTimerMode=45,speakingBtn=null;

function mathToSpeech(raw){
  return String(raw||'')
    .replace(/<br\s*\/?>/gi,'. ')
    .replace(/<[^>]+>/g,' ')
    .replace(/(\d+)\s*\/\s*(\d+)/g,'$1 kroz $2')
    .replace(/·/g,' puta ')
    .replace(/:/g,' podeljeno sa ')
    .replace(/[−-]/g,' minus ')
    .replace(/=/g,' jednako ')
    .replace(/≤/g,' manje ili jednako ')
    .replace(/≥/g,' veće ili jednako ')
    .replace(/≠/g,' različito od ')
    .replace(/°/g,' stepeni ')
    .replace(/[′']/g,' minuta ')
    .replace(/∈/g,' pripada ')
    .replace(/∉/g,' ne pripada ')
    .replace(/∪/g,' unija ')
    .replace(/∩/g,' presek ')
    .replace(/∖/g,' bez ')
    .replace(/⇒/g,' sledi ')
    .replace(/\s+/g,' ')
    .trim();
}
function stopSpeech(){
  try{window.speechSynthesis?.cancel()}catch(e){}
  if(speakingBtn){
    speakingBtn.classList.remove('is-speaking');
    speakingBtn.textContent='🔊 '+tx('Pročitaj','Прочитај');
    speakingBtn=null;
  }
}
function toggleSpeech(rawText,btn){
  if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined')return;
  if(speakingBtn===btn){stopSpeech();return}
  stopSpeech();
  const utter=new SpeechSynthesisUtterance(mathToSpeech(rawText));
  utter.lang='sr-RS';
  utter.rate=0.94;
  try{
    const voices=window.speechSynthesis.getVoices()||[];
    const sr=voices.find(v=>/^(?:sr|hr|bs)/i.test(v.lang));
    if(sr)utter.voice=sr;
  }catch(e){}
  speakingBtn=btn;
  btn.classList.add('is-speaking');
  btn.textContent='⏹ '+tx('Zaustavi','Заустави');
  utter.onend=()=>{if(speakingBtn===btn)stopSpeech()};
  utter.onerror=()=>{if(speakingBtn===btn)stopSpeech()};
  try{window.speechSynthesis.speak(utter)}catch(e){stopSpeech()}
}
function hasTts(){return typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined'}

function script(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(latn,cyrl){return script()==='latn'?latn:cyrl}
function pick(pair){if(Array.isArray(pair))return pair[script()==='latn'?0:1]||'';return pair||''}

function readNotebook(){
  try{
    const raw=JSON.parse(localStorage.getItem(NOTEBOOK_KEY));
    if(!raw||typeof raw!=='object')return{done:{}};
    raw.done=raw.done||{};
    return raw;
  }catch(e){return{done:{}}}
}
function writeNotebook(state){
  try{localStorage.setItem(NOTEBOOK_KEY,JSON.stringify(state))}catch(e){}
  return state;
}
function readExamState(){
  try{
    const raw=JSON.parse(localStorage.getItem(EXAM_KEY));
    if(!raw||typeof raw!=='object')return{scores:{}};
    raw.scores=raw.scores||{};
    return raw;
  }catch(e){return{scores:{}}}
}
function writeExamState(state){
  try{localStorage.setItem(EXAM_KEY,JSON.stringify(state))}catch(e){}
  return state;
}
function stopExamTimer(){
  if(examTimerId){clearInterval(examTimerId);examTimerId=null}
  examTimerRunning=false;
}
function formatExamClock(sec){
  const s=Math.max(0,Math.floor(sec));
  const m=Math.floor(s/60),r=s%60;
  return `${String(m).padStart(2,'0')}:${String(r).padStart(2,'0')}`;
}
function gradeForPoints(pts){
  if(pts>=85)return{num:5,cls:'g5',label:tx('Odličan (5)','Одличан (5)'),msg:tx('Odličan rezultat! Spreman si za pravi školski pismeni zadatak za čistu peticu.','Одличан резултат! Спреман си за прави школски писмени задатак за чисту петицу.')};
  if(pts>=70)return{num:4,cls:'g4',label:tx('Vrlo dobar (4)','Врло добар (4)'),msg:tx('Vrlo dobar rad! Pregledaj postupke na zadacima gde si izgubio poene i lako stižeš do petice.','Врло добар рад! Прегледај поступке на задацима где си изгубио поене и лако стижеш до петице.')};
  if(pts>=55)return{num:3,cls:'g3',label:tx('Dobar (3)','Добар (3)'),msg:tx('Solidna osnova! Ponovi srednje i složenije zadatke iz oblasti gde su bile greške.','Солидна основа! Понови средње и сложеније задатке из области где су биле грешке.')};
  if(pts>=40)return{num:2,cls:'g2',label:tx('Dovoljan (2)','Довољан (2)'),msg:tx('Još malo vežbe je potrebno — prođi detaljno rešene primere u lekcijama pa uradi test ponovo.','Још мало вежбе је потребно — прођи детаљно решене примере у лекцијама па уради тест поново.')};
  return{num:1,cls:'g1',label:tx('Nedovoljan (1)','Недовољан (1)'),msg:tx('Ne brini — pogledaj korak-po-korak rešenja ispod, obnovi osnovne lekcije i pokušaj ponovo za dan-dva.','Не брини — погледај корак-по-корак решења испод, обнови основне лекције и покушај поново за дан-два.')};
}

const SAFE_TAG_RE=/(<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>)/gi;

/* Formatira sve matematičke razlomke (brojevne, algebarske, u zagradama i sa skraćivanjem ~15^1 / ~~8^2) u .math-fraction i bezbedno čuva < i > */
function fracHtml(num,den){
  return `<span class="math-fraction"><span>${num.trim()}</span><span>${den.trim()}</span></span>`;
}
function formatCancelTokens(s){
  return s.replace(/(~~?)(\d{1,4})([\^_])(\d{1,4})/g,(_,tilde,oldV,pos,newV)=>{
    const cls='math-cancel '+(pos==='^'?'math-cancel-top':'math-cancel-bot')+(tilde.length===2?' pair-2':'');
    const tag=pos==='^'?'sup':'sub';
    return `<span class="${cls}" title="${oldV} → ${newV}"><span class="math-cancel-old">${oldV}</span><${tag} class="math-cancel-new">${newV}</${tag}></span>`;
  });
}
function formatMath(input,isFormula=false){
  const str=String(input||'');
  const parts=str.split(SAFE_TAG_RE);
  const out=parts.map(part=>{
    if(SAFE_TAG_RE.test(part)){SAFE_TAG_RE.lastIndex=0;return part;}
    SAFE_TAG_RE.lastIndex=0;
    let s=part.replace(/&(?!(?:lt|gt|amp|quot|nbsp|#\d+);)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    /* 1. (izraz)/(izraz) */
    s=s.replace(/\(([^()<>]{1,64})\)\s*\/\s*\(([^()<>]{1,64})\)/g,(_,a,b)=>fracHtml(a,b));
    /* 2. (izraz)/atom */
    s=s.replace(/\(([^()<>]{1,64})\)\s*\/\s*(~~?\d{1,4}[\^_]\d{1,4}|\d{1,4}[a-z]?|[a-zA-Zαβγ]|imenilac|именилац)(?![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])/g,(_,a,b)=>fracHtml(a,b));
    /* 3. atom/(izraz) */
    s=s.replace(/(?<![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/~])(\|[A-Z]{2}\||~~?\d{1,4}[\^_]\d{1,4}|\d{1,4}[a-z]?|[a-zA-Zαβγ])\s*\/\s*\(([^()<>]{1,64})\)/g,(_,a,b)=>fracHtml(a,b));
    /* 4. atom/atom (npr. 3/4, 1/1000, a/c, ~15^1/~~4_1, 3k/5k, |AB|/2, α/2) */
    s=s.replace(/(?<![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/~])(\|[A-Z]{2}\||~~?\d{1,4}[\^_]\d{1,4}|\d{1,4}[a-z]?|[a-zαβγ])\/(~~?\d{1,4}[\^_]\d{1,4}|\d{1,4}[a-z]?|[a-zαβγ])(?![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])/g,(_,a,b)=>fracHtml(a,b));
    /* 5. Spreči prelamanje mešovitog broja (npr. "1 7/8") i zaostale tačke/zareza iza razlomka */
    const FRAC_RE='<span class="math-fraction"><span>[^<]*<\\/span><span>[^<]*<\\/span><\\/span>';
    s=s.replace(new RegExp('(^|[\\s(„])(\\d{1,3})\\s+('+FRAC_RE+')([.,;:?!])?','g'),(_,pre,whole,fr,punct)=>`${pre}<span class="math-nowrap">${whole} ${fr}${punct||''}</span>`);
    s=s.replace(new RegExp('('+FRAC_RE+')([.,;:?!])(?!<\\/span>)','g'),'<span class="math-nowrap">$1$2</span>');
    /* 6. Vizuelno precrtavanje pri skraćivanju (~15^1, ~4_1, ~~8^2, ~~4_1) */
    s=formatCancelTokens(s);
    if(isFormula){
      s=s.replace(/\s{2,}\|\s{2,}/g,'<span class="formula-sep" aria-hidden="true"></span>');
      s=s.replace(/\(([a-z]\s*≠\s*0(?:,\s*[a-z]\s*≠\s*0)*)\)/g,'<span class="formula-cond">($1)</span>');
    }
    return s;
  }).join('');
  return out;
}

function stripHtml(html){
  return String(html||'')
    .replace(/<span class="math-cancel[^>]*><span class="math-cancel-old">([^<]+)<\/span><(?:sup|sub) class="math-cancel-new">([^<]+)<\/(?:sup|sub)><\/span>/g,'$1→$2')
    .replace(/~~?(\d{1,4})[\^_](\d{1,4})/g,'$1→$2')
    .replace(/<span class="math-fraction"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,'$1/$2')
    .replace(/<br\s*\/?>/gi,'\n')
    .replace(/<\/(?:p|li|div|h[1-6])>/gi,'\n')
    .replace(SAFE_TAG_RE,'')
    .replace(/&nbsp;/g,' ')
    .replace(/&lt;/g,'<')
    .replace(/&gt;/g,'>')
    .replace(/&amp;/g,'&')
    .replace(/&quot;/g,'"')
    .replace(/\n{2,}/g,'\n')
    .trim();
}

function xmlEscape(s){
  return String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
}

/* Minimalni, 100% standardni ZIP (STORE) + OOXML PowerPoint (.pptx) generator */
const CRC_TABLE=(()=>{
  const t=new Uint32Array(256);
  for(let i=0;i<256;i++){
    let c=i;
    for(let k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);
    t[i]=c>>>0;
  }
  return t;
})();
function crc32(bytes){
  let c=0xFFFFFFFF;
  for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);
  return(c^0xFFFFFFFF)>>>0;
}
function utf8(str){
  if(typeof TextEncoder!=='undefined')return new TextEncoder().encode(str);
  const out=[];
  for(let i=0;i<str.length;i++){
    let code=str.charCodeAt(i);
    if(code<0x80)out.push(code);
    else if(code<0x800)out.push(0xC0|(code>>6),0x80|(code&0x3F));
    else if(code>=0xD800&&code<=0xDBFF&&i+1<str.length){
      const next=str.charCodeAt(++i);
      const cp=((code-0xD800)<<10)+(next-0xDC00)+0x10000;
      out.push(0xF0|(cp>>18),0x80|((cp>>12)&0x3F),0x80|((cp>>6)&0x3F),0x80|(cp&0x3F));
    }else out.push(0xE0|(code>>12),0x80|((code>>6)&0x3F),0x80|(code&0x3F));
  }
  return new Uint8Array(out);
}
function buildZip(files){
  const localParts=[],centralParts=[];
  let offset=0;
  for(const file of files){
    const nameBytes=utf8(file.name);
    const dataBytes=typeof file.data==='string'?utf8(file.data):file.data;
    const crc=crc32(dataBytes);
    const len=dataBytes.length;
    const lh=new Uint8Array(30+nameBytes.length);
    const lv=new DataView(lh.buffer);
    lv.setUint32(0,0x04034b50,true);
    lv.setUint16(4,20,true);
    lv.setUint16(6,0x0800,true);
    lv.setUint16(8,0,true);
    lv.setUint16(10,0,true);
    lv.setUint16(12,0,true);
    lv.setUint32(14,crc,true);
    lv.setUint32(18,len,true);
    lv.setUint32(22,len,true);
    lv.setUint16(26,nameBytes.length,true);
    lv.setUint16(28,0,true);
    lh.set(nameBytes,30);
    localParts.push(lh,dataBytes);

    const ch=new Uint8Array(46+nameBytes.length);
    const cv=new DataView(ch.buffer);
    cv.setUint32(0,0x02014b50,true);
    cv.setUint16(4,20,true);
    cv.setUint16(6,20,true);
    cv.setUint16(8,0x0800,true);
    cv.setUint16(10,0,true);
    cv.setUint16(12,0,true);
    cv.setUint16(14,0,true);
    cv.setUint32(16,crc,true);
    cv.setUint32(20,len,true);
    cv.setUint32(24,len,true);
    cv.setUint16(28,nameBytes.length,true);
    cv.setUint16(30,0,true);
    cv.setUint16(32,0,true);
    cv.setUint16(34,0,true);
    cv.setUint16(36,0,true);
    cv.setUint32(38,0,true);
    cv.setUint32(42,offset,true);
    ch.set(nameBytes,46);
    centralParts.push(ch);

    offset+=lh.length+len;
  }
  const cdSize=centralParts.reduce((a,b)=>a+b.length,0);
  const eocd=new Uint8Array(22);
  const ev=new DataView(eocd.buffer);
  ev.setUint32(0,0x06054b50,true);
  ev.setUint16(4,0,true);
  ev.setUint16(6,0,true);
  ev.setUint16(8,files.length,true);
  ev.setUint16(10,files.length,true);
  ev.setUint32(12,cdSize,true);
  ev.setUint32(16,offset,true);
  ev.setUint16(20,0,true);

  const total=offset+cdSize+22;
  const out=new Uint8Array(total);
  let pos=0;
  for(const p of localParts){out.set(p,pos);pos+=p.length}
  for(const p of centralParts){out.set(p,pos);pos+=p.length}
  out.set(eocd,pos);
  return out;
}

function buildSlidesData(data,lessonTitle,areaTitle){
  const s=script();
  const tr=pair=>Array.isArray(pair)?pair[s==='latn'?0:1]:(pair||'');
  const goals=(data.goals||[]).map(tr);
  const steps=(data.strategy||[]).map(tr);
  const ex1=data.examples[0];
  const ex2=data.examples[1]||data.examples[0];
  return [
    {
      kicker:tx('MATEMATIKON 5 · PREZENTACIJA LEKCIJE','MATEMATIKON 5 · ПРЕЗЕНТАЦИЈА ЛЕКЦИЈЕ'),
      title:lessonTitle,
      subtitle:areaTitle,
      lead:tr(data.summary),
      bullets:goals,
      bulletsHeading:tx('Šta ćeš naučiti u ovoj lekciji:','Шта ћеш научити у овој лекцији:'),
      badge:tx('UVOD','УВОД')
    },
    {
      kicker:tx('KLJUČNA IDEJA I PRAVILO','КЉУЧНА ИДЕЈА И ПРАВИЛО'),
      title:tx('Definicija i glavna formula','Дефиниција и главна формула'),
      formula:tr(data.formula),
      lead:tr(data.keyIdea),
      bullets:(data.keyFacts||[]).map(tr),
      bulletsHeading:tx('Zapamti ove osobine:','Запамти ове особине:'),
      badge:tx('TEORIJA','ТЕОРИЈА')
    },
    {
      kicker:tx('METOD RADA U SVESCI','МЕТОД РАДА У СВЕСЦИ'),
      title:tx('Kako rešavamo zadatke korak po korak','Како решавамо задатке корак по корак'),
      bullets:steps,
      note:tr(data.pitfall),
      noteHeading:tx('Česta greška na koju treba paziti','Честа грешка на коју треба пазити'),
      badge:tx('POSTUPAK','ПОСТУПАК')
    },
    {
      kicker:tx('VOĐENI PRIMER 1 (OSNOVNI / SREDNJI)','ВОЂЕНИ ПРИМЕР 1 (ОСНОВНИ / СРЕДЊИ)'),
      title:tr(ex1.title),
      lead:tr(ex1.statement),
      bullets:(ex1.steps||[]).map(tr),
      answer:tr(ex1.answer),
      badge:tx('PRIMER 1','ПРИМЕР 1')
    },
    {
      kicker:tx('VOĐENI PRIMER 2 (SLOŽENIJI ZADATAK)','ВОЂЕНИ ПРИМЕР 2 (СЛОЖЕНИЈИ ЗАДАТАК)'),
      title:tr(ex2.title),
      lead:tr(ex2.statement),
      bullets:(ex2.steps||[]).map(tr),
      answer:tr(ex2.answer),
      badge:tx('PRIMER 2','ПРИМЕР 2')
    },
    {
      kicker:tx('SAŽETAK ZA SVESKU I VEŽBANJE','САЖЕТАК ЗА СВЕСКУ И ВЕЖБАЊЕ'),
      title:tx('Podsetnik pred samostalan rad','Подсетник пред самосталан рад'),
      formula:tr(data.formula),
      bullets:[
        tr(data.remember),
        tx('Otvori svesku i uradi najmanje po jedan zadatak iz svakog nivoa ispod prezentacije.','Отвори свеску и уради најмање по један задатак из сваког нивоа испод презентације.'),
        tx('Prvo probaj samostalno, zatim koristi dugme „Pomoć“, a rešenje otvori tek za proveru.','Прво пробај самостално, затим користи дугме „Помоћ“, а решење отвори тек за проверу.')
      ],
      badge:tx('SAŽETAK','САЖЕТАК')
    }
  ];
}

const AREA_PPT_COLORS={
  prirodni:{main:'4F46E5',accent:'0EA5E9',soft:'EEF2FF'},
  deljivost:{main:'6D28D9',accent:'10B981',soft:'F3EFFF'},
  skupovi:{main:'7C3AED',accent:'EC4899',soft:'F5F0FF'},
  razlomci:{main:'5B32D6',accent:'F59E0B',soft:'F4F0FF'},
  geometrija:{main:'2563EB',accent:'14B8A6',soft:'EFF6FF'},
  testovi:{main:'6D28D9',accent:'EAB308',soft:'F5F0FF'}
};

function pptPara(text,opts={}){
  const sz=opts.sz||1700,b=opts.bold?' b="1"':'',clr=opts.color||'1F1B3A',algn=opts.align?` algn="${opts.align}"`:'',spcAft=opts.spcAft!==undefined?opts.spcAft:80000;
  return `<a:p><a:pPr${algn} spcAft="${spcAft}"/><a:r><a:rPr lang="sr-RS" sz="${sz}"${b} dirty="0"><a:solidFill><a:srgbClr val="${clr}"/></a:solidFill><a:latin typeface="Calibri"/><a:cs typeface="Calibri"/></a:rPr><a:t>${xmlEscape(stripHtml(text))}</a:t></a:r></a:p>`;
}

function pptBox(id,name,x,y,cx,cy,paras,opts={}){
  const geom=opts.rect?'rect':'roundRect';
  const fill=opts.fill?`<a:solidFill><a:srgbClr val="${opts.fill}"/></a:solidFill>`:'<a:noFill/>';
  const ln=opts.stroke?`<a:ln w="${opts.strokeW||19050}"><a:solidFill><a:srgbClr val="${opts.stroke}"/></a:solidFill></a:ln>`:'<a:ln><a:noFill/></a:ln>';
  const anchor=opts.anchor||'t';
  const lIns=opts.padX!==undefined?opts.padX:160000,tIns=opts.padY!==undefined?opts.padY:110000;
  const body=paras&&paras.length?paras.join(''):'<a:p><a:endParaRPr lang="sr-RS"/></a:p>';
  return `<p:sp><p:nvSpPr><p:cNvPr id="${id}" name="${xmlEscape(name)}"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="${geom}"><a:avLst/></a:prstGeom>${fill}${ln}</p:spPr><p:txBody><a:bodyPr wrap="square" lIns="${lIns}" rIns="${lIns}" tIns="${tIns}" bIns="${tIns}" anchor="${anchor}"/><a:lstStyle/>${body}</p:txBody></p:sp>`;
}

function pptPic(id,name,rId,x,y,cx,cy){
  return `<p:pic><p:nvPicPr><p:cNvPr id="${id}" name="${xmlEscape(name)}"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr><p:blipFill><a:blip r:embed="${rId}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill><p:spPr><a:xfrm><a:off x="${x}" y="${y}"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="roundRect"><a:avLst/></a:prstGeom><a:ln><a:noFill/></a:ln></p:spPr></p:pic>`;
}

function slideXml(slide,idx,total,meta={}){
  const pal=AREA_PPT_COLORS[meta.area]||AREA_PPT_COLORS.razlomci;
  const shapes=[];
  let sid=2;
  const add=(s)=>{shapes.push(s);sid++;};

  /* Gornja traka u boji oblasti + limeta linija + bedž slajda */
  add(pptBox(sid,'HeaderBg',0,0,12192000,1280000,[],{rect:true,fill:'211942'}));
  add(pptBox(sid,'AccentBar',0,1280000,12192000,72000,[],{rect:true,fill:pal.accent}));
  add(pptBox(sid,'LimeTip',9400000,1280000,2792000,72000,[],{rect:true,fill:'D7FF64'}));
  add(pptBox(sid,'HeaderText',480000,140000,9000000,1040000,[
    pptPara(stripHtml(slide.kicker),{sz:1200,bold:true,color:'D7FF64',spcAft:35000}),
    pptPara(stripHtml(slide.title),{sz:2400,bold:true,color:'FFFFFF',spcAft:0})
  ],{anchor:'ctr',padX:0,padY:0}));
  add(pptBox(sid,'SlideBadge',9680000,360000,2040000,540000,[
    pptPara(`${slide.badge} · ${idx+1}/${total}`,{sz:1300,bold:true,color:'211942',align:'ctr',spcAft:0})
  ],{fill:'D7FF64',anchor:'ctr',padX:80000,padY:40000}));

  const imgRid=meta.imgRid||null;

  /* SLAJD 1: UVOD — levo uvod + 3 kartice ciljeva, desno ilustracija + motivacija */
  if(idx===0){
    if(slide.subtitle)add(pptBox(sid,'AreaChip',480000,1560000,3400000,400000,[pptPara('✨ '+slide.subtitle,{sz:1300,bold:true,color:pal.main,spcAft:0})],{fill:pal.soft,stroke:pal.main,strokeW:12700,anchor:'ctr',padY:40000}));
    if(slide.lead)add(pptBox(sid,'Lead',480000,2060000,6650000,980000,[pptPara(slide.lead,{sz:1650,color:'252042',spcAft:0})],{padX:40000,padY:40000}));
    add(pptBox(sid,'GoalsHead',480000,3100000,6650000,380000,[pptPara('🎯 '+(slide.bulletsHeading||''),{sz:1450,bold:true,color:pal.main,spcAft:0})],{padX:40000,padY:20000}));
    (slide.bullets||[]).slice(0,3).forEach((b,i)=>{
      const y=3540000+i*1010000;
      add(pptBox(sid,`GoalCard${i}`,480000,y,6650000,880000,[
        pptPara(`0${i+1}   ${b}`,{sz:1450,color:'1F1B3A',spcAft:0})
      ],{fill:'FFFFFF',stroke:'DCD5F2',strokeW:12700,anchor:'ctr'}));
    });
    /* Desna vizuelna kartica sa PNG ilustracijom */
    add(pptBox(sid,'VisualCard',7420000,1560000,4290000,4920000,[],{fill:'F2EEFF',stroke:'D5CBF5',strokeW:15875}));
    if(imgRid){
      add(pptPic(sid,'LessonVisual',imgRid,7640000,1780000,3850000,2530000));
    }
    add(pptBox(sid,'VisualCap',7640000,4520000,3850000,1720000,[
      pptPara('🚀 '+tx('Spreman za novu lekciju?','Спреман за нову лекцију?'),{sz:1550,bold:true,color:'211942',spcAft:60000}),
      pptPara(tx('Kreni korak po korak — sve postaje jasno uz primere i rad u svesci!','Крени корак по корак — све постаје јасно уз примере и рад у свесци!'),{sz:1350,color:'554F72',spcAft:0})
    ],{fill:'FFFFFF',stroke:'DFD8F5',strokeW:12700,anchor:'ctr'}));
  }
  /* SLAJD 2: TEORIJA — Hero formula gore, dole levo ideja + osobine, dole desno PNG dijagram */
  else if(idx===1){
    if(slide.formula){
      add(pptBox(sid,'FormulaHero',480000,1540000,11230000,1040000,[
        pptPara(slide.formula,{sz:1850,bold:true,color:'271563',align:'ctr',spcAft:0})
      ],{fill:'EFEAFF',stroke:pal.main,strokeW:22225,anchor:'ctr'}));
    }
    if(slide.lead){
      add(pptBox(sid,'KeyIdea',480000,2760000,6650000,1260000,[
        pptPara('💡 '+tx('Ključna ideja','Кључна идеја'),{sz:1350,bold:true,color:'785206',spcAft:45000}),
        pptPara(slide.lead,{sz:1500,color:'4F3905',spcAft:0})
      ],{fill:'FFFBEB',stroke:'F5D87E',strokeW:15875,anchor:'ctr'}));
    }
    const factParas=[pptPara('⭐ '+(slide.bulletsHeading||''),{sz:1400,bold:true,color:pal.main,spcAft:70000})];
    (slide.bullets||[]).forEach(b=>factParas.push(pptPara('✓  '+b,{sz:1450,color:'211B3E',spcAft:65000})));
    add(pptBox(sid,'FactsCard',480000,4180000,6650000,2300000,factParas,{fill:'FFFFFF',stroke:'E1DAF5',strokeW:12700}));

    add(pptBox(sid,'VisualCard2',7420000,2760000,4290000,3720000,[],{fill:'F2EEFF',stroke:'D5CBF5',strokeW:15875}));
    if(imgRid){
      add(pptPic(sid,'TheoryVisual',imgRid,7640000,2940000,3850000,2530000));
    }
    add(pptBox(sid,'VisualCap2',7640000,5580000,3850000,720000,[
      pptPara('📐 '+tx('Vizuelni podsetnik za pamćenje','Визуелни подсетник за памћење'),{sz:1300,bold:true,color:'211942',align:'ctr',spcAft:0})
    ],{fill:'FFFFFF',stroke:'DFD8F5',strokeW:12700,anchor:'ctr',padY:40000}));
  }
  /* SLAJD 3: POSTUPAK — levo 3 koraka u karticama, desno štit + česta greška */
  else if(idx===2){
    const stepColors=[pal.main,pal.accent,'10B981'];
    (slide.bullets||[]).slice(0,4).forEach((b,i)=>{
      const h=1420000,y=1620000+i*1600000;
      const c=stepColors[i%stepColors.length];
      add(pptBox(sid,`StepCard${i}`,480000,y,6650000,h,[
        pptPara(`${tx('KORAK','КОРАК')} ${i+1}`,{sz:1250,bold:true,color:c,spcAft:45000}),
        pptPara(b,{sz:1550,color:'1F1B3A',spcAft:0})
      ],{fill:'FFFFFF',stroke:c,strokeW:22225,anchor:'ctr'}));
    });
    add(pptBox(sid,'WarnCard',7420000,1620000,4290000,4840000,[],{fill:'FFF9E6',stroke:'F0D379',strokeW:19050}));
    if(imgRid){
      add(pptPic(sid,'PitfallVisual',imgRid,7640000,1800000,3850000,2110000));
    }
    if(slide.note){
      add(pptBox(sid,'PitfallText',7640000,4060000,3850000,2180000,[
        pptPara('⚠️ '+(slide.noteHeading||tx('Pazi na zamku','Пази на замку')),{sz:1400,bold:true,color:'785206',spcAft:55000}),
        pptPara(slide.note,{sz:1380,color:'5E4406',spcAft:0})
      ],{fill:'FFFFFF',stroke:'F0D379',strokeW:12700,anchor:'ctr'}));
    }
  }
  /* SLAJD 4 i 5: VOĐENI PRIMERI — gore baner postavke, dole levo koraci + odgovor, dole desno Tabla primera */
  else if(idx===3||idx===4){
    const isAdv=idx===4;
    add(pptBox(sid,'ExBanner',480000,1520000,11230000,1120000,[
      pptPara((isAdv?'🚀 ':'✍️ ')+(slide.lead||''),{sz:1600,bold:true,color:'1F1B3A',spcAft:0})
    ],{fill:isAdv?'FDF2F8':'F2EEFF',stroke:isAdv?'EC4899':pal.main,strokeW:19050,anchor:'ctr'}));

    const steps=(slide.bullets||[]).slice(0,5);
    const stepParas=steps.map((b,i)=>pptPara(`${i+1}.  ${b}`,{sz:1500,color:'211B3E',spcAft:85000}));
    add(pptBox(sid,'ExSteps',480000,2820000,6650000,2620000,stepParas,{fill:'FFFFFF',stroke:'E1DAF5',strokeW:12700}));
    if(slide.answer){
      add(pptBox(sid,'ExAnswer',480000,5600000,6650000,880000,[
        pptPara('✅ '+tx('Odgovor: ','Одговор: ')+slide.answer,{sz:1550,bold:true,color:'14522D',spcAft:0})
      ],{fill:'EDFBF2',stroke:'6EE7B7',strokeW:19050,anchor:'ctr'}));
    }
    add(pptBox(sid,'ExBoard',7420000,2820000,4290000,3660000,[],{fill:isAdv?'FDF2F8':'F4F1FE',stroke:isAdv?'F3C4DC':'D5CBF5',strokeW:15875}));
    add(pptBox(sid,'ExRule',7640000,3020000,3850000,1780000,[
      pptPara('📐 '+tx('PRAVILO KOJE PRIMENJUJEMO','ПРАВИЛО КОЈЕ ПРИМЕЊУЈЕМО'),{sz:1200,bold:true,color:pal.main,spcAft:60000}),
      pptPara(meta.formula||'',{sz:1450,bold:true,color:'1F1747',align:'ctr',spcAft:0})
    ],{fill:'FFFFFF',stroke:'DCD5F2',strokeW:12700,anchor:'ctr'}));
    add(pptBox(sid,'ExTip',7640000,4960000,3850000,1320000,[
      pptPara('📓 '+(isAdv?tx('Izazov za šampione!','Изазов за шампионе!'):tx('Uredan zapis u svesci','Уредан запис у свесци')),{sz:1380,bold:true,color:'211942',spcAft:45000}),
      pptPara(isAdv?tx('Ovakve složenije zadatke često viđaš na pismenom!','Овакве сложеније задатке често виђаш на писменом!'):tx('Prepiši postupak korak po korak u svesku.','Препиши поступак корак по корак у свеску.'),{sz:1280,color:'554F72',spcAft:0})
    ],{fill:'FFFFFF',stroke:'DCD5F2',strokeW:12700,anchor:'ctr'}));
  }
  /* SLAJD 6: SAŽETAK — levo formula + zlatno pravilo + podsetnik, desno sveska PNG + motivacija */
  else{
    if(slide.formula){
      add(pptBox(sid,'SumFormula',480000,1560000,6650000,1120000,[
        pptPara(slide.formula,{sz:1600,bold:true,color:'271563',align:'ctr',spcAft:0})
      ],{fill:'EFEAFF',stroke:pal.main,strokeW:19050,anchor:'ctr'}));
    }
    add(pptBox(sid,'GoldenRule',480000,2860000,6650000,1740000,[
      pptPara('⭐ '+tx('Zlatno pravilo za pamćenje','Златно правило за памћење'),{sz:1400,bold:true,color:'785206',spcAft:55000}),
      pptPara((slide.bullets&&slide.bullets[0])||'',{sz:1550,color:'533B05',spcAft:0})
    ],{fill:'FFFBEB',stroke:'F3CD69',strokeW:19050,anchor:'ctr'}));
    add(pptBox(sid,'NextSteps',480000,4780000,6650000,1700000,[
      pptPara('📓 '+((slide.bullets&&slide.bullets[1])||''),{sz:1380,color:'1F1B3A',spcAft:65000}),
      pptPara('💡 '+((slide.bullets&&slide.bullets[2])||''),{sz:1380,color:'1F1B3A',spcAft:0})
    ],{fill:'FFFFFF',stroke:'DCD5F2',strokeW:12700,anchor:'ctr'}));

    add(pptBox(sid,'SumVisualCard',7420000,1560000,4290000,4920000,[],{fill:'EFFCF5',stroke:'A7F3D0',strokeW:15875}));
    if(imgRid){
      add(pptPic(sid,'SummaryVisual',imgRid,7640000,1780000,3850000,2280000));
    }
    add(pptBox(sid,'SumCap',7640000,4320000,3850000,1920000,[
      pptPara('🏆 '+tx('Odličan posao!','Одличан посао!'),{sz:1700,bold:true,color:'14522D',spcAft:60000}),
      pptPara(tx('Otvori svesku i uradi 6 zadataka po nivoima na platformi MatematikON 5.','Отвори свеску и уради 6 задатака по нивоима на платформи MatematikON 5.'),{sz:1350,color:'345345',spcAft:0})
    ],{fill:'FFFFFF',stroke:'B7EACD',strokeW:12700,anchor:'ctr'}));
  }

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="F8F7FC"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      ${shapes.join('\n      ')}
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`;
}

function buildPptxBytes(data,lessonTitle,areaTitle,opts={}){
  const slides=buildSlidesData(data,lessonTitle,areaTitle);
  const files=[];
  const imgs=opts.images||{};
  const mediaMap={};
  let mediaIdx=0;
  for(const key of ['topic','pitfall','summary']){
    if(imgs[key]&&imgs[key].length){
      mediaIdx++;
      const fname=`image${mediaIdx}.png`;
      mediaMap[key]=fname;
      files.push({name:`ppt/media/${fname}`,data:imgs[key]});
    }
  }
  const hasPng=mediaIdx>0;
  const slideOverrides=slides.map((_,i)=>`<Override PartName="/ppt/slides/slide${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('');
  files.push({
    name:'[Content_Types].xml',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${hasPng?'<Default Extension="png" ContentType="image/png"/>':''}<Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${slideOverrides}</Types>`
  });
  files.push({
    name:'_rels/.rels',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="ppt/presentation.xml"/></Relationships>`
  });
  const sldIdLst=slides.map((_,i)=>`<p:sldId id="${256+i}" r:id="rId${i+2}"/>`).join('');
  const presRels=slides.map((_,i)=>`<Relationship Id="rId${i+2}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide${i+1}.xml"/>`).join('');
  files.push({
    name:'ppt/presentation.xml',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:presentation xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst>${sldIdLst}</p:sldIdLst><p:sldSz cx="12192000" cy="6858000" type="screen16x9"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>`
  });
  files.push({
    name:'ppt/_rels/presentation.xml.rels',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="slideMasters/slideMaster1.xml"/>${presRels}</Relationships>`
  });
  files.push({
    name:'ppt/slideMasters/slideMaster1.xml',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldMaster xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld><p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/><p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst></p:sldMaster>`
  });
  files.push({
    name:'ppt/slideMasters/_rels/slideMaster1.xml.rels',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/theme" Target="../theme/theme1.xml"/></Relationships>`
  });
  files.push({
    name:'ppt/slideLayouts/slideLayout1.xml',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><p:sldLayout xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main" type="blank"><p:cSld><p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr/></p:spTree></p:cSld><p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>`
  });
  files.push({
    name:'ppt/slideLayouts/_rels/slideLayout1.xml.rels',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="../slideMasters/slideMaster1.xml"/></Relationships>`
  });
  files.push({
    name:'ppt/theme/theme1.xml',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><a:theme xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" name="MatematikON"><a:themeElements><a:clrScheme name="MatematikON"><a:dk1><a:srgbClr val="17142E"/></a:dk1><a:lt1><a:srgbClr val="FFFFFF"/></a:lt1><a:dk2><a:srgbClr val="241D43"/></a:dk2><a:lt2><a:srgbClr val="F8F7FC"/></a:lt2><a:accent1><a:srgbClr val="5B32D6"/></a:accent1><a:accent2><a:srgbClr val="D7FF64"/></a:accent2><a:accent3><a:srgbClr val="7C4DFF"/></a:accent3><a:accent4><a:srgbClr val="2C9B50"/></a:accent4><a:accent5><a:srgbClr val="E65D8F"/></a:accent5><a:accent6><a:srgbClr val="6D6980"/></a:accent6><a:hlink><a:srgbClr val="5B32D6"/></a:hlink><a:folHlink><a:srgbClr val="7C4DFF"/></a:folHlink></a:clrScheme><a:fontScheme name="MatematikON"><a:majorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Calibri"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="MatematikON"><a:fillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:fillStyleLst><a:lnStyleLst><a:ln w="9525"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="19050"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln><a:ln w="25400"><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:ln></a:lnStyleLst><a:effectStyleLst><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle><a:effectStyle><a:effectLst/></a:effectStyle></a:effectStyleLst><a:bgFillStyleLst><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill><a:solidFill><a:schemeClr val="phClr"/></a:solidFill></a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>`
  });
  const slideImgKey=[ 'topic', 'topic', 'pitfall', null, null, 'summary' ];
  const lessonFormula=pick(data.formula);
  slides.forEach((sl,i)=>{
    const k=slideImgKey[i];
    const mediaFile=k?mediaMap[k]:null;
    const imgRid=mediaFile?'rId2':null;
    files.push({name:`ppt/slides/slide${i+1}.xml`,data:slideXml(sl,i,slides.length,{area:opts.area||'razlomci',imgRid,formula:lessonFormula})});
    const extraRel=mediaFile?`<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/${mediaFile}"/>`:'';
    files.push({name:`ppt/slides/_rels/slide${i+1}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/>${extraRel}</Relationships>`});
  });
  return buildZip(files);
}

function svgToPngBytes(svgMarkup,width=960,height=630){
  return new Promise(resolve=>{
    if(!svgMarkup||typeof document==='undefined'||typeof Image==='undefined'){resolve(null);return}
    try{
      let clean=svgMarkup
        .replace(/var\(--ppt-svg-bg\)/g,'#F3EFFF')
        .replace(/var\(--ppt-svg-card\)/g,'#FFFFFF')
        .replace(/var\(--ppt-svg-ink\)/g,'#17142E')
        .replace(/var\(--ppt-svg-muted\)/g,'#5D567A');
      if(!/xmlns=/.test(clean))clean=clean.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"');
      clean=clean.replace('<svg',`<svg width="${width}" height="${height}"`);
      const img=new Image();
      img.onload=()=>{
        try{
          const canvas=document.createElement('canvas');
          canvas.width=width;canvas.height=height;
          const ctx2d=canvas.getContext('2d');
          ctx2d.fillStyle='#F3EFFF';
          ctx2d.fillRect(0,0,width,height);
          ctx2d.drawImage(img,0,0,width,height);
          canvas.toBlob(blob=>{
            if(!blob){resolve(null);return}
            blob.arrayBuffer().then(buf=>resolve(new Uint8Array(buf))).catch(()=>resolve(null));
          },'image/png');
        }catch(e){resolve(null)}
      };
      img.onerror=()=>resolve(null);
      img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(clean);
    }catch(e){resolve(null)}
  });
}

async function downloadPptx(id,data,lessonTitle,areaTitle,area,btn){
  const prevLabel=btn?btn.textContent:'';
  if(btn){btn.disabled=true;btn.textContent='⏳ '+tx('Pripremam .pptx…','Припремам .pptx…')}
  try{
    const [topic,pitfall,summary]=await Promise.all([
      svgToPngBytes(lessonSvg(id),960,630),
      svgToPngBytes(roleSvg('pitfall-shield'),960,528),
      svgToPngBytes(roleSvg('summary-rocket'),960,570)
    ]);
    const bytes=buildPptxBytes(data,lessonTitle,areaTitle,{area,images:{topic,pitfall,summary}});
    const blob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;
    a.download=`MatematikON-5-${id}.pptx`;
    document.body.appendChild(a);
    a.click();
    setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},500);
  }finally{
    if(btn){btn.disabled=false;btn.textContent=prevLabel}
  }
}

function levelInfo(lvl){
  const map={
    basic:{cls:'basic',icon:'🟢',label:tx('Osnovni nivo','Основни ниво')},
    medium:{cls:'medium',icon:'🟡',label:tx('Srednji nivo','Средњи ниво')},
    advanced:{cls:'advanced',icon:'🔴',label:tx('Složeniji zadatak','Сложенији задатак')}
  };
  return map[lvl]||map.medium;
}

function lessonSvg(id){
  return window.MatematikONLessonVisuals?window.MatematikONLessonVisuals.forLesson(id):'';
}
function roleSvg(key){
  return window.MatematikONLessonVisuals?window.MatematikONLessonVisuals.getSvg(key):'';
}

function renderSlideHtml(slide,idx,total,ctx){
  const head=`
    <div class="ppt-slide-head">
      <span class="ppt-slide-kicker">${formatMath(slide.kicker)}</span>
      <span class="ppt-slide-badge">${slide.badge} · ${idx+1}/${total}</span>
    </div>
  `;

  /* Slajd 1: UVOD — 2 kolone (naslov + ciljevi kartice | ilustracija lekcije + motivacija) */
  if(idx===0){
    return `
      ${head}
      <div class="ppt-grid ppt-grid-hero">
        <div class="ppt-col-main">
          <div class="ppt-area-chip">✨ ${formatMath(slide.subtitle||'')}</div>
          <h3 class="ppt-slide-title ppt-title-xl">${formatMath(slide.title)}</h3>
          ${slide.lead?`<p class="ppt-slide-lead">${formatMath(slide.lead)}</p>`:''}
          ${slide.bullets&&slide.bullets.length?`
            <div class="ppt-goals-wrap">
              <p class="ppt-slide-list-head">🎯 ${formatMath(slide.bulletsHeading||'')}</p>
              <div class="ppt-goal-cards">
                ${slide.bullets.map((b,i)=>`<div class="ppt-goal-card"><span>0${i+1}</span><p>${formatMath(b)}</p></div>`).join('')}
              </div>
            </div>
          `:''}
        </div>
        <aside class="ppt-visual-card">
          ${lessonSvg(ctx.id)}
          <div class="ppt-visual-caption">
            <strong>🚀 ${tx('Spreman za novu lekciju?','Спреман за нову лекцију?')}</strong>
            <span>${tx('Kreni korak po korak — sve postaje jasno uz primere i svesku!','Крени корак по корак — све постаје јасно уз примере и свеску!')}</span>
          </div>
        </aside>
      </div>
    `;
  }

  /* Slajd 2: TEORIJA — Hero formula gore + 2 kolone (Ključna ideja & osobine | Matematički dijagram lekcije) */
  if(idx===1){
    return `
      ${head}
      <h3 class="ppt-slide-title">${formatMath(slide.title)}</h3>
      ${slide.formula?`<div class="ppt-slide-formula ppt-formula-hero">${formatMath(slide.formula,true)}</div>`:''}
      <div class="ppt-grid ppt-grid-theory">
        <div class="ppt-col-main">
          ${slide.lead?`<div class="ppt-idea-box"><strong>💡 ${tx('Ključna ideja','Кључна идеја')}</strong><p>${formatMath(slide.lead)}</p></div>`:''}
          ${slide.bullets&&slide.bullets.length?`
            <p class="ppt-slide-list-head">⭐ ${formatMath(slide.bulletsHeading||'')}</p>
            <ul class="ppt-fact-cards">${slide.bullets.map(b=>`<li><i>✓</i><span>${formatMath(b)}</span></li>`).join('')}</ul>
          `:''}
        </div>
        <aside class="ppt-visual-card compact">
          ${lessonSvg(ctx.id)}
          <div class="ppt-visual-caption">
            <strong>📐 ${tx('Vizuelni podsetnik','Визуелни подсетник')}</strong>
            <span>${tx('Slika i formula zajedno najlakše ostaju u pamćenju.','Слика и формула заједно најлакше остају у памћењу.')}</span>
          </div>
        </aside>
      </div>
    `;
  }

  /* Slajd 3: POSTUPAK — Levo koraci u karticama, desno Detektiv za greške sa ilustracijom */
  if(idx===2){
    return `
      ${head}
      <h3 class="ppt-slide-title">${formatMath(slide.title)}</h3>
      <div class="ppt-grid ppt-grid-steps">
        <div class="ppt-col-main">
          <div class="ppt-stepper">
            ${(slide.bullets||[]).map((b,i)=>`
              <div class="ppt-step-card">
                <div class="ppt-step-num">${tx('Korak','Корак')} ${i+1}</div>
                <p>${formatMath(b)}</p>
              </div>
            `).join('')}
          </div>
        </div>
        <aside class="ppt-visual-card warn-card">
          ${roleSvg('pitfall-shield')}
          ${slide.note?`<div class="ppt-slide-note"><strong>⚠️ ${formatMath(slide.noteHeading||tx('Pazi na zamku:','Пази на замку:'))}</strong><p>${formatMath(slide.note)}</p></div>`:''}
        </aside>
      </div>
    `;
  }

  /* Slajd 4 i 5: VOĐENI PRIMERI — Postavka + koraci levo, desno Tabla ovog konkretnog primera (primenjeno pravilo + šema rešenja) */
  if(idx===3||idx===4){
    const isAdv=idx===4;
    const stepCount=(slide.bullets||[]).length;
    return `
      ${head}
      <div class="ppt-example-banner ${isAdv?'is-adv':''}">
        <span class="ppt-example-icon">${isAdv?'🚀':'✍️'}</span>
        <div>
          <h3 class="ppt-slide-title">${formatMath(slide.title)}</h3>
          ${slide.lead?`<p class="ppt-slide-lead">${formatMath(slide.lead)}</p>`:''}
        </div>
      </div>
      <div class="ppt-grid ppt-grid-example">
        <div class="ppt-col-main">
          <div class="ppt-example-steps">
            ${(slide.bullets||[]).map((b,i)=>`
              <div class="ppt-ex-step">
                <span>${i+1}</span>
                <p>${formatMath(b)}</p>
              </div>
            `).join('')}
          </div>
          ${slide.answer?`<div class="ppt-slide-answer"><strong>✅ ${tx('Odgovor:','Одговор:')}</strong> <span>${formatMath(slide.answer)}</span></div>`:''}
        </div>
        <aside class="ppt-visual-card ppt-example-board ${isAdv?'is-adv':''}">
          <div class="ppt-board-block">
            <span class="ppt-board-label">📐 ${tx('Pravilo koje primenjujemo','Правило које примењујемо')}</span>
            <div class="ppt-board-formula">${formatMath(ctx.formula||'',true)}</div>
          </div>
          <div class="ppt-board-flow" aria-hidden="true">
            <span>📋 ${tx('Postavka','Поставка')}</span>
            <i>→</i>
            <span>⚙️ ${stepCount} ${tx(stepCount===1?'korak':stepCount<5?'koraka':'koraka',stepCount===1?'корак':stepCount<5?'корака':'корака')}</span>
            <i>→</i>
            <span class="done">✅ ${tx('Rešenje','Решење')}</span>
          </div>
          <div class="ppt-visual-caption">
            <strong>📓 ${isAdv?tx('Izazov za šampione!','Изазов за шампионе!'):tx('Uredan zapis u svesci','Уредан запис у свесци')}</strong>
            <span>${isAdv?tx('Ovakve složenije zadatke često viđaš na pismenom — zapiši svaki korak!','Овакве сложеније задатке често виђаш на писменом — запиши сваки корак!'):tx('Prepiši ovaj postupak uredno u svesku, pa primeni isti redosled u zadacima.','Препиши овај поступак уредно у свеску, па примени исти редослед у задацима.')}</span>
          </div>
        </aside>
      </div>
    `;
  }

  /* Slajd 6: SAŽETAK I MOTIVACIJA — Zlatno pravilo + formula + motivaciona kartica sa napretkom u svesci */
  return `
    ${head}
    <h3 class="ppt-slide-title">${formatMath(slide.title)}</h3>
    <div class="ppt-grid ppt-grid-summary">
      <div class="ppt-col-main">
        ${slide.formula?`<div class="ppt-slide-formula">${formatMath(slide.formula,true)}</div>`:''}
        <div class="ppt-golden-box">
          <strong>⭐ ${tx('Zlatno pravilo za pamćenje','Златно правило за памћење')}</strong>
          <p>${formatMath((slide.bullets&&slide.bullets[0])||'')}</p>
        </div>
        <div class="ppt-next-tiles">
          <a href="#lekcija-sveska" class="ppt-next-tile"><span>📓</span><div><b>${tx('Otvori svesku','Отвори свеску')}</b><small>${tx('Čeka te 6 zadataka po nivoima ispod','Чека те 6 задатака по нивоима испод')}</small></div></a>
          <div class="ppt-next-tile"><span>💡</span><div><b>${tx('Samostalnost prvo','Самосталност прво')}</b><small>${tx('Koristi Pomoć, a rešenje samo za proveru','Користи Помоћ, а решење само за проверу')}</small></div></div>
        </div>
      </div>
      <aside class="ppt-visual-card summary-card">
        ${roleSvg('summary-rocket')}
        <div class="ppt-visual-caption">
          <strong>🏆 ${tx('Odličan posao!','Одличан посао!')}</strong>
          <span>${tx(`Urađeno u svesci: ${ctx.doneCount}/${ctx.totalTasks} zadataka`,`Урађено у свесци: ${ctx.doneCount}/${ctx.totalTasks} задатака`)}</span>
        </div>
      </aside>
    </div>
  `;
}

function renderWrittenExam(id,exam,container){
  const hasGroupB=Array.isArray(exam.tasksB)&&exam.tasksB.length>0;
  const grp=(activeExamGroup==='B'&&hasGroupB)?'B':'A';
  const storeKey=grp==='B'?`${id}:B`:id;
  const tasks=grp==='B'?exam.tasksB:(exam.tasks||[]);
  const totalPts=tasks.reduce((acc,t)=>acc+(Number(t.points)||0),0)||100;
  if(examTimerForId!==storeKey){
    stopExamTimer();
    examSecondsLeft=(examTimerMode||exam.durationMin||45)*60;
    examTimerForId=storeKey;
  }
  const exState=readExamState();
  const scoresMap=exState.scores[storeKey]||{};
  const groupLabel=grp==='B'?tx('Grupa B','Група Б'):tx('Grupa A','Група А');

  function summarizeList(list,map){
    let earned=0,graded=0;
    const tot=list.reduce((acc,t)=>acc+(Number(t.points)||0),0)||100;
    list.forEach((t,i)=>{
      const val=(map||{})[String(i)];
      if(val==='full'){earned+=t.points;graded++}
      else if(val==='half'){earned+=Math.round(t.points/2);graded++}
      else if(val==='zero'){graded++}
    });
    return{earned,graded,total:list.length,pct:tot?Math.round(earned/tot*100):0,grade:gradeForPoints(earned),complete:list.length>0&&graded===list.length};
  }
  function calcSummary(){return summarizeList(tasks,scoresMap)}
  function groupTabMeta(g){
    const list=g==='B'?(exam.tasksB||[]):(exam.tasks||[]);
    const map=readExamState().scores[g==='B'?`${id}:B`:id]||{};
    const s=summarizeList(list,map);
    if(s.complete)return `${s.earned}/100 · ${tx('Ocena','Оцена')} ${s.grade.num}`;
    if(s.graded>0)return `${tx('U toku','У току')}: ${s.graded}/${s.total}`;
    return g==='B'?tx('6 novih zadataka','6 нових задатака'):tx('Osnovni komplet (6 zadataka)','Основни комплет (6 задатака)');
  }

  const sum=calcSummary();
  const jumpBar=activeStage?.querySelector('#lesson-jump-bar');
  if(jumpBar){
    jumpBar.innerHTML=`
      <a href="#test-pismeni-sveska" class="jump-pill exam-pill">📝 ${tx('Pismeni test za svesku (45 min · 100p)','Писмени тест за свеску (45 мин · 100п)')}</a>
      <a href="#${id}" class="jump-pill">✓ ${tx('Brza provera (kviz)','Брза провера (квиз)')}</a>
    `;
  }

  function scorePanelInner(s){
    const tiers=[
      {n:1,range:'0–39'},{n:2,range:'40–54'},{n:3,range:'55–69'},{n:4,range:'70–84'},{n:5,range:'85–100'}
    ];
    const allGraded=s.graded===tasks.length&&tasks.length>0;
    const pillCls=allGraded?s.grade.cls:(s.graded?'in-progress':'pending');
    const pillHtml=allGraded
      ?`${tx('Ocena','Оцена')}: <b>${s.grade.label}</b>`
      :(s.graded?`${tx('Ocenjivanje u toku','Оцењивање у току')} (${s.graded}/${tasks.length})`:tx('Čeka tvoju ocenu','Чека твоју оцену'));
    const msgText=allGraded
      ?s.grade.msg
      :(s.graded
        ?tx(`Do sada osvojeno ${s.earned} poena (${s.graded}/${tasks.length} zadataka). Oceni sve zadatke da dobiješ konačnu školsku ocenu 1–5.`,`До сада освојено ${s.earned} поена (${s.graded}/${tasks.length} задатака). Оцени све задатке да добијеш коначну школску оцену 1–5.`)
        :tx('Reši svih 6 zadataka u svesci za 45 minuta bez gledanja rešenja, pa zatim otvori postupak i oceni svaki zadatak.','Реши свих 6 задатака у свесци за 45 минута без гледања решења, па затим отвори поступак и оцени сваки задатак.'));
    return `
      <div class="exam-score-top">
        <div>
          <span class="exam-score-kicker">${tx('SAMOPROVERA PISMENOG TESTA','САМОПРОВЕРА ПИСМЕНОГ ТЕСТА')} · ${groupLabel.toUpperCase()}</span>
          <div class="exam-score-main">
            <strong>${s.earned} / ${totalPts} ${tx('poena','поена')}</strong>
            <span class="exam-graded-count">(${tx('ocenjeno','оцењено')} ${s.graded}/${tasks.length})</span>
          </div>
        </div>
        <div class="exam-grade-pill ${pillCls}">
          ${pillHtml}
        </div>
      </div>
      <div class="notebook-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.pct}"><i style="width:${s.pct}%"></i></div>
      <p class="exam-score-msg">${msgText}</p>
      <div class="exam-grade-scale" aria-label="${tx('Skala ocenjivanja','Скала оцењивања')}">
        ${tiers.map(tr=>`<span class="${allGraded&&s.grade.num===tr.n?'active':''}">${tr.range} <b>${tr.n}</b></span>`).join('')}
        ${s.graded?`<button type="button" class="exam-reset-btn" data-exam-reset>↺ ${tx('Poništi bodove','Поништи бодове')}</button>`:''}
      </div>
    `;
  }

  container.innerHTML=`
    <section id="test-pismeni-sveska" class="studio-section exam-studio-section" aria-label="${tx('Pismeni test za rad u svesci','Писмени тест за рад у свесци')}">
      <div class="wrap">
        <div class="exam-print-sheet-head">
          <strong>MatematikON 5 — ${pick(exam.title)} · ${groupLabel}</strong>
          <div><span>${tx('Ime i prezime: ________________________','Име и презиме: ________________________')}</span><span>${tx('Odeljenje: ______','Одељење: ______')}</span><span>${tx('Datum: ____________','Датум: ____________')}</span><span>${tx('Poeni: ____ / 100','Поени: ____ / 100')}</span></div>
        </div>
        <div class="studio-head exam-head">
          <div>
            <p class="eyebrow">${tx('PRAVI ŠKOLSKI PISMENI TEST · 45 MINUTA · 100 POENA','ПРАВИ ШКОЛСКИ ПИСМЕНИ ТЕСТ · 45 МИНУТА · 100 ПОЕНА')}</p>
            <h1>${pick(exam.title)}</h1>
            <p class="studio-intro">${pick(exam.subtitle)}</p>
            <div class="exam-meta-chips">
              <span class="exam-meta-chip">✏️ <b>${tx('Pribor:','Прибор:')}</b> ${pick(exam.tools)}</span>
              <span class="exam-meta-chip">📋 <b>${tx('Struktura:','Структура:')}</b> 6 ${tx('višedelovnih zadataka (Osnovni → Srednji → Napredni)','вишеделовних задатака (Основни → Средњи → Напредни)')}</span>
            </div>
            <p class="exam-advice">💡 ${pick(exam.advice)}</p>
          </div>
          <aside class="exam-timer-box" aria-label="${tx('Tajmer za pismeni test','Тајмер за писмени тест')}">
            <span class="exam-timer-label">⏱ ${examTimerMode===0?tx('Slobodan tempo (bez tajmera)','Слободан темпо (без тајмера)'):tx(`Simulacija časa (${examTimerMode} min)`,`Симулација часа (${examTimerMode} мин)`)}</span>
            <div class="exam-timer-modes" role="group" aria-label="${tx('Izbor trajanja testa','Избор трајања теста')}">
              <button type="button" class="exam-mode-chip ${examTimerMode===45?'active':''}" data-exam-timer-mode="45">45 ${tx('min','мин')}</button>
              <button type="button" class="exam-mode-chip ${examTimerMode===60?'active':''}" data-exam-timer-mode="60">60 ${tx('min','мин')}</button>
              <button type="button" class="exam-mode-chip ${examTimerMode===0?'active':''}" data-exam-timer-mode="0">${tx('Bez tajmera','Без тајмера')}</button>
            </div>
            <strong class="exam-timer-clock ${examTimerMode===0?'free':(examSecondsLeft===0?'expired':examSecondsLeft<=600?'warn':'')}" data-exam-clock>${examTimerMode===0?'∞':formatExamClock(examSecondsLeft)}</strong>
            ${examTimerMode>0?`
            <div class="exam-timer-actions">
              <button type="button" class="ppt-action-btn primary" data-exam-timer-toggle>${examTimerRunning?'⏸ '+tx('Pauza','Пауза'):'▶ '+tx('Pokreni','Покрени')}</button>
              <button type="button" class="ppt-action-btn" data-exam-timer-reset>↺ ${tx('Reset','Ресет')}</button>
            </div>`:''}
            <button type="button" class="ppt-action-btn exam-print-btn" data-exam-print>🖨 ${tx('Odštampaj list za test','Одштампај лист за тест')}</button>
          </aside>
        </div>

        ${hasGroupB?`
        <div class="exam-group-switcher" role="tablist" aria-label="${tx('Izbor grupe pismenog testa','Избор групе писменог теста')}">
          <button type="button" role="tab" aria-selected="${grp==='A'}" class="exam-group-tab ${grp==='A'?'active':''}" data-exam-group="A">
            <span class="egt-title">📋 ${tx('Grupa A','Група А')}</span>
            <small class="egt-meta" data-exam-group-meta="A">${groupTabMeta('A')}</small>
          </button>
          <button type="button" role="tab" aria-selected="${grp==='B'}" class="exam-group-tab ${grp==='B'?'active':''}" data-exam-group="B">
            <span class="egt-title">📋 ${tx('Grupa B','Група Б')}</span>
            <small class="egt-meta" data-exam-group-meta="B">${groupTabMeta('B')}</small>
          </button>
        </div>`:''}

        <div class="exam-score-panel" data-exam-score-panel>
          ${scorePanelInner(sum)}
        </div>

        <div class="exam-task-list">
          ${tasks.map((task,idx)=>{
            const info=levelInfo(task.level);
            const hintOpen=openHints.has(idx);
            const solOpen=openSols.has(idx);
            const mark=scoresMap[String(idx)]||'';
            const halfPts=Math.round(task.points/2);
            return `
              <article class="nb-task-card exam-task-card ${info.cls} ${mark?'graded-'+mark:''}" data-exam-task="${idx}">
                <div class="nb-task-top">
                  <div class="nb-task-meta">
                    <span class="nb-task-num">${tx('Zadatak','Задатак')} ${idx+1}</span>
                    <span class="nb-level-badge ${info.cls}">${info.icon} ${info.label}</span>
                    <span class="exam-topic-tag">${pick(task.topic)}</span>
                  </div>
                  <span class="exam-points-badge">${task.points} ${tx('poena','поена')}</span>
                </div>
                <p class="nb-task-prompt exam-task-prompt">${formatMath(pick(task.prompt))}</p>
                <div class="nb-task-actions">
                  <button type="button" class="nb-btn hint-btn" data-nb-hint="${idx}" aria-expanded="${hintOpen}">💡 ${tx('Pomoć (nagoveštaj)','Помоћ (наговештај)')}</button>
                  <button type="button" class="nb-btn sol-btn" data-nb-sol="${idx}" aria-expanded="${solOpen}">${solOpen?tx('✕ Sakrij postupak i bodovanje','✕ Сакриј поступак и бодовање'):tx('✓ Prikaži ceo postupak i bodovanje','✓ Прикажи цео поступак и бодовање')}</button>
                  ${hasTts()?`<button type="button" class="nb-btn tts-btn" data-tts-exam="${idx}">🔊 ${tx('Pročitaj','Прочитај')}</button>`:''}
                </div>
                <div class="nb-panel nb-hint-panel" data-nb-hint-panel="${idx}" ${hintOpen?'':'hidden'}>
                  <strong>💡 ${tx('Nagoveštaj:','Наговештај:')}</strong>
                  <p>${formatMath(pick(task.hint))}</p>
                </div>
                <div class="nb-panel nb-sol-panel" data-nb-sol-panel="${idx}" ${solOpen?'':'hidden'}>
                  <strong>✍️ ${tx('Kompletan postupak u svesci:','Комплетан поступак у свесци:')}</strong>
                  <ol>${(task.steps||[]).map(st=>`<li>${formatMath(pick(st))}</li>`).join('')}</ol>
                  <p class="exam-rubric-box"><b>📋 ${tx('Bodovanje:','Бодовање:')}</b> ${formatMath(pick(task.rubric))}</p>
                  <p class="nb-final-ans"><b>${tx('Tačan odgovor:','Тачан одговор:')}</b> ${formatMath(pick(task.answer))}</p>
                </div>
                <div class="exam-self-grade" role="group" aria-label="${tx('Oceni svoj rad na zadatku','Оцени свој рад на задатку')} ${idx+1}">
                  <span>${tx('Oceni svoj rad u svesci:','Оцени свој рад у свесци:')}</span>
                  <div class="exam-grade-btns">
                    <button type="button" class="exam-gbtn zero ${mark==='zero'?'active':''}" data-exam-mark="${idx}:zero" aria-pressed="${mark==='zero'}">✗ ${tx('Netačno','Нетачно')} (0${tx('p','п')})</button>
                    <button type="button" class="exam-gbtn half ${mark==='half'?'active':''}" data-exam-mark="${idx}:half" aria-pressed="${mark==='half'}">◐ ${tx('Delimično','Делимично')} (${halfPts}${tx('p','п')})</button>
                    <button type="button" class="exam-gbtn full ${mark==='full'?'active':''}" data-exam-mark="${idx}:full" aria-pressed="${mark==='full'}">✓ ${tx('Tačno','Тачно')} (${task.points}${tx('p','п')})</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    </section>
  `;

  /* Timer controls (ažurira sat NA MESTU bez re-rendera) */
  const clockEl=container.querySelector('[data-exam-clock]');
  const toggleBtn=container.querySelector('[data-exam-timer-toggle]');
  function updateClockUi(){
    if(clockEl){
      clockEl.textContent=formatExamClock(examSecondsLeft);
      clockEl.classList.toggle('warn',examSecondsLeft>0&&examSecondsLeft<=600);
      clockEl.classList.toggle('expired',examSecondsLeft===0);
    }
    if(toggleBtn){
      toggleBtn.textContent=examTimerRunning?'⏸ '+tx('Pauza','Пауза'):'▶ '+tx('Pokreni','Покрени');
    }
  }
  toggleBtn?.addEventListener('click',()=>{
    if(examTimerRunning){
      stopExamTimer();
      updateClockUi();
      return;
    }
    if(examSecondsLeft<=0)examSecondsLeft=(exam.durationMin||45)*60;
    examTimerRunning=true;
    updateClockUi();
    examTimerId=setInterval(()=>{
      if(examSecondsLeft>0){
        examSecondsLeft--;
        updateClockUi();
      }
      if(examSecondsLeft<=0){
        stopExamTimer();
        updateClockUi();
      }
    },1000);
  });
  container.querySelectorAll('[data-exam-timer-mode]').forEach(btn=>btn.addEventListener('click',()=>{
    const mode=Number(btn.dataset.examTimerMode);
    if(mode===examTimerMode)return;
    stopExamTimer();
    examTimerMode=mode;
    examSecondsLeft=(mode||45)*60;
    render();
  }));
  container.querySelector('[data-exam-timer-reset]')?.addEventListener('click',()=>{
    stopExamTimer();
    examSecondsLeft=(examTimerMode||exam.durationMin||45)*60;
    updateClockUi();
  });
  container.querySelectorAll('[data-tts-exam]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.ttsExam);
    const task=tasks[idx];
    if(task)toggleSpeech(pick(task.prompt),btn);
  }));
  container.querySelector('[data-exam-print]')?.addEventListener('click',()=>{window.print()});

  /* Prebacivanje između Grupe A i Grupe B */
  container.querySelectorAll('[data-exam-group]').forEach(btn=>btn.addEventListener('click',()=>{
    const nextGrp=btn.dataset.examGroup==='B'?'B':'A';
    if(nextGrp===grp)return;
    activeExamGroup=nextGrp;
    openHints=new Set();
    openSols=new Set();
    stopExamTimer();
    examSecondsLeft=(exam.durationMin||45)*60;
    examTimerForId=nextGrp==='B'?`${id}:B`:id;
    render();
  }));

  /* In-place score panel & self-grading updates (čuva otvorena rešenja i aktivni tajmer!) */
  const scorePanel=container.querySelector('[data-exam-score-panel]');
  function refreshGroupTabMeta(){
    const mEl=container.querySelector(`[data-exam-group-meta="${grp}"]`);
    if(mEl)mEl.textContent=groupTabMeta(grp);
  }
  function refreshScoreUi(){
    if(!scorePanel)return;
    scorePanel.innerHTML=scorePanelInner(calcSummary());
    refreshGroupTabMeta();
    scorePanel.querySelector('[data-exam-reset]')?.addEventListener('click',()=>{
      const st=readExamState();
      delete st.scores[storeKey];
      writeExamState(st);
      Object.keys(scoresMap).forEach(k=>delete scoresMap[k]);
      container.querySelectorAll('.exam-task-card').forEach(card=>{
        card.classList.remove('graded-zero','graded-half','graded-full');
        card.querySelectorAll('.exam-gbtn').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-pressed','false')});
      });
      refreshScoreUi();
    });
  }
  refreshScoreUi();

  container.querySelectorAll('[data-exam-mark]').forEach(btn=>btn.addEventListener('click',()=>{
    const [idxStr,val]=btn.dataset.examMark.split(':');
    const st=readExamState();
    st.scores[storeKey]=st.scores[storeKey]||{};
    if(scoresMap[idxStr]===val){
      delete scoresMap[idxStr];
      delete st.scores[storeKey][idxStr];
    }else{
      scoresMap[idxStr]=val;
      st.scores[storeKey][idxStr]=val;
    }
    writeExamState(st);
    const card=container.querySelector(`[data-exam-task="${idxStr}"]`);
    if(card){
      const cur=scoresMap[idxStr]||'';
      card.classList.remove('graded-zero','graded-half','graded-full');
      if(cur)card.classList.add('graded-'+cur);
      card.querySelectorAll('.exam-gbtn').forEach(b=>{
        const isAct=b.dataset.examMark===`${idxStr}:${cur}`;
        b.classList.toggle('active',isAct);
        b.setAttribute('aria-pressed',String(isAct));
      });
    }
    refreshScoreUi();
  }));

  container.querySelectorAll('[data-nb-hint]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.nbHint);
    const panel=container.querySelector(`[data-nb-hint-panel="${idx}"]`);
    if(!panel)return;
    const open=panel.hidden;
    panel.hidden=!open;
    if(open)openHints.add(idx);else openHints.delete(idx);
    btn.setAttribute('aria-expanded',String(open));
  }));
  container.querySelectorAll('[data-tts-nb]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.ttsNb);
    const task=tasks[idx];
    if(task)toggleSpeech(pick(task.prompt),btn);
  }));
  container.querySelectorAll('[data-nb-sol]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.nbSol);
    const panel=container.querySelector(`[data-nb-sol-panel="${idx}"]`);
    if(!panel)return;
    const open=panel.hidden;
    panel.hidden=!open;
    if(open)openSols.add(idx);else openSols.delete(idx);
    btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?tx('✕ Sakrij postupak i bodovanje','✕ Сакриј поступак и бодовање'):tx('✓ Prikaži ceo postupak i bodovanje','✓ Прикажи цео поступак и бодовање');
  }));
}

function render(){
  if(!activeEntry||!activeStage)return;
  const id=activeEntry.item[0];
  const container=activeStage.querySelector('#lesson-studio-root');
  if(!container)return;
  if(activeEntry.item[3]==='test'){
    const exam=window.MatematikONWrittenExams?.[id];
    if(exam)renderWrittenExam(id,exam,container);
    return;
  }
  const data=window.MatematikONWorkbooks?.[id];
  if(!data)return;

  const lessonTitle=pick(activeEntry.item[2]);
  const areaObj=activeEntry.area&&window.MatematikONCatalog?.areas?.[activeEntry.area];
  const areaTitle=areaObj?pick(areaObj.title):tx('Matematika za 5. razred','Математика за 5. разред');
  const slides=buildSlidesData(data,lessonTitle,areaTitle);
  if(currentSlide>=slides.length)currentSlide=0;

  const nbState=readNotebook();
  const tasks=data.tasks||[];
  const doneCount=tasks.filter((_,i)=>Boolean(nbState.done[`${id}:${i}`])).length;
  const pct=tasks.length?Math.round(doneCount/tasks.length*100):0;

  const quizEl=activeEntry.item[1]?activeStage.querySelector(`#${CSS.escape(activeEntry.item[1])}`):null;
  const hasLab=Boolean(window.MatematikONLabs?.labTypeFor?.(id));
  const jumpBar=activeStage.querySelector('#lesson-jump-bar');
  if(jumpBar){
    jumpBar.innerHTML=`
      <a href="#${id}" class="jump-pill">📖 ${tx('Teorija','Теорија')}</a>
      <a href="#lekcija-prezentacija" class="jump-pill">📊 ${tx('Prezentacija (PPT)','Презентација (PPT)')}</a>
      ${hasLab?`<a href="#lekcija-lab" class="jump-pill">🧪 ${tx('Laboratorija','Лабораторија')}</a>`:''}
      <a href="#lekcija-sveska" class="jump-pill">📓 ${tx('Rad u svesci','Рад у свесци')} <small>${doneCount}/${tasks.length}</small></a>
      ${quizEl?`<a href="#${activeEntry.item[1]}" class="jump-pill">✓ ${tx('Brzi kviz','Брзи квиз')}</a>`:''}
    `;
  }

  const counts={
    all:tasks.length,
    basic:tasks.filter(t=>t.level==='basic').length,
    medium:tasks.filter(t=>t.level==='medium').length,
    advanced:tasks.filter(t=>t.level==='advanced').length
  };
  const allIndexedTasks=tasks.map((t,idx)=>Object.assign({_idx:idx},t));

  container.innerHTML=`
    <section id="lekcija-prezentacija" class="studio-section ppt-section" aria-label="${tx('Prezentacija lekcije','Презентација лекције')}">
      <div class="wrap">
        <div class="studio-head">
          <div>
            <p class="eyebrow">${tx('POWERPOINT PREZENTACIJA LEKCIJE','POWERPOINT ПРЕЗЕНТАЦИЈА ЛЕКЦИЈЕ')}</p>
            <h2>${tx('Pregled lekcije kroz slajdove','Преглед лекције кроз слајдове')}</h2>
            <p class="studio-intro">${tx('Prođi kroz ključne ideje, formule i vođene primere slajd po slajd, otvori pun ekran za projekciju ili preuzmi pravu PowerPoint (.pptx) prezentaciju.','Прођи кроз кључне идеје, формуле и вођене примере слајд по слајд, отвори пун екран за пројекцију или преузми праву PowerPoint (.pptx) презентацију.')}</p>
          </div>
          <div class="ppt-top-actions">
            <button type="button" class="ppt-action-btn" data-ppt-download>⬇ ${tx('Preuzmi .pptx','Преузми .pptx')}</button>
            <button type="button" class="ppt-action-btn primary" data-ppt-fullscreen>⛶ ${document.fullscreenElement?tx('Izađi iz celog ekrana','Изађи из целог екрана'):tx('Ceo ekran','Цео екран')}</button>
          </div>
        </div>

        <div class="ppt-window" data-area="${activeEntry.area||'prirodni'}" tabindex="0" aria-label="${tx('Prozor prezentacije — koristi strelice levo i desno za slajdove','Прозор презентације — користи стрелице лево и десно за слајдове')}">
          <div class="ppt-chrome">
            <div class="ppt-chrome-dots" aria-hidden="true"><i></i><i></i><i></i></div>
            <span class="ppt-chrome-title">${lessonTitle} — MatematikON 5.pptx</span>
            <div class="ppt-chrome-right">
              <span class="ppt-chrome-counter">${tx('Slajd','Слајд')} <b>${currentSlide+1}</b> / ${slides.length}</span>
              <button type="button" class="ppt-fs-exit-btn" data-ppt-fs-exit ${document.fullscreenElement||pseudoFullscreen?'':'hidden'}>✕ ${tx('Izađi','Изађи')}</button>
            </div>
          </div>
          <div class="ppt-progress-strip" aria-hidden="true"><i style="width:${Math.round((currentSlide+1)/slides.length*100)}%"></i></div>
          <div class="ppt-stage">
            <article class="ppt-slide ppt-slide-type-${currentSlide}" data-slide-index="${currentSlide}">
              ${renderSlideHtml(slides[currentSlide],currentSlide,slides.length,{id,area:activeEntry.area||'prirodni',doneCount,totalTasks:tasks.length,formula:pick(data.formula)})}
            </article>
          </div>
          <div class="ppt-controls">
            <button type="button" class="ppt-nav-btn" data-ppt-prev ${currentSlide===0?'disabled':''}>← ${tx('Prethodni','Претходни')}</button>
            <div class="ppt-dots" role="tablist" aria-label="${tx('Izbor slajda','Избор слајда')}">
              ${slides.map((sl,i)=>`<button type="button" role="tab" aria-selected="${i===currentSlide}" class="ppt-dot ${i===currentSlide?'active':''}" data-ppt-goto="${i}" title="${stripHtml(sl.title)}"><b>${i+1}</b><span>${sl.badge}</span></button>`).join('')}
            </div>
            <button type="button" class="ppt-nav-btn primary" data-ppt-next ${currentSlide===slides.length-1?'disabled':''}>${tx('Sledeći','Следећи')} →</button>
          </div>
        </div>
      </div>
    </section>
    ${hasLab?'<div id="lesson-lab-slot"></div>':''}

    <section id="lekcija-sveska" class="studio-section workbook-section" aria-label="${tx('Primeri i zadaci za rad u svesci','Примери и задаци за рад у свесци')}">
      <div class="wrap">
        <div class="studio-head">
          <div>
            <p class="eyebrow">${tx('RAD U SVESCI · PRIMERI I ZADACI','РАД У СВЕСЦИ · ПРИМЕРИ И ЗАДАЦИ')}</p>
            <h2>${tx('Rešeni primeri i zadaci za svesku','Решени примери и задаци за свеску')}</h2>
            <p class="studio-intro">${tx('Pravo razumevanje matematike gradi se olovkom i sveskom. Prvo pogledaj kako se zadatak uredno zapisuje, a zatim samostalno reši zadatke od osnovnih do složenijih.','Право разумевање математике гради се оловком и свеском. Прво погледај како се задатак уредно записује, а затим самостално реши задатке од основних до сложенијих.')}</p>
          </div>
          <div class="notebook-progress-card">
            <div class="notebook-progress-top">
              <span>${tx('Urađeno u svesci','Урађено у свесци')}</span>
              <strong>${doneCount}/${tasks.length}</strong>
            </div>
            <div class="notebook-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
          </div>
        </div>

        <div class="worked-examples-block">
          <h3 class="studio-subheading">✍️ ${tx('Detaljno rešeni primeri (kako zapisati u svesci)','Детаљно решени примери (како записати у свесци)')}</h3>
          <div class="worked-grid">
            ${(data.examples||[]).map((ex,i)=>`
              <article class="worked-card ${i===1?'complex':''}">
                <div class="worked-card-head">
                  <span class="worked-num">${tx('Primer','Пример')} ${i+1}</span>
                  <span class="worked-tag">${i===0?tx('Standardni postupak','Стандардни поступак'):tx('Složeniji primer','Сложенији пример')}</span>
                </div>
                <h4>${formatMath(pick(ex.title))}</h4>
                <p class="worked-statement">${formatMath(pick(ex.statement))}</p>
                <div class="worked-steps">
                  <strong>${tx('Postupak u svesci:','Поступак у свесци:')}</strong>
                  <ol>${(ex.steps||[]).map(st=>`<li>${formatMath(pick(st))}</li>`).join('')}</ol>
                </div>
                <p class="worked-answer"><b>${tx('Odgovor:','Одговор:')}</b> ${formatMath(pick(ex.answer))}</p>
              </article>
            `).join('')}
          </div>
        </div>

        <div class="notebook-tasks-block">
          <div class="worksheet-print-head">
            <strong>MatematikON 5 — ${tx('Radni list za rad u svesci','Радни лист за рад у свесци')}</strong>
            <div class="worksheet-print-sub">${lessonTitle} · ${areaTitle}</div>
            <div class="worksheet-print-fields">
              <span>${tx('Ime i prezime: ________________________','Име и презиме: ________________________')}</span>
              <span>${tx('Odeljenje: _______','Одељење: _______')}</span>
              <span>${tx('Datum: _____________','Датум: _____________')}</span>
            </div>
            ${data.formula?`<div class="worksheet-print-formula"><b>${tx('Podsetnik','Подсетник')}:</b> ${formatMath(pick(data.formula),true)}</div>`:''}
          </div>

          <div class="tasks-toolbar">
            <h3 class="studio-subheading">📓 ${tx('Zadaci za samostalan rad u svesci','Задаци за самосталан рад у свесци')}</h3>
            <div class="level-filters" role="group" aria-label="${tx('Filter po nivou težine','Филтер по нивоу тежине')}">
              <button type="button" class="filter-chip ${activeFilter==='all'?'active':''}" data-nb-filter="all">${tx('Svi','Сви')} (${counts.all})</button>
              <button type="button" class="filter-chip ${activeFilter==='basic'?'active':''}" data-nb-filter="basic">🟢 ${tx('Osnovni','Основни')} (${counts.basic})</button>
              <button type="button" class="filter-chip ${activeFilter==='medium'?'active':''}" data-nb-filter="medium">🟡 ${tx('Srednji','Средњи')} (${counts.medium})</button>
              <button type="button" class="filter-chip ${activeFilter==='advanced'?'active':''}" data-nb-filter="advanced">🔴 ${tx('Složeniji','Сложенији')} (${counts.advanced})</button>
            </div>
          </div>

          <div class="worksheet-print-bar">
            <button type="button" class="nb-print-btn" data-nb-print>🖨️ ${tx('Odštampaj radni list (PDF)','Одштампај радни лист (PDF)')}</button>
            <label class="nb-print-opt">
              <input type="checkbox" data-nb-print-sols>
              <span>${tx('Uključi postupak i rešenja pri štampi','Укључи поступак и решења при штампи')}</span>
            </label>
          </div>

          <div class="notebook-task-list">
            ${allIndexedTasks.map(task=>{
              const info=levelInfo(task.level);
              const key=`${id}:${task._idx}`;
              const isDone=Boolean(nbState.done[key]);
              const hintOpen=openHints.has(task._idx);
              const solOpen=openSols.has(task._idx);
              const filteredOut=activeFilter!=='all'&&task.level!==activeFilter;
              return `
                <article class="nb-task-card ${info.cls} ${isDone?'is-done':''} ${filteredOut?'is-filtered-out':''}" data-nb-task="${task._idx}">
                  <div class="nb-task-top">
                    <div class="nb-task-meta">
                      <span class="nb-task-num">${tx('Zadatak','Задатак')} ${task._idx+1}</span>
                      <span class="nb-level-badge ${info.cls}">${info.icon} ${info.label}</span>
                    </div>
                    <label class="nb-done-toggle">
                      <input type="checkbox" data-nb-check="${task._idx}" ${isDone?'checked':''}>
                      <span>${isDone?tx('Urađeno u svesci ✓','Урађено у свесци ✓'):tx('Označi kao urađeno','Означи као урађено')}</span>
                    </label>
                  </div>
                  <p class="nb-task-prompt">${formatMath(pick(task.prompt))}</p>
                  <div class="nb-print-workline" aria-hidden="true">${tx('Odgovor:','Одговор:')} ________________________________________________</div>
                  <div class="nb-task-actions">
                    <button type="button" class="nb-btn hint-btn" data-nb-hint="${task._idx}" aria-expanded="${hintOpen}">💡 ${tx('Pomoć (nagoveštaj)','Помоћ (наговештај)')}</button>
                    <button type="button" class="nb-btn sol-btn" data-nb-sol="${task._idx}" aria-expanded="${solOpen}">${solOpen?tx('✕ Sakrij postupak i rešenje','✕ Сакриј поступак и решење'):tx('✓ Prikaži postupak i rešenje','✓ Прикажи поступак и решење')}</button>
                    ${hasTts()?`<button type="button" class="nb-btn tts-btn" data-tts-nb="${task._idx}">🔊 ${tx('Pročitaj','Прочитај')}</button>`:''}
                  </div>
                  <div class="nb-panel nb-hint-panel" data-nb-hint-panel="${task._idx}" ${hintOpen?'':'hidden'}>
                    <strong>💡 ${tx('Nagoveštaj:','Наговештај:')}</strong>
                    <p>${formatMath(pick(task.hint))}</p>
                  </div>
                  <div class="nb-panel nb-sol-panel" data-nb-sol-panel="${task._idx}" ${solOpen?'':'hidden'}>
                    <strong>✍️ ${tx('Postupak i rešenje:','Поступак и решење:')}</strong>
                    <ol>${(task.steps||[]).map(st=>`<li>${formatMath(pick(st))}</li>`).join('')}</ol>
                    <p class="nb-final-ans"><b>${tx('Tačan odgovor:','Тачан одговор:')}</b> ${formatMath(pick(task.answer))}</p>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </section>
  `;

  if(hasLab){
    window.MatematikONLabs?.mount(id,container.querySelector('#lesson-lab-slot'));
  }

  /* Ažuriranje slajda NA MESTU (bez uništavanja .ppt-window — čuva Ceo ekran!) */
  const pptWin=container.querySelector('.ppt-window');
  function nativeFsEl(){return document.fullscreenElement||document.webkitFullscreenElement||null}
  function isFsActive(){return Boolean((nativeFsEl()===pptWin)||pseudoFullscreen)}
  function syncFsState(){
    const fs=isFsActive();
    pptWin?.classList.toggle('is-fullscreen',fs);
    if(document.body)document.body.style.overflow=pseudoFullscreen?'hidden':'';
    const topFsBtn=container.querySelector('[data-ppt-fullscreen]');
    if(topFsBtn)topFsBtn.textContent=fs?'✕ '+tx('Izađi iz celog ekrana','Изађи из целог екрана'):'⛶ '+tx('Ceo ekran','Цео екран');
    const exitBtn=container.querySelector('[data-ppt-fs-exit]');
    if(exitBtn)exitBtn.hidden=!fs;
  }
  function updateSlideInPlace(){
    const slideEl=container.querySelector('.ppt-slide');
    if(!slideEl)return;
    slideEl.className=`ppt-slide ppt-slide-type-${currentSlide}`;
    slideEl.dataset.slideIndex=String(currentSlide);
    slideEl.innerHTML=renderSlideHtml(slides[currentSlide],currentSlide,slides.length,{id,area:activeEntry.area||'prirodni',doneCount,totalTasks:tasks.length,formula:pick(data.formula)});
    const counter=container.querySelector('.ppt-chrome-counter');
    if(counter)counter.innerHTML=`${tx('Slajd','Слајд')} <b>${currentSlide+1}</b> / ${slides.length}`;
    const bar=container.querySelector('.ppt-progress-strip i');
    if(bar)bar.style.width=`${Math.round((currentSlide+1)/slides.length*100)}%`;
    const prevBtn=container.querySelector('[data-ppt-prev]');
    const nextBtn=container.querySelector('[data-ppt-next]');
    if(prevBtn)prevBtn.disabled=currentSlide===0;
    if(nextBtn)nextBtn.disabled=currentSlide===slides.length-1;
    container.querySelectorAll('[data-ppt-goto]').forEach(btn=>{
      const active=Number(btn.dataset.pptGoto)===currentSlide;
      btn.classList.toggle('active',active);
      btn.setAttribute('aria-selected',String(active));
    });
  }
  async function toggleFullscreen(){
    const curFs=nativeFsEl();
    if(curFs){
      try{
        const exitFn=document.exitFullscreen||document.webkitExitFullscreen;
        if(exitFn)await Promise.race([Promise.resolve(exitFn.call(document)).catch(()=>{}),new Promise(r=>setTimeout(r,180))]);
      }catch(e){}
      pseudoFullscreen=false;
      syncFsState();
      return;
    }
    if(pseudoFullscreen){
      pseudoFullscreen=false;
      syncFsState();
      return;
    }
    const reqFn=pptWin&&(pptWin.requestFullscreen||pptWin.webkitRequestFullscreen);
    if(reqFn&&document.fullscreenEnabled!==false){
      try{
        await Promise.race([Promise.resolve(reqFn.call(pptWin)).catch(()=>{}),new Promise(r=>setTimeout(r,180))]);
      }catch(e){}
      if(nativeFsEl()===pptWin){
        pseudoFullscreen=false;
        syncFsState();
        pptWin.focus();
        return;
      }
    }
    /* Siguran CSS fullscreen fallback (iOS Safari / ograničeni pregledači / ugrađeni prikaz) */
    pseudoFullscreen=true;
    syncFsState();
    pptWin?.focus();
  }
  syncFsState();

  /* Bind events */
  container.querySelector('[data-ppt-prev]')?.addEventListener('click',()=>{if(currentSlide>0){currentSlide--;updateSlideInPlace()}});
  container.querySelector('[data-ppt-next]')?.addEventListener('click',()=>{if(currentSlide<slides.length-1){currentSlide++;updateSlideInPlace()}});
  container.querySelectorAll('[data-ppt-goto]').forEach(btn=>btn.addEventListener('click',()=>{currentSlide=Number(btn.dataset.pptGoto);updateSlideInPlace()}));
  const dlBtn=container.querySelector('[data-ppt-download]');
  dlBtn?.addEventListener('click',()=>downloadPptx(id,data,lessonTitle,areaTitle,activeEntry.area||'razlomci',dlBtn));
  container.querySelector('[data-ppt-fullscreen]')?.addEventListener('click',toggleFullscreen);
  container.querySelector('[data-ppt-fs-exit]')?.addEventListener('click',toggleFullscreen);
  pptWin?.addEventListener('click',e=>{
    const anchor=e.target?.closest?.('a[href^="#"]');
    if(anchor&&isFsActive()){toggleFullscreen()}
  });
  pptWin?.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'&&currentSlide<slides.length-1){e.preventDefault();currentSlide++;updateSlideInPlace()}
    if(e.key==='ArrowLeft'&&currentSlide>0){e.preventDefault();currentSlide--;updateSlideInPlace()}
    if(e.key==='Escape'&&pseudoFullscreen){e.preventDefault();pseudoFullscreen=false;syncFsState()}
  });

  container.querySelector('[data-nb-print]')?.addEventListener('click',()=>{
    const withSols=Boolean(container.querySelector('[data-nb-print-sols]')?.checked);
    document.body.classList.add('print-worksheet');
    if(withSols)document.body.classList.add('print-with-solutions');
    const cleanup=()=>{
      document.body.classList.remove('print-worksheet','print-with-solutions');
      window.removeEventListener('afterprint',cleanup);
    };
    window.addEventListener('afterprint',cleanup);
    window.print();
    setTimeout(cleanup,1800);
  });
  container.querySelectorAll('[data-nb-filter]').forEach(btn=>btn.addEventListener('click',()=>{
    activeFilter=btn.dataset.nbFilter;
    render();
  }));
  container.querySelectorAll('[data-nb-check]').forEach(cb=>cb.addEventListener('change',()=>{
    const st=readNotebook();
    const k=`${id}:${cb.dataset.nbCheck}`;
    if(cb.checked)st.done[k]=new Date().toISOString();
    else delete st.done[k];
    writeNotebook(st);
    render();
  }));
  container.querySelectorAll('[data-nb-hint]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.nbHint);
    const panel=container.querySelector(`[data-nb-hint-panel="${idx}"]`);
    if(!panel)return;
    const open=panel.hidden;
    panel.hidden=!open;
    if(open)openHints.add(idx);else openHints.delete(idx);
    btn.setAttribute('aria-expanded',String(open));
  }));
  container.querySelectorAll('[data-tts-nb]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.ttsNb);
    const task=tasks[idx];
    if(task)toggleSpeech(pick(task.prompt),btn);
  }));
  container.querySelectorAll('[data-nb-sol]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.nbSol);
    const panel=container.querySelector(`[data-nb-sol-panel="${idx}"]`);
    if(!panel)return;
    const open=panel.hidden;
    panel.hidden=!open;
    if(open)openSols.add(idx);else openSols.delete(idx);
    btn.setAttribute('aria-expanded',String(open));
    btn.textContent=open?tx('✕ Sakrij postupak i rešenje','✕ Сакриј поступак и решење'):tx('✓ Prikaži postupak i rešenje','✓ Прикажи поступак и решење');
  }));
}

function mount(entry,stage){
  activeEntry=entry;
  activeStage=stage;
  if(!entry||!stage)return;
  const id=entry.item[0];
  const isTest=entry.item[3]==='test';
  if(isTest){
    if(!window.MatematikONWrittenExams?.[id])return;
  }else if(!window.MatematikONWorkbooks?.[id]){
    return;
  }
  if(mountedId!==id){stopExamTimer();currentSlide=0;activeFilter='all';activeExamGroup='A';openHints=new Set();openSols=new Set();mountedId=id}

  const lessonEl=stage.querySelector(`#${CSS.escape(id)}`);
  if(!lessonEl)return;

  if(!stage.querySelector('#lesson-jump-bar')){
    const navBar=document.createElement('nav');
    navBar.id='lesson-jump-bar';
    navBar.className='lesson-jump-bar wrap';
    navBar.setAttribute('aria-label',isTest?'Брза навигација кроз делове теста':'Брза навигација кроз делове лекције');
    lessonEl.insertAdjacentElement('beforebegin',navBar);
  }

  if(!stage.querySelector('#lesson-studio-root')){
    const root=document.createElement('div');
    root.id='lesson-studio-root';
    lessonEl.insertAdjacentElement(isTest?'beforebegin':'afterend',root);
  }

  if(!fsBound){
    const onNativeFsChange=()=>{
      const container=activeStage?.querySelector('#lesson-studio-root');
      const pptWin=container?.querySelector('.ppt-window');
      const curFs=document.fullscreenElement||document.webkitFullscreenElement||null;
      const fs=Boolean(curFs&&(curFs===pptWin));
      if(fs)pseudoFullscreen=false;
      if(!fs&&!pseudoFullscreen&&document.body)document.body.style.overflow='';
      pptWin?.classList.toggle('is-fullscreen',fs||pseudoFullscreen);
      const topFsBtn=container?.querySelector('[data-ppt-fullscreen]');
      if(topFsBtn)topFsBtn.textContent=(fs||pseudoFullscreen)?'✕ '+tx('Izađi iz celog ekrana','Изађи из целог екрана'):'⛶ '+tx('Ceo ekran','Цео екран');
      const exitBtn=container?.querySelector('[data-ppt-fs-exit]');
      if(exitBtn)exitBtn.hidden=!(fs||pseudoFullscreen);
    };
    document.addEventListener('fullscreenchange',onNativeFsChange);
    document.addEventListener('webkitfullscreenchange',onNativeFsChange);
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&pseudoFullscreen){
        e.preventDefault();
        pseudoFullscreen=false;
        const container=activeStage?.querySelector('#lesson-studio-root');
        const pptWin=container?.querySelector('.ppt-window');
        if(document.body)document.body.style.overflow='';
        pptWin?.classList.remove('is-fullscreen');
        const topFsBtn=container?.querySelector('[data-ppt-fullscreen]');
        if(topFsBtn)topFsBtn.textContent='⛶ '+tx('Ceo ekran','Цео екран');
        const exitBtn=container?.querySelector('[data-ppt-fs-exit]');
        if(exitBtn)exitBtn.hidden=true;
      }
    });
    fsBound=true;
  }
  render();
}

window.MatematikONLessonStudio={mount,render,buildSlidesData,buildPptxBytes,svgToPngBytes,formatMath,gradeForPoints,NOTEBOOK_KEY,EXAM_KEY};
})();
