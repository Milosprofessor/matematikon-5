(function(){
const KEYS={
  learning:'matematikon-learning-v1',
  notebook:'matematikon-notebook-v1',
  exams:'matematikon-exams-v1',
  olympiad:'matematikon-olympiad-v1',
  mistakes:'matematikon-mistakes-v1',
  student:'matematikon-student-name'
};
const EXAM_LIST=[
  {id:'inicijalni-test',title:['Inicijalni test','Иницијални тест']},
  {id:'zavrsni-test',title:['Završni test — Prirodni i deljivost','Завршни тест — Природни и дељивост']},
  {id:'test-skupovi',title:['Završni test — Skupovi','Завршни тест — Скупови']},
  {id:'test-razlomci',title:['Završni test — Razlomci','Завршни тест — Разломци']},
  {id:'test-geometrija',title:['Završni test — Geometrija','Завршни тест — Геометрија']}
];
const EXAM_POINTS=[12,14,16,18,20,20];
const AREAS=['prirodni','deljivost','skupovi','razlomci','geometrija'];
let statusBanner=null;

function script(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function tx(l,c){return script()==='latn'?l:c}
function pick(p){return Array.isArray(p)?p[script()==='latn'?0:1]:(p||'')}
function readJson(key,fallback){try{const v=JSON.parse(localStorage.getItem(key));return v&&typeof v==='object'?v:fallback}catch(e){return fallback}}

function summarizeExamMap(m){
  m=m||{};
  let earned=0,graded=0;
  EXAM_POINTS.forEach((pts,i)=>{
    const v=m[String(i)];
    if(v==='full'){earned+=pts;graded++}
    else if(v==='half'){earned+=Math.round(pts/2);graded++}
    else if(v==='zero'){graded++}
  });
  const grade=earned>=85?5:earned>=70?4:earned>=55?3:earned>=40?2:1;
  return {earned,graded,total:EXAM_POINTS.length,complete:graded===EXAM_POINTS.length,grade};
}

function formatExamCell(sum){
  if(!sum.graded)return `<span class="report-grade none">${tx('Nije rađeno','Није рађено')}</span>`;
  if(!sum.complete)return `<span class="report-grade mid">${tx('U toku','У току')}: ${sum.graded}/6 (${sum.earned}p)</span>`;
  const cls=sum.grade>=4?'':sum.grade>=2?'mid':'low';
  return `<span class="report-grade ${cls}">${tx('Ocena','Оцена')} ${sum.grade} · ${sum.earned}/100</span>`;
}

function collectReportData(){
  const learning=readJson(KEYS.learning,{version:1,completed:{},tests:{},practice:{areas:{}}});
  const notebook=readJson(KEYS.notebook,{done:{}});
  const exams=readJson(KEYS.exams,{scores:{}});
  const olympiad=readJson(KEYS.olympiad,{done:{}});
  const mistakesRaw=readJson(KEYS.mistakes,[]);
  const mistakes=Array.isArray(mistakesRaw)?mistakesRaw:[];
  const studentName=localStorage.getItem(KEYS.student)||'';
  const cat=window.MatematikONCatalog;

  let totalLessons=0,doneLessons=0,totalNbTasks=0,doneNbTasks=0;
  const areaRows=AREAS.map(aid=>{
    const area=cat?.areas?.[aid];
    const items=area?.items||[];
    const lessons=items.filter(x=>!x[3]);
    const doneL=lessons.filter(x=>learning.completed?.[x[0]]).length;
    const nbLessonIds=items.filter(x=>x[3]!=='test').map(x=>x[0]);
    const areaNbTotal=nbLessonIds.length*6;
    let areaNbDone=0;
    nbLessonIds.forEach(lid=>{for(let i=0;i<6;i++)if(notebook.done?.[`${lid}:${i}`])areaNbDone++});

    const pArea=learning.practice?.areas?.[aid]||{};
    const pTopics=pArea.topics||{};
    let pAtt=0,pCor=0;
    Object.values(pTopics).forEach(t=>{pAtt+=t.attempted||0;pCor+=t.correct||0});
    const pAcc=pAtt?Math.round((pCor/pAtt)*100):null;
    const areaMistakes=mistakes.filter(m=>m.area===aid).length;

    totalLessons+=lessons.length;
    doneLessons+=doneL;
    totalNbTasks+=areaNbTotal;
    doneNbTasks+=areaNbDone;
    return {
      id:aid,
      title:area?.title||[aid,aid],
      doneL,totalL:lessons.length,
      pctL:lessons.length?Math.round((doneL/lessons.length)*100):0,
      doneNb:areaNbDone,totalNb:areaNbTotal,
      pAtt,pCor,pAcc,areaMistakes
    };
  });

  // Also count 4 pismeni prep notebooks if any done
  ['priprema-prvi-pismeni','priprema-drugi-pismeni','priprema-treci-pismeni','priprema-cetvrti-pismeni'].forEach(pid=>{
    totalNbTasks+=6;
    for(let i=0;i<6;i++)if(notebook.done?.[`${pid}:${i}`])doneNbTasks++;
  });

  let examsComplete=0,gradeSum=0;
  const examRows=EXAM_LIST.map(e=>{
    const a=summarizeExamMap(exams.scores?.[e.id]);
    const b=summarizeExamMap(exams.scores?.[e.id+':B']);
    const best=a.complete&&b.complete?(b.earned>a.earned?b:a):a.complete?a:b.complete?b:null;
    if(best){examsComplete++;gradeSum+=best.grade}
    return {id:e.id,title:e.title,a,b,best};
  });
  const avgGrade=examsComplete?(gradeSum/examsComplete).toFixed(2):null;
  const olympDone=Object.keys(olympiad.done||{}).length;

  return {studentName,totalLessons,doneLessons,totalNbTasks,doneNbTasks,areaRows,examRows,examsComplete,avgGrade,olympDone,mistakesCount:mistakes.length};
}

function exportBackup(){
  const payload={
    app:'matematikon-5',
    schemaVersion:1,
    exportedAt:new Date().toISOString(),
    data:{}
  };
  Object.entries(KEYS).forEach(([name,k])=>{
    const raw=localStorage.getItem(k);
    if(raw!==null)payload.data[k]=raw;
  });
  const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  const stamp=new Date().toISOString().slice(0,10);
  a.href=url;
  a.download=`matematikon5-napredak-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  statusBanner={ok:true,msg:tx('Kopija napretka je uspešno preuzeta (.json). Možeš je učitati na bilo kom drugom uređaju!','Копија напретка је успешно преузета (.json). Можеш је учитати на било ком другом уређају!')};
  render();
}

function importBackup(file){
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const parsed=JSON.parse(String(reader.result||''));
      if(!parsed||parsed.app!=='matematikon-5'||!parsed.data||typeof parsed.data!=='object'){
        throw new Error('invalid');
      }
      const allowed=new Set(Object.values(KEYS));
      let restored=0;
      Object.entries(parsed.data).forEach(([k,val])=>{
        if(allowed.has(k)&&typeof val==='string'){
          localStorage.setItem(k,val);
          restored++;
        }
      });
      statusBanner={ok:true,msg:tx(`Napredak je uspešno učitan (${restored} sačuvanih celina). Svi rezultati su osveženi!`,`Напредак је успешно учитан (${restored} сачуваних целина). Сви резултати су освежени!`)};
    }catch(e){
      statusBanner={ok:false,msg:tx('Izabrani fajl nije ispravna kopija napretka sa MatematikON 5 platforme.','Изабрани фајл није исправна копија напретка са MatematikON 5 платформе.')};
    }
    render();
  };
  reader.readAsText(file);
}

function render(){
  const root=document.getElementById('report-root');
  if(!root)return;
  const d=collectReportData();
  const todayStr=new Date().toLocaleDateString(script()==='latn'?'sr-Latn-RS':'sr-Cyrl-RS');
  document.title=tx('Moj izveštaj napretka — MatematikON 5','Мој извештај напретка — MatematikON 5');

  root.innerHTML=`
    <div class="report-print-head">
      <strong>MatematikON 5 — ${tx('Izveštaj napretka učenika (5. razred)','Извештај напретка ученика (5. разред)')}</strong>
      <p>${tx('Učenik:','Ученик:')} <b>${d.studentName||tx('____________________________','____________________________')}</b> · ${tx('Datum:','Датум:')} ${todayStr}</p>
    </div>

    <nav class="breadcrumbs" aria-label="${tx('Putanja stranice','Путања странице')}">
      <a href="/">${tx('Početna','Почетна')}</a><span>›</span><strong>${tx('Moj izveštaj napretka','Мој извештај напретка')}</strong>
    </nav>

    <section class="report-hero">
      <div>
        <p class="eyebrow">${tx('PREGLED RADA ZA UČENIKA, RODITELJA I NASTAVNIKA','ПРЕГЛЕД РАДА ЗА УЧЕНИКА, РОДИТЕЉА И НАСТАВНИКА')}</p>
        <h1>📊 ${tx('Moj izveštaj napretka','Мој извештај напретка')}</h1>
        <p>${tx('Na jednom mestu prati sve završene lekcije, zadatke urađene u svesci, ocene sa pismenih testova, takmičarske zadatke i greške za ponavljanje. Odštampaj A4 izveštaj ili prenesi napredak na drugi uređaj.','На једном месту прати све завршене лекције, задатке урађене у свесци, оцене са писмених тестова, такмичарске задатке и грешке за понављање. Одштампај А4 извештај или пренеси напредак на други уређај.')}</p>
      </div>
      <div class="report-student-box">
        <label for="report-student-name">${tx('Ime učenika (za A4 štampu)','Име ученика (за А4 штампу)')}</label>
        <input id="report-student-name" type="text" maxlength="60" value="${d.studentName.replace(/"/g,'&quot;')}" placeholder="${tx('Npr. Marko Petrović, V-2','Нпр. Марко Петровић, V-2')}">
      </div>
    </section>

    <div class="report-toolbar">
      <div class="report-toolbar-actions">
        <button type="button" class="report-btn primary" data-report-print>🖨 ${tx('Odštampaj A4 izveštaj (PDF)','Одштампај А4 извештај (PDF)')}</button>
        <button type="button" class="report-btn" data-report-export>⬇ ${tx('Sačuvaj kopiju napretka (.json)','Сачувај копију напретка (.json)')}</button>
        <label class="report-btn" style="margin:0">
          ⬆ ${tx('Učitaj kopiju napretka','Учитај копију напретка')}
          <input type="file" accept=".json,application/json" data-report-import hidden>
        </label>
      </div>
      <a class="report-btn" href="/takmicenje.html">🏆 ${tx('Takmičarski kutak','Такмичарски кутак')} (${d.olympDone}/15)</a>
    </div>

    ${statusBanner?`<div class="report-status ${statusBanner.ok?'ok':'err'}" role="status">${statusBanner.msg}</div>`:''}

    <section class="report-kpi-grid" aria-label="${tx('Ključni pokazatelji napretka','Кључни показатељи напретка')}">
      <article class="report-kpi">
        <span>📘 ${tx('Završene lekcije','Завршене лекције')}</span>
        <strong>${d.doneLessons}/${d.totalLessons}</strong>
        <small>${d.totalLessons?Math.round((d.doneLessons/d.totalLessons)*100):0}% ${tx('gradiva 5. razreda','градива 5. разреда')}</small>
      </article>
      <article class="report-kpi">
        <span>📓 ${tx('Zadaci u svesci','Задаци у свесци')}</span>
        <strong>${d.doneNbTasks}/${d.totalNbTasks}</strong>
        <small>${d.totalNbTasks?Math.round((d.doneNbTasks/d.totalNbTasks)*100):0}% ${tx('samostalnog rada','самосталног рада')}</small>
      </article>
      <article class="report-kpi">
        <span>📝 ${tx('Pismeni testovi','Писмени тестови')}</span>
        <strong>${d.examsComplete}/5</strong>
        <small>${d.avgGrade?tx('Prosečna ocena: ','Просечна оцена: ')+d.avgGrade:tx('Još nema završenih pismenih','Још нема завршених писмених')}</small>
      </article>
      <article class="report-kpi">
        <span>🏆 ${tx('Takmičenje & Greške','Такмичење & Грешке')}</span>
        <strong>${d.olympDone}/15</strong>
        <small>${d.mistakesCount?`🔁 ${d.mistakesCount} ${tx('grešaka za ponavljanje','грешака за понављање')}`:`✓ ${tx('0 otvorenih grešaka','0 отворених грешака')}`}</small>
      </article>
    </section>

    <section class="report-section">
      <h2>📚 ${tx('Napredak po oblastima 5. razreda','Напредак по областима 5. разреда')}</h2>
      <p>${tx('Pregled završenih lekcija, rada u svesci, tačnosti u Pametnom vežbanju i sačuvanih grešaka za ponavljanje.','Преглед завршених лекција, рада у свесци, тачности у Паметном вежбању и сачуваних грешака за понављање.')}</p>
      <div class="report-area-list">
        ${d.areaRows.map(a=>`
          <article class="report-area-row">
            <div>
              <h3>${pick(a.title)}</h3>
              <div class="report-bar" aria-hidden="true"><i style="width:${a.pctL}%"></i></div>
            </div>
            <div class="report-pills">
              <span class="report-pill">📘 ${a.doneL}/${a.totalL} ${tx('lekcija','лекција')}</span>
              <span class="report-pill">📓 ${a.doneNb}/${a.totalNb} ${tx('u svesci','у свесци')}</span>
              ${a.pAcc!==null?`<span class="report-pill ${a.pAcc>=80?'good':''}">✦ ${a.pAcc}% (${a.pCor}/${a.pAtt})</span>`:''}
              ${a.areaMistakes?`<span class="report-pill warn">🔁 ${a.areaMistakes} ${tx('grešaka','грешака')}</span>`:''}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${a.areaMistakes?`<a class="report-btn" href="/pametno-vezbanje.html?oblast=${a.id}&mode=mistakes">🔁 ${tx('Ponovi greške','Понови грешке')}</a>`:''}
              <a class="report-btn" href="/oblast.html?oblast=${a.id}">${tx('Otvori oblast','Отвори област')} →</a>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="report-section">
      <h2>📝 ${tx('Rezultati školskih pismenih testova (Grupa A i Grupa B)','Резултати школских писмених тестова (Група А и Група Б)')}</h2>
      <p>${tx('Skala ocenjivanja: 85–100p (5) · 70–84p (4) · 55–69p (3) · 40–54p (2) · 0–39p (1).','Скала оцењивања: 85–100п (5) · 70–84п (4) · 55–69п (3) · 40–54п (2) · 0–39п (1).')}</p>
      <div class="report-table-wrap">
        <table class="report-table">
          <thead>
            <tr>
              <th>${tx('Pismeni test','Писмени тест')}</th>
              <th>${tx('Grupa A','Група А')}</th>
              <th>${tx('Grupa B','Група Б')}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${d.examRows.map(e=>`
              <tr>
                <td><strong>${pick(e.title)}</strong></td>
                <td>${formatExamCell(e.a)}</td>
                <td>${formatExamCell(e.b)}</td>
                <td><a class="report-btn" href="/lekcija.html?id=${e.id}">${tx('Otvori test','Отвори тест')} →</a></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </section>
  `;

  root.querySelector('#report-student-name')?.addEventListener('input',e=>{
    try{localStorage.setItem(KEYS.student,e.target.value)}catch(err){}
    const printName=root.querySelector('.report-print-head b');
    if(printName)printName.textContent=e.target.value||tx('____________________________','____________________________');
  });
  root.querySelector('[data-report-print]')?.addEventListener('click',()=>window.print());
  root.querySelector('[data-report-export]')?.addEventListener('click',exportBackup);
  root.querySelector('[data-report-import]')?.addEventListener('change',e=>{
    const f=e.target.files?.[0];
    if(f)importBackup(f);
  });
}

window.renderRouteText=render;
window.MatematikONReport={collectReportData,render,KEYS};
if(document.getElementById('report-root'))render();
})();
