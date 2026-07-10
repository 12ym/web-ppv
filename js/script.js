/* PROGRESS */
const SCROLLCUE_DATA = {"v":"5.9.0","fr":30,"ip":0,"op":90,"w":26,"h":64,"nm":"ScrollCue","ddd":0,"assets":[],"layers":[{"ddd":0,"ind":1,"ty":4,"nm":"line","sr":1,"ao":0,"ks":{"o":{"a":0,"k":35},"r":{"a":0,"k":0},"p":{"a":0,"k":[13,32,0]},"a":{"a":0,"k":[0,0,0]},"s":{"a":0,"k":[100,100,100]}},"shapes":[{"ty":"rc","p":{"a":0,"k":[0,0]},"s":{"a":0,"k":[1,56]},"r":{"a":0,"k":0.5},"nm":"line-rect"},{"ty":"st","c":{"a":0,"k":[0.71,0.553,0.275,1]},"o":{"a":0,"k":100},"w":{"a":0,"k":1},"lc":2,"lj":2,"nm":"line-stroke"}],"ip":0,"op":90,"st":0,"bm":0},{"ddd":0,"ind":2,"ty":4,"nm":"dot","sr":1,"ao":0,"ks":{"o":{"a":1,"k":[{"t":0,"s":[0]},{"t":12,"s":[100]},{"t":55,"s":[100]},{"t":75,"s":[0]},{"t":90,"s":[0]}]},"r":{"a":0,"k":0},"p":{"a":1,"k":[{"t":0,"s":[13,7,0]},{"t":90,"s":[13,60,0]}]},"a":{"a":0,"k":[0,0,0]},"s":{"a":0,"k":[100,100,100]}},"shapes":[{"ty":"el","p":{"a":0,"k":[0,0]},"s":{"a":0,"k":[6,6]},"nm":"dot-shape"},{"ty":"fl","c":{"a":0,"k":[0.71,0.553,0.275,1]},"o":{"a":0,"k":100},"nm":"dot-fill"}],"ip":0,"op":90,"st":0,"bm":0}]};
(function initScrollCue(){
  const mount = document.getElementById('scrollCueMount');
  if(!mount) return;
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function tryLoad(retries){
    if(window.lottie && typeof lottie.loadAnimation==='function'){
      lottie.loadAnimation({container:mount,renderer:'svg',loop:true,autoplay:true,animationData:SCROLLCUE_DATA});
    }else if(retries>0){
      setTimeout(()=>tryLoad(retries-1),150); /* library dimuat via defer, tunggu siap dulu */
    }
  }
  tryLoad(20);
})();
const pf=document.getElementById('prog-f');
window.addEventListener('scroll',()=>{
  const h=document.body.scrollHeight-window.innerHeight;
  pf.style.width=(h>0?Math.min(100,window.scrollY/h*100):0)+'%';
},{passive:true});

/* LOADER — tidak lagi bergantung penuh pada window.load, supaya foto eksternal yang lambat/gagal tidak membuat layar loading nyangkut */
function hideLoader(){
  const l=document.getElementById('loader');
  if(!l||l.dataset.hidden)return;
  l.dataset.hidden='1';
  l.style.opacity='0';
  setTimeout(()=>{l.style.display='none'},800);
}
document.addEventListener('DOMContentLoaded',()=>{setTimeout(hideLoader,1600)});
window.addEventListener('load',()=>{setTimeout(hideLoader,200)});
setTimeout(hideLoader,4000); /* jaring pengaman keras — apapun yang terjadi, loading tidak pernah nyangkut lebih dari 4 detik */

/* NAV */
const nav=document.getElementById('nav');
let menuOpen=false;
function updateNav(){
  const y=window.scrollY;
  nav.classList.toggle('sc',y>70);
  document.getElementById('fi').classList.toggle('show',y>window.innerHeight*.55);
}
window.addEventListener('scroll',updateNav,{passive:true});
updateNav();

