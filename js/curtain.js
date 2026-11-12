/* Tushar & Uma — one continuous curtain reveal and one rose-petal burst. */
(function () {
  'use strict';

  // A one-second RELEASE. The final petals finish falling, then are removed.
  const TIMING = { sealFade: 380, closedHold: 700, draw: 2500, release: 1000 };
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const body = document.body;
  const stage = document.getElementById('curtainOpening');
  const hero = document.getElementById('hero');
  const page = document.getElementById('page');
  const envelope = document.getElementById('envelope');
  const petals = document.getElementById('rosePetals');
  const panels = Array.from(stage.querySelectorAll('canvas'));
  const fabric = document.getElementById('curtainTexture');
  let begun = false, completed = false, progress = 0, raf = 0, safety = 0;
  let width = 0, height = 0, dpr = 1, revealed = false, options = {};
  let petalsPlayed = false, cleanupTimer = 0, resizeFrame = 0;

  // The inner edge gathers at 61% of the height, like a tied theatre drape.
  // Both halves are made from the supplied fabric; no image swap or crossfade.
  function bezier(a, b, c, d, t) {
    const u = 1 - t;
    return u*u*u*a + 3*u*u*t*b + 3*u*t*t*c + t*t*t*d;
  }
  function gatheredEdge(y) {
    const top = Math.min(width * .265, 395);
    const tie = Math.min(width * .040, 62);
    const hem = Math.min(width * .105, 165);
    return y <= .61
      ? bezier(top, top*.94, tie, tie, y/.61)
      : bezier(tie, tie*.88, hem*.90, hem, (y-.61)/.39);
  }
  function edge(y, p) {
    // Mid-height leads the opening by a fraction; the hem follows with weight.
    const eased = p + (1-p)*p*.34*Math.sin(y*Math.PI);
    return (width/2 + 1)*(1-eased) + gatheredEdge(y)*eased;
  }
  function shape(ctx, p) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(edge(0, p), 0);
    for (let r=1; r<=180; r++) ctx.lineTo(edge(r/180, p), height*r/180);
    ctx.lineTo(0, height);
    ctx.closePath();
  }
  function drawTie(ctx, p) {
    const alpha = Math.max(0, Math.min(1, (p-.78)/.22));
    if (!alpha) return;
    const x = edge(.61, p), y = height*.61;
    const scale = width < 600 ? .62 : 1;
    ctx.save();
    ctx.globalAlpha = alpha * .85;
    const gold = ctx.createLinearGradient(0, y, x+16, y+12);
    gold.addColorStop(0, '#806027'); gold.addColorStop(.45, '#e0c485'); gold.addColorStop(1, '#a17c36');
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.5*scale;
    ctx.beginPath(); ctx.moveTo(-3,y-4); ctx.quadraticCurveTo(x*.45,y+12*scale,x+2,y); ctx.stroke();
    ctx.lineWidth = 1.1*scale;
    ctx.beginPath(); ctx.moveTo(x-1,y+1); ctx.bezierCurveTo(x+16*scale,y+17*scale,x+3*scale,y+26*scale,x+8*scale,y+37*scale); ctx.stroke();
    ctx.fillStyle = '#c9a24b';
    ctx.beginPath(); ctx.ellipse(x+8*scale,y+38*scale,3*scale,4*scale,0,0,Math.PI*2); ctx.fill();
    for(let i=0;i<7;i++) {
      ctx.lineWidth=.7*scale;
      ctx.beginPath();ctx.moveTo(x+8*scale,y+41*scale);
      ctx.quadraticCurveTo(x+(5+i)*scale,y+50*scale,x+(1+i*2.2)*scale,y+61*scale);ctx.stroke();
    }
    ctx.restore();
  }
  function render(p) {
    progress = p;
    const ready = fabric.complete && fabric.naturalWidth > 0;
    panels.forEach(function(canvas, side) {
      // Use a CPU-backed fabric surface. It remains reliable beside the WebGL
      // seal on lower-end GPUs and when the curtain becomes part of the page.
      const ctx = canvas.getContext('2d', {willReadFrequently:true});
      if (!ctx) return;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.clearRect(0,0,canvas.width/dpr,height);
      ctx.save();
      shape(ctx,p);
      ctx.shadowColor='rgba(45,0,9,.28)'; ctx.shadowBlur=18; ctx.shadowOffsetX=6;
      ctx.fillStyle='#650c27';ctx.fill();ctx.shadowBlur=0;ctx.shadowOffsetX=0;
      ctx.clip();
      if (ready) {
        // Row slices warp the photograph with the drape, without a heavy 3D scene.
        const rows = Math.ceil(height/4);
        const sliceH = height/rows;
        const srcW = fabric.naturalWidth/2;
        for(let r=0;r<rows;r++) {
          const y=r/rows, next=(r+1)/rows;
          const w=Math.max(edge(y,p),edge(next,p))+1;
          const sy=fabric.naturalHeight*y;
          const sh=Math.min(fabric.naturalHeight-sy,fabric.naturalHeight/rows+.6);
          if(side) {
            // Canvas is mirrored by CSS. Undo the source mirror so the closed
            // curtain matches the two neighbouring halves of the photograph.
            ctx.save();ctx.translate(w,0);ctx.scale(-1,1);
            ctx.drawImage(fabric,srcW,sy,srcW,sh,0,r*sliceH,w,sliceH+.6);ctx.restore();
          } else ctx.drawImage(fabric,0,sy,srcW,sh,0,r*sliceH,w,sliceH+.6);
        }
      } else {
        // If the image fails, retain an elegant pleated burgundy fabric.
        for(let x=0;x<width/2+18;x+=26) {
          const fold=ctx.createLinearGradient(x,0,x+26,0);
          fold.addColorStop(0,'#390719');fold.addColorStop(.5,'#921739');fold.addColorStop(1,'#570b22');
          ctx.fillStyle=fold;ctx.fillRect(x,0,26,height);
        }
      }
      const light=ctx.createLinearGradient(0,0,0,height);
      light.addColorStop(0,'rgba(15,0,5,.13)');light.addColorStop(.35,'rgba(255,214,173,.035)');light.addColorStop(1,'rgba(18,0,8,.10)');
      ctx.fillStyle=light;ctx.fillRect(0,0,width/2+20,height);
      ctx.restore();
      // A slender edge catches the light; the texture supplies the folds.
      ctx.save();ctx.lineWidth=.7;ctx.strokeStyle='rgba(228,183,137,'+(.12+p*.18)+')';
      ctx.beginPath();ctx.moveTo(edge(0,p),0);
      for(let r=1;r<=180;r++)ctx.lineTo(edge(r/180,p),height*r/180);
      ctx.stroke();ctx.restore();
      drawTie(ctx,p);
    });
  }
  function resize() {
    width = window.innerWidth;
    // Paint at the final hero height even while the viewport clips the stage.
    // Moving it into the hero after the reveal therefore causes no texture jump.
    height = Math.max(window.innerHeight, document.documentElement.clientHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 1.65);
    stage.style.height = '';
    panels.forEach(function(c) {
      const w=width/2+24;
      c.style.width=w+'px';c.style.height=height+'px';
      c.width=Math.ceil(w*dpr);c.height=Math.ceil(height*dpr);
    });
    render(progress);
  }
  function clearPetals() {
    clearTimeout(cleanupTimer);
    petals.replaceChildren();petals.classList.remove('is-active');
    petals.dataset.state='finished';
  }
  let petalsBuilt=false;
  function buildPetals() {
    if(petalsBuilt || motion.matches) return;
    petalsBuilt=true;
    const count=width<600?36:60;
    const fragment=document.createDocumentFragment();
    const columns=Array.from({length:count},function(_,i){return i;});
    for(let i=count-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const v=columns[i];columns[i]=columns[j];columns[j]=v;}
    for(let i=0;i<count;i++) {
      const flight=document.createElement('span');
      const petal=document.createElement('i');
      flight.className='petal-flight';petal.className='rose-petal';
      const delay=i/count*TIMING.release;
      const duration=1850+Math.random()*750;
      flight.style.setProperty('--petal-left',((columns[i]+.2+Math.random()*.6)/count*100)+'%');
      flight.style.setProperty('--petal-size',(14+Math.random()*15)+'px');
      flight.style.setProperty('--petal-drift',((Math.random()-.5)*150)+'px');
      flight.style.setProperty('--petal-end',(window.innerHeight+120)+'px');
      flight.style.setProperty('--fall-time',duration+'ms');
      flight.style.setProperty('--fall-delay',delay+'ms');
      flight.style.setProperty('--petal-turn',((Math.random()-.5)*520)+'deg');
      flight.style.setProperty('--petal-start',(Math.random()*360)+'deg');
      flight.style.setProperty('--flutter-time',(720+Math.random()*600)+'ms');
      if(i%3===0){
        petal.className='rose-petal gold-leaf';
        flight.style.setProperty('--petal-size',(7+Math.random()*8)+'px');
        petal.style.setProperty('--leaf',['polygon(12% 18%,62% 0,100% 38%,84% 92%,30% 100%,0 58%)','polygon(0 30%,48% 0,100% 22%,90% 74%,44% 100%,8% 84%)','polygon(20% 0,92% 14%,100% 64%,58% 100%,0 76%,6% 26%)'][i%3===0?(i/3|0)%3:0]);
      } else petal.style.opacity=(0.82+Math.random()*.18).toFixed(2);
      flight.appendChild(petal);fragment.appendChild(flight);
      flight.addEventListener('animationend',function(e) {
        if(e.target!==flight || e.animationName!=='luxuryPetalFall')return;
        flight.remove();
        if(!petals.childElementCount)clearPetals();
      });
    }
    petals.appendChild(fragment);
  }
  function petalBurst() {
    if(petalsPlayed || motion.matches || document.hidden) return;
    petalsPlayed=true;
    if(!petalsBuilt) buildPetals();
    petals.dataset.state='release';
    petals.classList.add('is-active');
    setTimeout(function(){if(petals.childElementCount)petals.dataset.state='falling';},TIMING.release);
    cleanupTimer=setTimeout(clearPetals,TIMING.release+2900);
  }
  function revealContent() {
    if(revealed)return;
    revealed=true;
    if(typeof options.onReveal==='function')options.onReveal();
  }
  function finish(withPetals) {
    if(completed)return;
    completed=true;cancelAnimationFrame(raf);clearTimeout(safety);
    envelope.classList.add('gone');envelope.setAttribute('aria-hidden','true');envelope.inert=true;
    page.classList.add('revealed');page.removeAttribute('aria-hidden');page.inert=false;
    stage.classList.add('is-visible','is-framed');
    body.classList.add('curtains-settled');body.classList.remove('is-locked','ceremony-opening');
    stage.dataset.state='framed';if(!width)resize();if(progress!==1)render(1);revealContent();
    glideWithScroll();
    // Prevent a keyboard user from being stranded on an invisible cover control.
    if(envelope.contains(document.activeElement))hero.focus({preventScroll:true});
    if(typeof options.onComplete==='function')options.onComplete();
    if(withPetals)petalBurst();
  }
  function run() {
    if(completed)return;
    const start=performance.now();
    stage.dataset.state='opening';
    body.classList.add('stage-lit');
    function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*x*(x*(x*6-15)+10);}
    function frame(now) {
      if(completed)return;
      const t=Math.min(1,(now-start)/TIMING.draw);
      render(smooth(t));
      if(t>.22)revealContent();
      if(t>.62)petalBurst();
      if(t<1)raf=requestAnimationFrame(frame);else finish(true);
    }
    raf=requestAnimationFrame(frame);
  }
  // Once tied back, the drapes frame the opening screen. As the guest scrolls on,
  // they draw gently into the wings and come back on the way up, so the cloth is
  // never cut off by the edge of a section.
  let glideFrame=0;
  function glideWithScroll(){
    if(!completed)return;
    const span=Math.max(320,window.innerHeight*.8);
    let x=Math.min(1,Math.max(0,window.scrollY/span));
    x=x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
    const travel=(Math.min(width*.265,395)+60)*x;
    panels[0].style.transform=travel?'translate3d('+(-travel)+'px,0,0)':'';
    panels[1].style.transform=travel?'scaleX(-1) translate3d('+(-travel)+'px,0,0)':'';
    stage.style.opacity=String(1-x*.35);
    stage.style.visibility=x>=1?'hidden':'';
  }
  window.addEventListener('scroll',function(){
    if(!completed||glideFrame)return;
    glideFrame=requestAnimationFrame(function(){glideFrame=0;glideWithScroll();});
  },{passive:true});
  fabric.addEventListener('load',function(){if(begun)render(progress);});
  window.addEventListener('resize',function(){
    if(!begun)return;
    if(completed && window.innerWidth===width && window.innerHeight<=height)return;
    cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(function(){resize();glideWithScroll();});
  },{passive:true});
  document.addEventListener('visibilitychange',function(){
    if(document.hidden){clearPetals();if(begun&&!completed)finish(false);}
  });
  function motionChanged(){if(motion.matches){clearPetals();if(begun&&!completed)finish(false);}}
  if(motion.addEventListener)motion.addEventListener('change',motionChanged);

  window.WeddingCeremony={
    open:function(opts) {
      if(begun)return;
      begun=true;options=opts||{};
      window.scrollTo({top:0,left:0,behavior:'instant'});
      if(options.reducedMotion || motion.matches){finish(false);return;}
      body.classList.add('ceremony-opening');
      stage.classList.add('is-visible');stage.dataset.state='closed';resize();
      setTimeout(function(){
        envelope.classList.add('gone');page.classList.add('revealed');
      },TIMING.sealFade);
      setTimeout(run,TIMING.sealFade+TIMING.closedHold);
      safety=setTimeout(function(){finish(!document.hidden);},TIMING.sealFade+TIMING.closedHold+TIMING.draw+1000);
    }
  };
})();
