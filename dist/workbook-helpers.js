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

/* Srpske reči koje se ponekad pišu VELIKIM SLOVIMA radi isticanja — uvek idu u ćirilicu.
   PAŽNJA: dvoslovne kombinacije koje su geometrijske duži/vektori (OD, PA, DA, DO, PO, SA, KO...)
   NAMERNO nisu ovde kako bi |OD|, |PA|, DA, PO itd. uvek ostali na latinici! */
const SERBIAN_ALL_CAPS=/^(?:NE|NI|NA|SVIH|MORA|NIJE|NISU|SAMO|NEMA|UVEK|OBIM|TEME|SMER|ISTI|ISTE|ISTU|KROZ|PRVI|PRVU|DVE|OBE|OBA|SVA|PRE|BEZ|TEK|DOK|JESU|ILI|OKO|SVE|OVO|ONA|ONI|STO|DVA|TRI|PET|BROJ|SKUP|UGAO|KRUG|NULA|PAZI|UVOD|RAD|DOM|SEČE|MOŽE|VIŠE|ISTO|PRVO|ČAK|IPAK|KADA|AKO|ONDA|ZATO|VEĆ)$/;

/* Jedinice mere, nazivi i česte matematičke oznake koje ostaju na latinici */
const KEEP_TOKEN=/^(?:mm|cm|dm|km|m|kg|g|l|dl|ml|min|sec|din|rsd|cm²|m²|dm²|mm²|PowerPoint|MatematikON|pptx|PDF|x|y|z|n|k|a|b|c|d|e|f|g|h|p|q|r|s|t|v|w|A|B|C|D|E|F|G|H|K|L|M|N|O|P|Q|R|S|T|V|X|Y|Z|N₀|OTp|ABCDE|ABCDEF)$/;

function convertWord(word,isGeomContext){
  if(word==='NZD')return 'НЗД';
  if(word==='NZS')return 'НЗС';
  if(word==='nzd')return 'нзд';
  if(word==='nzs')return 'нзс';
  /* U geometrijskom/matematičkom kontekstu (npr. |OD|, |PA|, ∠AOB, [NA)) 2-4 velika slova uvek ostaju na latinici */
  if(isGeomContext&&/^(?:[A-Z][′'₁₂₃]?){2,4}$/.test(word))return word;
  /* Jednoslovne srpske reči u prozi uvek idu u ćirilicu ako nisu prepoznate kao matematički simbol */
  if(/^[uiasok]$/.test(word))return CHAR_MAP[word];
  if(word==='I'||word==='U'||word==='O'||word==='A'||word==='S')return CHAR_MAP[word];
  if(KEEP_TOKEN.test(word))return word;
  /* Geometrijske oznake sa primom ili indeksom (npr. A′, k′, k₁, s₁, AA′, ABA′C, O₁AO₂B, O₁O₂) */
  if(/^[A-Za-z][′'₁₂₃]$/.test(word))return word;
  if(/^(?:[A-Z][′'₁₂₃]?){2,4}$/.test(word)&&!SERBIAN_ALL_CAPS.test(word))return word;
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
    const tokens=part.split(/([A-Za-zČĆŽŠĐčćžšđ′'₁₂₃]+)/g);
    const orig=tokens.slice();
    for(let i=0;i<tokens.length;i++){
      const tok=orig[i];
      if(!tok||!/^[A-Za-zČĆŽŠĐčćžšđ′'₁₂₃]+$/.test(tok))continue;
      const prev=orig[i-1]||'';
      const prev2=orig[i-2]||'';
      const prev4=(orig[i-4]||'')+(orig[i-3]||'')+prev2+prev;
      const prevWord=prev2+prev;
      const next=orig[i+1]||'';
      const nextWord=next+(orig[i+2]||'');
      const nextFull=nextWord+(orig[i+3]||'');
      const isGeomContext=/[|∠\[∥⊥]\s*$/.test(prev)||/^\s*[|\]\)∥⊥]/.test(next);
      const isSerbianPrep=/^[iuoasUIASOk]$/.test(tok);
      const isSingleMath=/^[A-Za-z][′'₁₂₃]?$/.test(tok)&&!/^[iu]$/.test(tok);
      if(isSingleMath){
        const hasMathNext=/^\s*[=<>≤≥≠+\-−·:\/∈∉⊂∪∩∖∥⊥°,\)\]}]/.test(next)||/^\s+\|\s/.test(next)||/^\(/.test(next);
        const hasMathPrev=/[=<>≤≥≠+\-−·:\/∈∉⊂∪∩∖∥⊥∠]\s*$/.test(prev)||/\s\|\s+$/.test(prev);
        const hasBracketPrev=/[\(\[\{]\s*$/.test(prev)&&(!isSerbianPrep||/^\s*[,=<>≤≥≠+\-−·:\/\)\]}]/.test(next));
        /* Srpski veznici/predlozi 'i', 'u', 'o' nikada nisu jednoslovne oznake posle imenica (npr. "količnik i ostatak", "izraz u zagradi") */
        const canFollowLabel=!/^[iuo]$/.test(tok);
        const hasMathLabel=canFollowLabel&&(/\b(?:tačk[aeiu]|prav[aeiu]|poluprav[aeiu]|duž[ie]?|ugl[aoau]|ugao|skup[au]?|centar|centr[au]|tačaka|kružnic[aeu]|slik[aeu]|vektor[au]?|stranic[aeu]|teme(?:na|nu)?|broj[aeu]?|cifr[aeu]|delilac|ostatak|količnik|poluprečnik|prečnik|os[aeiu]|simetral[aeiu]|izraz[au]?|promenljiv[aeu]|rec[ie])\s*$/i.test(prevWord)||/\b(?:os[aeiu]\s+simetrij[aeu])\s*$/i.test(prev4));
        const isSentenceStart=prev===''||/[.!?]\s+$/.test(prev)||/(?:^|\s)[a-d0-9]\)\s+$/.test(prevWord);
        const isPointPred=/^\s+(?:je|su|leži|pripada|ima|i)\b/i.test(nextWord);
        const isEmphaticI=tok==='I'&&/^\s+(?:u|na|od|iz|za|sa|po|do|kod|[a-zčćžšđ]{2,})\b/i.test(nextWord)&&!isPointPred&&!hasMathLabel&&!hasMathPrev&&!hasMathNext;
        const isUpperPoint=/^[A-Z][′'₁₂₃]?$/.test(tok)&&!isEmphaticI&&!(isSentenceStart&&/^(?:U|I|O|A|S)$/.test(tok)&&/^\s+(?:[a-zčćžšđ]{2,}|[a-z]\))/i.test(nextFull)&&!isPointPred);
        if(hasMathNext||hasMathPrev||hasBracketPrev||hasMathLabel||isUpperPoint){
          /* Reč na početku rečenice (npr. "U odeljenju", "a) U svesci", "A za deljivost") -> ćirilica */
          if((/^(?:U|I|O|A|S)$/.test(tok)&&isSentenceStart&&/^\s+(?:[a-zčćžšđ]{2,}|[a-z]\))/i.test(nextFull)&&!isPointPred&&!hasMathLabel&&!hasMathPrev)||isEmphaticI){
            tokens[i]=CHAR_MAP[tok];
          }else{
            tokens[i]=tok;
          }
          continue;
        }
      }
      tokens[i]=convertWord(tok,isGeomContext);
    }
    return tokens.join('');
  }).join('');
}

function pair(latn,cyrl){if(Array.isArray(latn))return latn;return [latn,cyrl!==undefined?cyrl:toCyrl(latn)]}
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