/* MENU */
const fmenu=document.getElementById('fmenu');
const bgr=document.getElementById('bgr');
const mLbl=document.getElementById('mLbl');
const mBtn=document.getElementById('mBtn');
mBtn.addEventListener('click',()=>menuOpen?closeFM():openFM());
function openFM(){
  menuOpen=true;fmenu.classList.add('open');bgr.classList.add('open');
  mLbl.textContent='Close';nav.classList.add('menu-open');
  mBtn.setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
}
function closeFM(){
  menuOpen=false;fmenu.classList.remove('open');bgr.classList.remove('open');
  mLbl.textContent='Menu';nav.classList.remove('menu-open');
  mBtn.setAttribute('aria-expanded','false');
  document.body.style.overflow='';updateNav();
}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menuOpen)closeFM()});

/* ══ SLIDESHOW — AUTOPLAY ══ */
const slides=document.querySelectorAll('.slide');
const sdots=document.querySelectorAll('.sdot');
const TOTAL_SLIDES=slides.length;
const SLIDE_DURATION=6000; /* 6 seconds per slide */
const caps=[
  ["Coastal Luxury · Sekotong Bay","West Lombok, Indonesia"],
  ["Golden Hour · Hillside Estate","Sunset View — West Lombok"],
  ["Moonrise · Founders Estate","Sekotong Coastal Corridor"],
  ["Tropical Paradise · Lush Coastline","Patria Paradise Villa"],
  ["Starlit Coast · Ocean Panorama","Sekotong · Lombok"]
];
let cs=0, autoTimer=null, progTimer=null, isPaused=false, progStart=0;
const spFill=document.getElementById('spFill');

function renderSlide(n){
  slides[cs].classList.remove('active');
  sdots[cs].classList.remove('on');
  cs=n;
  slides[cs].classList.add('active');
  sdots[cs].classList.add('on');
  document.getElementById('sctr').textContent=String(cs+1).padStart(2,'0')+' / 0'+TOTAL_SLIDES;
  document.getElementById('badgeN').textContent=String(cs+1).padStart(2,'0');
  document.getElementById('capTitle').textContent=caps[cs][0];
  document.getElementById('capSub').textContent=caps[cs][1];
}
function goSlide(n){
  renderSlide(n);
  restartAutoplay();
}
function moveSlide(d){
  goSlide((cs+d+TOTAL_SLIDES)%TOTAL_SLIDES);
}
function startProgressBar(){
  spFill.style.transition='none';
  spFill.style.width='0%';
  requestAnimationFrame(()=>{
    spFill.style.transition='width '+SLIDE_DURATION+'ms linear';
    spFill.style.width='100%';
  });
}
function startAutoplay(){
  if(isPaused)return;
  startProgressBar();
  autoTimer=setTimeout(()=>{
    renderSlide((cs+1)%TOTAL_SLIDES);
    startAutoplay();
  },SLIDE_DURATION);
}
function restartAutoplay(){
  clearTimeout(autoTimer);
  if(!isPaused)startAutoplay();
  else{spFill.style.transition='none';spFill.style.width='0%';}
}
function togglePause(){
  isPaused=!isPaused;
  const btn=document.getElementById('pauseBtn');
  const icon=document.getElementById('pauseIcon');
  const lbl=document.getElementById('pauseLbl');
  if(isPaused){
    clearTimeout(autoTimer);
    spFill.style.transition='none';
    const computed=getComputedStyle(spFill).width;
    spFill.style.width=computed;
    icon.textContent='▶';
    lbl.textContent='Play';
    btn.setAttribute('aria-label','Resume slideshow');
  }else{
    icon.textContent='❚❚';
    lbl.textContent='Pause';
    btn.setAttribute('aria-label','Pause slideshow');
    startAutoplay();
  }
}
/* pause when tab not visible (saves resources) */
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){clearTimeout(autoTimer);}
  else if(!isPaused){startAutoplay();}
});
startAutoplay();

/* ══ TABS ══ */
const tabPanels=document.querySelectorAll('.panel');
const tabBtns=document.querySelectorAll('.tab-btn');
function switchTab(id){
  tabPanels.forEach(p=>p.classList.remove('on'));
  tabBtns.forEach(b=>{b.classList.remove('on');b.setAttribute('aria-selected','false')});
  const panel=document.getElementById(id);
  if(panel)panel.classList.add('on');
  const idx=['overview','villas','facilities','gallery','location'].indexOf(id);
  if(idx>=0){tabBtns[idx].classList.add('on');tabBtns[idx].setAttribute('aria-selected','true')}
  setTimeout(triggerReveal,80);
}
function scrollToTabs(){
  window.scrollTo({top:document.getElementById('tabbar').offsetTop,behavior:'smooth'});
}
function gotoContact(e){
  if(e)e.preventDefault();
  switchTab('overview');
  setTimeout(()=>{
    document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  },150);
}

