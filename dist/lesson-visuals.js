(function(){
/* Tematski tačne, matematički proverene SVG ilustracije za svih 59 lekcija MatematikON 5.
   Svaka lekcija ima eksplicitno mapiranje — nikada nepovezana ilustracija (npr. NZS na deljenju). */

const LESSON_MAP={
  'ostatak':'ostatak',
  'jednacine':'jednacine',
  'pridruzivanje':'pridruzivanje',
  'skupovi-ds':'skupovi-ds',
  'lekcija':'svojstva-deljivosti',
  'kriterijumi-2-5-10':'kriterijumi-kraj1',
  'kriterijumi-4-25':'kriterijumi-kraj2',
  'kriterijumi-3-9':'kriterijumi-zbir',
  'kriterijumi-pregled':'kriterijumi-slozeni',
  'prosti':'prosti',
  'sito':'sito',
  'cinioci':'cinioci',
  'nzd':'nzd',
  'euklid':'euklid',
  'nzs':'nzs',
  'veza-nzd-nzs':'veza-nzd-nzs',
  'skupovi':'skupovi',
  'podskup':'podskup',
  'unija-presek':'unija-presek',
  'razlika-skupova':'razlika-skupova',
  'primena-skupova':'primena-skupova',
  'pojam-razlomka':'pojam-razlomka',
  'vrste-razlomaka':'vrste-razlomaka',
  'brojevna-poluprava':'brojevna-poluprava',
  'prosirivanje-skracivanje':'prosirivanje-skracivanje',
  'uporedjivanje-razlomaka':'uporedjivanje-razlomaka',
  'decimalni-zapis':'decimalni-zapis',
  'zaokruzivanje-decimalnih':'zaokruzivanje-decimalnih',
  'sabiranje-razlomaka':'sabiranje-razlomaka',
  'oduzimanje-razlomaka':'oduzimanje-razlomaka',
  'mnozenje-razlomaka':'mnozenje-razlomaka',
  'deljenje-razlomaka':'deljenje-razlomaka',
  'sabiranje-decimalnih':'sabiranje-decimalnih',
  'oduzimanje-decimalnih':'oduzimanje-decimalnih',
  'mnozenje-decimalnih':'mnozenje-decimalnih',
  'deljenje-decimalnih':'deljenje-decimalnih',
  'izrazi-razlomci-decimalni':'izrazi',
  'osnovni-geometrijski-pojmovi':'osnovni-pojmovi',
  'polozaj-pravih':'polozaj-pravih',
  'duz-i-duzina':'duz-i-duzina',
  'kruznica-i-krug':'kruznica-i-krug',
  'prenos-racunanje-duzi':'prenos-duzi',
  'centralna-simetrija':'centralna-simetrija',
  'vektori':'vektori',
  'translacija':'translacija',
  'paralelogram':'paralelogram',
  'ugao-vrste-uglova':'ugao-vrste',
  'merenje-crtanje-uglova':'merenje-uglova',
  'racunanje-uglovima':'racunanje-uglovima',
  'mnogougaona-linija-oblast':'mnogougaona',
  'polozaj-prave-i-kruznice':'prava-kruznica',
  'osna-simetrija':'osna-simetrija',
  'simetrala-duzi':'simetrala-duzi',
  'simetrala-ugla':'simetrala-ugla',
  'mesovito-geometrija':'mesovito-geometrija',
  'priprema-prvi-pismeni':'exam-trophy',
  'priprema-drugi-pismeni':'exam-trophy',
  'priprema-treci-pismeni':'exam-trophy',
  'priprema-cetvrti-pismeni':'exam-trophy'
};

function tx(latn,cyrl){return window.getSiteScript?.()==='latn'?latn:cyrl}

function svgBox(inner,h=210){
  return `<svg viewBox="0 0 320 ${h}" class="ppt-svg" role="img" aria-hidden="true"><rect x="6" y="6" width="308" height="${h-12}" rx="18" fill="var(--ppt-svg-bg)"/>${inner}</svg>`;
}

function svgFrac(x,y,num,den,color='var(--ppt-svg-ink)',size=14){
  const w=Math.max(String(num).length,String(den).length)*size*0.58+10;
  return `<text x="${x}" y="${y-4}" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="800">${num}</text><line x1="${x-w/2}" y1="${y}" x2="${x+w/2}" y2="${y}" stroke="${color}" stroke-width="2.2" stroke-linecap="round"/><text x="${x}" y="${y+size+1}" text-anchor="middle" fill="${color}" font-size="${size}" font-weight="800">${den}</text>`;
}

function getSvg(key){
  const nzd=tx('NZD','НЗД'),nzs=tx('NZS','НЗС');
  switch(key){
    case 'ostatak':return svgBox(`
      <rect x="26" y="34" width="60" height="44" rx="12" fill="#5b32d6"/><text x="56" y="63" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">29</text>
      <text x="100" y="63" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">=</text>
      <rect x="114" y="34" width="46" height="44" rx="12" fill="var(--ppt-svg-card)" stroke="#0ea5e9" stroke-width="3"/><text x="137" y="63" text-anchor="middle" fill="#0ea5e9" font-size="21" font-weight="800">4</text>
      <text x="172" y="63" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">·</text>
      <rect x="184" y="34" width="46" height="44" rx="12" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="3"/><text x="207" y="63" text-anchor="middle" fill="#10b981" font-size="21" font-weight="800">7</text>
      <text x="242" y="63" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">+</text>
      <rect x="254" y="34" width="42" height="44" rx="12" fill="#f59e0b"/><text x="275" y="63" text-anchor="middle" fill="#fff" font-size="21" font-weight="800">1</text>
      <text x="56" y="102" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="11" font-weight="700">a</text>
      <text x="137" y="102" text-anchor="middle" fill="#0ea5e9" font-size="11" font-weight="800">b</text>
      <text x="207" y="102" text-anchor="middle" fill="#10b981" font-size="11" font-weight="800">q</text>
      <text x="275" y="102" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="800">r</text>
      <rect x="44" y="128" width="232" height="44" rx="14" fill="var(--ppt-svg-card)" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="160" y="156" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">0 ≤ r &lt; b   (1 &lt; 4 ✓)</text>
    `);
    case 'jednacine':return svgBox(`
      <polygon points="160,96 134,174 186,174" fill="#5b32d6"/>
      <rect x="108" y="172" width="104" height="12" rx="6" fill="#4620ba"/>
      <line x1="56" y1="96" x2="264" y2="96" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
      <circle cx="160" cy="96" r="8" fill="#d7ff64" stroke="#5b32d6" stroke-width="3"/>
      <rect x="34" y="44" width="96" height="44" rx="12" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/>
      <text x="82" y="72" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="19" font-weight="800">x + 5</text>
      <rect x="190" y="44" width="96" height="44" rx="12" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="3"/>
      <text x="238" y="72" text-anchor="middle" fill="#10b981" font-size="20" font-weight="800">12</text>
      <text x="160" y="34" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="14" font-weight="800">x = 12 − 5 = 7 ✓</text>
    `);
    case 'pridruzivanje':return svgBox(`
      <ellipse cx="82" cy="112" rx="46" ry="68" fill="rgba(79,70,229,0.16)" stroke="#4f46e5" stroke-width="3"/>
      <ellipse cx="238" cy="112" rx="46" ry="68" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="3"/>
      <text x="82" y="32" text-anchor="middle" fill="#4f46e5" font-size="14" font-weight="800">x</text>
      <text x="238" y="32" text-anchor="middle" fill="#10b981" font-size="14" font-weight="800">2x + 1</text>
      <text x="82" y="80" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">1</text>
      <text x="82" y="118" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">2</text>
      <text x="82" y="156" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">3</text>
      <text x="238" y="80" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">3</text>
      <text x="238" y="118" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">5</text>
      <text x="238" y="156" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">7</text>
      <line x1="104" y1="74" x2="212" y2="74" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><polygon points="218,74 206,68 206,80" fill="#f59e0b"/>
      <line x1="104" y1="112" x2="212" y2="112" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><polygon points="218,112 206,106 206,118" fill="#f59e0b"/>
      <line x1="104" y1="150" x2="212" y2="150" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/><polygon points="218,150 206,144 206,156" fill="#f59e0b"/>
    `);
    case 'skupovi-ds':return svgBox(`
      <rect x="86" y="20" width="148" height="32" rx="16" fill="#5b32d6"/>
      <text x="160" y="41" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">D(12)</text>
      <path d="M46,120 Q160,52 274,120" fill="none" stroke="#7c4dff" stroke-width="3"/>
      <path d="M90,120 Q160,76 230,120" fill="none" stroke="#10b981" stroke-width="3"/>
      <path d="M136,120 Q160,100 184,120" fill="none" stroke="#f59e0b" stroke-width="3"/>
      ${[['46','1','#7c4dff'],['90','2','#10b981'],['136','3','#f59e0b'],['184','4','#f59e0b'],['230','6','#10b981'],['274','12','#7c4dff']].map(([x,n,c])=>`<circle cx="${x}" cy="136" r="18" fill="var(--ppt-svg-card)" stroke="${c}" stroke-width="3"/><text x="${x}" y="142" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">${n}</text>`).join('')}
      <text x="160" y="182" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">1·12 = 2·6 = 3·4 = 12</text>
    `);
    case 'svojstva-deljivosti':return svgBox(`
      <rect x="28" y="34" width="114" height="48" rx="14" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/>
      <text x="85" y="64" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="18" font-weight="800">6 | 12</text>
      <text x="160" y="65" text-anchor="middle" fill="#10b981" font-size="22" font-weight="800">+</text>
      <rect x="178" y="34" width="114" height="48" rx="14" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="3"/>
      <text x="235" y="64" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="18" font-weight="800">6 | 18</text>
      <text x="160" y="112" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="800">⇓</text>
      <rect x="44" y="126" width="232" height="50" rx="15" fill="#5b32d6"/>
      <text x="160" y="157" text-anchor="middle" fill="#fff" font-size="18" font-weight="800">6 | (12 + 18) = 30 ✓</text>
    `);
    case 'kriterijumi-kraj1':return svgBox(`
      <text x="160" y="42" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="14" font-weight="800">${tx('Gledaj POSLEDNJU cifru!','Гледај ПОСЛЕДЊУ цифру!')}</text>
      ${[['44','3',false],['104','4',false],['164','7',false],['224','0',true]].map(([x,d,hi])=>`<rect x="${x}" y="60" width="50" height="58" rx="14" fill="${hi?'#10b981':'var(--ppt-svg-card)'}" stroke="${hi?'#059669':'#7c4dff'}" stroke-width="3"/><text x="${Number(x)+25}" y="98" text-anchor="middle" fill="${hi?'#fff':'var(--ppt-svg-ink)'}" font-size="26" font-weight="800">${d}</text>`).join('')}
      <rect x="36" y="142" width="248" height="38" rx="12" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="2.5"/>
      <text x="160" y="166" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">2 ✓ · 5 ✓ · 10 ✓</text>
    `);
    case 'kriterijumi-kraj2':return svgBox(`
      <text x="160" y="42" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="14" font-weight="800">${tx('Gledaj poslednje DVE cifre!','Гледај последње ДВЕ цифре!')}</text>
      ${[['38','5',false],['96','8',false],['154','2',true],['212','4',true]].map(([x,d,hi])=>`<rect x="${x}" y="60" width="50" height="58" rx="14" fill="${hi?'#5b32d6':'var(--ppt-svg-card)'}" stroke="${hi?'#7c4dff':'var(--ppt-svg-muted)'}" stroke-width="3"/><text x="${Number(x)+25}" y="98" text-anchor="middle" fill="${hi?'#fff':'var(--ppt-svg-ink)'}" font-size="26" font-weight="800">${d}</text>`).join('')}
      <rect x="148" y="136" width="122" height="40" rx="12" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="2.5"/>
      <text x="209" y="161" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">4 | 24 ✓</text>
    `);
    case 'kriterijumi-zbir':return svgBox(`
      <text x="160" y="38" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="14" font-weight="800">${tx('Saberi sve cifre broja!','Сабери све цифре броја!')}</text>
      <circle cx="62" cy="88" r="24" fill="#7c4dff"/><text x="62" y="96" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">4</text>
      <text x="102" y="95" text-anchor="middle" fill="#f59e0b" font-size="24" font-weight="800">+</text>
      <circle cx="142" cy="88" r="24" fill="#10b981"/><text x="142" y="96" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">3</text>
      <text x="182" y="95" text-anchor="middle" fill="#f59e0b" font-size="24" font-weight="800">+</text>
      <circle cx="222" cy="88" r="24" fill="#ec4899"/><text x="222" y="96" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">2</text>
      <text x="260" y="95" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">=</text>
      <text x="286" y="96" text-anchor="middle" fill="#10b981" font-size="26" font-weight="800">9</text>
      <rect x="44" y="136" width="232" height="42" rx="14" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="2.5"/>
      <text x="160" y="162" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">3 | 9 ✓   ·   9 | 9 ✓</text>
    `);
    case 'kriterijumi-slozeni':return svgBox(`
      ${[['28','6','2 · 3','#7c4dff'],['118','12','3 · 4','#10b981'],['208','15','3 · 5','#f59e0b']].map(([x,n,f,c])=>`
        <rect x="${x}" y="34" width="84" height="50" rx="14" fill="${c}"/><text x="${Number(x)+42}" y="66" text-anchor="middle" fill="#fff" font-size="22" font-weight="800">${n}</text>
        <text x="${Number(x)+42}" y="108" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="18" font-weight="800">↓</text>
        <rect x="${x}" y="120" width="84" height="46" rx="13" fill="var(--ppt-svg-card)" stroke="${c}" stroke-width="3"/><text x="${Number(x)+42}" y="149" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">${f}</text>
      `).join('')}
    `);
    case 'prosti':return svgBox(`
      <rect x="24" y="30" width="128" height="150" rx="16" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="3"/>
      <text x="88" y="60" text-anchor="middle" fill="#10b981" font-size="15" font-weight="800">${tx('PROST','ПРОСТ')}</text>
      <circle cx="88" cy="108" r="28" fill="#10b981"/><text x="88" y="117" text-anchor="middle" fill="#fff" font-size="26" font-weight="800">7</text>
      <text x="88" y="162" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">D(7) = {1, 7}</text>
      <rect x="168" y="30" width="128" height="150" rx="16" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/>
      <text x="232" y="60" text-anchor="middle" fill="#7c4dff" font-size="15" font-weight="800">${tx('SLOŽEN','СЛОЖЕН')}</text>
      <circle cx="232" cy="108" r="28" fill="#7c4dff"/><text x="232" y="117" text-anchor="middle" fill="#fff" font-size="24" font-weight="800">12</text>
      <text x="232" y="162" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">12 = 3 · 4</text>
    `);
    case 'sito':return svgBox(`
      ${Array.from({length:15},(_,idx)=>{
        const n=idx+2,col=idx%5,row=Math.floor(idx/5),x=26+col*55,y=28+row*52;
        const prime=[2,3,5,7,11,13].includes(n);
        return `<rect x="${x}" y="${y}" width="46" height="42" rx="10" fill="${prime?'#10b981':'var(--ppt-svg-card)'}" stroke="${prime?'#059669':'rgba(148,163,184,0.35)'}" stroke-width="2"/><text x="${x+23}" y="${y+27}" text-anchor="middle" fill="${prime?'#fff':'var(--ppt-svg-muted)'}" font-size="16" font-weight="800">${n}</text>${prime?'':`<line x1="${x+8}" y1="${y+8}" x2="${x+38}" y2="${y+34}" stroke="#ef4444" stroke-width="2.5" opacity="0.65"/>`}`;
      }).join('')}
    `);
    case 'cinioci':return svgBox(`
      <line x1="160" y1="46" x2="104" y2="104" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <line x1="160" y1="46" x2="216" y2="104" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <line x1="104" y1="104" x2="66" y2="162" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <line x1="104" y1="104" x2="140" y2="162" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <line x1="216" y1="104" x2="180" y2="162" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <line x1="216" y1="104" x2="254" y2="162" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <circle cx="160" cy="46" r="22" fill="#5b32d6"/><text x="160" y="52" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">36</text>
      <circle cx="104" cy="104" r="19" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/><text x="104" y="110" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">6</text>
      <circle cx="216" cy="104" r="19" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/><text x="216" y="110" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">6</text>
      <circle cx="66" cy="162" r="18" fill="#10b981"/><text x="66" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">2</text>
      <circle cx="140" cy="162" r="18" fill="#f59e0b"/><text x="140" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">3</text>
      <circle cx="180" cy="162" r="18" fill="#10b981"/><text x="180" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">2</text>
      <circle cx="254" cy="162" r="18" fill="#f59e0b"/><text x="254" y="168" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">3</text>
    `);
    case 'nzd':return svgBox(`
      <circle cx="116" cy="106" r="60" fill="rgba(124,77,255,0.2)" stroke="#7c4dff" stroke-width="3"/>
      <circle cx="204" cy="106" r="60" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="3"/>
      <text x="86" y="112" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">2</text>
      <text x="160" y="100" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="800">2 · 2 · 3</text>
      <text x="160" y="122" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">= 12</text>
      <text x="234" y="112" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">3</text>
      <rect x="74" y="16" width="172" height="28" rx="14" fill="#5b32d6"/>
      <text x="160" y="35" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">${nzd}(24, 36) = 12</text>
    `);
    case 'euklid':return svgBox(`
      <rect x="28" y="28" width="264" height="36" rx="10" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/><text x="160" y="51" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">48 = 18 · 2 + 12</text>
      <rect x="52" y="76" width="216" height="36" rx="10" fill="var(--ppt-svg-card)" stroke="#0ea5e9" stroke-width="2.5"/><text x="160" y="99" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">18 = 12 · 1 + 6</text>
      <rect x="76" y="124" width="168" height="36" rx="10" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="2.5"/><text x="160" y="147" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">12 = 6 · 2 + 0</text>
      <text x="160" y="186" text-anchor="middle" fill="#10b981" font-size="14" font-weight="800">⇒ ${nzd}(48, 18) = 6 ✓</text>
    `);
    case 'nzs':return svgBox(`
      <line x1="28" y1="126" x2="292" y2="126" stroke="var(--ppt-svg-muted)" stroke-width="3"/>
      <path d="M40,126 Q82,78 120,126 Q160,78 200,126 Q240,78 278,126" fill="none" stroke="#7c4dff" stroke-width="3"/>
      <path d="M40,126 Q100,168 160,126 Q220,168 278,126" fill="none" stroke="#10b981" stroke-width="3"/>
      <circle cx="40" cy="126" r="6" fill="var(--ppt-svg-ink)"/>
      <circle cx="278" cy="126" r="9" fill="#f59e0b"/>
      <text x="40" y="152" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="13" font-weight="800">0</text>
      <text x="120" y="114" text-anchor="middle" fill="#7c4dff" font-size="13" font-weight="800">4</text>
      <text x="200" y="114" text-anchor="middle" fill="#7c4dff" font-size="13" font-weight="800">8</text>
      <text x="160" y="166" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">6</text>
      <text x="278" y="154" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="800">12</text>
      <rect x="80" y="20" width="160" height="30" rx="15" fill="#5b32d6"/>
      <text x="160" y="40" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">${nzs}(4, 6) = 12</text>
    `);
    case 'veza-nzd-nzs':return svgBox(`
      <rect x="26" y="44" width="114" height="52" rx="14" fill="#7c4dff"/><text x="83" y="76" text-anchor="middle" fill="#fff" font-size="17" font-weight="800">${nzd} · ${nzs}</text>
      <text x="160" y="77" text-anchor="middle" fill="#f59e0b" font-size="26" font-weight="800">=</text>
      <rect x="180" y="44" width="114" height="52" rx="14" fill="#10b981"/><text x="237" y="76" text-anchor="middle" fill="#fff" font-size="20" font-weight="800">a · b</text>
      <rect x="38" y="124" width="244" height="48" rx="14" fill="var(--ppt-svg-card)" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="160" y="154" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">4 · 24 = 8 · 12 = 96 ✓</text>
    `);
    case 'skupovi':return svgBox(`
      <ellipse cx="144" cy="116" rx="92" ry="64" fill="rgba(124,77,255,0.18)" stroke="#7c4dff" stroke-width="3.5"/>
      <text x="60" y="68" fill="#7c4dff" font-size="22" font-weight="800">A</text>
      <circle cx="102" cy="106" r="4.8" fill="#7c4dff"/><text x="113" y="112" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">5</text>
      <circle cx="152" cy="92" r="4.8" fill="#7c4dff"/><text x="163" y="98" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">7</text>
      <circle cx="144" cy="144" r="4.8" fill="#7c4dff"/><text x="155" y="150" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">9</text>
      <circle cx="264" cy="112" r="4.8" fill="#ec4899"/><text x="275" y="118" fill="#ec4899" font-size="17" font-weight="800">4</text>
      <text x="160" y="30" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">5 ∈ A   ·   4 ∉ A</text>
    `);
    case 'podskup':return svgBox(`
      <ellipse cx="166" cy="114" rx="116" ry="70" fill="rgba(124,77,255,0.16)" stroke="#7c4dff" stroke-width="3"/>
      <ellipse cx="132" cy="122" rx="64" ry="42" fill="rgba(236,72,153,0.2)" stroke="#ec4899" stroke-width="3"/>
      <text x="242" y="68" fill="#7c4dff" font-size="22" font-weight="800">B</text>
      <text x="86" y="100" fill="#ec4899" font-size="20" font-weight="800">A</text>
      <circle cx="116" cy="126" r="5" fill="#ec4899"/><text x="126" y="131" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">2</text>
      <circle cx="152" cy="120" r="5" fill="#ec4899"/><text x="162" y="125" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">4</text>
      <circle cx="224" cy="114" r="5" fill="#7c4dff"/><text x="234" y="119" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">1</text>
      <circle cx="230" cy="146" r="5" fill="#7c4dff"/><text x="240" y="151" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">3</text>
      <rect x="108" y="16" width="104" height="28" rx="14" fill="#5b32d6"/><text x="160" y="35" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">A ⊂ B</text>
    `);
    case 'unija-presek':return svgBox(`
      <circle cx="122" cy="114" r="62" fill="rgba(124,77,255,0.22)" stroke="#7c4dff" stroke-width="3"/>
      <circle cx="198" cy="114" r="62" fill="rgba(20,184,166,0.22)" stroke="#14b8a6" stroke-width="3"/>
      <text x="72" y="64" fill="#7c4dff" font-size="22" font-weight="800">A</text>
      <text x="236" y="64" fill="#14b8a6" font-size="22" font-weight="800">B</text>
      <circle cx="84" cy="96" r="4.2" fill="#7c4dff"/><text x="94" y="102" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">1</text>
      <circle cx="94" cy="138" r="4.2" fill="#7c4dff"/><text x="104" y="144" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">2</text>
      <circle cx="150" cy="98" r="4.2" fill="#f59e0b"/><text x="160" y="104" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">3</text>
      <circle cx="152" cy="136" r="4.2" fill="#f59e0b"/><text x="162" y="142" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">5</text>
      <circle cx="212" cy="96" r="4.2" fill="#14b8a6"/><text x="222" y="102" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">7</text>
      <circle cx="218" cy="138" r="4.2" fill="#14b8a6"/><text x="228" y="144" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">9</text>
      <text x="160" y="196" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">A ∩ B = {3, 5}</text>
      <rect x="92" y="16" width="136" height="28" rx="14" fill="#5b32d6"/><text x="160" y="35" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">A ∪ B  ·  A ∩ B</text>
    `);
    case 'razlika-skupova':return svgBox(`
      <circle cx="122" cy="114" r="62" fill="rgba(236,72,153,0.34)" stroke="#ec4899" stroke-width="3"/>
      <circle cx="198" cy="114" r="62" fill="var(--ppt-svg-bg)" stroke="#7c4dff" stroke-width="3"/>
      <text x="90" y="116" text-anchor="middle" fill="#ec4899" font-size="17" font-weight="800">A ∖ B</text>
      <text x="212" y="116" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="16" font-weight="700">B</text>
      <rect x="78" y="16" width="164" height="28" rx="14" fill="#ec4899"/><text x="160" y="35" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">${tx('Samo u A, ne u B','Само у A, не у B')}</text>
    `);
    case 'primena-skupova':return svgBox(`
      <rect x="22" y="24" width="276" height="162" rx="16" fill="var(--ppt-svg-card)" stroke="var(--ppt-svg-muted)" stroke-width="2" stroke-dasharray="5 4"/>
      <circle cx="126" cy="104" r="54" fill="rgba(124,77,255,0.2)" stroke="#7c4dff" stroke-width="3"/>
      <circle cx="194" cy="104" r="54" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="3"/>
      <text x="102" y="110" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="20" font-weight="800">14</text>
      <text x="160" y="110" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="800">6</text>
      <text x="218" y="110" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="20" font-weight="800">10</text>
      <text x="274" y="172" text-anchor="end" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">${tx('van: 4','ван: 4')}</text>
    `);
    case 'pojam-razlomka':return svgBox(`
      <circle cx="96" cy="108" r="60" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/>
      <path d="M96,108 L96,48 A60,60 0 1,1 36,108 Z" fill="rgba(124,77,255,0.75)"/>
      <line x1="96" y1="48" x2="96" y2="168" stroke="var(--ppt-svg-card)" stroke-width="3"/>
      <line x1="36" y1="108" x2="156" y2="108" stroke="var(--ppt-svg-card)" stroke-width="3"/>
      <text x="234" y="92" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="30" font-weight="800">3</text>
      <line x1="208" y1="104" x2="260" y2="104" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/>
      <text x="234" y="138" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="30" font-weight="800">4</text>
      <text x="234" y="168" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">3 : 4</text>
    `);
    case 'vrste-razlomaka':return svgBox(`
      <text x="32" y="42" fill="#10b981" font-size="13" font-weight="800">${tx('Pravi razlomak (&lt; 1)','Прави разломак (&lt; 1)')}</text>
      <rect x="32" y="54" width="160" height="32" rx="9" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="2.5"/>
      <rect x="32" y="54" width="120" height="32" rx="9" fill="rgba(16,185,129,0.78)"/>
      <line x1="72" y1="54" x2="72" y2="86" stroke="var(--ppt-svg-card)" stroke-width="2.5"/>
      <line x1="112" y1="54" x2="112" y2="86" stroke="var(--ppt-svg-card)" stroke-width="2.5"/>
      <line x1="152" y1="54" x2="152" y2="86" stroke="var(--ppt-svg-card)" stroke-width="2.5"/>
      ${svgFrac(228,70,'3','4','#10b981',15)}
      <text x="32" y="122" fill="#7c4dff" font-size="13" font-weight="800">${tx('Nepravi (&gt; 1) i mešoviti broj','Неправи (&gt; 1) и мешовити број')}</text>
      <rect x="32" y="136" width="112" height="32" rx="9" fill="#7c4dff"/>
      <rect x="150" y="136" width="60" height="32" rx="9" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <rect x="150" y="136" width="22" height="32" rx="8" fill="#f59e0b"/>
      ${svgFrac(232,152,'5','4','#7c4dff',14)}
      <text x="254" y="157" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">= 1</text>
      ${svgFrac(282,152,'1','4','#f59e0b',14)}
    `);
    case 'brojevna-poluprava':return svgBox(`
      <line x1="28" y1="118" x2="286" y2="118" stroke="#7c4dff" stroke-width="4" stroke-linecap="round"/>
      <polygon points="292,118 278,110 278,126" fill="#7c4dff"/>
      ${[['44','0',true],['100','½',false],['156','1',true],['212','1½',false],['268','2',true]].map(([x,lbl,big])=>`<line x1="${x}" y1="${big?104:110}" x2="${x}" y2="${big?132:126}" stroke="var(--ppt-svg-ink)" stroke-width="${big?3:2}"/><text x="${x}" y="156" text-anchor="middle" fill="${big?'var(--ppt-svg-ink)':'#10b981'}" font-size="${big?16:15}" font-weight="800">${lbl}</text>`).join('')}
      <circle cx="100" cy="118" r="7" fill="#10b981"/><circle cx="212" cy="118" r="7" fill="#ec4899"/>
      <text x="100" y="92" text-anchor="middle" fill="#10b981" font-size="14" font-weight="800">A</text>
      <text x="212" y="92" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="800">B</text>
    `);
    case 'prosirivanje-skracivanje':return svgBox(`
      ${[['34','1','2',2,1,'#7c4dff'],['92','2','4',4,2,'#10b981'],['150','4','8',8,4,'#f59e0b']].map(([y,num,den,n,fill,c])=>{
        const w=210,step=w/n;
        return `<rect x="30" y="${y}" width="${w}" height="34" rx="9" fill="var(--ppt-svg-card)" stroke="${c}" stroke-width="2.5"/><rect x="30" y="${y}" width="${fill*step}" height="34" rx="8" fill="${c}" opacity="0.82"/>${Array.from({length:n-1},(_,i)=>`<line x1="${30+(i+1)*step}" y1="${y}" x2="${30+(i+1)*step}" y2="${Number(y)+34}" stroke="var(--ppt-svg-card)" stroke-width="2"/>`).join('')}${svgFrac(274,Number(y)+17,num,den,c,14)}`;
      }).join('')}
    `);
    case 'uporedjivanje-razlomaka':return svgBox(`
      <rect x="30" y="42" width="210" height="36" rx="10" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <rect x="30" y="42" width="157.5" height="36" rx="9" fill="#7c4dff" opacity="0.85"/>
      ${svgFrac(274,60,'3','4','#7c4dff',15)}
      <text x="135" y="114" text-anchor="middle" fill="#f59e0b" font-size="26" font-weight="800">&gt;</text>
      <rect x="30" y="132" width="210" height="36" rx="10" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="2.5"/>
      <rect x="30" y="132" width="140" height="36" rx="9" fill="#10b981" opacity="0.85"/>
      ${svgFrac(274,150,'2','3','#10b981',15)}
    `);
    case 'decimalni-zapis':return svgBox(`
      ${[['26','1',tx('D','Д'),'#7c4dff'],['92','2',tx('J','Ј'),'#5b32d6'],['174','3',tx('d','д'),'#10b981'],['240','5',tx('s','с'),'#f59e0b']].map(([x,d,lbl,c])=>`
        <rect x="${x}" y="38" width="54" height="60" rx="14" fill="var(--ppt-svg-card)" stroke="${c}" stroke-width="3"/>
        <text x="${Number(x)+27}" y="78" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="26" font-weight="800">${d}</text>
        <text x="${Number(x)+27}" y="118" text-anchor="middle" fill="${c}" font-size="13" font-weight="800">${lbl}</text>
      `).join('')}
      <text x="160" y="96" text-anchor="middle" fill="#ec4899" font-size="36" font-weight="800">,</text>
      <text x="92" y="166" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">12,35 = 12 +</text>
      ${svgFrac(166,161,'3','10','#10b981',13)}
      <text x="194" y="166" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">+</text>
      ${svgFrac(228,161,'5','100','#f59e0b',13)}
    `);
    case 'zaokruzivanje-decimalnih':return svgBox(`
      <line x1="34" y1="126" x2="286" y2="126" stroke="#7c4dff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="52" cy="126" r="6" fill="var(--ppt-svg-ink)"/><text x="52" y="156" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">3,4</text>
      <circle cx="268" cy="126" r="6" fill="#10b981"/><text x="268" y="156" text-anchor="middle" fill="#10b981" font-size="16" font-weight="800">3,5</text>
      <circle cx="204" cy="126" r="8" fill="#f59e0b"/><text x="204" y="102" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="800">3,47</text>
      <path d="M204,114 Q236,68 266,114" fill="none" stroke="#10b981" stroke-width="3.5" stroke-dasharray="5 4"/>
      <rect x="86" y="24" width="148" height="32" rx="16" fill="#5b32d6"/><text x="160" y="45" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">3,47 ≈ 3,5</text>
    `);
    case 'sabiranje-razlomaka':return svgBox(`
      <rect x="28" y="40" width="110" height="34" rx="10" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <rect x="28" y="40" width="55" height="34" rx="9" fill="#7c4dff"/>
      <text x="160" y="66" text-anchor="middle" fill="#f59e0b" font-size="26" font-weight="800">+</text>
      <rect x="182" y="40" width="110" height="34" rx="10" fill="var(--ppt-svg-card)" stroke="#10b981" stroke-width="2.5"/>
      <rect x="182" y="40" width="36.6" height="34" rx="9" fill="#10b981"/>
      <text x="160" y="110" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="14" font-weight="800">↓  ${nzs}(2, 3) = 6  ↓</text>
      <rect x="34" y="128" width="252" height="40" rx="12" fill="var(--ppt-svg-card)" stroke="#5b32d6" stroke-width="2.5"/>
      <rect x="34" y="128" width="126" height="40" rx="9" fill="rgba(124,77,255,0.85)"/>
      <rect x="160" y="128" width="84" height="40" fill="rgba(16,185,129,0.85)"/>
      ${[76,118,160,202,244].map(x=>`<line x1="${x}" y1="128" x2="${x}" y2="168" stroke="var(--ppt-svg-card)" stroke-width="2.5"/>`).join('')}
    `);
    case 'oduzimanje-razlomaka':return svgBox(`
      ${svgFrac(68,38,'5','6','var(--ppt-svg-ink)',14)}
      <text x="96" y="43" text-anchor="middle" fill="#ef4444" font-size="18" font-weight="800">−</text>
      ${svgFrac(124,38,'2','6','#ef4444',14)}
      <text x="152" y="43" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">=</text>
      ${svgFrac(180,38,'3','6','#10b981',14)}
      <text x="208" y="43" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">=</text>
      ${svgFrac(236,38,'1','2','#10b981',14)}
      <rect x="34" y="72" width="252" height="42" rx="12" fill="var(--ppt-svg-card)" stroke="#5b32d6" stroke-width="2.5"/>
      <rect x="34" y="72" width="126" height="42" rx="9" fill="rgba(16,185,129,0.85)"/>
      <rect x="160" y="72" width="84" height="42" fill="rgba(239,68,68,0.28)"/>
      ${[76,118,160,202,244].map(x=>`<line x1="${x}" y1="72" x2="${x}" y2="114" stroke="var(--ppt-svg-card)" stroke-width="2.5"/>`).join('')}
      <line x1="166" y1="78" x2="196" y2="108" stroke="#ef4444" stroke-width="3.5"/><line x1="196" y1="78" x2="166" y2="108" stroke="#ef4444" stroke-width="3.5"/>
      <line x1="208" y1="78" x2="238" y2="108" stroke="#ef4444" stroke-width="3.5"/><line x1="238" y1="78" x2="208" y2="108" stroke="#ef4444" stroke-width="3.5"/>
      <text x="82" y="158" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">${tx('Ostaje:','Остаје:')}</text>
      ${svgFrac(122,154,'3','6','#10b981',13)}
      <text x="196" y="158" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="800">${tx('Oduzeto:','Одузето:')}</text>
      ${svgFrac(246,154,'2','6','#ef4444',13)}
    `);
    case 'mnozenje-razlomaka':return svgBox(`
      <rect x="36" y="34" width="144" height="108" rx="12" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <rect x="36" y="34" width="108" height="72" rx="8" fill="rgba(124,77,255,0.58)"/>
      <line x1="72" y1="34" x2="72" y2="142" stroke="var(--ppt-svg-card)" stroke-width="2"/>
      <line x1="108" y1="34" x2="108" y2="142" stroke="var(--ppt-svg-card)" stroke-width="2"/>
      <line x1="144" y1="34" x2="144" y2="142" stroke="var(--ppt-svg-card)" stroke-width="2"/>
      <line x1="36" y1="70" x2="180" y2="70" stroke="var(--ppt-svg-card)" stroke-width="2"/>
      <line x1="36" y1="106" x2="180" y2="106" stroke="var(--ppt-svg-card)" stroke-width="2"/>
      ${svgFrac(214,62,'2','3','#7c4dff',14)}
      <text x="238" y="67" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="18" font-weight="800">·</text>
      ${svgFrac(262,62,'3','4','#7c4dff',14)}
      <text x="206" y="124" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">=</text>
      ${svgFrac(232,120,'6','12','#10b981',14)}
      <text x="258" y="124" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">=</text>
      ${svgFrac(282,120,'1','2','#f59e0b',14)}
      <text x="160" y="176" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="12" font-weight="800">${tx('Skrati unakrsno pre množenja!','Скрати унакрсно пре множења!')}</text>
    `);
    case 'deljenje-razlomaka':return svgBox(`
      <text x="160" y="34" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">${tx('Znak : postaje · , a drugi razlomak se OKREĆE!','Знак : постаје · , а други разломак се ОКРЕЋЕ!')}</text>
      <rect x="24" y="54" width="54" height="74" rx="12" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <text x="51" y="84" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="20" font-weight="800">a</text>
      <line x1="36" y1="92" x2="66" y2="92" stroke="#7c4dff" stroke-width="3"/>
      <text x="51" y="116" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="20" font-weight="800">b</text>
      <text x="94" y="99" text-anchor="middle" fill="#ef4444" font-size="24" font-weight="800">:</text>
      <rect x="110" y="54" width="54" height="74" rx="12" fill="var(--ppt-svg-card)" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="137" y="84" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="800">c</text>
      <line x1="122" y1="92" x2="152" y2="92" stroke="#f59e0b" stroke-width="3"/>
      <text x="137" y="116" text-anchor="middle" fill="#10b981" font-size="20" font-weight="800">d</text>
      <text x="184" y="99" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">=</text>
      <rect x="202" y="54" width="42" height="74" rx="11" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2"/>
      <text x="223" y="84" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="19" font-weight="800">a</text>
      <line x1="211" y1="92" x2="235" y2="92" stroke="#7c4dff" stroke-width="2.5"/>
      <text x="223" y="116" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="19" font-weight="800">b</text>
      <text x="252" y="99" text-anchor="middle" fill="#10b981" font-size="24" font-weight="800">·</text>
      <rect x="260" y="54" width="44" height="74" rx="11" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="3"/>
      <text x="282" y="84" text-anchor="middle" fill="#10b981" font-size="20" font-weight="800">d</text>
      <line x1="270" y1="92" x2="294" y2="92" stroke="#10b981" stroke-width="3"/>
      <text x="282" y="116" text-anchor="middle" fill="#f59e0b" font-size="20" font-weight="800">c</text>
      <path d="M137,138 Q210,164 282,138" fill="none" stroke="#10b981" stroke-width="3" stroke-dasharray="5 4"/>
      <text x="118" y="182" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">${tx('Recipročan broj:','Реципрочан број:')}</text>
      ${svgFrac(198,178,'c','d','#f59e0b',12)}
      <text x="224" y="183" text-anchor="middle" fill="#10b981" font-size="15" font-weight="800">⇄</text>
      ${svgFrac(250,178,'d','c','#10b981',12)}
    `);
    case 'sabiranje-decimalnih':return svgBox(`
      <rect x="76" y="24" width="168" height="162" rx="16" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <line x1="166" y1="36" x2="166" y2="174" stroke="#ec4899" stroke-width="2.5" stroke-dasharray="4 4"/>
      <text x="220" y="68" text-anchor="end" fill="var(--ppt-svg-ink)" font-size="24" font-weight="800" font-family="monospace">12,45</text>
      <text x="108" y="106" fill="#10b981" font-size="22" font-weight="800">+</text>
      <text x="220" y="106" text-anchor="end" fill="var(--ppt-svg-ink)" font-size="24" font-weight="800" font-family="monospace"> 3,20</text>
      <line x1="98" y1="120" x2="226" y2="120" stroke="#7c4dff" stroke-width="3"/>
      <text x="220" y="156" text-anchor="end" fill="#10b981" font-size="25" font-weight="800" font-family="monospace">15,65</text>
    `);
    case 'oduzimanje-decimalnih':return svgBox(`
      <rect x="76" y="24" width="168" height="162" rx="16" fill="var(--ppt-svg-card)" stroke="#ec4899" stroke-width="2.5"/>
      <line x1="166" y1="36" x2="166" y2="174" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 4"/>
      <text x="220" y="68" text-anchor="end" fill="var(--ppt-svg-ink)" font-size="24" font-weight="800" font-family="monospace">10,00</text>
      <text x="108" y="106" fill="#ef4444" font-size="24" font-weight="800">−</text>
      <text x="220" y="106" text-anchor="end" fill="var(--ppt-svg-ink)" font-size="24" font-weight="800" font-family="monospace"> 3,64</text>
      <line x1="98" y1="120" x2="226" y2="120" stroke="#ec4899" stroke-width="3"/>
      <text x="220" y="156" text-anchor="end" fill="#10b981" font-size="25" font-weight="800" font-family="monospace"> 6,36</text>
    `);
    case 'mnozenje-decimalnih':return svgBox(`
      <rect x="34" y="34" width="252" height="54" rx="14" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="2.5"/>
      <text x="160" y="68" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">2,45 · 10 = 24,5</text>
      <path d="M126,112 Q162,84 198,112" fill="none" stroke="#10b981" stroke-width="3.5"/><polygon points="204,114 190,106 194,118" fill="#10b981"/>
      <rect x="44" y="130" width="232" height="44" rx="13" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="2.5"/>
      <text x="160" y="158" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">${tx('· 10 → zarez udesno!','· 10 → зарез удесно!')}</text>
    `);
    case 'deljenje-decimalnih':return svgBox(`
      <rect x="34" y="34" width="252" height="54" rx="14" fill="var(--ppt-svg-card)" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="160" y="68" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="22" font-weight="800">24,5 : 10 = 2,45</text>
      <path d="M198,112 Q162,84 126,112" fill="none" stroke="#7c4dff" stroke-width="3.5"/><polygon points="120,114 134,106 130,118" fill="#7c4dff"/>
      <rect x="44" y="130" width="232" height="44" rx="13" fill="rgba(124,77,255,0.16)" stroke="#7c4dff" stroke-width="2.5"/>
      <text x="160" y="158" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">${tx(': 10 → zarez ulevo!',' : 10 → зарез улево!')}</text>
    `);
    case 'izrazi':return svgBox(`
      <rect x="86" y="24" width="148" height="42" rx="12" fill="#ec4899"/><text x="160" y="51" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">1.  (  )  [  ]</text>
      <rect x="58" y="80" width="204" height="42" rx="12" fill="#7c4dff"/><text x="160" y="107" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">2.   ·   ${tx('i','и')}   :</text>
      <rect x="30" y="136" width="260" height="42" rx="12" fill="#10b981"/><text x="160" y="163" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">3.   +   ${tx('i','и')}   −</text>
    `);
    case 'osnovni-pojmovi':return svgBox(`
      <circle cx="52" cy="48" r="6" fill="#ec4899"/><text x="70" y="54" fill="var(--ppt-svg-ink)" font-size="15" font-weight="800">${tx('Tačka A','Тачка A')}</text>
      <line x1="36" y1="92" x2="284" y2="92" stroke="#2563eb" stroke-width="3.5"/><text x="272" y="82" fill="#2563eb" font-size="15" font-weight="800">p</text>
      <circle cx="48" cy="134" r="6" fill="#10b981"/><line x1="48" y1="134" x2="274" y2="134" stroke="#10b981" stroke-width="3.5"/><polygon points="282,134 268,127 268,141" fill="#10b981"/><text x="48" y="124" fill="#10b981" font-size="14" font-weight="800">[AB)</text>
      <circle cx="62" cy="174" r="6" fill="#7c4dff"/><circle cx="242" cy="174" r="6" fill="#7c4dff"/><line x1="62" y1="174" x2="242" y2="174" stroke="#7c4dff" stroke-width="4"/><text x="152" y="165" text-anchor="middle" fill="#7c4dff" font-size="14" font-weight="800">AB</text>
    `);
    case 'polozaj-pravih':return svgBox(`
      <line x1="34" y1="68" x2="286" y2="68" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
      <line x1="34" y1="128" x2="286" y2="128" stroke="#14b8a6" stroke-width="4" stroke-linecap="round"/>
      <line x1="184" y1="24" x2="184" y2="184" stroke="#ec4899" stroke-width="3.5" stroke-dasharray="7 5"/>
      <rect x="184" y="68" width="14" height="14" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="42" y="56" fill="#2563eb" font-size="16" font-weight="800">p ∥ q</text>
      <text x="196" y="42" fill="#ec4899" font-size="16" font-weight="800">r ⊥ p</text>
    `);
    case 'duz-i-duzina':return svgBox(`
      <line x1="42" y1="108" x2="278" y2="108" stroke="#7c4dff" stroke-width="5" stroke-linecap="round"/>
      <circle cx="42" cy="108" r="7" fill="#5b32d6"/><circle cx="148" cy="108" r="7" fill="#f59e0b"/><circle cx="278" cy="108" r="7" fill="#5b32d6"/>
      <text x="42" y="138" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">A</text>
      <text x="148" y="138" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="800">M</text>
      <text x="278" y="138" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">B</text>
      <path d="M44,92 Q96,56 146,92" fill="none" stroke="#10b981" stroke-width="2.5"/>
      <path d="M150,92 Q214,56 276,92" fill="none" stroke="#0ea5e9" stroke-width="2.5"/>
      <text x="96" y="64" text-anchor="middle" fill="#10b981" font-size="14" font-weight="800">|AM|</text>
      <text x="214" y="64" text-anchor="middle" fill="#0ea5e9" font-size="14" font-weight="800">|MB|</text>
      <text x="160" y="176" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">|AM| + |MB| = |AB|</text>
    `);
    case 'prenos-duzi':return svgBox(`
      <line x1="32" y1="126" x2="286" y2="126" stroke="#2563eb" stroke-width="3.5"/>
      <path d="M148,100 A26,26 0 0,1 148,152" fill="none" stroke="#f59e0b" stroke-width="3"/>
      <path d="M242,100 A26,26 0 0,1 242,152" fill="none" stroke="#10b981" stroke-width="3"/>
      <circle cx="46" cy="126" r="6" fill="#7c4dff"/><circle cx="154" cy="126" r="6" fill="#f59e0b"/><circle cx="248" cy="126" r="6" fill="#10b981"/>
      <text x="100" y="106" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="800">a</text>
      <text x="200" y="106" text-anchor="middle" fill="#10b981" font-size="16" font-weight="800">b</text>
      <rect x="92" y="26" width="136" height="32" rx="16" fill="#5b32d6"/><text x="160" y="47" text-anchor="middle" fill="#fff" font-size="15" font-weight="800">a + b</text>
    `);
    case 'kruznica-i-krug':return svgBox(`
      <circle cx="160" cy="106" r="68" fill="rgba(20,184,166,0.16)" stroke="#14b8a6" stroke-width="3.5"/>
      <line x1="92" y1="106" x2="228" y2="106" stroke="#2563eb" stroke-width="3"/>
      <line x1="160" y1="106" x2="208" y2="58" stroke="#7c4dff" stroke-width="3.5"/>
      <line x1="112" y1="154" x2="212" y2="150" stroke="#ec4899" stroke-width="3"/>
      <circle cx="160" cy="106" r="6" fill="#7c4dff"/>
      <text x="148" y="96" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">O</text>
      <text x="188" y="74" fill="#7c4dff" font-size="16" font-weight="800">r</text>
      <text x="118" y="98" fill="#2563eb" font-size="14" font-weight="800">d = 2r</text>
      <text x="162" y="170" text-anchor="middle" fill="#ec4899" font-size="13" font-weight="800">DE</text>
    `);
    case 'centralna-simetrija':return svgBox(`
      <line x1="56" y1="54" x2="264" y2="156" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="56" cy="54" r="8" fill="#7c4dff"/><circle cx="160" cy="105" r="8" fill="#ec4899"/><circle cx="264" cy="156" r="8" fill="#14b8a6"/>
      <text x="44" y="42" fill="#7c4dff" font-size="17" font-weight="800">A</text>
      <text x="160" y="88" text-anchor="middle" fill="#ec4899" font-size="17" font-weight="800">O</text>
      <text x="272" y="174" fill="#14b8a6" font-size="17" font-weight="800">A′</text>
      <text x="160" y="186" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">|AO| = |OA′|</text>
    `);
    case 'vektori':return svgBox(`
      <line x1="48" y1="86" x2="176" y2="48" stroke="#7c4dff" stroke-width="4" stroke-linecap="round"/><polygon points="184,46 168,42 173,56" fill="#7c4dff"/>
      <line x1="76" y1="146" x2="204" y2="108" stroke="#10b981" stroke-width="4" stroke-linecap="round"/><polygon points="212,106 196,102 201,116" fill="#10b981"/>
      <line x1="274" y1="148" x2="146" y2="186" stroke="#ec4899" stroke-width="3.5" stroke-dasharray="6 4"/><polygon points="138,188 154,191 149,178" fill="#ec4899"/>
      <text x="110" y="54" fill="#7c4dff" font-size="15" font-weight="800">AB</text>
      <text x="148" y="114" fill="#10b981" font-size="15" font-weight="800">CD = AB</text>
      <text x="220" y="182" fill="#ec4899" font-size="14" font-weight="800">−AB</text>
    `);
    case 'translacija':return svgBox(`
      <polygon points="36,154 114,154 78,72" fill="rgba(124,77,255,0.22)" stroke="#7c4dff" stroke-width="3"/>
      <polygon points="178,128 256,128 220,46" fill="rgba(20,184,166,0.24)" stroke="#14b8a6" stroke-width="3"/>
      <line x1="78" y1="72" x2="212" y2="48" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 4"/><polygon points="220,46 205,42 208,54" fill="#f59e0b"/>
      <line x1="114" y1="154" x2="248" y2="130" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 4"/><polygon points="256,128 241,124 244,136" fill="#f59e0b"/>
      <text x="72" y="176" fill="#7c4dff" font-size="14" font-weight="800">ABC</text>
      <text x="218" y="152" fill="#14b8a6" font-size="14" font-weight="800">A′B′C′</text>
      <text x="148" y="48" fill="#f59e0b" font-size="15" font-weight="800">v</text>
    `);
    case 'paralelogram':return svgBox(`
      <polygon points="56,156 218,156 266,58 104,58" fill="rgba(124,77,255,0.16)" stroke="#7c4dff" stroke-width="3.5"/>
      <line x1="56" y1="156" x2="266" y2="58" stroke="#14b8a6" stroke-width="2.5" stroke-dasharray="6 4"/>
      <line x1="104" y1="58" x2="218" y2="156" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="161" cy="107" r="6" fill="#ec4899"/>
      <text x="42" y="172" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">A</text>
      <text x="222" y="174" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">B</text>
      <text x="272" y="60" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">C</text>
      <text x="86" y="54" fill="var(--ppt-svg-ink)" font-size="17" font-weight="800">D</text>
      <text x="170" y="102" fill="#ec4899" font-size="16" font-weight="800">O</text>
    `);
    case 'ugao-vrste':return svgBox(`
      <line x1="34" y1="90" x2="114" y2="90" stroke="#2563eb" stroke-width="3"/><line x1="34" y1="90" x2="94" y2="42" stroke="#2563eb" stroke-width="3"/><text x="72" y="114" text-anchor="middle" fill="#2563eb" font-size="12" font-weight="800">&lt; 90°</text>
      <line x1="146" y1="90" x2="210" y2="90" stroke="#10b981" stroke-width="3"/><line x1="146" y1="90" x2="146" y2="34" stroke="#10b981" stroke-width="3"/><rect x="146" y="76" width="14" height="14" fill="none" stroke="#10b981" stroke-width="2"/><text x="176" y="114" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">90°</text>
      <line x1="256" y1="90" x2="300" y2="90" stroke="#f59e0b" stroke-width="3"/><line x1="256" y1="90" x2="224" y2="44" stroke="#f59e0b" stroke-width="3"/><text x="262" y="114" text-anchor="middle" fill="#f59e0b" font-size="12" font-weight="800">&gt; 90°</text>
      <line x1="56" y1="164" x2="264" y2="164" stroke="#ec4899" stroke-width="3.5"/><circle cx="160" cy="164" r="5" fill="#ec4899"/><path d="M128,164 A32,32 0 0,1 192,164" fill="none" stroke="#ec4899" stroke-width="3"/><text x="160" y="188" text-anchor="middle" fill="#ec4899" font-size="13" font-weight="800">180°</text>
    `);
    case 'merenje-uglova':return svgBox(`
      <path d="M52,164 A108,108 0 0,1 268,164 Z" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="3"/>
      <line x1="160" y1="164" x2="268" y2="164" stroke="#2563eb" stroke-width="3.5"/>
      <line x1="160" y1="164" x2="216" y2="70" stroke="#ec4899" stroke-width="4" stroke-linecap="round"/>
      <circle cx="160" cy="164" r="6" fill="#ec4899"/>
      <text x="160" y="44" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">90°</text>
      <text x="232" y="70" fill="#ec4899" font-size="16" font-weight="800">60°</text>
      <text x="160" y="188" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">O</text>
    `);
    case 'racunanje-uglovima':return svgBox(`
      <line x1="36" y1="142" x2="284" y2="142" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
      <line x1="160" y1="142" x2="226" y2="54" stroke="#7c4dff" stroke-width="4" stroke-linecap="round"/>
      <path d="M108,142 A52,52 0 0,1 190,102" fill="none" stroke="#f59e0b" stroke-width="4"/>
      <path d="M190,102 A52,52 0 0,1 212,142" fill="none" stroke="#10b981" stroke-width="4"/>
      <text x="122" y="114" fill="#f59e0b" font-size="19" font-weight="800">α</text>
      <text x="208" y="128" fill="#10b981" font-size="19" font-weight="800">β</text>
      <rect x="66" y="158" width="188" height="32" rx="14" fill="#5b32d6"/><text x="160" y="179" text-anchor="middle" fill="#fff" font-size="14" font-weight="800">α + β = 180° · 1° = 60′</text>
    `);
    case 'mnogougaona':return svgBox(`
      <polyline points="42,150 94,64 164,126 226,54 278,142" fill="none" stroke="#7c4dff" stroke-width="4" stroke-linejoin="round"/>
      ${[['42','150','A'],['94','64','B'],['164','126','C'],['226','54','D'],['278','142','E']].map(([x,y,l])=>`<circle cx="${x}" cy="${y}" r="6" fill="#ec4899"/><text x="${x}" y="${Number(y)-12}" text-anchor="middle" fill="var(--ppt-svg-ink)" font-size="14" font-weight="800">${l}</text>`).join('')}
      <text x="160" y="182" text-anchor="middle" fill="var(--ppt-svg-muted)" font-size="13" font-weight="800">L = |AB| + |BC| + |CD| + |DE|</text>
    `);
    case 'prava-kruznica':return svgBox(`
      <circle cx="136" cy="108" r="62" fill="rgba(20,184,166,0.14)" stroke="#14b8a6" stroke-width="3.5"/>
      <line x1="136" y1="108" x2="198" y2="108" stroke="#7c4dff" stroke-width="3.5"/>
      <line x1="198" y1="24" x2="198" y2="190" stroke="#ec4899" stroke-width="3.5"/>
      <rect x="184" y="94" width="14" height="14" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
      <line x1="48" y1="62" x2="236" y2="174" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="136" cy="108" r="6" fill="#7c4dff"/><circle cx="198" cy="108" r="6" fill="#ec4899"/>
      <text x="120" y="102" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">O</text>
      <text x="164" y="98" fill="#7c4dff" font-size="15" font-weight="800">r</text>
      <text x="208" y="104" fill="#ec4899" font-size="16" font-weight="800">T</text>
      <text x="208" y="42" fill="#ec4899" font-size="15" font-weight="800">t ⊥ OT</text>
    `);
    case 'osna-simetrija':return svgBox(`
      <line x1="160" y1="22" x2="160" y2="188" stroke="#ec4899" stroke-width="3.5" stroke-dasharray="8 6"/>
      <polygon points="54,154 128,154 96,58" fill="rgba(124,77,255,0.24)" stroke="#7c4dff" stroke-width="3"/>
      <polygon points="266,154 192,154 224,58" fill="rgba(20,184,166,0.24)" stroke="#14b8a6" stroke-width="3"/>
      <line x1="96" y1="58" x2="224" y2="58" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="80" y="54" fill="#7c4dff" font-size="16" font-weight="800">A</text>
      <text x="232" y="54" fill="#14b8a6" font-size="16" font-weight="800">A′</text>
      <text x="168" y="38" fill="#ec4899" font-size="17" font-weight="800">s</text>
    `);
    case 'simetrala-duzi':return svgBox(`
      <line x1="52" y1="110" x2="268" y2="110" stroke="#7c4dff" stroke-width="4"/>
      <line x1="160" y1="22" x2="160" y2="192" stroke="#ec4899" stroke-width="3.5" stroke-dasharray="7 5"/>
      <path d="M132,58 Q160,34 188,58" fill="none" stroke="#14b8a6" stroke-width="2.5"/>
      <path d="M132,162 Q160,186 188,162" fill="none" stroke="#14b8a6" stroke-width="2.5"/>
      <line x1="52" y1="110" x2="160" y2="54" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 4"/>
      <line x1="268" y1="110" x2="160" y2="54" stroke="#f59e0b" stroke-width="2.5" stroke-dasharray="4 4"/>
      <rect x="160" y="96" width="14" height="14" fill="none" stroke="#ec4899" stroke-width="2"/>
      <circle cx="52" cy="110" r="6" fill="#7c4dff"/><circle cx="268" cy="110" r="6" fill="#7c4dff"/><circle cx="160" cy="54" r="6" fill="#f59e0b"/>
      <text x="36" y="116" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">A</text>
      <text x="276" y="116" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">B</text>
      <text x="172" y="54" fill="#f59e0b" font-size="15" font-weight="800">P</text>
      <text x="172" y="182" fill="#ec4899" font-size="15" font-weight="800">s</text>
    `);
    case 'simetrala-ugla':return svgBox(`
      <line x1="58" y1="162" x2="268" y2="162" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
      <line x1="58" y1="162" x2="220" y2="42" stroke="#7c4dff" stroke-width="4" stroke-linecap="round"/>
      <line x1="58" y1="162" x2="262" y2="96" stroke="#14b8a6" stroke-width="3.5" stroke-dasharray="7 5"/>
      <path d="M130,162 A72,72 0 0,0 116,119" fill="none" stroke="#f59e0b" stroke-width="3.5"/>
      <circle cx="58" cy="162" r="6" fill="#ec4899"/>
      <text x="40" y="176" fill="var(--ppt-svg-ink)" font-size="16" font-weight="800">O</text>
      ${svgFrac(172,146,'α','2','#f59e0b',12)}
      ${svgFrac(148,112,'α','2','#f59e0b',12)}
      <text x="266" y="92" fill="#14b8a6" font-size="15" font-weight="800">S</text>
    `);
    case 'mesovito-geometrija':return svgBox(`
      <circle cx="96" cy="108" r="46" fill="rgba(20,184,166,0.16)" stroke="#14b8a6" stroke-width="3"/>
      <line x1="96" y1="108" x2="142" y2="108" stroke="#7c4dff" stroke-width="3"/>
      <line x1="142" y1="54" x2="142" y2="162" stroke="#ec4899" stroke-width="3"/>
      <line x1="184" y1="150" x2="288" y2="150" stroke="#2563eb" stroke-width="3.5"/>
      <line x1="184" y1="150" x2="258" y2="68" stroke="#7c4dff" stroke-width="3.5"/>
      <path d="M224,150 A40,40 0 0,0 212,120" fill="none" stroke="#f59e0b" stroke-width="3.5"/>
      <text x="230" y="138" fill="#f59e0b" font-size="16" font-weight="800">α</text>
    `);
    case 'pitfall-shield':return svgBox(`
      <path d="M160,22 L224,48 V94 C224,128 196,150 160,160 C124,150 96,128 96,94 V48 Z" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="4"/>
      <text x="160" y="110" text-anchor="middle" fill="#f59e0b" font-size="54" font-weight="800">!</text>
      <circle cx="62" cy="52" r="8" fill="rgba(124,77,255,0.45)"/>
      <circle cx="258" cy="118" r="10" fill="rgba(236,72,153,0.4)"/>
    `,176);
    case 'summary-rocket':return svgBox(`
      <circle cx="64" cy="48" r="5" fill="#f59e0b"/><circle cx="258" cy="42" r="6" fill="#d7ff64"/><circle cx="242" cy="146" r="5" fill="#ec4899"/><circle cx="76" cy="142" r="6" fill="#14b8a6"/>
      <rect x="92" y="34" width="136" height="122" rx="16" fill="var(--ppt-svg-card)" stroke="#7c4dff" stroke-width="3"/>
      <rect x="92" y="34" width="22" height="122" rx="8" fill="#5b32d6"/>
      <line x1="128" y1="64" x2="206" y2="64" stroke="#7c4dff" stroke-width="4" stroke-linecap="round"/>
      <line x1="128" y1="88" x2="196" y2="88" stroke="var(--ppt-svg-muted)" stroke-width="3" stroke-linecap="round"/>
      <line x1="128" y1="110" x2="188" y2="110" stroke="var(--ppt-svg-muted)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="206" cy="134" r="22" fill="#10b981"/>
      <path d="M196,134 L203,141 L217,127" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    `,190);
    case 'exam-trophy':
    default:return svgBox(`
      <path d="M116,44 H204 V96 C204,126 184,144 160,144 C136,144 116,126 116,96 Z" fill="#f59e0b"/>
      <path d="M116,58 H90 C84,58 84,98 116,102" fill="none" stroke="#f59e0b" stroke-width="7"/>
      <path d="M204,58 H230 C236,58 236,98 204,102" fill="none" stroke="#f59e0b" stroke-width="7"/>
      <rect x="148" y="142" width="24" height="24" fill="#d97706"/>
      <rect x="116" y="164" width="88" height="16" rx="8" fill="#5b32d6"/>
      <polygon points="160,64 167,82 186,82 171,93 176,111 160,100 144,111 149,93 134,82 153,82" fill="#fff"/>
      <circle cx="72" cy="44" r="6" fill="#7c4dff"/><circle cx="250" cy="48" r="7" fill="#10b981"/><circle cx="256" cy="144" r="5" fill="#ec4899"/>
    `);
  }
}

function forLesson(id){
  return getSvg(LESSON_MAP[id]||'exam-trophy');
}

window.MatematikONLessonVisuals={LESSON_MAP,getSvg,forLesson};
})();
