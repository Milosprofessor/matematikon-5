(function(){
const STORAGE_KEY='matematikon-learning-v1';
const NOTEBOOK_KEY='matematikon-notebook-v1';
const EXAM_KEY='matematikon-exams-v1';
const EXAM_POINTS=[12,14,16,18,20,20];
const testTopics={
13:['ostatak','jednacine','pridruzivanje','skupovi','unija-presek','razlika-skupova','primena-skupova','skupovi-ds','kriterijumi-2-5-10','kriterijumi-4-25','kriterijumi-3-9','kriterijumi-pregled','lekcija','prosti','sito','cinioci','nzd','euklid','nzs','veza-nzd-nzs'],
18:['skupovi','skupovi','skupovi','skupovi','podskup','podskup','podskup','podskup','unija-presek','unija-presek','unija-presek','unija-presek','razlika-skupova','razlika-skupova','razlika-skupova','razlika-skupova','primena-skupova','primena-skupova','primena-skupova','primena-skupova'],
33:['pojam-razlomka','vrste-razlomaka','prosirivanje-skracivanje','uporedjivanje-razlomaka','decimalni-zapis','sabiranje-razlomaka','brojevna-poluprava','oduzimanje-razlomaka','oduzimanje-razlomaka','mnozenje-razlomaka','mnozenje-razlomaka','deljenje-razlomaka','deljenje-razlomaka','sabiranje-decimalnih','oduzimanje-decimalnih','mnozenje-decimalnih','zaokruzivanje-decimalnih','deljenje-decimalnih','izrazi-razlomci-decimalni','izrazi-razlomci-decimalni'],
47:['duz-i-duzina','prenos-racunanje-duzi','mnogougaona-linija-oblast','kruznica-i-krug','polozaj-prave-i-kruznice','osna-simetrija','simetrala-duzi','simetrala-ugla','centralna-simetrija','vektori','translacija','paralelogram','merenje-crtanje-uglova','racunanje-uglovima','kruznica-i-krug','polozaj-prave-i-kruznice','centralna-simetrija','vektori','translacija','paralelogram'],
60:['kriterijumi-2-5-10','kriterijumi-2-5-10','kriterijumi-2-5-10','kriterijumi-2-5-10','kriterijumi-2-5-10','kriterijumi-2-5-10'],
61:['kriterijumi-4-25','kriterijumi-4-25','kriterijumi-4-25','kriterijumi-4-25','kriterijumi-4-25','kriterijumi-4-25'],
62:['kriterijumi-3-9','kriterijumi-3-9','kriterijumi-3-9','kriterijumi-3-9','kriterijumi-3-9','kriterijumi-3-9'],
63:['kriterijumi-pregled','kriterijumi-pregled','kriterijumi-pregled','kriterijumi-pregled','kriterijumi-pregled','kriterijumi-pregled'],
64:['veza-nzd-nzs','veza-nzd-nzs','veza-nzd-nzs','veza-nzd-nzs','veza-nzd-nzs','veza-nzd-nzs'],
65:['duz-i-duzina','duz-i-duzina','duz-i-duzina','duz-i-duzina','duz-i-duzina','duz-i-duzina'],
66:['prenos-racunanje-duzi','prenos-racunanje-duzi','prenos-racunanje-duzi','prenos-racunanje-duzi','prenos-racunanje-duzi','prenos-racunanje-duzi'],
67:['brojevna-poluprava','brojevna-poluprava','brojevna-poluprava','brojevna-poluprava','brojevna-poluprava','brojevna-poluprava'],
68:['zaokruzivanje-decimalnih','zaokruzivanje-decimalnih','zaokruzivanje-decimalnih','zaokruzivanje-decimalnih','zaokruzivanje-decimalnih','zaokruzivanje-decimalnih'],
71:['sabiranje-razlomaka','oduzimanje-razlomaka','mnozenje-razlomaka','deljenje-razlomaka','decimalni-zapis','sabiranje-decimalnih','oduzimanje-decimalnih','mnozenje-decimalnih','deljenje-decimalnih','izrazi-razlomci-decimalni'],
72:['ugao-vrste-uglova','racunanje-uglovima','racunanje-uglovima','merenje-crtanje-uglova','polozaj-prave-i-kruznice','osna-simetrija','simetrala-duzi','simetrala-ugla','mnogougaona-linija-oblast','izrazi-razlomci-decimalni']
};
let boundEntry=null,attemptWrong={},bound=false,lastResult=null;
function empty(){return{version:1,completed:{},lastLesson:null,tests:{},practice:{areas:{}}}}
function read(){try{const value=JSON.parse(localStorage.getItem(STORAGE_KEY));if(!value||value.version!==1)return empty();value.completed=value.completed||{};value.tests=value.tests||{};value.practice=value.practice||{areas:{}};value.practice.areas=value.practice.areas||{};return Object.assign(empty(),value)}catch(error){return empty()}}
function write(value){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(value))}catch(error){}return value}
function readNotebook(){try{const v=JSON.parse(localStorage.getItem(NOTEBOOK_KEY));return v&&v.done?v:{done:{}}}catch(e){return{done:{}}}}
function readExams(){try{const v=JSON.parse(localStorage.getItem(EXAM_KEY));return v&&v.scores?v:{scores:{}}}catch(e){return{scores:{}}}}
function nbCountFor(id,nb){let c=0;for(let i=0;i<6;i++)if(nb.done[`${id}:${i}`])c++;return c}
function summarizeExamMap(m){m=m||{};let earned=0,graded=0;EXAM_POINTS.forEach((pts,i)=>{const v=m[String(i)];if(v==='full'){earned+=pts;graded++}else if(v==='half'){earned+=Math.round(pts/2);graded++}else if(v==='zero'){graded++}});const grade=earned>=85?5:earned>=70?4:earned>=55?3:earned>=40?2:1;return{earned,graded,total:EXAM_POINTS.length,complete:graded===EXAM_POINTS.length,grade}}
function examSummaryFor(id,ex){const scores=(ex&&ex.scores)||{};const a=summarizeExamMap(scores[id]);const b=summarizeExamMap(scores[id+':B']);if(a.complete&&b.complete){const best=b.earned>a.earned?b:a;return Object.assign({},best,{groupTag:'A+B',a,b})}if(b.complete)return Object.assign({},b,{groupTag:'B',a,b});if(a.complete)return Object.assign({},a,{groupTag:'A',a,b});if(b.graded>a.graded)return Object.assign({},b,{groupTag:'B',a,b});return Object.assign({},a,{groupTag:'A',a,b})}
function script(){return window.getSiteScript&&window.getSiteScript()==='latn'?'latn':'cyrl'}
function text(latn,cyrl){return script()==='latn'?latn:cyrl}
function catalog(){return window.MatematikONCatalog}
function titleFor(id){const entry=catalog()?.allEntries.find(x=>x.item[0]===id);if(entry)return entry.item[2][script()==='latn'?0:1];if(id==='inicijalni-test')return text('Inicijalni test','Иницијални тест');return id}
function areaTitle(area){const pair=catalog()?.areas[area]?.title;return pair?pair[script()==='latn'?0:1]:area}
function lessonUrl(id){return'/lekcija.html?id='+encodeURIComponent(id)}
function trueLessons(data){return data.items.filter(item=>!item[3])}
function markComplete(id){const data=read();if(!data.completed[id])data.completed[id]=new Date().toISOString();write(data);refreshLesson()}
function remember(entry){if(!entry.area||entry.item[3])return;const data=read();data.lastLesson={id:entry.item[0],area:entry.area,visitedAt:new Date().toISOString()};write(data)}
function nextDestination(){const data=read(),cat=catalog(),areas=['prirodni','deljivost','skupovi','razlomci','geometrija'];if(!cat)return{href:'#oblasti',label:text('Izaberi oblast','Изабери област')};const activeArea=areas.find(id=>data.practice?.areas?.[id]?.active),activePractice=activeArea&&data.practice.areas[activeArea].active;if(activePractice)return{href:'/pametno-vezbanje.html?oblast='+encodeURIComponent(activeArea),label:areaTitle(activeArea)+' → '+text('Pametno vežbanje, zadatak ','Паметно вежбање, задатак ')+(activePractice.index+1)+' '+text('od','од')+' 10'};if(!data.lastLesson&&!Object.keys(data.completed).length)return{href:'#oblasti',label:text('Izaberi oblast i prvu lekciju','Изабери област и прву лекцију')};if(data.lastLesson){const area=cat.areas[data.lastLesson.area],lessons=area&&trueLessons(area),index=lessons?lessons.findIndex(x=>x[0]===data.lastLesson.id):-1;if(index>=0&&!data.completed[data.lastLesson.id])return{href:lessonUrl(data.lastLesson.id),label:areaTitle(data.lastLesson.area)+' → '+titleFor(data.lastLesson.id)};if(index>=0){const next=lessons.slice(index+1).find(x=>!data.completed[x[0]]);if(next)return{href:lessonUrl(next[0]),label:areaTitle(data.lastLesson.area)+' → '+titleFor(next[0])}}}
for(const area of areas){const next=trueLessons(cat.areas[area]).find(x=>!data.completed[x[0]]);if(next)return{href:lessonUrl(next[0]),label:areaTitle(area)+' → '+titleFor(next[0])}}
return{href:'/oblast.html?oblast=testovi',label:text('Sve lekcije su završene — izaberi test','Све лекције су завршене — изабери тест')}}
function enhanceHome(){const hero=document.querySelector('.home-hero-grid>div');if(!hero)return;let card=document.querySelector('.continue-learning');if(!card){card=document.createElement('div');card.className='continue-learning';hero.appendChild(card)}const destination=nextDestination();card.innerHTML=`<a href="${destination.href}" class="continue-button"><span>▶</span><strong>${text('Nastavi učenje','Настави учење')}</strong><b>→</b></a><p>${destination.label}</p>`;
const state=read(),nb=readNotebook(),ex=readExams(),cat=catalog();
const areaKeys=['prirodni','deljivost','skupovi','razlomci','geometrija'];
const testIds=['inicijalni-test','zavrsni-test','test-skupovi','test-razlomci','test-geometrija'];
let totalLessons=0,doneLessons=0,totalNb=0,doneExams=0;
if(cat){
  areaKeys.forEach(k=>{
    const items=cat.areas[k]?.items||[];
    const tl=items.filter(x=>!x[3]);
    totalLessons+=tl.length;
    doneLessons+=tl.filter(x=>state.completed[x[0]]).length;
    items.filter(x=>x[3]!=='test').forEach(x=>{totalNb+=nbCountFor(x[0],nb)});
  });
}
testIds.forEach(tid=>{if(examSummaryFor(tid,ex).complete)doneExams++});
let strip=hero.querySelector('.home-stats-strip');
if(!strip){strip=document.createElement('div');strip.className='home-stats-strip';card.insertAdjacentElement('afterend',strip)}
strip.innerHTML=`${(doneLessons||totalNb||doneExams)?`<span>📘 <b>${doneLessons}/${totalLessons}</b> ${text('lekcija','лекција')}</span><span>📓 <b>${totalNb}</b> ${text('u svesci','у свесци')}</span><span>📝 <b>${doneExams}/5</b> ${text('pismenih','писмених')}</span>`:''}<a class="home-report-link" href="/izvestaj.html">📊 ${text('Moj izveštaj napretka','Мој извештај напретка')} →</a>`;
document.querySelectorAll('.area-card').forEach(ac=>{
  const href=ac.getAttribute('href')||'';
  let meta=ac.querySelector('.area-card-meta');
  const pills=[];
  if(href.includes('inicijalni-test')){
    const es=examSummaryFor('inicijalni-test',ex);
    if(es.complete)pills.push(`<i class="card-pill exam g${es.grade}">📝 ${es.earned}/100 · ${text('Ocena','Оцена')} ${es.grade}</i>`);
    else if(es.graded>0)pills.push(`<i class="card-pill exam in-progress">📝 ${es.graded}/6</i>`);
    if(state.tests['inicijalni-test'])pills.push(`<i class="card-pill quiz">✓ ${text('Kviz','Квиз')}: ${state.tests['inicijalni-test'].bestPercent}%</i>`);
  }else if(cat){
    const m=href.match(/oblast=([a-z]+)/);
    const key=m&&m[1];
    const areaObj=key&&cat.areas[key];
    if(areaObj){
      const tl=trueLessons(areaObj);
      const d=tl.filter(x=>state.completed[x[0]]).length;
      const nSum=areaObj.items.filter(x=>x[3]!=='test').reduce((a,x)=>a+nbCountFor(x[0],nb),0);
      if(d>0)pills.push(`<i class="card-pill done">✓ ${d}/${tl.length} ${text('lekcija','лекција')}</i>`);
      if(nSum>0)pills.push(`<i class="card-pill nb">📓 ${nSum} ${text('u svesci','у свесци')}</i>`);
      const areaTest=areaObj.items.find(x=>x[3]==='test');
      if(areaTest){const es=examSummaryFor(areaTest[0],ex);if(es.complete)pills.push(`<i class="card-pill exam g${es.grade}">📝 ${es.earned}/100 · ${text('Ocena','Оцена')} ${es.grade}</i>`)}
    }
  }
  const box=ac.querySelector('div');
  if(pills.length&&box){
    if(!meta){meta=document.createElement('div');meta.className='area-card-meta';box.appendChild(meta)}
    meta.innerHTML=pills.join('');
  }else if(meta){meta.remove()}
})}
function enhanceArea(area,data){const state=read(),nb=readNotebook(),ex=readExams(),lessons=trueLessons(data),done=lessons.filter(x=>state.completed[x[0]]).length,total=lessons.length,percent=total?Math.round(done/total*100):0,target=document.querySelector('[data-progress-area]');
if(target){
  if(total){
    const nbItems=data.items.filter(x=>x[3]!=='test');
    const nbDone=nbItems.reduce((a,x)=>a+nbCountFor(x[0],nb),0);
    const nbTotal=nbItems.length*6;
    target.innerHTML=`<section class="area-progress" aria-label="${text('Napredak oblasti','Напредак области')}"><div><span>${text('Tvoj napredak','Твој напредак')}</span><strong>${percent}%</strong></div><p>${done} ${text('od','од')} ${total} ${text('lekcija završeno','лекција завршено')} · 📓 ${nbDone}/${nbTotal} ${text('zadataka u svesci','задатака у свесци')}</p><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><i style="width:${percent}%"></i></div><button class="reset-progress" type="button">${text('Resetuj napredak','Ресетуј напредак')}</button></section>`;
  }else if(area==='testovi'){
    const tests=data.items.filter(x=>x[3]==='test');
    const summaries=tests.map(x=>examSummaryFor(x[0],ex));
    const gradedExams=summaries.filter(s=>s.complete);
    const pct=tests.length?Math.round(gradedExams.length/tests.length*100):0;
    const avg=gradedExams.length?(gradedExams.reduce((a,s)=>a+s.grade,0)/gradedExams.length).toFixed(2).replace('.',','):null;
    const hasAny=gradedExams.length||summaries.some(s=>s.graded>0)||tests.some(x=>state.tests[x[0]]);
    target.innerHTML=hasAny?`<section class="area-progress" aria-label="${text('Napredak na testovima','Напредак на тестовима')}"><div><span>${text('Pismeni testovi (100 poena)','Писмени тестови (100 поена)')}</span><strong>${gradedExams.length}/${tests.length}</strong></div><p>${gradedExams.length} ${text('od','од')} ${tests.length} ${text('pismenih ocenjeno','писмених оцењено')}${avg?` · ${text('Prosečna ocena','Просечна оцена')}: <b>${avg}</b>`:''}</p><div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div><button class="reset-progress" type="button">${text('Resetuj napredak','Ресетуј напредак')}</button></section>`:'';
  }else{target.innerHTML=''}
}
document.querySelectorAll('.lesson-card[data-lesson-id]').forEach(card=>{
  const id=card.dataset.lessonId,item=data.items.find(x=>x[0]===id),isTest=item&&item[3]==='test',complete=item&&!item[3]&&Boolean(state.completed[id]),badge=card.querySelector('.completion-badge');
  card.classList.toggle('completed',complete);
  if(badge){badge.hidden=!complete;badge.textContent=complete?text('✓ Završeno','✓ Завршено'):''}
  let row=card.querySelector('.card-progress-row');
  const pills=[];
  if(isTest){
    const es=examSummaryFor(id,ex);
    if(es.complete){
      const gSuffix=es.groupTag==='A+B'?` (${text('A i B','А и Б')})`:es.groupTag==='B'?` (${text('Gr. B','Гр. Б')})`:'';
      pills.push(`<i class="card-pill exam g${es.grade}">📝 ${text('Pismeni','Писмени')}${gSuffix}: ${es.earned}/100 · ${text('Ocena','Оцена')} ${es.grade}</i>`);
    }else if(es.graded>0){
      const gSuffix=es.groupTag==='B'?` (${text('Gr. B','Гр. Б')})`:'';
      pills.push(`<i class="card-pill exam in-progress">📝 ${text('Pismeni u toku','Писмени у току')}${gSuffix}: ${es.graded}/6</i>`);
    }
    if(state.tests[id]){
      pills.push(`<i class="card-pill quiz">✓ ${text('Kviz','Квиз')}: ${state.tests[id].bestPercent}%</i>`);
    }
  }else if(item){
    const nbCnt=nbCountFor(id,nb);
    if(nbCnt>0){
      pills.push(`<i class="card-pill nb ${nbCnt===6?'full':''}">📓 ${nbCnt}/6 ${text('u svesci','у свесци')}${nbCnt===6?' ✓':''}</i>`);
    }
  }
  const box=card.querySelector('div');
  if(pills.length&&box){
    if(!row){row=document.createElement('div');row.className='card-progress-row';box.appendChild(row)}
    row.innerHTML=pills.join('');
  }else if(row){row.remove()}
});
target?.querySelector('.reset-progress')?.addEventListener('click',resetProgress)}
function resetProgress(){if(!confirm(text('Da li želiš da obrišeš sav sačuvani napredak na MatematikON sajtu?','Да ли желиш да обришеш сав сачувани напредак на MatematikON сајту?')))return;try{localStorage.removeItem(STORAGE_KEY);localStorage.removeItem('matematikon-notebook-v1');localStorage.removeItem('matematikon-exams-v1')}catch(e){}attemptWrong={};if(document.body.dataset.page==='area')window.renderRouteText?.(script());else if(document.body.dataset.page==='home')enhanceHome();else{refreshLesson();window.MatematikONLessonStudio?.render()}}
function feedback(percent){if(percent>=90)return text('Sjajno! Odlično vladaš ovom oblašću.','Сјајно! Одлично владаш овом облашћу.');if(percent>=70)return text('Vrlo dobar rezultat! Još kratko ponavljanje sitnica i biće za čistu peticu.','Врло добар резултат! Још кратко понављање ситница и биће за чисту петицу.');if(percent>=50)return text('Na dobrom si putu! Pogledaj preporučene lekcije ispod da učvrstiš znanje.','На добром си путу! Погледај препоручене лекције испод да учврстиш знање.');return text('Svaki korak se računa — prođi jednu po jednu preporučenu lekciju ispod, pa probaj ponovo.','Сваки корак се рачуна — прођи једну по једну препоручену лекцију испод, па пробај поново.')}
function rankedRecommendations(){return Object.entries(attemptWrong).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0])}
function saveTest(id,score,total,recommendations){const data=read(),percent=Math.round(score/total*100),old=data.tests[id],isBest=!old||percent>old.bestPercent;if(isBest)data.tests[id]={bestScore:score,total,bestPercent:percent,recommendations,updatedAt:new Date().toISOString()};write(data);return{percent,best:data.tests[id]}}
function renderBestNote(){if(!boundEntry||boundEntry.item[3]!=='test')return;const saved=read().tests[boundEntry.item[0]],quiz=document.querySelector('#'+CSS.escape(boundEntry.item[0]));if(!quiz)return;let note=quiz.querySelector('.best-score-note');if(!saved){note?.remove();return}if(!note){note=document.createElement('p');note.className='best-score-note';const card=quiz.querySelector('[id^="question-card"]');(card||quiz.firstElementChild)?.before(note)}note.textContent=text('Najbolji rezultat: ','Најбољи резултат: ')+saved.bestPercent+'%'}
function renderResult(result,score,total,recommendations){if(!result||!boundEntry)return;lastResult={result,score,total,recommendations};const saved=saveTest(boundEntry.item[0],score,total,recommendations),percent=saved.percent,best=saved.best;let summary=result.querySelector('.learning-result-summary');if(!summary){summary=document.createElement('div');summary.className='learning-result-summary';const restart=result.querySelector('[id^="restart"]');restart?result.insertBefore(summary,restart):result.appendChild(summary)}const links=recommendations.length?`<div class="repeat-recommendations"><strong>${text('Preporučujemo da ponoviš:','Препоручујемо да поновиш:')}</strong><ul>${recommendations.map(id=>`<li><a href="${lessonUrl(id)}">${titleFor(id)}</a></li>`).join('')}</ul></div>`:'';summary.innerHTML=`<div class="result-metrics"><p><span>${text('Rezultat','Резултат')}</span><b>${score}/${total}</b></p><p><span>${text('Uspešnost','Успешност')}</span><b>${percent}%</b></p></div><p class="result-advice">${feedback(percent)}</p><p class="best-result">${text('Najbolji rezultat','Најбољи резултат')}: <strong>${best.bestPercent}%</strong></p>${links}`;renderBestNote()}
function finish(detail,result){if(!boundEntry)return;const type=boundEntry.item[3];if(!type)markComplete(boundEntry.item[0]);if(type==='test'){const state=window.getMatematikONQuizState?.(detail.quizNumber),score=Number(detail.score??state?.score),total=Number(detail.total??state?.items.length);if(Number.isFinite(score)&&Number.isFinite(total)&&total>0)renderResult(result||document.querySelector('#result'+detail.quizNumber),score,total,rankedRecommendations())}}
function resultObserver(){const quizId=boundEntry?.item[1],scope=quizId?document.querySelector('#'+CSS.escape(quizId)):document.querySelector('#'+CSS.escape(boundEntry.item[0])),result=scope?.querySelector('[id^="result"]');if(!result)return;const handle=()=>{if(result.hidden)return;const n=Number(result.id.replace('result',''))||null,state=n?window.getMatematikONQuizState?.(n):null,match=result.textContent.match(/(\d+)\s*\/\s*(\d+)/);finish({quizNumber:n,score:state?.score??(match?Number(match[1]):NaN),total:state?.items.length??(match?Number(match[2]):NaN)},result)};new MutationObserver(handle).observe(result,{attributes:true,attributeFilter:['hidden']});handle()}
function refreshLesson(){if(!boundEntry)return;document.querySelectorAll('.lesson-complete-note').forEach(el=>el.remove());if(boundEntry.area&&!boundEntry.item[3]&&read().completed[boundEntry.item[0]]){const note=document.createElement('p');note.className='lesson-complete-note';note.textContent=text('✓ Lekcija je završena','✓ Лекција је завршена');document.querySelector('.lesson-nav')?.after(note)}renderBestNote();if(lastResult&&lastResult.result.isConnected)renderResult(lastResult.result,lastResult.score,lastResult.total,lastResult.recommendations)}
function bindLessonPage(entry){boundEntry=entry;attemptWrong={};lastResult=null;remember(entry);if(!bound){window.addEventListener('matematikon:quiz-answer',event=>{const detail=event.detail||{},topic=testTopics[detail.quizNumber]?.[detail.questionIndex];if(topic&&!detail.correct)attemptWrong[topic]=(attemptWrong[topic]||0)+1});window.addEventListener('matematikon:quiz-complete',event=>finish(event.detail||{},document.querySelector('#result'+event.detail.quizNumber)));bound=true}const scope=entry.item[1]?document.querySelector('#'+CSS.escape(entry.item[1])):document.querySelector('#'+CSS.escape(entry.item[0])),restart=scope?.querySelector('[id^="restart"]');restart?.addEventListener('click',()=>{attemptWrong={};lastResult=null;document.querySelector('.learning-result-summary')?.remove();renderBestNote()});resultObserver();refreshLesson()}
window.MatematikONProgress={STORAGE_KEY,NOTEBOOK_KEY,EXAM_KEY,read,write,readNotebook,readExams,nbCountFor,examSummaryFor,markComplete,enhanceHome,enhanceArea,bindLessonPage,refreshLesson,resetProgress,nextDestination,testTopics};
})();
