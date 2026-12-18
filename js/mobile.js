/* Mobile navigation only. Contact uses a native FormSubmit POST; no JavaScript interception. */
(function(){
 'use strict';
 var html=document.documentElement,header=document.querySelector('header'),nav=document.getElementById('site-menu'),toggle=document.querySelector('.mobile-menu-toggle');
 if(header&&nav&&toggle){
  html.classList.add('js-mobile');
  var small=window.matchMedia('(max-width:767px)');
  function setMenu(open,returnFocus){
   var active=small.matches&&open;
   html.classList.toggle('menu-open',active);
   toggle.setAttribute('aria-expanded',String(active));
   nav.inert=small.matches&&!active;
   if(returnFocus&&small.matches)toggle.focus();
  }
  [].forEach.call(nav.querySelectorAll('a'),function(a){
   if(new URL(a.href,location.href).pathname===location.pathname)a.setAttribute('aria-current','page');
   a.addEventListener('click',function(){setMenu(false,false)});
  });
  toggle.addEventListener('click',function(){setMenu(toggle.getAttribute('aria-expanded')!=='true',false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&html.classList.contains('menu-open')){e.preventDefault();setMenu(false,true)}});
  document.addEventListener('click',function(e){if(html.classList.contains('menu-open')&&!header.contains(e.target))setMenu(false,false)});
  if(small.addEventListener)small.addEventListener('change',function(){setMenu(false,false)});else small.addListener(function(){setMenu(false,false)});
  setMenu(false,false);
 }
})();
