(function(){
const LAB_MAP={
  'merenje-crtanje-uglova':'protractor',
  'ugao-vrste-uglova':'protractor',
  'racunanje-uglovima':'protractor',
  'brojevna-poluprava':'fraction-line',
  'pojam-razlomka':'fraction-line',
  'vrste-razlomaka':'fraction-line',
  'prosirivanje-skracivanje':'fraction-line',
  'uporedjivanje-razlomaka':'fraction-line',
  'skupovi':'venn',
  'unija-presek':'venn',
  'razlika-skupova':'venn',
  'primena-skupova':'venn',
  'osna-simetrija':'symmetry',
  'simetrala-duzi':'symmetry',
  'centralna-simetrija':'symmetry',
  'sito':'sieve-nzd',
  'prosti':'sieve-nzd',
  'cinioci':'sieve-nzd',
  'nzd':'sieve-nzd',
  'nzs':'sieve-nzd',
  'veza-nzd-nzs':'sieve-nzd',
  'decimalni-zapis':'decimal-grid',
  'zaokruzivanje-decimalnih':'decimal-grid',
  'sabiranje-decimalnih':'decimal-grid',
  'oduzimanje-decimalnih':'decimal-grid'
};

function sc(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(a,b){return sc()==='latn'?a:b}
function isDark(){return document.documentElement.getAttribute('data-theme')==='dark'}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=a%b;a=b;b=t}return a||1}
function fracHtml(n,d){return `<span class="math-fraction"><span class="math-num">${n}</span><span class="math-den">${d}</span></span>`}

/* Persistent per-lab interactive state across script/theme re-renders */
const st={
  angle:65,
  angleChallenge:null,
  angleScore:0,
  angleFb:null,

  num:7,
  den:4,
  fracChallenge:null,
  fracScore:0,
  fracFb:null,

  vennMode:'challenge',
  vennIdx:0,
  vennSelected:null,
  vennPlaced:{},
  vennFb:null,

  symMode:'challenge',
  symIdx:0,
  symMirrorCells:new Set(['1,3','2,2','2,3','3,1','3,2','3,3','4,2','4,3','5,3']),
  symUserRight:new Set(),
  symFb:null,

  snTab:'sieve',
  snCrossed:new Set(),
  snInspect:36,
  snA:24,
  snB:36,

  decCount:40,
  decChallenge:null,
  decScore:0,
  decFb:null
};

const DEC_TARGETS=[
  {val:40,labelLatn:'0,4 (pa uporedi sa 0,04!)',labelCyrl:'0,4 (па упореди са 0,04!)'},
  {val:4,labelLatn:'0,04 (samo 4 stotine)',labelCyrl:'0,04 (само 4 стотине)'},
  {val:75,labelLatn:'3/4 (tri četvrtine)',labelCyrl:'3/4 (три четвртине)'},
  {val:25,labelLatn:'0,25 (jedna četvrtina)',labelCyrl:'0,25 (једна четвртина)'},
  {val:20,labelLatn:'1/5 (jedna petina)',labelCyrl:'1/5 (једна петина)'},
  {val:35,labelLatn:'0,35 (3 desetine i 5 stotina)',labelCyrl:'0,35 (3 десетине и 5 стотина)'},
  {val:60,labelLatn:'3/5 (šest desetina)',labelCyrl:'3/5 (шест десетина)'},
  {val:8,labelLatn:'0,08 (osam stotina)',labelCyrl:'0,08 (осам стотина)'}
];

const ANGLE_TARGETS=[25,35,45,50,60,75,90,105,115,120,135,145,155,165];
const FRAC_TARGETS=[
  {n:1,d:2,label:'1/2'},{n:3,d:4,label:'3/4'},{n:5,d:4,label:'5/4 (1 1/4)'},
  {n:2,d:3,label:'2/3'},{n:4,d:3,label:'4/3 (1 1/3)'},{n:3,d:5,label:'3/5'},
  {n:7,d:6,label:'7/6 (1 1/6)'},{n:5,d:2,label:'5/2 (2 1/2)'},{n:7,d:8,label:'7/8'},
  {n:9,d:4,label:'9/4 (2 1/4)'}
];

const VENN_CHALLENGES=[
  {
    nums:[1,2,3,4,5,6,7,8,9,10,11,12],
    aLabel:['A = parni brojevi (≤ 12)','A = парни бројеви (≤ 12)'],
    bLabel:['B = brojevi deljivi sa 3 (≤ 12)','B = бројеви дељиви са 3 (≤ 12)'],
    inA:x=>x%2===0,
    inB:x=>x%3===0
  },
  {
    nums:[1,2,3,4,5,6,8,9,10,12,18],
    aLabel:['A = delioci broja 12','A = делиоци броја 12'],
    bLabel:['B = delioci broja 18','B = делиоци броја 18'],
    inA:x=>12%x===0,
    inB:x=>18%x===0
  },
  {
    nums:[1,2,3,4,5,6,7,8,9,10,11],
    aLabel:['A = prosti brojevi (≤ 11)','A = прости бројеви (≤ 11)'],
    bLabel:['B = neparni brojevi (≤ 11)','B = непарни бројеви (≤ 11)'],
    inA:x=>[2,3,5,7,11].includes(x),
    inB:x=>x%2===1
  },
  {
    nums:[1,2,3,4,5,6,7,8,9,10],
    aLabel:['A = brojevi manji od 6','A = бројеви мањи од 6'],
    bLabel:['B = parni brojevi (≤ 10)','B = парни бројеви (≤ 10)'],
    inA:x=>x<6,
    inB:x=>x%2===0
  }
];

/* ============================================================================
   LAB 6: DECIMALNA MREŽA 10×10 (RAZLOMAK ↔ DECIMALNI BROJ ↔ PROCENAT)
============================================================================ */
function formatDecSr(hundredths){
  if(hundredths===100)return {full:'1,00',short:'1'};
  const d=Math.floor(hundredths/10),c=hundredths%10;
  const full=`0,${d}${c}`;
  const short=c===0?(d===0?'0':`0,${d}`):full;
  return {full,short};
}

function renderDecimalGridLab(root){
  const k=Math.max(0,Math.min(100,st.decCount));
  const dec=formatDecSr(k);
  const g=k===0?100:gcd(k,100);
  const redN=k/g,redD=100/g;
  const tenths=Math.floor(k/10),hundredths=k%10;
  const fracSimple=k===0?'0':k===100?'1':(redD===100?fracHtml(k,100):`${fracHtml(k,100)} = ${fracHtml(redN,redD)}`);
  const decDisplay=dec.full===dec.short?dec.full:`${dec.full} = ${dec.short}`;
  const presets=[
    {v:4,lbl:'0,04'},{v:40,lbl:'0,4'},{v:25,lbl:'0,25 (1/4)'},
    {v:50,lbl:'0,5 (1/2)'},{v:75,lbl:'0,75 (3/4)'},{v:35,lbl:'0,35'},{v:100,lbl:'1,00'}
  ];

  // Build 10x10 grid ordered by columns (each full column = 1 tenth = 0,1!)
  let cellsHtml='';
  for(let r=0;r<10;r++){
    for(let c=0;c<10;c++){
      const idx=c*10+r; // column-major so 0..9 fills col 0 (one tenth strip!)
      const active=idx<k;
      const isTenthBoundary=c>0&&r===0;
      cellsHtml+=`<button type="button" class="dec-cell ${active?'on':''} ${c%2===1?'alt-col':''}" data-dec-cell="${idx}" aria-label="${tx('Polje','Поље')} ${idx+1}/100" aria-pressed="${active}"></button>`;
    }
  }

  const ch=st.decChallenge;
  root.innerHTML=`
    <div class="ilab-card">
      <div class="ilab-challenge-box">
        <div class="ilab-challenge-prompt">
          ${ch
            ?`🎯 ${tx('Izazov: oboji tačno','Изазов: обоји тачно')} <b>${tx(ch.labelLatn,ch.labelCyrl)}</b>`
            :`🟦 ${tx('Oboji stote delove celine (1 kolona = 1 desetina = 0,1) i uporedi decimalni zapis, razlomak i procenat — posebno 0,4 naspram 0,04!','Обоји стоте делове целине (1 колона = 1 десетина = 0,1) и упореди децимални запис, разломак и проценат — посебно 0,4 наспрам 0,04!')}`}
        </div>
        <div class="ilab-challenge-actions">
          ${ch?`<button type="button" class="ilab-btn primary" data-dec-check>✓ ${tx('Proveri','Провери')}</button>`:''}
          <button type="button" class="ilab-btn ${ch?'':'primary'}" data-dec-new>🎯 ${ch?tx('Novi izazov','Нови изазов'):tx('Pokreni izazov','Покрени изазов')}</button>
          ${st.decScore?`<span class="ilab-btn" style="cursor:default">★ ${tx('Pogodaka','Погодака')}: ${st.decScore}</span>`:''}
        </div>
      </div>
      ${st.decFb?`<p class="ilab-feedback ${st.decFb.ok?'ok':'err'}">${st.decFb.msg}</p>`:''}

      <div class="dec-lab-layout">
        <div class="dec-grid-wrap">
          <div class="dec-grid-caption">
            <span>${tx('1 ceo kvadrat = 100 stotih delova','1 цео квадрат = 100 стотих делова')}</span>
            <b>${k} / 100</b>
          </div>
          <div class="dec-grid" role="group" aria-label="${tx('Decimalna mreža 10 puta 10','Децимална мрежа 10 пута 10')}">
            ${cellsHtml}
          </div>
          <div class="dec-quick-steps">
            <button type="button" class="ilab-btn" data-dec-delta="-10">− 0,1</button>
            <button type="button" class="ilab-btn" data-dec-delta="-1">− 0,01</button>
            <button type="button" class="ilab-btn" data-dec-delta="1">+ 0,01</button>
            <button type="button" class="ilab-btn" data-dec-delta="10">+ 0,1</button>
            <button type="button" class="ilab-btn" data-dec-set="0">↺ ${tx('Očisti','Очисти')}</button>
          </div>
        </div>

        <div class="dec-side-panel">
          <div class="ilab-slider-card">
            <div class="ilab-slider-head">
              <span>${tx('Obojenih stotih delova','Обојених стотих делова')}</span>
              <strong>${k} / 100 (${dec.short})</strong>
            </div>
            <input type="range" class="ilab-range" min="0" max="100" step="1" value="${k}" data-dec-range aria-label="${tx('Broj obojenih stotih delova','Број обојених стотих делова')}">
            <div class="ilab-presets">
              ${presets.map(p=>`<button type="button" class="ilab-preset ${k===p.v?'active':''}" data-dec-set="${p.v}">${p.lbl}</button>`).join('')}
            </div>
          </div>

          <div class="ilab-readout-grid dec-readouts">
            <div class="ilab-stat"><span>${tx('Decimalni zapis','Децимални запис')}</span><strong>${decDisplay}</strong></div>
            <div class="ilab-stat"><span>${tx('Razlomak','Разломак')}</span><strong>${fracSimple}</strong></div>
            <div class="ilab-stat"><span>${tx('Desetine i stotine','Десетине и стотине')}</span><strong>${tenths} ${tx('des.','дес.')} + ${hundredths} ${tx('stot.','стот.')}</strong></div>
            <div class="ilab-stat"><span>${tx('Procenat','Проценат')}</span><strong>${k}%</strong></div>
          </div>
        </div>
      </div>
    </div>
  `;

  function setDec(v){
    st.decCount=Math.max(0,Math.min(100,Math.round(v)));
    st.decFb=null;
    renderDecimalGridLab(root);
  }
  root.querySelectorAll('[data-dec-cell]').forEach(btn=>btn.addEventListener('click',()=>{
    const idx=Number(btn.dataset.decCell);
    const next=(idx+1===st.decCount)?idx:idx+1;
    setDec(next);
  }));
  const rangeEl=root.querySelector('[data-dec-range]');
  if(rangeEl){
    const onRange=e=>{const next=Number(e.target.value);if(next!==st.decCount)setDec(next)};
    rangeEl.addEventListener('input',onRange);
    rangeEl.addEventListener('change',onRange);
  }
  root.querySelectorAll('[data-dec-delta]').forEach(b=>b.addEventListener('click',()=>setDec(st.decCount+Number(b.dataset.decDelta))));
  root.querySelectorAll('[data-dec-set]').forEach(b=>b.addEventListener('click',()=>setDec(Number(b.dataset.decSet))));
  root.querySelector('[data-dec-new]')?.addEventListener('click',()=>{
    const pool=DEC_TARGETS.filter(x=>x!==st.decChallenge);
    st.decChallenge=pool[Math.floor(Math.random()*pool.length)];
    st.decFb=null;
    renderDecimalGridLab(root);
  });
  root.querySelector('[data-dec-check]')?.addEventListener('click',()=>{
    if(!st.decChallenge)return;
    if(st.decCount===st.decChallenge.val){
      st.decScore++;
      st.decFb={ok:true,msg:`✓ ${tx('Bravo! Tačno si obojio','Браво! Тачно си обојио')} ${tx(st.decChallenge.labelLatn,st.decChallenge.labelCyrl)} (${st.decCount}/100)!`};
    }else{
      const hint=st.decCount<st.decChallenge.val
        ?tx('Potrebno je da obojiš još kvadratića (1 cela kolona = 0,1).','Потребно је да обојиш још квадратића (1 цела колона = 0,1).')
        :tx('Obojio si malo više — smanji broj obojenih kvadratića.','Обојио си мало више — смањи број обојених квадратића.');
      st.decFb={ok:false,msg:`✗ ${tx('Trenutno je obojeno','Тренутно је обојено')} ${formatDecSr(st.decCount).short} (${st.decCount}/100). ${hint}`};
    }
    renderDecimalGridLab(root);
  });
}

function labTypeFor(id){return LAB_MAP[id]||null}

/* ==========================================================================
   LAB 1: Interaktivni uglomer (0°–180°)
   ========================================================================== */
function angleType(deg){
  if(deg===0)return{name:tx('Nulti ugao','Нулти угао'),color:'#64748b'};
  if(deg<90)return{name:tx('Oštar ugao','Оштар угао'),color:'#16a34a'};
  if(deg===90)return{name:tx('Prav ugao','Прав угао'),color:'#2563eb'};
  if(deg<180)return{name:tx('Tup ugao','Туп угао'),color:'#ea580c'};
  return{name:tx('Opružen ugao','Опружен угао'),color:'#7c3aed'};
}

function buildProtractorSvg(deg){
  const dark=isDark();
  const cx=210,cy=210,R=168;
  const rad=deg*Math.PI/180;
  const bx=cx+R*Math.cos(rad);
  const by=cy-R*Math.sin(rad);
  const info=angleType(deg);

  const bgFill=dark?'#181e36':'#f3efff';
  const ringStroke=dark?'#9b7bff':'#5528c9';
  const tickCol=dark?'#b8c2e6':'#463b73';
  const textCol=dark?'#e7ebff':'#22184a';
  const baseRay=dark?'#cbd5f5':'#251b4d';

  let ticks='',tickLabels='';
  for(let d=0;d<=180;d++){
    const a=d*Math.PI/180;
    const is10=d%10===0,is5=d%5===0;
    const inner=is10?R-16:is5?R-11:R-6;
    const x1=cx+R*Math.cos(a),y1=cy-R*Math.sin(a);
    const x2=cx+inner*Math.cos(a),y2=cy-inner*Math.sin(a);
    ticks+=`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${tickCol}" stroke-width="${is10?1.7:is5?1.1:0.6}" opacity="${is10?0.95:is5?0.7:0.45}"/>`;
    if(d%30===0){
      const lr=R-36;
      const lx=cx+lr*Math.cos(a),ly=d===0||d===180?cy-8:cy-lr*Math.sin(a)+4;
      tickLabels+=`<text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="${textCol}" paint-order="stroke" stroke="${bgFill}" stroke-width="5" stroke-linejoin="round">${d}°</text>`;
    }
  }

  let sector='';
  if(deg>0){
    const sr=76;
    const sx=cx+sr*Math.cos(rad),sy=cy-sr*Math.sin(rad);
    const largeArc=0;
    if(deg===90){
      sector=`<path d="M ${cx} ${cy} L ${cx+34} ${cy} L ${cx+34} ${cy-34} L ${cx} ${cy-34} Z" fill="${info.color}" opacity="0.22"/><path d="M ${cx+34} ${cy} L ${cx+34} ${cy-34} L ${cx} ${cy-34}" fill="none" stroke="${info.color}" stroke-width="2.5"/>`;
    }else{
      sector=`<path d="M ${cx} ${cy} L ${cx+sr} ${cy} A ${sr} ${sr} 0 ${largeArc} 0 ${sx.toFixed(1)} ${sy.toFixed(1)} Z" fill="${info.color}" opacity="0.24"/><path d="M ${cx+sr} ${cy} A ${sr} ${sr} 0 ${largeArc} 0 ${sx.toFixed(1)} ${sy.toFixed(1)}" fill="none" stroke="${info.color}" stroke-width="2.5"/>`;
    }
  }

  const labelBx=deg<=12?cx+R+18:deg>=168?cx-R-18:cx+(R+19)*Math.cos(rad);
  const labelBy=deg<=12||deg>=168?cy-12:cy-(R+19)*Math.sin(rad)+4;

  return `
    <svg class="ilab-svg ilab-protractor-svg" data-ilab-protractor-svg viewBox="0 0 420 245" role="img" aria-label="${tx('Interaktivni uglomer','Интерактивни угломер')} ${deg}°">
      <path d="M ${cx-R} ${cy} A ${R} ${R} 0 0 1 ${cx+R} ${cy} Z" fill="${bgFill}" stroke="${ringStroke}" stroke-width="2.2"/>
      <line x1="${cx-R}" y1="${cy}" x2="${cx+R}" y2="${cy}" stroke="${ringStroke}" stroke-width="1.5" opacity="0.5"/>
      <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-R}" stroke="${ringStroke}" stroke-width="1" stroke-dasharray="4 4" opacity="0.45"/>
      ${ticks}
      ${sector}
      <line x1="${cx}" y1="${cy}" x2="${cx+R+8}" y2="${cy}" stroke="${baseRay}" stroke-width="3.2" stroke-linecap="round"/>
      <line x1="${cx}" y1="${cy}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${info.color}" stroke-width="3.6" stroke-linecap="round"/>
      ${tickLabels}
      <circle cx="${cx}" cy="${cy}" r="6" fill="${ringStroke}"/>
      <circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="9" fill="${info.color}" stroke="#ffffff" stroke-width="2.4"/>
      <text x="${cx+R+4}" y="${cy+20}" text-anchor="middle" font-size="13" font-weight="800" fill="${textCol}">A</text>
      <text x="${cx}" y="${cy+20}" text-anchor="middle" font-size="13" font-weight="800" fill="${textCol}">O</text>
      <text x="${labelBx.toFixed(1)}" y="${labelBy.toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="${info.color}">B</text>
    </svg>
  `;
}

function renderProtractor(root){
  const deg=st.angle;
  const info=angleType(deg);
  const comp=deg<=90?`${90-deg}°`:'—';
  const supp=`${180-deg}°`;
  const presets=[30,45,60,90,120,135,150,180];

  root.innerHTML=`
    <div class="ilab-card">
      <div class="ilab-challenge-box">
        <div class="ilab-challenge-prompt">
          ${st.angleChallenge!==null
            ?`🎯 ${tx('Izazov: namesti ugao od tačno','Изазов: намести угао од тачно')} <b>${st.angleChallenge}°</b> ${tx('(prevuci tačku B ili koristi klizač)','(превуци тачку B или користи клизач)')}`
            :`📐 ${tx('Istražuj uglomer: prevuci tačku B na uglomeru, pomeri klizač ili pokreni mini-izazov!','Истражуј угломер: превуци тачку B на угломеру, помери клизач или покрени мини-изазов!')}`}
        </div>
        <div class="ilab-challenge-actions">
          ${st.angleChallenge!==null?`<button type="button" class="ilab-btn primary" data-ilab-angle-check>✓ ${tx('Proveri','Провери')}</button>`:''}
          <button type="button" class="ilab-btn ${st.angleChallenge===null?'primary':''}" data-ilab-angle-new>🎯 ${st.angleChallenge!==null?tx('Novi ugao','Нови угао'):tx('Pokreni izazov','Покрени изазов')}</button>
          ${st.angleScore?`<span class="ilab-btn" style="cursor:default">★ ${tx('Pogodaka','Погодака')}: ${st.angleScore}</span>`:''}
        </div>
      </div>
      ${st.angleFb?`<p class="ilab-feedback ${st.angleFb.ok?'ok':'err'}">${st.angleFb.msg}</p>`:''}

      <div class="ilab-stage">
        ${buildProtractorSvg(deg)}
      </div>

      <div class="ilab-controls-grid single">
        <div class="ilab-slider-card">
          <div class="ilab-slider-head">
            <span>${tx('Mera ugla ∠AOB','Мера угла ∠AOB')}</span>
            <span style="color:${info.color}">${deg}° · ${info.name}</span>
          </div>
          <div class="ilab-step-row">
            <button type="button" class="ilab-step-btn" data-ilab-angle-step="-1" aria-label="${tx('Smanji za 1 stepen','Смањи за 1 степен')}">−</button>
            <input type="range" class="ilab-range" min="0" max="180" step="1" value="${deg}" data-ilab-angle-range aria-label="${tx('Mera ugla u stepenima','Мера угла у степенима')}">
            <button type="button" class="ilab-step-btn" data-ilab-angle-step="1" aria-label="${tx('Povećaj za 1 stepen','Повећај за 1 степен')}">+</button>
          </div>
          <div class="ilab-presets">
            ${presets.map(p=>`<button type="button" class="ilab-preset ${deg===p?'active':''}" data-ilab-angle-set="${p}">${p}°</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="ilab-readout-grid">
        <div class="ilab-stat"><span>${tx('Mera ugla','Мера угла')}</span><strong>α = ${deg}°</strong></div>
        <div class="ilab-stat"><span>${tx('Vrsta ugla','Врста угла')}</span><strong style="color:${info.color}">${info.name}</strong></div>
        <div class="ilab-stat"><span>${tx('Komplement (90° − α)','Комплемент (90° − α)')}</span><strong>${comp}</strong></div>
        <div class="ilab-stat"><span>${tx('Suplement (180° − α)','Суплемент (180° − α)')}</span><strong>${supp}</strong></div>
      </div>
    </div>
  `;

  function setAngle(v){
    st.angle=Math.max(0,Math.min(180,Math.round(v)));
    st.angleFb=null;
    renderProtractor(root);
  }
  const rangeEl=root.querySelector('[data-ilab-angle-range]');
  if(rangeEl){
    const onRange=e=>{
      const next=Number(e.target.value);
      if(next!==st.angle)setAngle(next);
    };
    rangeEl.addEventListener('input',onRange);
    rangeEl.addEventListener('change',onRange);
  }
  root.querySelectorAll('[data-ilab-angle-step]').forEach(b=>b.addEventListener('click',()=>setAngle(st.angle+Number(b.dataset.ilabAngleStep))));
  root.querySelectorAll('[data-ilab-angle-set]').forEach(b=>b.addEventListener('click',()=>setAngle(Number(b.dataset.ilabAngleSet))));
  root.querySelector('[data-ilab-angle-new]')?.addEventListener('click',()=>{
    const pool=ANGLE_TARGETS.filter(x=>x!==st.angleChallenge);
    st.angleChallenge=pool[Math.floor(Math.random()*pool.length)];
    st.angleFb=null;
    renderProtractor(root);
  });
  root.querySelector('[data-ilab-angle-check]')?.addEventListener('click',()=>{
    const diff=Math.abs(st.angle-st.angleChallenge);
    if(diff===0){
      st.angleScore++;
      st.angleFb={ok:true,msg:`✓ ${tx('Bravo! Tačno si namestio ugao od','Браво! Тачно си наместио угао од')} ${st.angleChallenge}° (${angleType(st.angleChallenge).name})!`};
    }else if(diff<=2){
      st.angleFb={ok:false,msg:`↔ ${tx('Veoma blizu! Tvoj ugao je','Веома близу! Твој угао је')} ${st.angle}°, ${tx('a traži se','а тражи се')} ${st.angleChallenge}° (${tx('koristi − / + za precizno 1°','користи − / + за прецизно 1°')}).`};
    }else{
      st.angleFb={ok:false,msg:`✗ ${tx('Trenutno je','Тренутно је')} ${st.angle}°, ${tx('a treba','а треба')} ${st.angleChallenge}°. ${st.angle<st.angleChallenge?tx('Pomeri krak ulevo (povećaj ugao).','Помери крак улево (повећај угао).'):tx('Pomeri krak udesno (smanji ugao).','Помери крак удесно (смањи угао).')}`};
    }
    renderProtractor(root);
  });

  /* Direct pointer drag / click on SVG protractor */
  const svg=root.querySelector('[data-ilab-protractor-svg]');
  if(svg){
    let dragging=false;
    const applyPtr=ev=>{
      const rect=svg.getBoundingClientRect();
      const sx=(ev.clientX-rect.left)/rect.width*420;
      const sy=(ev.clientY-rect.top)/rect.height*245;
      const dx=sx-210,dy=210-sy;
      let degVal=Math.atan2(Math.max(0,dy),dx)*180/Math.PI;
      if(degVal<0)degVal=0;
      if(degVal>180)degVal=180;
      setAngle(degVal);
    };
    svg.addEventListener('pointerdown',ev=>{dragging=true;svg.setPointerCapture?.(ev.pointerId);applyPtr(ev)});
    svg.addEventListener('pointermove',ev=>{if(dragging)applyPtr(ev)});
    svg.addEventListener('pointerup',()=>{dragging=false});
    svg.addEventListener('pointercancel',()=>{dragging=false});
  }
}

/* ==========================================================================
   LAB 2: Interaktivna brojevna poluprava za razlomke
   ========================================================================== */
function buildFractionLineSvg(n,d){
  const dark=isDark();
  const maxW=Math.max(2,Math.min(4,Math.ceil(Math.max(n,1)/d)));
  const x0=44,x1=596,y=74,span=x1-x0;
  const stepX=span/(maxW*d);
  const px=x0+Math.min(n,maxW*d)*stepX;

  const axisCol=dark?'#cbd5f5':'#251b4d';
  const subCol=dark?'#6873a1':'#9b93ba';
  const accent=dark?'#c7ff55':'#5528c9';
  const hopCol=dark?'#a78bfa':'#7c4dff';
  const textCol=dark?'#eef2ff':'#20164a';

  let marks='';
  for(let i=0;i<=maxW*d;i++){
    const x=x0+i*stepX;
    const isWhole=i%d===0;
    marks+=`<line x1="${x.toFixed(1)}" y1="${isWhole?y-13:y-7}" x2="${x.toFixed(1)}" y2="${isWhole?y+13:y+7}" stroke="${isWhole?axisCol:subCol}" stroke-width="${isWhole?2.5:1.2}"/>`;
    if(isWhole){
      marks+=`<text x="${x.toFixed(1)}" y="${y+31}" text-anchor="middle" font-size="14" font-weight="800" fill="${textCol}">${i/d}</text>`;
    }
  }
  let hops='';
  const visibleHops=Math.min(n,maxW*d);
  for(let i=0;i<visibleHops;i++){
    const hx1=x0+i*stepX,hx2=x0+(i+1)*stepX,mx=(hx1+hx2)/2;
    const h=Math.min(24,Math.max(11,stepX*0.42));
    hops+=`<path d="M ${hx1.toFixed(1)} ${y-6} Q ${mx.toFixed(1)} ${(y-6-h).toFixed(1)} ${hx2.toFixed(1)} ${y-6}" fill="none" stroke="${hopCol}" stroke-width="1.8" opacity="0.82"/>`;
  }

  return `
    <svg class="ilab-svg" viewBox="0 0 640 120" role="img" aria-label="${tx('Brojevna poluprava za razlomak','Бројевна полуправа за разломак')} ${n}/${d}">
      <line x1="${x0}" y1="${y}" x2="${x1+20}" y2="${y}" stroke="${axisCol}" stroke-width="2.6" stroke-linecap="round"/>
      <polygon points="${x1+26},${y} ${x1+16},${y-5} ${x1+16},${y+5}" fill="${axisCol}"/>
      ${marks}
      ${hops}
      <circle cx="${px.toFixed(1)}" cy="${y}" r="8" fill="${accent}" stroke="${dark?'#101526':'#ffffff'}" stroke-width="2.5"/>
      <text x="${px.toFixed(1)}" y="${y-34}" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">${n}</text>
      <line x1="${(px-11).toFixed(1)}" y1="${y-29}" x2="${(px+11).toFixed(1)}" y2="${y-29}" stroke="${accent}" stroke-width="2"/>
      <text x="${px.toFixed(1)}" y="${y-16}" text-anchor="middle" font-size="12" font-weight="800" fill="${accent}">${d}</text>
    </svg>
  `;
}

function buildFractionBarsSvg(n,d){
  const dark=isDark();
  const wholes=Math.max(1,Math.ceil(Math.max(n,1)/d));
  const barW=Math.min(180,Math.floor((580-(wholes-1)*18)/wholes));
  const totalW=wholes*barW+(wholes-1)*18;
  const startX=(640-totalW)/2;
  const fillOn=dark?'#7c4dff':'#5528c9';
  const fillOff=dark?'#1d2442':'#efeaff';
  const stroke=dark?'#a78bfa':'#5528c9';

  let rects='';
  let rem=n;
  for(let w=0;w<wholes;w++){
    const bx=startX+w*(barW+18);
    const cellW=barW/d;
    for(let c=0;c<d;c++){
      const filled=rem>0;
      if(rem>0)rem--;
      rects+=`<rect x="${(bx+c*cellW).toFixed(1)}" y="10" width="${cellW.toFixed(1)}" height="32" fill="${filled?fillOn:fillOff}" stroke="${stroke}" stroke-width="1.3"/>`;
    }
    rects+=`<rect x="${bx.toFixed(1)}" y="10" width="${barW}" height="32" rx="4" fill="none" stroke="${stroke}" stroke-width="2.2"/>`;
  }
  return `<svg class="ilab-svg" viewBox="0 0 640 52" role="img" aria-label="${tx('Vizuelni prikaz razlomka','Визуелни приказ разломка')}">${rects}</svg>`;
}

function renderFractionLine(root){
  const n=st.num,d=st.den;
  const maxNum=d*3;
  if(st.num>maxNum)st.num=maxNum;
  const nn=st.num;
  const g=gcd(nn,d);
  const sn=nn/g,sd=d/g;
  const whole=Math.floor(nn/d),rem=nn%d;

  let kind=tx('Pravi <span class="math-nowrap">(&lt; 1)</span>','Прави <span class="math-nowrap">(&lt; 1)</span>');
  if(nn===0)kind=tx('Nula <span class="math-nowrap">(= 0)</span>','Нула <span class="math-nowrap">(= 0)</span>');
  else if(rem===0)kind=tx(`Prividan <span class="math-nowrap">(= ${whole})</span>`,`Привидан <span class="math-nowrap">(= ${whole})</span>`);
  else if(nn>d)kind=tx('Nepravi <span class="math-nowrap">(&gt; 1)</span>','Неправи <span class="math-nowrap">(&gt; 1)</span>');

  let mixed='—';
  if(nn>d&&rem>0)mixed=`${whole} ${fracHtml(rem,d)}`;
  else if(rem===0)mixed=String(whole);

  const reduced=g>1
    ?`${fracHtml(sn,sd)} <small style="font-weight:700;opacity:.8">(÷${g})</small>`
    :(sd===1?String(sn):tx('Već neskrativ','Већ нескратив'));

  const decVal=nn/d;
  const exactDec=Math.abs(decVal*1000-Math.round(decVal*1000))<1e-6;
  const decStr=(exactDec?String(Number(decVal.toFixed(3))):`≈ ${decVal.toFixed(3)}`).replace('.',',');

  root.innerHTML=`
    <div class="ilab-card">
      <div class="ilab-challenge-box">
        <div class="ilab-challenge-prompt">
          ${st.fracChallenge
            ?`🎯 ${tx('Izazov: namesti na brojevnoj polupravoj razlomak jednak','Изазов: намести на бројевној полуправој разломак једнак')} <b>${fracHtml(st.fracChallenge.n,st.fracChallenge.d)}</b>`
            :`📏 ${tx('Istražuj razlomke: menjaj brojilac i imenilac i prati položaj tačke na brojevnoj polupravoj!','Истражуј разломке: мењај бројилац и именилац и прати положај тачке на бројевној полуправој!')}`}
        </div>
        <div class="ilab-challenge-actions">
          ${st.fracChallenge?`<button type="button" class="ilab-btn primary" data-ilab-frac-check>✓ ${tx('Proveri','Провери')}</button>`:''}
          <button type="button" class="ilab-btn ${!st.fracChallenge?'primary':''}" data-ilab-frac-new>🎯 ${st.fracChallenge?tx('Novi razlomak','Нови разломак'):tx('Pokreni izazov','Покрени изазов')}</button>
          ${st.fracScore?`<span class="ilab-btn" style="cursor:default">★ ${tx('Pogodaka','Погодака')}: ${st.fracScore}</span>`:''}
        </div>
      </div>
      ${st.fracFb?`<p class="ilab-feedback ${st.fracFb.ok?'ok':'err'}">${st.fracFb.msg}</p>`:''}

      <div class="ilab-stage">
        ${buildFractionLineSvg(nn,d)}
        ${buildFractionBarsSvg(nn,d)}
      </div>

      <div class="ilab-controls-grid">
        <div class="ilab-slider-card">
          <div class="ilab-slider-head"><span>${tx('Brojilac (koliko delova uzimamo)','Бројилац (колико делова узимамо)')}</span><span>${nn}</span></div>
          <div class="ilab-step-row">
            <button type="button" class="ilab-step-btn" data-ilab-num-step="-1">−</button>
            <input type="range" class="ilab-range" min="0" max="${maxNum}" step="1" value="${nn}" data-ilab-num-range aria-label="${tx('Brojilac','Бројилац')}">
            <button type="button" class="ilab-step-btn" data-ilab-num-step="1">+</button>
          </div>
        </div>
        <div class="ilab-slider-card">
          <div class="ilab-slider-head"><span>${tx('Imenilac (na koliko delova je celina)','Именилац (на колико делова је целина)')}</span><span>${d}</span></div>
          <div class="ilab-step-row">
            <button type="button" class="ilab-step-btn" data-ilab-den-step="-1">−</button>
            <input type="range" class="ilab-range" min="2" max="12" step="1" value="${d}" data-ilab-den-range aria-label="${tx('Imenilac','Именилац')}">
            <button type="button" class="ilab-step-btn" data-ilab-den-step="1">+</button>
          </div>
        </div>
      </div>

      <div class="ilab-readout-grid">
        <div class="ilab-stat"><span>${tx('Razlomak i vrsta','Разломак и врста')}</span><strong>${fracHtml(nn,d)} · ${kind}</strong></div>
        <div class="ilab-stat"><span>${tx('Mešoviti / ceo broj','Мешовити / цео број')}</span><strong>${mixed}</strong></div>
        <div class="ilab-stat"><span>${tx('Skraćeni oblik','Скраћени облик')}</span><strong>${reduced}</strong></div>
        <div class="ilab-stat"><span>${tx('Decimalni zapis','Децимални запис')}</span><strong>${decStr}</strong></div>
      </div>
    </div>
  `;

  function setNum(v){st.num=Math.max(0,Math.min(st.den*3,v));st.fracFb=null;renderFractionLine(root)}
  function setDen(v){st.den=Math.max(2,Math.min(12,v));if(st.num>st.den*3)st.num=st.den*3;st.fracFb=null;renderFractionLine(root)}
  root.querySelector('[data-ilab-num-range]')?.addEventListener('input',e=>setNum(Number(e.target.value)));
  root.querySelector('[data-ilab-den-range]')?.addEventListener('input',e=>setDen(Number(e.target.value)));
  root.querySelectorAll('[data-ilab-num-step]').forEach(b=>b.addEventListener('click',()=>setNum(st.num+Number(b.dataset.ilabNumStep))));
  root.querySelectorAll('[data-ilab-den-step]').forEach(b=>b.addEventListener('click',()=>setDen(st.den+Number(b.dataset.ilabDenStep))));
  root.querySelector('[data-ilab-frac-new]')?.addEventListener('click',()=>{
    const pool=FRAC_TARGETS.filter(x=>!st.fracChallenge||x.label!==st.fracChallenge.label);
    st.fracChallenge=pool[Math.floor(Math.random()*pool.length)];
    st.fracFb=null;
    renderFractionLine(root);
  });
  root.querySelector('[data-ilab-frac-check]')?.addEventListener('click',()=>{
    const t=st.fracChallenge;
    if(st.num*t.d===t.n*st.den){
      st.fracScore++;
      const equiv=st.num!==t.n?` (${tx('jednak razlomak proširivanjem/skraćivanjem!','једнак разломак проширивањем/скраћивањем!')})`:'';
      st.fracFb={ok:true,msg:`✓ ${tx('Bravo! Tačno si postavio razlomak','Браво! Тачно си поставио разломак')} ${fracHtml(st.num,st.den)} = ${fracHtml(t.n,t.d)}${equiv}`};
    }else{
      const cmp=st.num*t.d<t.n*st.den?tx('manji od traženog — povećaj brojilac ili smanji imenilac!','мањи од траженог — повећај бројилац или смањи именилац!'):tx('veći od traženog — smanji brojilac ili povećaj imenilac!','већи од траженог — смањи бројилац или повећај именилац!');
      st.fracFb={ok:false,msg:`✗ ${tx('Tvoj razlomak','Твој разломак')} ${fracHtml(st.num,st.den)} ${tx('je','је')} ${cmp}`};
    }
    renderFractionLine(root);
  });
}

/* ==========================================================================
   LAB 3: Interaktivni Venov dijagram (tačkice pored svakog elementa!)
   ========================================================================== */
const VENN_SLOTS={
  a:[[132,102],[170,136],[124,162],[166,192],[112,126],[168,86]],
  ab:[[258,108],[258,144],[258,180],[258,210]],
  b:[[362,102],[340,138],[384,162],[344,192],[392,126],[344,86]],
  out:[[52,52],[462,52],[52,238],[462,238],[108,246],[412,246]]
};

function buildVennLabSvg(placed){
  const dark=isDark();
  const frameBg=dark?'#151a30':'#ffffff';
  const frameStroke=dark?'rgba(186,198,240,0.28)':'#d4c9f5';
  const colA=dark?'#a78bfa':'#5528c9';
  const colB=dark?'#2dd4bf':'#0f766e';
  const dotCol=dark?'#e9edff':'#1f1745';
  const textCol=dark?'#f4f6ff':'#1f1745';

  const byZone={a:[],ab:[],b:[],out:[]};
  Object.entries(placed).forEach(([n,z])=>{if(byZone[z])byZone[z].push(Number(n))});
  Object.values(byZone).forEach(arr=>arr.sort((x,y)=>x-y));

  let dots='';
  for(const [z,nums] of Object.entries(byZone)){
    const slots=VENN_SLOTS[z];
    nums.forEach((num,i)=>{
      const pos=slots[i%slots.length];
      const ox=pos[0]+(i>=slots.length?18:0);
      const oy=pos[1]+(i>=slots.length?14:0);
      dots+=`<g class="venn-dot"><circle cx="${ox}" cy="${oy}" r="3.4" fill="${dotCol}"/><text x="${ox+8}" y="${oy+4.5}" font-size="14" font-weight="800" fill="${textCol}">${num}</text></g>`;
    });
  }

  return `
    <svg class="ilab-svg ilab-venn-svg" viewBox="0 0 520 272" role="img" aria-label="${tx('Interaktivni Venov dijagram','Интерактивни Венов дијаграм')}">
      <rect x="8" y="8" width="504" height="256" rx="18" fill="${frameBg}" stroke="${frameStroke}" stroke-width="1.8" class="ilab-venn-zone" data-ilab-venn-zone="out"/>
      <text x="24" y="30" font-size="12" font-weight="800" fill="${dark?'#9eaad4':'#6b628f'}">U</text>
      <circle cx="195" cy="144" r="96" fill="${colA}" fill-opacity="${dark?0.2:0.12}" stroke="${colA}" stroke-width="2.6" class="ilab-venn-zone" data-ilab-venn-zone="a"/>
      <circle cx="325" cy="144" r="96" fill="${colB}" fill-opacity="${dark?0.2:0.12}" stroke="${colB}" stroke-width="2.6" class="ilab-venn-zone" data-ilab-venn-zone="b"/>
      <ellipse cx="260" cy="144" rx="34" ry="72" fill="transparent" class="ilab-venn-zone" data-ilab-venn-zone="ab"/>
      <text x="115" y="64" font-size="18" font-weight="800" fill="${colA}">A</text>
      <text x="400" y="64" font-size="18" font-weight="800" fill="${colB}">B</text>
      <text x="260" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="${dark?'#d7ff64':'#4b23c2'}">A ∩ B</text>
      ${dots}
    </svg>
  `;
}

function renderVennLab(root){
  const ch=VENN_CHALLENGES[st.vennIdx%VENN_CHALLENGES.length];
  const nums=st.vennMode==='challenge'?ch.nums:[1,2,3,4,5,6,7,8];
  if(st.vennMode==='explore'&&Object.keys(st.vennPlaced).length===0){
    st.vennPlaced={1:'a',2:'a',3:'ab',4:'ab',5:'b',6:'b',7:'out',8:'out'};
  }
  const unplaced=nums.filter(n=>!st.vennPlaced[n]);
  if(st.vennSelected===null||!nums.includes(st.vennSelected)){
    st.vennSelected=unplaced.length?unplaced[0]:nums[0];
  }

  const setA=nums.filter(n=>st.vennPlaced[n]==='a'||st.vennPlaced[n]==='ab');
  const setB=nums.filter(n=>st.vennPlaced[n]==='b'||st.vennPlaced[n]==='ab');
  const inter=nums.filter(n=>st.vennPlaced[n]==='ab');
  const union=nums.filter(n=>st.vennPlaced[n]==='a'||st.vennPlaced[n]==='ab'||st.vennPlaced[n]==='b');
  const diffAB=nums.filter(n=>st.vennPlaced[n]==='a');
  const fmtSet=arr=>arr.length?`{${arr.join(', ')}}`:'∅';

  root.innerHTML=`
    <div class="ilab-card">
      <div class="ilab-top-bar">
        <div class="ilab-mode-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${st.vennMode==='challenge'}" class="ilab-mode-btn ${st.vennMode==='challenge'?'active':''}" data-ilab-venn-mode="challenge">🎯 ${tx('Izazov: Razvrstaj','Изазов: Разврстај')}</button>
          <button type="button" role="tab" aria-selected="${st.vennMode==='explore'}" class="ilab-mode-btn ${st.vennMode==='explore'?'active':''}" data-ilab-venn-mode="explore">🔬 ${tx('Istražuj slobodno','Истражуј слободно')}</button>
        </div>
        <div class="ilab-challenge-actions">
          ${st.vennMode==='challenge'?`
            <button type="button" class="ilab-btn primary" data-ilab-venn-check>✓ ${tx('Proveri raspored','Провери распоред')}</button>
            <button type="button" class="ilab-btn" data-ilab-venn-next>↻ ${tx('Sledeći zadatak','Следећи задатак')} (${(st.vennIdx%VENN_CHALLENGES.length)+1}/${VENN_CHALLENGES.length})</button>
          `:''}
          <button type="button" class="ilab-btn" data-ilab-venn-clear>↺ ${tx('Isprazni','Испразни')}</button>
        </div>
      </div>

      ${st.vennFb?`<p class="ilab-feedback ${st.vennFb.ok?'ok':'err'}">${st.vennFb.msg}</p>`:''}

      <div class="ilab-venn-layout">
        <div class="ilab-stage">
          ${buildVennLabSvg(st.vennPlaced)}
        </div>
        <div class="ilab-venn-panel">
          ${st.vennMode==='challenge'?`
            <div class="ilab-venn-rules">
              <div><b style="color:#7c4dff">●</b> <b>${sc()==='latn'?ch.aLabel[0]:ch.aLabel[1]}</b></div>
              <div><b style="color:#14b8a6">●</b> <b>${sc()==='latn'?ch.bLabel[0]:ch.bLabel[1]}</b></div>
              <small>${tx('Izaberi broj ispod, pa klikni zonu na dijagramu ili jedno od 4 dugmeta.','Изабери број испод, па кликни зону на дијаграму или једно од 4 дугмета.')}</small>
            </div>`:`
            <div class="ilab-venn-rules">
              <b>${tx('Izaberi broj i premesti ga u bilo koju zonu da uživo pratiš operacije nad skupovima!','Изабери број и премести га у било коју зону да уживо пратиш операције над скуповима!')}</b>
            </div>`}

          <div class="ilab-tokens-wrap" aria-label="${tx('Izbor broja','Избор броја')}">
            ${nums.map(n=>`<button type="button" class="ilab-token ${st.vennPlaced[n]?'placed':''} ${st.vennSelected===n?'selected':''}" data-ilab-venn-num="${n}">${n}</button>`).join('')}
          </div>

          <div class="ilab-zone-btns" aria-label="${tx('Smesti izabrani broj u zonu','Смести изабрани број у зону')}">
            <button type="button" class="ilab-zone-btn z-a" data-ilab-venn-place="a">${tx('Samo A','Само A')} (A ∖ B)</button>
            <button type="button" class="ilab-zone-btn z-ab" data-ilab-venn-place="ab">${tx('Presek','Пресек')} (A ∩ B)</button>
            <button type="button" class="ilab-zone-btn z-b" data-ilab-venn-place="b">${tx('Samo B','Само B')} (B ∖ A)</button>
            <button type="button" class="ilab-zone-btn z-out" data-ilab-venn-place="out">${tx('Van oba skupa','Ван оба скупа')}</button>
          </div>

          <div class="ilab-venn-sets">
            <div><b>A</b> = ${fmtSet(setA)} &nbsp;·&nbsp; <b>B</b> = ${fmtSet(setB)}</div>
            <div><b>A ∩ B</b> = ${fmtSet(inter)} &nbsp;·&nbsp; <b>A ∖ B</b> = ${fmtSet(diffAB)}</div>
            <div><b>A ∪ B</b> = ${fmtSet(union)} &nbsp;(${tx('formula','формула')}: ${setA.length} + ${setB.length} − ${inter.length} = <b>${union.length}</b>)</div>
          </div>
        </div>
      </div>
    </div>
  `;

  function placeSelected(zone){
    if(st.vennSelected===null)return;
    st.vennPlaced[st.vennSelected]=zone;
    st.vennFb=null;
    const nextUnplaced=nums.find(n=>!st.vennPlaced[n]);
    if(nextUnplaced!==undefined)st.vennSelected=nextUnplaced;
    renderVennLab(root);
  }
  root.querySelectorAll('[data-ilab-venn-mode]').forEach(b=>b.addEventListener('click',()=>{
    st.vennMode=b.dataset.ilabVennMode;
    st.vennPlaced={};
    st.vennSelected=null;
    st.vennFb=null;
    renderVennLab(root);
  }));
  root.querySelectorAll('[data-ilab-venn-num]').forEach(b=>b.addEventListener('click',()=>{
    st.vennSelected=Number(b.dataset.ilabVennNum);
    renderVennLab(root);
  }));
  root.querySelectorAll('[data-ilab-venn-place]').forEach(b=>b.addEventListener('click',()=>placeSelected(b.dataset.ilabVennPlace)));
  root.querySelectorAll('[data-ilab-venn-zone]').forEach(el=>el.addEventListener('click',()=>placeSelected(el.dataset.ilabVennZone)));
  root.querySelector('[data-ilab-venn-clear]')?.addEventListener('click',()=>{
    st.vennPlaced={};st.vennSelected=nums[0];st.vennFb=null;renderVennLab(root);
  });
  root.querySelector('[data-ilab-venn-next]')?.addEventListener('click',()=>{
    st.vennIdx=(st.vennIdx+1)%VENN_CHALLENGES.length;
    st.vennPlaced={};st.vennSelected=null;st.vennFb=null;renderVennLab(root);
  });
  root.querySelector('[data-ilab-venn-check]')?.addEventListener('click',()=>{
    const missing=nums.filter(n=>!st.vennPlaced[n]);
    if(missing.length){
      st.vennFb={ok:false,msg:`↔ ${tx('Još nisi rasporedio sve brojeve! Preostali su:','Још ниси распоредио све бројеве! Преостали су:')} ${missing.join(', ')}.`};
      renderVennLab(root);
      return;
    }
    const wrong=[];
    for(const n of nums){
      const a=ch.inA(n),b=ch.inB(n);
      const exp=a&&b?'ab':a?'a':b?'b':'out';
      if(st.vennPlaced[n]!==exp)wrong.push(n);
    }
    if(!wrong.length){
      st.vennFb={ok:true,msg:`✓ ${tx('Savršeno! Svih','Савршено! Свих')} ${nums.length} ${tx('elemenata je tačno raspoređeno u Venovom dijagramu!','елемената је тачно распоређено у Веновом дијаграму!')}`};
    }else{
      st.vennFb={ok:false,msg:`✗ ${tx('Proveri položaj za brojeve:','Провери положај за бројеве:')} <b>${wrong.join(', ')}</b> (${tx('klikni broj i premesti ga u pravu zonu','кликни број и премести га у праву зону')}).`};
    }
    renderVennLab(root);
  });
}

/* ==========================================================================
   LAB 4: Interaktivna osna simetrija (mreža 10×8 sa osom s)
   ========================================================================== */
const SYM_SHAPES=[
  {name:['Jelka','Јелка'],cells:[[1,4],[2,3],[2,4],[3,2],[3,3],[3,4],[4,3],[4,4],[5,1],[5,2],[5,3],[5,4],[6,4]]},
  {name:['Strelica','Стрелица'],cells:[[1,4],[2,3],[2,4],[3,2],[3,3],[3,4],[4,3],[4,4],[5,4]]},
  {name:['Kućica','Кућица'],cells:[[1,4],[2,3],[2,4],[3,2],[3,3],[3,4],[4,2],[4,3],[4,4],[5,2],[5,4],[6,2],[6,3],[6,4]]},
  {name:['Slovo T','Слово Т'],cells:[[1,1],[1,2],[1,3],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4]]}
];

function renderSymmetryLab(root){
  const shape=SYM_SHAPES[st.symIdx%SYM_SHAPES.length];
  const leftSet=new Set(shape.cells.map(([r,c])=>`${r},${c}`));
  const targetRight=new Set(shape.cells.map(([r,c])=>`${r},${9-c}`));
  const rows=8,cols=10;

  let gridCells='';
  for(let r=0;r<rows;r++){
    for(let c=0;c<cols;c++){
      const key=`${r},${c}`;
      const isLeft=c<5;
      let cls='sym-cell';
      if(c===4)cls+=' axis-left';
      if(c===5)cls+=' axis-right';
      if(st.symMode==='mirror'){
        const mKey=isLeft?key:`${r},${9-c}`;
        if(st.symMirrorCells.has(mKey))cls+=isLeft?' on-left':' on-right';
      }else{
        if(isLeft){
          if(leftSet.has(key))cls+=' on-left locked';
        }else{
          if(st.symUserRight.has(key))cls+=' on-right';
        }
      }
      gridCells+=`<button type="button" class="${cls}" data-sym-cell="${key}" aria-label="${tx('Polje','Поље')} ${r+1}-${c+1}"></button>`;
    }
  }

  root.innerHTML=`
    <div class="ilab-card">
      <div class="ilab-top-bar">
        <div class="ilab-mode-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${st.symMode==='challenge'}" class="ilab-mode-btn ${st.symMode==='challenge'?'active':''}" data-sym-mode="challenge">🎯 ${tx('Izazov: Preslikaj sliku','Изазов: Пресликај слику')}</button>
          <button type="button" role="tab" aria-selected="${st.symMode==='mirror'}" class="ilab-mode-btn ${st.symMode==='mirror'?'active':''}" data-sym-mode="mirror">🪞 ${tx('Crtaj sa ogledalom','Цртај са огледалом')}</button>
        </div>
        <div class="ilab-challenge-actions">
          ${st.symMode==='challenge'?`
            <button type="button" class="ilab-btn primary" data-sym-check>✓ ${tx('Proveri simetriju','Провери симетрију')}</button>
            <button type="button" class="ilab-btn" data-sym-next>↻ ${tx('Sledeća figura','Следећа фигура')} (${(st.symIdx%SYM_SHAPES.length)+1}/${SYM_SHAPES.length})</button>
          `:''}
          <button type="button" class="ilab-btn" data-sym-clear>↺ ${tx('Obriši','Обриши')}</button>
        </div>
      </div>

      ${st.symFb?`<p class="ilab-feedback ${st.symFb.ok?'ok':'err'}">${st.symFb.msg}</p>`:''}

      <div class="ilab-stage">
        <div class="sym-axis-caption">
          <span>${tx('Leva strana (original)','Лева страна (оригинал)')}</span>
          <b>${tx('osa simetrije s','оса симетрије s')}</b>
          <span>${tx('Desna strana (slika)','Десна страна (слика)')}</span>
        </div>
        <div class="sym-grid" role="grid" aria-label="${tx('Mreža za osnu simetriju','Мрежа за осну симетрију')}">
          ${gridCells}
        </div>
        <small style="opacity:.82;text-align:center">
          ${st.symMode==='challenge'
            ?`${tx('Figura','Фигура')}: <b>${sc()==='latn'?shape.name[0]:shape.name[1]}</b> — ${tx('klikni kvadratiće sa DESNE strane ose s na istom rastojanju od ose!','кликни квадратиће са ДЕСНЕ стране осе s на истом растојању од осе!')}`
            :tx('Klikni bilo koji kvadratić — ogledalska slika se automatski boji sa druge strane ose s (d(A, s) = d(A′, s)).','Кликни било који квадратић — огледалска слика се аутоматски боји са друге стране осе s (d(A, s) = d(A′, s)).')}
        </small>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-sym-mode]').forEach(b=>b.addEventListener('click',()=>{
    st.symMode=b.dataset.symMode;
    st.symFb=null;
    renderSymmetryLab(root);
  }));
  root.querySelectorAll('[data-sym-cell]').forEach(btn=>btn.addEventListener('click',()=>{
    const [r,c]=btn.dataset.symCell.split(',').map(Number);
    if(st.symMode==='mirror'){
      const mKey=c<5?`${r},${c}`:`${r},${9-c}`;
      if(st.symMirrorCells.has(mKey))st.symMirrorCells.delete(mKey);
      else st.symMirrorCells.add(mKey);
      st.symFb=null;
      renderSymmetryLab(root);
    }else if(c>=5){
      const key=`${r},${c}`;
      if(st.symUserRight.has(key))st.symUserRight.delete(key);
      else st.symUserRight.add(key);
      st.symFb=null;
      renderSymmetryLab(root);
    }
  }));
  root.querySelector('[data-sym-clear]')?.addEventListener('click',()=>{
    if(st.symMode==='mirror')st.symMirrorCells=new Set();
    else st.symUserRight=new Set();
    st.symFb=null;
    renderSymmetryLab(root);
  });
  root.querySelector('[data-sym-next]')?.addEventListener('click',()=>{
    st.symIdx=(st.symIdx+1)%SYM_SHAPES.length;
    st.symUserRight=new Set();
    st.symFb=null;
    renderSymmetryLab(root);
  });
  root.querySelector('[data-sym-check]')?.addEventListener('click',()=>{
    let missing=0,extra=0;
    targetRight.forEach(k=>{if(!st.symUserRight.has(k))missing++});
    st.symUserRight.forEach(k=>{if(!targetRight.has(k))extra++});
    if(missing===0&&extra===0){
      st.symFb={ok:true,msg:`✓ ${tx('Savršena osna simetrija! Svaki kvadratić je na potpuno istom rastojanju od ose s.','Савршена осна симетрија! Сваки квадратић је на потпуно истом растојању од осе s.')}`};
    }else{
      st.symFb={ok:false,msg:`✗ ${tx('Još malo! Nedostaje','Још мало! Недостаје')} <b>${missing}</b> ${tx('kvadratića, a viška je','квадратића, а вишка је')} <b>${extra}</b>. ${tx('Broji kvadratiće od ljubičaste linije s nalevo i isto toliko nadesno!','Броји квадратиће од љубичасте линије s налево и исто толико надесно!')}`};
    }
    renderSymmetryLab(root);
  });
}

