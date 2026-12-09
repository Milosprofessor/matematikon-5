(function(){
const NOTEBOOK_KEY='matematikon-notebook-v1';
let activeEntry=null,activeStage=null,currentSlide=0,activeFilter='all',mountedId=null,fsBound=false;
let openHints=new Set(),openSols=new Set();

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

const SAFE_TAG_RE=/(<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>)/gi;

/* Formatira sve matematičke razlomke (brojevne, algebarske i u zagradama) u .math-fraction i bezbedno čuva < i > */
function fracHtml(num,den){
  return `<span class="math-fraction"><span>${num.trim()}</span><span>${den.trim()}</span></span>`;
}
function formatMath(input,isFormula=false){
  const str=String(input||'');
  const parts=str.split(SAFE_TAG_RE);
  const out=parts.map(part=>{
    if(SAFE_TAG_RE.test(part)){SAFE_TAG_RE.lastIndex=0;return part;}
    SAFE_TAG_RE.lastIndex=0;
    let s=part.replace(/&(?!(?:lt|gt|amp|quot|nbsp|#\d+);)/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    /* 1. (izraz)/(izraz) */
    s=s.replace(/\(([^()<>]{1,36})\)\s*\/\s*\(([^()<>]{1,36})\)/g,(_,a,b)=>fracHtml(a,b));
    /* 2. (izraz)/atom */
    s=s.replace(/\(([^()<>]{1,42})\)\s*\/\s*(\d{1,4}[a-z]?|[a-zA-Zαβγ]|imenilac|именилац)(?![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])/g,(_,a,b)=>fracHtml(a,b));
    /* 3. atom/(izraz) */
    s=s.replace(/(?<![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])(\|[A-Z]{2}\||\d{1,4}[a-z]?|[a-zA-Zαβγ])\s*\/\s*\(([^()<>]{1,36})\)/g,(_,a,b)=>fracHtml(a,b));
    /* 4. atom/atom (npr. 3/4, 1/1000, a/c, b/c, a/b, 1/n, n/7, x/12, 3k/5k, |AB|/2, α/2) */
    s=s.replace(/(?<![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])(\|[A-Z]{2}\||\d{1,4}[a-z]?|[a-zαβγ])\/(\d{1,4}[a-z]?|[a-zαβγ])(?![A-Za-zČĆŽŠĐčćžšđА-Яа-я0-9_/])/g,(_,a,b)=>fracHtml(a,b));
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

function slideXml(slide,idx,total){
  const lines=[];
  if(slide.subtitle)lines.push(stripHtml(slide.subtitle));
  if(slide.lead)lines.push(stripHtml(slide.lead));
  if(slide.formula)lines.push('Formula: '+stripHtml(slide.formula));
  if(slide.bulletsHeading)lines.push(stripHtml(slide.bulletsHeading));
  (slide.bullets||[]).forEach((b,i)=>lines.push(`${i+1}. ${stripHtml(b)}`));
  if(slide.answer)lines.push((script()==='latn'?'Odgovor: ':'Одговор: ')+stripHtml(slide.answer));
  if(slide.note)lines.push((script()==='latn'?'Pazi: ':'Пази: ')+stripHtml(slide.note));

  const bodyParas=lines.map(line=>`<a:p><a:pPr marL="180000" indent="0" spcAft="120000"/><a:r><a:rPr lang="sr-RS" sz="1900" dirty="0"><a:solidFill><a:srgbClr val="1F1B3A"/></a:solidFill><a:latin typeface="Calibri"/><a:cs typeface="Calibri"/></a:rPr><a:t>${xmlEscape(line)}</a:t></a:r></a:p>`).join('');

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<p:sld xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main">
  <p:cSld>
    <p:bg><p:bgPr><a:solidFill><a:srgbClr val="F8F7FC"/></a:solidFill><a:effectLst/></p:bgPr></p:bg>
    <p:spTree>
      <p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>
      <p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="2" name="HeaderBg"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="12192000" cy="1450000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="241D43"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr>
        <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="sr-RS"/></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="3" name="AccentBar"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="0" y="1450000"/><a:ext cx="12192000" cy="85000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:solidFill><a:srgbClr val="D7FF64"/></a:solidFill><a:ln><a:noFill/></a:ln></p:spPr>
        <p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:endParaRPr lang="sr-RS"/></a:p></p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="4" name="Title"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="550000" y="210000"/><a:ext cx="10900000" cy="1100000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr>
        <p:txBody>
          <a:bodyPr wrap="square" anchor="ctr"/>
          <a:lstStyle/>
          <a:p><a:r><a:rPr lang="sr-RS" sz="1300" b="1" dirty="0"><a:solidFill><a:srgbClr val="D7FF64"/></a:solidFill></a:rPr><a:t>${xmlEscape(stripHtml(slide.kicker)+'  ·  '+(idx+1)+'/'+total)}</a:t></a:r></a:p>
          <a:p><a:r><a:rPr lang="sr-RS" sz="2800" b="1" dirty="0"><a:solidFill><a:srgbClr val="FFFFFF"/></a:solidFill></a:rPr><a:t>${xmlEscape(stripHtml(slide.title))}</a:t></a:r></a:p>
        </p:txBody>
      </p:sp>
      <p:sp>
        <p:nvSpPr><p:cNvPr id="5" name="Content"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr>
        <p:spPr><a:xfrm><a:off x="550000" y="1780000"/><a:ext cx="11092000" cy="4650000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/></p:spPr>
        <p:txBody><a:bodyPr wrap="square"/><a:lstStyle/>${bodyParas}</p:txBody>
      </p:sp>
    </p:spTree>
  </p:cSld>
  <p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>
</p:sld>`;
}

function buildPptxBytes(data,lessonTitle,areaTitle){
  const slides=buildSlidesData(data,lessonTitle,areaTitle);
  const files=[];
  const slideOverrides=slides.map((_,i)=>`<Override PartName="/ppt/slides/slide${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>`).join('');
  files.push({
    name:'[Content_Types].xml',
    data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/ppt/presentation.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.presentation.main+xml"/><Override PartName="/ppt/slideMasters/slideMaster1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideMaster+xml"/><Override PartName="/ppt/slideLayouts/slideLayout1.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slideLayout+xml"/><Override PartName="/ppt/theme/theme1.xml" ContentType="application/vnd.openxmlformats-officedocument.theme+xml"/>${slideOverrides}</Types>`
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
  slides.forEach((sl,i)=>{
    files.push({name:`ppt/slides/slide${i+1}.xml`,data:slideXml(sl,i,slides.length)});
    files.push({name:`ppt/slides/_rels/slide${i+1}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideLayout" Target="../slideLayouts/slideLayout1.xml"/></Relationships>`});
  });
  return buildZip(files);
}

function downloadPptx(id,data,lessonTitle,areaTitle){
  const bytes=buildPptxBytes(data,lessonTitle,areaTitle);
  const blob=new Blob([bytes],{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;
  a.download=`MatematikON-5-${id}.pptx`;
  document.body.appendChild(a);
  a.click();
  setTimeout(()=>{URL.revokeObjectURL(url);a.remove()},500);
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

function render(){
  if(!activeEntry||!activeStage)return;
  const id=activeEntry.item[0];
  const data=window.MatematikONWorkbooks?.[id];
  const container=activeStage.querySelector('#lesson-studio-root');
  if(!data||!container)return;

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
  const jumpBar=activeStage.querySelector('#lesson-jump-bar');
  if(jumpBar){
    jumpBar.innerHTML=`
      <a href="#${id}" class="jump-pill">📖 ${tx('Teorija','Теорија')}</a>
      <a href="#lekcija-prezentacija" class="jump-pill">📊 ${tx('Prezentacija (PPT)','Презентација (PPT)')}</a>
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
  const visibleTasks=tasks.map((t,idx)=>Object.assign({_idx:idx},t)).filter(t=>activeFilter==='all'||t.level===activeFilter);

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
            <span class="ppt-chrome-counter">${tx('Slajd','Слајд')} <b>${currentSlide+1}</b> / ${slides.length}</span>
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
          <div class="tasks-toolbar">
            <h3 class="studio-subheading">📓 ${tx('Zadaci za samostalan rad u svesci','Задаци за самосталан рад у свесци')}</h3>
            <div class="level-filters" role="group" aria-label="${tx('Filter po nivou težine','Филтер по нивоу тежине')}">
              <button type="button" class="filter-chip ${activeFilter==='all'?'active':''}" data-nb-filter="all">${tx('Svi','Сви')} (${counts.all})</button>
              <button type="button" class="filter-chip ${activeFilter==='basic'?'active':''}" data-nb-filter="basic">🟢 ${tx('Osnovni','Основни')} (${counts.basic})</button>
              <button type="button" class="filter-chip ${activeFilter==='medium'?'active':''}" data-nb-filter="medium">🟡 ${tx('Srednji','Средњи')} (${counts.medium})</button>
              <button type="button" class="filter-chip ${activeFilter==='advanced'?'active':''}" data-nb-filter="advanced">🔴 ${tx('Složeniji','Сложенији')} (${counts.advanced})</button>
            </div>
          </div>

          <div class="notebook-task-list">
            ${visibleTasks.map(task=>{
              const info=levelInfo(task.level);
              const key=`${id}:${task._idx}`;
              const isDone=Boolean(nbState.done[key]);
              const hintOpen=openHints.has(task._idx);
              const solOpen=openSols.has(task._idx);
              return `
                <article class="nb-task-card ${info.cls} ${isDone?'is-done':''}" data-nb-task="${task._idx}">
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
                  <div class="nb-task-actions">
                    <button type="button" class="nb-btn hint-btn" data-nb-hint="${task._idx}" aria-expanded="${hintOpen}">💡 ${tx('Pomoć (nagoveštaj)','Помоћ (наговештај)')}</button>
                    <button type="button" class="nb-btn sol-btn" data-nb-sol="${task._idx}" aria-expanded="${solOpen}">${solOpen?tx('✕ Sakrij postupak i rešenje','✕ Сакриј поступак и решење'):tx('✓ Prikaži postupak i rešenje','✓ Прикажи поступак и решење')}</button>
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

  /* Bind events */
  container.querySelector('[data-ppt-prev]')?.addEventListener('click',()=>{if(currentSlide>0){currentSlide--;render()}});
  container.querySelector('[data-ppt-next]')?.addEventListener('click',()=>{if(currentSlide<slides.length-1){currentSlide++;render()}});
  container.querySelectorAll('[data-ppt-goto]').forEach(btn=>btn.addEventListener('click',()=>{currentSlide=Number(btn.dataset.pptGoto);render()}));
  container.querySelector('[data-ppt-download]')?.addEventListener('click',()=>downloadPptx(id,data,lessonTitle,areaTitle));
  const pptWin=container.querySelector('.ppt-window');
  container.querySelector('[data-ppt-fullscreen]')?.addEventListener('click',async()=>{
    try{
      if(document.fullscreenElement)await document.exitFullscreen();
      else if(pptWin&&pptWin.requestFullscreen)await pptWin.requestFullscreen();
    }catch(e){}
  });
  pptWin?.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight'&&currentSlide<slides.length-1){e.preventDefault();currentSlide++;render();container.querySelector('.ppt-window')?.focus()}
    if(e.key==='ArrowLeft'&&currentSlide>0){e.preventDefault();currentSlide--;render();container.querySelector('.ppt-window')?.focus()}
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
  if(!entry||!stage||entry.item[3]==='test')return;
  const id=entry.item[0];
  if(!window.MatematikONWorkbooks?.[id])return;
  if(mountedId!==id){currentSlide=0;activeFilter='all';openHints=new Set();openSols=new Set();mountedId=id}

  const lessonEl=stage.querySelector(`#${CSS.escape(id)}`);
  if(!lessonEl)return;

  if(!stage.querySelector('#lesson-jump-bar')){
    const navBar=document.createElement('nav');
    navBar.id='lesson-jump-bar';
    navBar.className='lesson-jump-bar wrap';
    navBar.setAttribute('aria-label','Брза навигација кроз делове лекције');
    lessonEl.insertAdjacentElement('beforebegin',navBar);
  }

  if(!stage.querySelector('#lesson-studio-root')){
    const root=document.createElement('div');
    root.id='lesson-studio-root';
    lessonEl.insertAdjacentElement('afterend',root);
  }

  if(!fsBound){document.addEventListener('fullscreenchange',render);fsBound=true}
  render();
}

window.MatematikONLessonStudio={mount,render,buildSlidesData,buildPptxBytes,formatMath,NOTEBOOK_KEY};
})();
