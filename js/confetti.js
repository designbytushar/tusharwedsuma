/* Gold confetti: falls once from the top of the screen to the bottom, then removes itself. */
(function(){
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var canvas = null, ctx = null, pieces = [], raf = 0, last = 0, W = 0, H = 0, dpr = 1;
  /* foil tones: lit face, mid, shadow — a piece turns through them as it flips */
  var FOIL = [
    ['#F7D88A','#C9A24B','#7A5A1A'],
    ['#FFE29A','#D4AC52','#86651F'],
    ['#EFCB72','#B8903A','#6E5016'],
    ['#FBE3A4','#DDB760','#8E6D24'],
    ['#F2D27E','#C49A3E','#745518']
  ];
  function size(){
    W = window.innerWidth; H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W*dpr); canvas.height = Math.round(H*dpr);
    canvas.style.width = W+'px'; canvas.style.height = H+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  function make(i, n){
    var kind = Math.random(), r = Math.random;
    return {
      x: r()*W, y: -12 - r()*H*0.9,                 /* staggered above the screen */
      vx: (r()-.5)*40, vy: 110 + r()*120,
      w: kind < .58 ? 8 + r()*6 : (kind < .82 ? 3.5 + r()*2.5 : 2.6 + r()*1.6),
      h: kind < .58 ? 4.5 + r()*3 : (kind < .82 ? 12 + r()*8 : 2.6),
      round: kind >= .82,
      rot: r()*Math.PI*2, vr: (r()-.5)*7,
      flip: r()*Math.PI*2, vf: 4 + r()*7,
      sway: 18 + r()*34, swayF: 1.1 + r()*1.8, phase: r()*Math.PI*2,
      tone: FOIL[(r()*FOIL.length)|0],
      glint: r() < .22, t: 0
    };
  }
  function step(now){
    var dt = Math.min(.034, (now - last)/1000 || .016); last = now;
    ctx.clearRect(0,0,W,H);
    var alive = 0;
    for(var i=0;i<pieces.length;i++){
      var p = pieces[i];
      p.t += dt;
      p.vy = Math.min(p.vy + 260*dt, 300);             /* gravity, with air resistance */
      p.y += p.vy*dt;
      p.x += (p.vx + Math.sin(p.t*p.swayF*Math.PI + p.phase)*p.sway)*dt;
      p.rot += p.vr*dt; p.flip += p.vf*dt;
      if(p.y > H + 24) continue;
      alive++;
      if(p.y < -20) continue;
      var c = Math.cos(p.flip), face = Math.abs(c);
      var col = face > .66 ? p.tone[0] : (face > .3 ? p.tone[1] : p.tone[2]);
      ctx.save();
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillStyle = col;
      if(p.round){
        ctx.beginPath(); ctx.ellipse(0,0,p.w,p.w*Math.max(.25,face),0,0,Math.PI*2); ctx.fill();
      } else {
        ctx.scale(1, Math.max(.12, face));
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      }
      ctx.restore();
      if(p.glint && face > .9){                         /* a brief catch of light */
        ctx.save(); ctx.globalAlpha = (face-.9)*10*.85; ctx.fillStyle = '#FFFDF2';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI*2); ctx.fill(); ctx.restore();
      }
    }
    if(alive) raf = requestAnimationFrame(step);
    else stop();
  }
  function stop(){
    cancelAnimationFrame(raf); raf = 0; pieces = [];
    if(canvas){ window.removeEventListener('resize', size); canvas.remove(); canvas = null; ctx = null; }
  }
  window.goldConfetti = function(){
    if(reduce.matches || document.hidden) return;
    if(!canvas){
      canvas = document.createElement('canvas');
      canvas.className = 'gold-confetti'; canvas.setAttribute('aria-hidden','true');
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      size(); window.addEventListener('resize', size, {passive:true});
    }
    var n = W < 600 ? 170 : 260;
    for(var i=0;i<n;i++) pieces.push(make(i, n));
    if(!raf){ last = performance.now(); raf = requestAnimationFrame(step); }
  };
  document.addEventListener('visibilitychange', function(){ if(document.hidden) stop(); });
})();