/* ==========================================================================
   LAB 5: Interaktivno Eratostenovo sito (1–60) & Vizuelni NZD / NZS
   ========================================================================== */
function factorize(n){
  const res=[];
  let x=n,d=2;
  while(d*d<=x){
    while(x%d===0){res.push(d);x/=d}
    d++;
  }
  if(x>1)res.push(x);
  return res;
}
function formatFactorPower(arr){
  if(!arr.length)return '1';
  const sup={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'};
  const counts=[];
  arr.forEach(p=>{if(counts.length&&counts[counts.length-1][0]===p)counts[counts.length-1][1]++;else counts.push([p,1])});
  return counts.map(([p,e])=>e===1?String(p):`${p}${String(e).split('').map(ch=>sup[ch]).join('')}`).join(' · ');
}
function buildPrimeVennSvg(a,b){
  const dark=isDark();
  const fa=factorize(a),fb=factorize(b);
  const onlyA=[],both=[],onlyB=[];
  const fbCopy=fb.slice();
  fa.forEach(p=>{
    const idx=fbCopy.indexOf(p);
    if(idx>=0){both.push(p);fbCopy.splice(idx,1)}
    else onlyA.push(p);
  });
  fbCopy.forEach(p=>onlyB.push(p));

  const frameBg=dark?'#151a30':'#ffffff';
  const frameStroke=dark?'rgba(186,198,240,0.28)':'#d4c9f5';
  const colA=dark?'#a78bfa':'#5528c9';
  const colB=dark?'#2dd4bf':'#0f766e';
  const dotCol=dark?'#e9edff':'#1f1745';
  const textCol=dark?'#f4f6ff':'#1f1745';

  const slotsA=[[130,104],[164,132],[124,158],[162,184],[116,126]];
  const slotsAB=[[258,104],[258,136],[258,168],[258,198],[242,152]];
  const slotsB=[[364,104],[340,132],[380,158],[344,184],[388,126]];
  const drawGroup=(list,slots)=>list.map((p,i)=>{
    const pos=slots[i%slots.length];
    return `<g class="venn-dot"><circle cx="${pos[0]}" cy="${pos[1]}" r="3.4" fill="${dotCol}"/><text x="${pos[0]+8}" y="${pos[1]+4.5}" font-size="14" font-weight="800" fill="${textCol}">${p}</text></g>`;
  }).join('');

  return `
    <svg class="ilab-svg ilab-venn-svg" viewBox="0 0 520 250" role="img" aria-label="${tx('Venov dijagram prostih činilaca za','Венов дијаграм простих чинилаца за')} ${a} ${tx('i','и')} ${b}">
      <rect x="8" y="8" width="504" height="234" rx="18" fill="${frameBg}" stroke="${frameStroke}" stroke-width="1.8"/>
      <circle cx="195" cy="134" r="88" fill="${colA}" fill-opacity="${dark?0.2:0.12}" stroke="${colA}" stroke-width="2.5"/>
      <circle cx="325" cy="134" r="88" fill="${colB}" fill-opacity="${dark?0.2:0.12}" stroke="${colB}" stroke-width="2.5"/>
      <text x="118" y="52" font-size="16" font-weight="800" fill="${colA}">${a}</text>
      <text x="396" y="52" font-size="16" font-weight="800" fill="${colB}">${b}</text>
      <text x="260" y="42" text-anchor="middle" font-size="12" font-weight="800" fill="${dark?'#d7ff64':'#4b23c2'}">${tx('Zajednički (NZD)','Заједнички (НЗД)')}</text>
      ${drawGroup(onlyA,slotsA)}
      ${drawGroup(both,slotsAB)}
      ${drawGroup(onlyB,slotsB)}
    </svg>
  `;
}

function renderSieveNzdLab(root){
  const primesUpTo60=new Set([2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59]);
  const sievePrimes=[2,3,5,7];
  const crossedMap={};
  sievePrimes.forEach(p=>{
    if(st.snCrossed.has(p)){
      for(let m=p*2;m<=60;m+=p){if(!crossedMap[m])crossedMap[m]=p}
    }
  });
  const remainingCount=Array.from({length:59},(_,i)=>i+2).filter(n=>!crossedMap[n]).length;

  const ins=st.snInspect;
  const insFactors=factorize(ins);
  const insKind=ins===1?tx('Nije ni prost ni složen','Није ни прост ни сложен'):(primesUpTo60.has(ins)?tx('Prost broj (samo 2 delioca: 1 i sam sebe)','Прост број (само 2 делиоца: 1 и сам себе)'):tx(`Složen broj: ${ins} = ${formatFactorPower(insFactors)}`,`Сложен број: ${ins} = ${formatFactorPower(insFactors)}`));

  const a=st.snA,b=st.snB,g=gcd(a,b),l=(a/g)*b;

  root.innerHTML=`
    <div class="ilab-card">
      <div class="ilab-top-bar">
        <div class="ilab-mode-tabs" role="tablist">
          <button type="button" role="tab" aria-selected="${st.snTab==='sieve'}" class="ilab-mode-btn ${st.snTab==='sieve'?'active':''}" data-sn-tab="sieve">🔢 ${tx('Eratostenovo sito (1–60)','Ератостеново сито (1–60)')}</button>
          <button type="button" role="tab" aria-selected="${st.snTab==='nzd'}" class="ilab-mode-btn ${st.snTab==='nzd'?'active':''}" data-sn-tab="nzd">🔗 ${tx('Vizuelni NZD i NZS','Визуелни НЗД и НЗС')}</button>
        </div>
        ${st.snTab==='sieve'?`
        <div class="ilab-challenge-actions">
          ${sievePrimes.map(p=>`<button type="button" class="ilab-btn ${st.snCrossed.has(p)?'primary':''}" data-sn-cross="${p}">×${p} ${st.snCrossed.has(p)?'✓':''}</button>`).join('')}
          <button type="button" class="ilab-btn" data-sn-reset>↺ ${tx('Reset','Ресет')}</button>
        </div>`:''}
      </div>

      ${st.snTab==='sieve'?`
        <div class="ilab-stage">
          <div class="sieve-grid">
            ${Array.from({length:60},(_,i)=>i+1).map(n=>{
              const cBy=crossedMap[n];
              const isOne=n===1;
              const isPrimePivot=sievePrimes.includes(n)&&st.snCrossed.has(n);
              const cls=`sieve-cell ${isOne?'is-one':''} ${cBy?`crossed c${cBy}`:''} ${isPrimePivot?'is-pivot':''} ${ins===n?'selected':''}`;
              return `<button type="button" class="${cls}" data-sn-num="${n}">${n}</button>`;
            }).join('')}
          </div>
          <div class="sieve-info-bar">
            <span><b>${ins}</b> → ${insKind}</span>
            <span>${tx('Neprecrtano brojeva (2–60)','Непрецртано бројева (2–60)')}: <b>${remainingCount}</b> ${st.snCrossed.size===4?`✓ (${tx('svih 17 prostih!','свих 17 простих!')})`:''}</span>
          </div>
        </div>
      `:`
        <div class="ilab-stage">
          ${buildPrimeVennSvg(a,b)}
        </div>
        <div class="ilab-controls-grid">
          <div class="ilab-slider-card">
            <div class="ilab-slider-head"><span>${tx('Prvi broj a','Први број a')}</span><span>${a} = ${formatFactorPower(factorize(a))}</span></div>
            <div class="ilab-step-row">
              <button type="button" class="ilab-step-btn" data-sn-a="-1">−</button>
              <input type="range" class="ilab-range" min="2" max="96" step="1" value="${a}" data-sn-a-range aria-label="a">
              <button type="button" class="ilab-step-btn" data-sn-a="1">+</button>
            </div>
          </div>
          <div class="ilab-slider-card">
            <div class="ilab-slider-head"><span>${tx('Drugi broj b','Други број b')}</span><span>${b} = ${formatFactorPower(factorize(b))}</span></div>
            <div class="ilab-step-row">
              <button type="button" class="ilab-step-btn" data-sn-b="-1">−</button>
              <input type="range" class="ilab-range" min="2" max="96" step="1" value="${b}" data-sn-b-range aria-label="b">
              <button type="button" class="ilab-step-btn" data-sn-b="1">+</button>
            </div>
          </div>
        </div>
        <div class="ilab-readout-grid">
          <div class="ilab-stat"><span>${tx('NZD(a, b) — presek','НЗД(a, b) — пресек')}</span><strong>${g}${g===1?' ('+tx('uzaj. prosti','узај. прости')+')':''}</strong></div>
          <div class="ilab-stat"><span>${tx('NZS(a, b) — unija','НЗС(a, b) — унија')}</span><strong>${l}</strong></div>
          <div class="ilab-stat"><span>${tx('NZD · NZS','НЗД · НЗС')}</span><strong>${g} · ${l} = ${g*l}</strong></div>
          <div class="ilab-stat"><span>${tx('Provera a · b','Провера a · b')}</span><strong>${a} · ${b} = ${a*b} ✓</strong></div>
        </div>
      `}
    </div>
  `;

  root.querySelectorAll('[data-sn-tab]').forEach(btn=>btn.addEventListener('click',()=>{st.snTab=btn.dataset.snTab;renderSieveNzdLab(root)}));
  root.querySelectorAll('[data-sn-cross]').forEach(btn=>btn.addEventListener('click',()=>{
    const p=Number(btn.dataset.snCross);
    if(st.snCrossed.has(p))st.snCrossed.delete(p);else st.snCrossed.add(p);
    renderSieveNzdLab(root);
  }));
  root.querySelector('[data-sn-reset]')?.addEventListener('click',()=>{st.snCrossed=new Set();renderSieveNzdLab(root)});
  root.querySelectorAll('[data-sn-num]').forEach(btn=>btn.addEventListener('click',()=>{st.snInspect=Number(btn.dataset.snNum);renderSieveNzdLab(root)}));
  root.querySelector('[data-sn-a-range]')?.addEventListener('input',e=>{st.snA=Number(e.target.value);renderSieveNzdLab(root)});
  root.querySelector('[data-sn-b-range]')?.addEventListener('input',e=>{st.snB=Number(e.target.value);renderSieveNzdLab(root)});
  root.querySelectorAll('[data-sn-a]').forEach(btn=>btn.addEventListener('click',()=>{st.snA=Math.max(2,Math.min(96,st.snA+Number(btn.dataset.snA)));renderSieveNzdLab(root)}));
  root.querySelectorAll('[data-sn-b]').forEach(btn=>btn.addEventListener('click',()=>{st.snB=Math.max(2,Math.min(96,st.snB+Number(btn.dataset.snB)));renderSieveNzdLab(root)}));
}

function mount(id,container){
  const type=labTypeFor(id);
  if(!type||!container)return false;
  const meta={
    protractor:{
      eyebrow:tx('INTERAKTIVNA LABORATORIJA · GEOMETRIJA','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · ГЕОМЕТРИЈА'),
      title:tx('Interaktivni uglomer','Интерактивни угломер'),
      desc:tx('Pomeri krak ugla direktno na uglomeru ili klizačem, prati vrstu ugla, komplement i suplement, i testiraj oko u mini-izazovu.','Помери крак угла директно на угломеру или клизачем, прати врсту угла, комплемент и суплемент, и тестирај око у мини-изазову.')
    },
    'fraction-line':{
      eyebrow:tx('INTERAKTIVNA LABORATORIJA · RAZLOMCI','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · РАЗЛОМЦИ'),
      title:tx('Interaktivna brojevna poluprava za razlomke','Интерактивна бројевна полуправа за разломке'),
      desc:tx('Menjaj brojilac i imenilac i uživo posmatraj gde tačka pada na brojevnoj polupravoj, kako izgleda kao deo celine i da li se može skratiti.','Мењај бројилац и именилац и уживо посматрај где тачка пада на бројевној полуправој, како изгледа као део целине и да ли се може скратити.')
    },
    venn:{
      eyebrow:tx('INTERAKTIVNA LABORATORIJA · SKUPOVI','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · СКУПОВИ'),
      title:tx('Interaktivni Venov dijagram','Интерактивни Венов дијаграм'),
      desc:tx('Rasporedi brojeve u prave zone skupa A i skupa B sa zasebnim tačkicama i uživo prati uniju, presek i razliku skupova.','Распореди бројеве у праве зоне скупа A и скупа B са засебним тачкицама и уживо прати унију, пресек и разлику скупова.')
    },
    symmetry:{
      eyebrow:tx('INTERAKTIVNA LABORATORIJA · GEOMETRIJA','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · ГЕОМЕТРИЈА'),
      title:tx('Laboratorija za osnu simetriju','Лабораторија за осну симетрију'),
      desc:tx('Preslikaj zadate figure preko ose simetrije s ili slobodno crtaj sa ogledalom i proveri da je svaka tačka jednako udaljena od ose.','Пресликај задате фигуре преко осе симетрије s или слободно цртај са огледалом и провери да је свака тачка једнако удаљена од осе.')
    },
    'sieve-nzd':{
      eyebrow:tx('INTERAKTIVNA LABORATORIJA · DELJIVOST','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · ДЕЉИВОСТ'),
      title:tx('Eratostenovo sito i vizuelni NZD / NZS','Ератостеново сито и визуелни НЗД / НЗС'),
      desc:tx('Precrtaj sadržaoce prostih brojeva u situ od 1 do 60 ili istraži rastavljanje na proste činioce, NZD i NZS kroz Venov dijagram.','Прецртај садржаоце простих бројева у ситу од 1 до 60 или истражи растављање на просте чиниоце, НЗД и НЗС кроз Венов дијаграм.')
    },
    'decimal-grid':{
      eyebrow:tx('INTERAKTIVNA LABORATORIJA · DECIMALNI BROJEVI','ИНТЕРАКТИВНА ЛАБОРАТОРИЈА · ДЕЦИМАЛНИ БРОЈЕВИ'),
      title:tx('Decimalna mreža 10×10 (Razlomak ↔ Decimalni ↔ %)','Децимална мрежа 10×10 (Разломак ↔ Децимални ↔ %)') ,
      desc:tx('Oboji delove celine od 100 stotina i uživo vidi zašto je 0,4 deset puta veće od 0,04 i kako se razlomci pretvaraju u decimalni zapis.','Обоји делове целине од 100 стотина и уживо види зашто је 0,4 десет пута веће од 0,04 и како се разломци претварају у децимални запис.')
    }
  }[type];

  container.innerHTML=`
    <section id="lekcija-lab" class="studio-section ilab-section" aria-label="${meta.title}">
      <div class="wrap">
        <div class="studio-head">
          <div>
            <p class="eyebrow">${meta.eyebrow}</p>
            <h2>🧪 ${meta.title}</h2>
            <p class="studio-intro">${meta.desc}</p>
          </div>
        </div>
        <div data-ilab-mount></div>
      </div>
    </section>
  `;
  const mountEl=container.querySelector('[data-ilab-mount]');
  if(type==='protractor')renderProtractor(mountEl);
  else if(type==='fraction-line')renderFractionLine(mountEl);
  else if(type==='venn')renderVennLab(mountEl);
  else if(type==='symmetry')renderSymmetryLab(mountEl);
  else if(type==='sieve-nzd')renderSieveNzdLab(mountEl);
  else if(type==='decimal-grid')renderDecimalGridLab(mountEl);
  return true;
}

/* Re-render lab SVG colors cleanly when user switches Light/Dark theme */
if(typeof MutationObserver!=='undefined'&&document.documentElement){
  new MutationObserver(()=>{
    const el=document.querySelector('#lekcija-lab [data-ilab-mount]');
    const id=new URLSearchParams(location.search).get('id');
    const type=labTypeFor(id);
    if(!el||!type)return;
    if(type==='protractor')renderProtractor(el);
    else if(type==='fraction-line')renderFractionLine(el);
    else if(type==='venn')renderVennLab(el);
    else if(type==='symmetry')renderSymmetryLab(el);
    else if(type==='sieve-nzd')renderSieveNzdLab(el);
    else if(type==='decimal-grid')renderDecimalGridLab(el);
  }).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}

window.MatematikONLabs={LAB_MAP,labTypeFor,mount,buildProtractorSvg,buildFractionLineSvg,buildVennLabSvg,buildPrimeVennSvg};
})();
