/* Fit the whole opening message (Ganesha to "Scroll down to reveal them") into the
   first screen on every phone, tablet and desktop, in both languages. */
(function(){
  'use strict';
  var hero=document.getElementById('hero');
  var wrap=hero&&hero.querySelector('.wrap');
  if(!hero||!wrap)return;
  var frame=0;
  function fit(){
    frame=0;
    hero.classList.remove('is-fitted');
    hero.style.paddingTop=hero.style.paddingBottom='';
    wrap.style.zoom='';
    var vh=hero.ownerDocument.documentElement.clientHeight||window.innerHeight;
    var natural=wrap.offsetHeight;
    var cs=getComputedStyle(hero);
    var needed=natural+parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
    if(needed<=vh)return;                       /* already fits as designed */
    var pad=Math.max(14,Math.min(40,vh*.04));   /* slim margins, then scale the rest */
    hero.classList.add('is-fitted');
    hero.style.paddingTop=hero.style.paddingBottom=pad+'px';
    var z=Math.min(1,(vh-pad*2)/natural);
    if(z<1)wrap.style.zoom=String(Math.max(.3,Math.floor(z*1000)/1000));
  }
  function queue(){if(!frame)frame=requestAnimationFrame(fit);}
  fit();
  window.addEventListener('resize',queue,{passive:true});
  window.addEventListener('orientationchange',queue,{passive:true});
  window.addEventListener('load',queue);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(queue);
  if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener('loadingdone',queue);
  /* language switch changes the wording, so measure again */
  if('MutationObserver' in window){
    new MutationObserver(queue).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    new MutationObserver(queue).observe(document.body,{attributes:true,attributeFilter:['class']});
  }
})();
