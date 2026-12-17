(function(){
  var d=document,h=d.documentElement;
  /* 글꼴 준비 전에는 본문을 보이지 않게 두어(공간은 그대로) 글꼴 교체로 인한 줄바꿈·높이 변화(CLS)를 막는다. 2.5초 안전장치. */
  var waiting=false;
  function release(){if(waiting){waiting=false;h.classList.remove('fx-wait');}}
  if(d.fonts&&d.fonts.load){waiting=true;h.classList.add('fx-wait');setTimeout(release,2500);}
  function fonts(){
    if(!waiting)return;
    var txt=(d.body&&d.body.textContent||'').replace(/\s+/g,' ');
    Promise.all(['400','700','800'].map(function(w){return d.fonts.load(w+' 16px "Nanum Gothic"',txt);}))
      .then(function(){return d.fonts.ready;}).then(release,release);
  }
  /* 스크롤 등장 효과 (모션 줄이기 설정이면 사용 안 함) */
  function reveal(){
    if(!('IntersectionObserver' in window)||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches))return;
    var sel='main > section, main > figure, main > div:not(.pv-wrap), .pv-wrap > section';
    var els=d.querySelectorAll(sel),vh=window.innerHeight,list=[];
    for(var i=0;i<els.length;i++){if(els[i].getBoundingClientRect().top<vh)continue;els[i].classList.add('fx-hide');list.push(els[i]);}
    if(!list.length)return;
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('fx-in');io.unobserve(e.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:0});
    list.forEach(function(el){io.observe(el);});
  }
  function init(){fonts();reveal();}
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init);else init();
})();
