(function(){
const DIGRAPHS=[
  ['DŽ','Џ'],['Dž','Џ'],['dž','џ'],
  ['LJ','Љ'],['Lj','Љ'],['lj','љ'],
  ['NJ','Њ'],['Nj','Њ'],['nj','њ']
];
const CHAR_MAP={
  A:'А',B:'Б',V:'В',G:'Г',D:'Д',Đ:'Ђ',E:'Е',Ž:'Ж',Z:'З',I:'И',J:'Ј',K:'К',L:'Л',M:'М',N:'Н',O:'О',P:'П',R:'Р',S:'С',T:'Т',Ć:'Ћ',U:'У',F:'Ф',H:'Х',C:'Ц',Č:'Ч',Š:'Ш',
  a:'а',b:'б',v:'в',g:'г',d:'д',đ:'ђ',e:'е',ž:'ж',z:'з',i:'и',j:'ј',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',r:'р',s:'с',t:'т',ć:'ћ',u:'у',f:'ф',h:'х',c:'ц',č:'ч',š:'ш'
};

/* Samo pravi HTML tagovi (ne matematički znaci < i >) */
const HTML_TAG_RE=/(<\/?(?:span|b|strong|i|em|sup|sub|br|code|small)\b[^>]*>)/gi;

/* Matematičke oznake, promenljive, tačke, duži, uglovi i jedinice koje ostaju na latinici */
const KEEP_TOKEN=/^(?:mm|cm|dm|km|m|kg|g|l|dl|ml|min|sec|din|rsd|cm²|m²|dm²|mm²|PowerPoint|MatematikON|pptx|PDF|x|y|z|n|k|a|b|c|d|e|f|g|h|p|q|r|s|t|v|w|A|B|C|D|E|F|G|H|K|L|M|N|O|P|Q|R|S|T|V|X|Y|Z|A′|B′|C′|D′|M′|P′|AB|BA|BC|CB|CD|DC|AD|DA|AC|CA|BD|DB|AM|MB|MA|AO|OA|OA′|OB|OC|OD|OM|PA|PB|PC|MN|NM|PQ|QP|EF|XY|KN|KM|MC|AA′|BB′|CC′|A′B′|B′C′|A′B′C′|OAB|ABC|ABD|ACD|BCD|ABCD|AOB|BOC|BOD|AOC|AOD|COD|ACB|CAB|CBA|ABA|PAB|AOS|SOB|MON|XOY|POQ|PQR|N₀)$/;

function convertWord(word){
  if(word==='NZD')return 'НЗД';
  if(word==='NZS')return 'НЗС';
  if(word==='nzd')return 'нзд';
  if(word==='nzs')return 'нзс';
  /* Jednoslovne srpske reči u prozi uvek idu u ćirilicu ako nisu prepoznate kao matematički simbol */
  if(/^[uiasok]$/.test(word))return CHAR_MAP[word];
  if(word==='I'||word==='U'||word==='O'||word==='A'||word==='S')return CHAR_MAP[word];
  if(KEEP_TOKEN.test(word))return word;
  /* Oznake tačaka/duži sa primom (npr. A′, B′) */
  if(/^[A-Z]{1,3}[′']$/.test(word))return word;
  /* Reči sa promenljivom tipa 3x, 2a, 4n, 2r */
  if(/^\d+[a-z]$/.test(word))return word;
  let out=word;
  for(const [lat,cyr] of DIGRAPHS)out=out.split(lat).join(cyr);
  let res='';
  for(const ch of out)res+=CHAR_MAP[ch]||ch;
  return res;
}

function toCyrl(text){
  if(typeof text!=='string')return '';
  const parts=text.split(HTML_TAG_RE);
  return parts.map(part=>{
    if(HTML_TAG_RE.test(part)){HTML_TAG_RE.lastIndex=0;return part;}
    HTML_TAG_RE.lastIndex=0;
    const tokens=part.split(/([A-Za-zČĆŽŠĐčćžšđ′']+)/g);
    for(let i=0;i<tokens.length;i++){
      const tok=tokens[i];
      if(!tok||!/^[A-Za-zČĆŽŠĐčćžšđ′']+$/.test(tok))continue;
      const prev=tokens[i-1]||'';
      const prevWord=(tokens[i-2]||'')+prev;
      const next=tokens[i+1]||'';
      const isSerbianPrep=/^[iuoasUIASOk]$/.test(tok);
      /* Jednoslovna slova u matematičkom kontekstu (npr. "a = 5", "a/b", "pravu a", "tačka A", "skup A") */
      const hasMathNext=/^\s*[=<>≤≥≠+\-−·:\/∈∉⊂∪∩∖∥⊥°,\)\]}]/.test(next);
      const hasMathPrev=/[=<>≤≥≠+\-−·:\/∈∉⊂∪∩∖∥⊥∠]\s*$/.test(prev);
      const hasBracketPrev=/[\(\[\{]\s*$/.test(prev)&&(!isSerbianPrep||/^\s*[,=<>≤≥≠+\-−·:\/\)\]}]/.test(next));
      const hasMathLabel=/\b(?:tačk[aeiu]|prav[aeiu]|poluprav[aeiu]|duž[ie]?|ugl[aoau]|ugao|skup[au]?|centar|centr[au]|tačaka|kružnic[aeu]|vektor[au]?|stranic[aeu]|teme(?:na|nu)?|broj[aeu]?|cifr[aeu]|delilac|ostatak|količnik|poluprečnik|prečnik|os[aeiu]|simetral[aeiu]|izraz[au]?|promenljiv[aeu])\s*$/i.test(prevWord);
      const isUpperPoint=(tok==='A'||tok==='B'||tok==='C'||tok==='D'||tok==='M'||tok==='O'||tok==='P'||tok==='N'||tok==='S')&&!(/^\s+[a-zčćžšđ]{2,}/.test(next)&&prev==='');
      const mathSingle=/^[A-Za-z][′']?$/.test(tok)&&(hasMathNext||hasMathPrev||hasBracketPrev||hasMathLabel||isUpperPoint);
      if(mathSingle){
        /* Reč na početku rečenice (npr. "U odeljenju", "O čemu", "I ako", "A ako") -> ćirilica */
        if(/^(?:U|I|O|A|S)$/.test(tok)&&/^\s+[a-zčćžšđ]{2,}/.test(next)&&!hasMathLabel&&!hasMathPrev){
          tokens[i]=CHAR_MAP[tok];
        }else{
          tokens[i]=tok;
        }
        continue;
      }
      tokens[i]=convertWord(tok);
    }
    return tokens.join('');
  }).join('');
}

function pair(latn,cyrl){return [latn,cyrl!==undefined?cyrl:toCyrl(latn)]}
function pairs(arr){return arr.map(x=>Array.isArray(x)?x:pair(x))}

function register(entries){
  const store=window.MatematikONWorkbooks||(window.MatematikONWorkbooks={});
  for(const [id,raw] of Object.entries(entries)){
    store[id]={
      summary:pair(raw.summary),
      goals:pairs(raw.goals),
      keyIdea:pair(raw.keyIdea),
      formula:pair(raw.formula),
      keyFacts:pairs(raw.keyFacts),
      strategy:pairs(raw.strategy),
      pitfall:pair(raw.pitfall),
      remember:pair(raw.remember),
      examples:(raw.examples||[]).map(ex=>({
        title:pair(ex.title),
        statement:pair(ex.statement),
        steps:pairs(ex.steps),
        answer:pair(ex.answer)
      })),
      tasks:(raw.tasks||[]).map(t=>({
        level:t.level,
        prompt:pair(t.prompt),
        hint:pair(t.hint),
        steps:pairs(t.steps),
        answer:pair(t.answer)
      }))
    };
  }
}

window.MatematikONWorkbookHelpers={toCyrl,pair,pairs,register};
})();
