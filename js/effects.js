(function(){
  var d=document,h=d.documentElement;
  /* 글꼴 준비 전에는 본문을 보이지 않게 두어(공간은 그대로) 글꼴 교체로 인한 줄바꿈·높이 변화(CLS)를 막는다. 2.5초 안전장치. */
  var waiting=false;
  var pre=[];
  /* 로드 등장: 글꼴 대기 해제 직후 첫 화면 요소를 opacity·transform만으로 한 번 나타냄(0·120·240ms 3단) */
  function go(){
    if(!pre.length)return;
    var list=pre;pre=[];
    (window.requestAnimationFrame||function(f){setTimeout(f,16);})(function(){
      (window.requestAnimationFrame||function(f){setTimeout(f,16);})(function(){list.forEach(function(el){el.classList.add('fx-go');});});
    });
  }
  function release(){if(waiting){waiting=false;h.classList.remove('fx-wait');go();}}
  /* 안전장치: 3초 뒤 남은 로드 등장 대기 요소를 모두 즉시 보이게 */
  setTimeout(function(){var l=d.querySelectorAll('.fx-pre:not(.fx-go)');for(var i=0;i<l.length;i++){l[i].classList.remove('fx-pre');}pre=[];},3000);
  if(d.fonts&&d.fonts.load){waiting=true;h.classList.add('fx-wait');setTimeout(release,2500);}
  function fonts(){
    if(!waiting)return;
    var txt=(d.body&&d.body.textContent||'').replace(/\s+/g,' ');
    /* 45: fonts.css is non-render-blocking. Wait for its activation, but keep the existing 2.5s visible-content safety timer. */
    var link=d.querySelector('link[as="style"][href$="fonts.css"]');
    var cssReady=(!link||link.sheet)?Promise.resolve():new Promise(function(resolve){link.addEventListener('load',resolve,{once:true});link.addEventListener('error',resolve,{once:true});});
    cssReady.then(function(){return Promise.all(['400','700','800'].map(function(w){return d.fonts.load(w+' 16px "Nanum Gothic"',txt);}));})
      .then(function(){return d.fonts.ready;}).then(release,release);
  }
  /* 스크롤 등장 효과 (모션 줄이기 설정이면 사용 안 함) */
  function reveal(){
    if(!('IntersectionObserver' in window)||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))return;
    var sel='main > section, main > figure, main > div:not(.pv-wrap), .pv-wrap > h1, .pv-wrap > .pv-lead, .pv-wrap > section';
    var els=d.querySelectorAll(sel),vh=window.innerHeight,list=[],n=0;
    for(var i=0;i<els.length;i++){
      if(els[i].getBoundingClientRect().top<vh){els[i].classList.add('fx-pre');els[i].style.setProperty('--fx-delay',(Math.min(n,2)*120)+'ms');n++;pre.push(els[i]);continue;}
      els[i].classList.add('fx-hide');list.push(els[i]);}
    if(!waiting)go();
    if(!list.length)return;
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:0});
    list.forEach(function(el){io.observe(el);});
  }
  function init(){fonts();reveal();}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
