(function(){
const copy={
latn:{home:'Početna',natural:'Prirodni brojevi',divisibility:'Deljivost',sets:'Skupovi',fractions:'Razlomci',geometry:'Geometrija',tests:'Testovi',formulas:'Formule',footer:'Znanje raste svakim rešenim zadatkom.',eyebrow:'MATEMATIKA ZA 5. RAZRED',title:'Izaberi oblast.<br><em>Uči korak po korak.</em>',lead:'Svaka oblast ima svoj pregled, jasne lekcije, rešene primere i interaktivne zadatke.',start:'Započni inicijalni test <span>→</span>',curriculum:'GRADIVO',choose:'Izaberi oblast',chooseText:'Prvo otvori oblast, a zatim izaberi lekciju koju želiš da učiš.',initial:'Inicijalni test',initialText:'Provera najvažnijeg znanja iz četvrtog razreda.',naturalText:'Deljenje sa ostatkom, jednačine i pridruživanje.',divisibilityText:'Pravila deljivosti, prosti brojevi, NZD i NZS.',setsText:'Elementi, podskupovi, operacije i primena.',fractionsText:'Razlomci, decimalni brojevi i računske operacije.',geometryText:'Prave, uglovi, kružnice, simetrija i konstrukcije.',formulasTitle:'Podsetnik svih formula 5. razreda',formulasText:'Sve ključne formule, pravila i najčešće zamke iz 54 lekcije na jednoj stranici — sa filterom i A4 štampom (PDF).',formulasCta:'Otvori podsetnik →',olympTitle:'Takmičarski kutak (5. razred)',olympText:'15 autorskih zadataka ranga Opštinskog i Okružnog takmičenja sa po 2 nagoveštaja, kompletnim dokazima i A4 štampom.',olympCta:'Otvori takmičarski kutak →'},
cyrl:{home:'Почетна',natural:'Природни бројеви',divisibility:'Дељивост',sets:'Скупови',fractions:'Разломци',geometry:'Геометрија',tests:'Тестови',formulas:'Формуле',footer:'Знање расте сваким решеним задатком.',eyebrow:'МАТЕМАТИКА ЗА 5. РАЗРЕД',title:'Изабери област.<br><em>Учи корак по корак.</em>',lead:'Свака област има свој преглед, јасне лекције, решене примере и интерактивне задатке.',start:'Започни иницијални тест <span>→</span>',curriculum:'ГРАДИВО',choose:'Изабери област',chooseText:'Прво отвори област, а затим изабери лекцију коју желиш да учиш.',initial:'Иницијални тест',initialText:'Провера најважнијег знања из четвртог разреда.',naturalText:'Дељење са остатком, једначине и придруживање.',divisibilityText:'Правила дељивости, прости бројеви, НЗД и НЗС.',setsText:'Елементи, подскупови, операције и примена.',fractionsText:'Разломци, децимални бројеви и рачунске операције.',geometryText:'Праве, углови, кружнице, симетрија и конструкције.',formulasTitle:'Подсетник свих формула 5. разреда',formulasText:'Све кључне формуле, правила и најчешће замке из 54 лекције на једној страници — са филтером и А4 штампом (PDF).',formulasCta:'Отвори подсетник →',olympTitle:'Такмичарски кутак (5. разред)',olympText:'15 ауторских задатака ранга Општинског и Окружног такмичења са по 2 наговештаја, комплетним доказима и А4 штампом.',olympCta:'Отвори такмичарски кутак →'}};
const siteMenu=document.querySelector('.site-menu');
if(siteMenu&&!siteMenu.querySelector('[data-shell="tests"]'))siteMenu.insertAdjacentHTML('beforeend','<a href="/oblast.html?oblast=testovi" data-shell="tests">Тестови</a>');
if(siteMenu&&!siteMenu.querySelector('[data-shell="formulas"]'))siteMenu.insertAdjacentHTML('beforeend','<a href="/podsetnik.html" data-shell="formulas">Формуле</a>');
let script='cyrl';
try{script=localStorage.getItem('matematikon-script')==='latn'?'latn':'cyrl'}catch(e){}
const THEME_KEY='matematikon-theme';
let theme=null;
try{theme=localStorage.getItem(THEME_KEY)}catch(e){}
if(theme!=='dark'&&theme!=='light')theme=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';

const switchEl=document.querySelector('.site-script-switch');
let themeBtn=document.querySelector('.theme-toggle');
if(switchEl&&!themeBtn){
  const wrap=document.createElement('div');
  wrap.className='site-controls';
  switchEl.parentNode.insertBefore(wrap,switchEl);
  themeBtn=document.createElement('button');
  themeBtn.type='button';
  themeBtn.className='theme-toggle';
  wrap.appendChild(themeBtn);
  wrap.appendChild(switchEl);
}

function applyTheme(){
  document.documentElement.setAttribute('data-theme',theme);
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',theme==='dark'?'#0f1221':'#5528c9');
  if(themeBtn){
    const toDark=theme!=='dark';
    themeBtn.textContent=toDark?'🌙':'☀️';
    const lbl=script==='latn'?(toDark?'Prebaci na tamnu temu':'Prebaci na svetlu temu'):(toDark?'Пребаци на тамну тему':'Пребаци на светлу тему');
    themeBtn.setAttribute('aria-label',lbl);
    themeBtn.setAttribute('title',lbl);
    themeBtn.setAttribute('aria-pressed',String(theme==='dark'));
  }
}

if(themeBtn){
  themeBtn.addEventListener('click',()=>{
    theme=theme==='dark'?'light':'dark';
    try{localStorage.setItem(THEME_KEY,theme)}catch(e){}
    applyTheme();
  });
}

function render(){
  document.documentElement.lang=script==='latn'?'sr-Latn':'sr-Cyrl';
  document.querySelectorAll('[data-shell]').forEach(el=>{const value=copy[script][el.dataset.shell];if(value)el.innerHTML=value});
  document.querySelectorAll('[data-home]').forEach(el=>{const value=copy[script][el.dataset.home];if(value)el.innerHTML=value});
  document.querySelectorAll('[data-site-script]').forEach(b=>b.classList.toggle('active',b.dataset.siteScript===script));
  const toggle=document.querySelector('.menu-toggle');
  if(toggle){
    const isOpen=toggle.getAttribute('aria-expanded')==='true';
    toggle.setAttribute('aria-label',script==='latn'?(isOpen?'Zatvori meni':'Otvori meni'):(isOpen?'Затвори мени':'Отвори мени'));
  }
  document.querySelectorAll('[data-skip]').forEach(el=>{el.textContent=script==='latn'?'Preskoči na sadržaj':'Прескочи на садржај'});
  document.querySelectorAll('.term-latn,.sept-latn').forEach(el=>el.setAttribute('aria-hidden',String(script!=='latn')));
  document.querySelectorAll('.term-cyrl,.sept-cyrl').forEach(el=>el.setAttribute('aria-hidden',String(script==='latn')));
  if(siteMenu)siteMenu.setAttribute('aria-label',script==='latn'?'Glavna navigacija':'Главна навигација');
  if(switchEl)switchEl.setAttribute('aria-label',script==='latn'?'Izbor pisma':'Избор писма');
  applyTheme();
  if(window.renderRouteText)window.renderRouteText(script);
  if(window.renderSiteSearch)window.renderSiteSearch(script);
  if(window.setMatematikonScript)window.setMatematikonScript(script);
}

document.querySelectorAll('[data-site-script]').forEach(b=>b.addEventListener('click',()=>{script=b.dataset.siteScript;try{localStorage.setItem('matematikon-script',script)}catch(e){}render()}));
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('.site-menu');
if(toggle&&menu){
  toggle.addEventListener('click',()=>{
    const open=toggle.getAttribute('aria-expanded')==='true';
    const next=!open;
    toggle.setAttribute('aria-expanded',String(next));
    toggle.setAttribute('aria-label',script==='latn'?(next?'Zatvori meni':'Otvori meni'):(next?'Затвори мени':'Отвори мени'));
    menu.classList.toggle('open',next);
  });
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label',script==='latn'?'Otvori meni':'Отвори мени');
  }));
}
window.getSiteScript=()=>script;
window.getSiteTheme=()=>theme;
window.renderSiteShell=render;
render();
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')){
  window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').catch(()=>{})});
}
})();