/* VILLA SWITCH */
function switchVilla(id,btn){
  document.querySelectorAll('.vpanel').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.vsw').forEach(b=>b.classList.remove('on'));
  const el=document.getElementById(id);if(el)el.classList.add('on');
  if(btn)btn.classList.add('on');
}

/* GALLERY FILTER */
function filterGal(cat,btn){
  document.querySelectorAll('.gcat').forEach(b=>b.classList.remove('on'));btn.classList.add('on');
  document.querySelectorAll('.mi').forEach(m=>{
    m.style.display=(cat==='all'||m.dataset.cat===cat)?'':'none';
  });
}

/* REVEAL */
function triggerReveal(){
  const io=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}});
  },{threshold:.08,rootMargin:'0px 0px -24px 0px'});
  document.querySelectorAll('.r:not(.v)').forEach(r=>io.observe(r));
}
triggerReveal();

/* ══ PARALLAX ══ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if(!reduceMotion){
  /* Scroll-linked depth parallax on section visuals */
  const pxLayers = document.querySelectorAll('.story-vis-bg,.life-vis-bg,.well-vis-bg,.out-vis-bg,.villa-vis-bg');
  const pxActive = new Set();
  const pxIO = new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting) pxActive.add(e.target);
      else pxActive.delete(e.target);
    });
  },{rootMargin:'120px 0px 120px 0px'});
  pxLayers.forEach(el=>pxIO.observe(el));

  let pxTicking=false;
  function updateParallax(){
    pxTicking=false;
    pxActive.forEach(el=>{
      const r = el.parentElement.getBoundingClientRect();
      const mid = r.top + r.height/2;
      const dist = mid - window.innerHeight/2;
      const shift = Math.max(-36,Math.min(36, dist * -0.06));
      el.style.transform = 'translateY('+shift.toFixed(1)+'px)';
    });
  }
  window.addEventListener('scroll',()=>{
    if(!pxTicking){pxTicking=true;requestAnimationFrame(updateParallax)}
  },{passive:true});
  updateParallax();

  /* Hero cursor parallax (desktop only) — target: elemen .slide (foto), bukan lagi .slide-scene */
  if(fineHover){
    const heroEl = document.getElementById('hero');
    const heroScenes = document.querySelectorAll('#hero .slide');
    const heroContent = document.querySelector('.hero-content');
    let hpTicking=false, hpX=0, hpY=0;
    heroEl.addEventListener('mousemove', e=>{
      const r = heroEl.getBoundingClientRect();
      hpX = ((e.clientX - r.left)/r.width - 0.5)*2;
      hpY = ((e.clientY - r.top)/r.height - 0.5)*2;
      if(!hpTicking){
        hpTicking=true;
        requestAnimationFrame(()=>{
          heroScenes.forEach(s=>{s.style.transform='translate('+(hpX*10).toFixed(1)+'px,'+(hpY*8).toFixed(1)+'px)'});
          if(heroContent) heroContent.style.transform='translate('+(hpX*-4).toFixed(1)+'px,'+(hpY*-3).toFixed(1)+'px)';
          hpTicking=false;
        });
      }
    },{passive:true});
    heroEl.addEventListener('mouseleave',()=>{
      heroScenes.forEach(s=>{s.style.transform='translate(0,0)'});
      if(heroContent) heroContent.style.transform='translate(0,0)';
    });
  }
}

/* FORM */
function handleForm(){
  const v=document.getElementById('fname').value.trim();
  if(!v){document.getElementById('fname').focus();return}
  const btn=document.getElementById('fsub');
  btn.textContent='Submitting…';btn.style.background='#041930';btn.disabled=true;
  setTimeout(()=>{
    btn.textContent='Request received — our team will be in touch within 24 hours';
    btn.style.background='#041930';btn.style.letterSpacing='.1em';
  },1400);
}
