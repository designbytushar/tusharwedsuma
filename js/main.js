(function(){
  "use strict";

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EVENT_DATE = new Date("2026-11-27T19:00:00+05:30");

  /* ==========================================================
     A. THE WAX SEAL — Three.js
     ========================================================== */
  var sealCanvas = document.getElementById("sealCanvas");
  var seal = null;

  function buildSeal(){
    if(typeof THREE === "undefined" || REDUCED) return null;
    var renderer;
    try{ renderer = new THREE.WebGLRenderer({canvas:sealCanvas, antialias:true, alpha:true}); }
    catch(e){ return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0, 7.2);
    var group = new THREE.Group();
    scene.add(group);

    var shape = new THREE.Shape();
    var R = 1.42, lobes = 15, amp = 0.055, steps = 220;
    for(var i=0;i<=steps;i++){
      var t = i/steps*Math.PI*2;
      var r = R + Math.sin(t*lobes)*amp + Math.sin(t*3+1.1)*0.035 + Math.cos(t*7+.4)*0.018;
      var x = Math.cos(t)*r, y = Math.sin(t)*r;
      if(i===0) shape.moveTo(x,y); else shape.lineTo(x,y);
    }
    var geo = new THREE.ExtrudeGeometry(shape,{
      depth:0.18, bevelEnabled:true, bevelThickness:0.13,
      bevelSize:0.13, bevelSegments:8, curveSegments:64
    });
    geo.center(); geo.computeBoundingBox();
    var topZ = geo.boundingBox.max.z;

    var waxMat = new THREE.MeshPhongMaterial({color:0xC9A24B, specular:0xFFF2CE, shininess:44});
    group.add(new THREE.Mesh(geo, waxMat));

    /* the T&U monogram, pressed into the wax — no ring around it */
    var MONO_D = "M66.04 59.77C65.83 59.73 65.25 59.66 64.75 59.60C64.26 59.55 63.68 59.47 63.46 59.43C63.25 59.38 62.89 59.30 62.65 59.26C61.80 59.09 59.87 58.51 59.74 58.39C59.69 58.35 59.61 58.32 59.55 58.32C59.41 58.32 58.48 57.91 57.60 57.46C56.61 56.95 55.65 56.29 54.63 55.42C52.89 53.94 51.86 52.49 50.68 49.87C50.55 49.57 50.09 48.09 50.08 47.95C50.08 47.77 49.93 47.59 49.57 47.34C49.06 46.99 46.68 45.21 46.56 45.09C46.49 45.03 46.12 44.74 45.73 44.44C45.34 44.15 44.76 43.71 44.45 43.46C42.68 42.09 42.34 41.85 42.25 41.92C42.20 41.96 41.74 42.32 41.24 42.72C40.74 43.11 40.09 43.61 39.79 43.83C39.49 44.04 39.21 44.25 39.16 44.30C39.06 44.38 38.96 44.46 36.96 45.94C35.90 46.73 33.44 48.40 32.63 48.88C30.13 50.37 27.80 51.55 25.86 52.31C25.10 52.60 24.41 52.88 24.31 52.92C23.84 53.12 21.72 53.78 21.18 53.89C20.98 53.93 20.18 54.13 19.55 54.29C19.39 54.33 18.98 54.41 18.65 54.46C18.32 54.51 17.94 54.57 17.80 54.60C17.06 54.72 14.92 54.89 13.98 54.89C12.60 54.89 9.96 54.58 8.92 54.29C8.41 54.15 6.91 53.69 6.73 53.61C5.82 53.23 4.38 52.42 3.69 51.90C3.09 51.46 1.90 50.20 1.48 49.57C0.93 48.74 0.75 48.39 0.48 47.58C0.13 46.54 -0.11 44.52 0.07 44.13C0.11 44.03 0.20 43.66 0.25 43.30C0.41 42.24 0.97 40.87 1.72 39.71C2.08 39.14 3.33 37.66 3.70 37.36C3.81 37.27 4.11 37.01 4.37 36.79C5.16 36.11 6.64 35.16 7.68 34.66C10.23 33.42 12.40 32.80 15.82 32.33C16.61 32.22 20.53 32.17 22.04 32.25L22.86 32.29L22.91 31.39C22.99 30.10 22.99 7.18 22.91 4.41C22.85 2.21 22.83 2.08 22.64 1.74C22.54 1.55 22.36 1.36 22.27 1.32C21.93 1.21 17.07 1.18 15.74 1.28C13.18 1.48 11.92 1.79 10.25 2.62C7.61 3.92 5.73 6.25 5.06 9.05C4.84 9.98 4.80 10.17 4.78 10.45C4.76 10.77 4.57 10.95 4.34 10.87C4.21 10.82 4.21 10.58 4.25 8.30C4.28 6.92 4.33 5.00 4.38 4.03C4.42 3.07 4.46 1.77 4.46 1.14L4.46 0.00L26.71 0.00L48.95 0.00L49.01 4.65C49.04 7.21 49.06 9.65 49.04 10.08C49.01 10.83 49.01 10.85 48.80 10.85C48.60 10.85 48.58 10.80 48.48 10.21C48.18 8.51 47.97 7.85 47.36 6.65C46.87 5.68 45.81 4.47 44.77 3.68C44.25 3.28 42.26 2.23 42.04 2.23C41.98 2.23 41.87 2.19 41.79 2.15C41.60 2.04 40.57 1.75 40.01 1.64C38.44 1.33 36.52 1.20 33.39 1.20C29.88 1.20 29.66 1.25 29.43 2.14C29.35 2.44 29.33 6.32 29.35 18.09C29.37 31.81 29.39 33.65 29.50 33.71C29.68 33.80 29.91 33.89 31.09 34.35C32.48 34.89 33.07 35.16 34.95 36.08C35.56 36.38 36.24 36.72 36.45 36.85C36.66 36.97 36.95 37.14 37.09 37.22C37.74 37.60 38.32 37.95 38.65 38.17C38.85 38.31 39.03 38.42 39.06 38.42C39.13 38.42 41.12 39.75 41.52 40.06C41.69 40.20 41.90 40.31 41.97 40.31C42.15 40.31 45.97 36.56 45.97 36.38C45.97 36.28 45.42 35.57 44.96 35.09C44.81 34.93 43.22 32.70 43.22 32.65C43.22 32.63 43.08 32.36 42.90 32.06C42.61 31.58 41.78 29.92 41.59 29.46C41.29 28.70 41.05 27.92 40.92 27.32C40.87 27.08 40.79 26.71 40.74 26.48C40.69 26.26 40.65 25.65 40.65 25.13C40.65 24.02 40.86 23.00 41.28 22.13C41.62 21.41 42.48 20.54 43.18 20.19C44.18 19.70 45.65 19.83 46.61 20.49C47.07 20.81 47.73 21.53 47.91 21.91C47.99 22.08 48.09 22.21 48.12 22.21C48.15 22.21 48.32 21.97 48.50 21.68C48.93 20.99 49.77 20.17 50.31 19.91C50.54 19.80 50.82 19.66 50.93 19.61C51.23 19.47 52.63 19.49 53.09 19.63C54.95 20.23 55.81 22.49 55.13 25.00C55.02 25.41 54.73 26.31 54.64 26.54C54.29 27.40 53.01 29.72 52.58 30.27C52.45 30.44 52.07 30.98 51.74 31.48C51.11 32.41 49.91 33.89 48.57 35.38C47.95 36.07 47.81 36.28 47.87 36.39C47.97 36.58 48.16 36.57 48.44 36.38C48.57 36.29 48.88 36.10 49.14 35.96C49.40 35.82 49.79 35.60 50.00 35.49C51.48 34.65 53.45 33.65 54.46 33.21C54.87 33.03 55.43 32.78 56.02 32.51C56.23 32.42 56.95 32.13 57.63 31.86C58.32 31.59 58.95 31.34 59.05 31.30C59.33 31.18 62.10 30.27 62.59 30.14C62.83 30.07 63.25 29.96 63.51 29.89C64.36 29.66 64.87 29.53 65.39 29.42C65.68 29.37 66.04 29.28 66.21 29.24C67.06 29.03 68.59 28.82 71.03 28.56C72.07 28.45 75.89 28.45 76.80 28.55C77.18 28.60 77.91 28.68 78.43 28.73C79.40 28.82 80.01 28.92 81.13 29.13C81.49 29.20 81.97 29.29 82.20 29.34C82.80 29.45 83.18 29.54 84.17 29.79C84.63 29.92 85.07 30.02 85.13 30.02C85.23 30.02 85.25 29.27 85.25 25.52C85.25 21.20 85.23 20.79 84.98 19.73C84.58 18.02 83.62 16.83 82.25 16.32C81.43 16.02 81.19 15.96 80.47 15.90C79.71 15.84 79.48 15.71 79.67 15.48C79.77 15.37 80.55 15.35 86.01 15.37C92.03 15.39 92.24 15.40 92.27 15.56C92.31 15.78 92.18 15.84 91.43 15.91C90.83 15.96 90.63 16.00 89.92 16.23C88.48 16.69 87.33 17.95 86.89 19.55C86.83 19.77 86.75 20.06 86.71 20.20C86.49 20.96 86.44 22.35 86.46 26.32L86.49 30.46L87.05 30.68C88.98 31.42 89.54 31.66 90.69 32.25C92.30 33.07 92.45 33.16 93.42 33.81C94.37 34.44 95.20 35.08 95.67 35.52C95.86 35.70 96.04 35.85 96.07 35.85C96.21 35.85 97.82 37.73 98.30 38.44C99.21 39.80 99.64 40.89 99.91 42.54C100.02 43.19 100.01 43.51 99.84 44.60C99.58 46.32 98.72 47.72 97.23 48.83C96.74 49.19 96.47 49.33 95.69 49.57C95.01 49.79 94.85 49.76 94.85 49.40C94.85 49.21 94.91 49.12 95.11 49.02C95.25 48.94 95.42 48.89 95.49 48.89C95.55 48.89 95.84 48.77 96.11 48.63C97.54 47.89 98.47 46.74 98.99 45.07C99.15 44.56 99.18 44.28 99.17 43.27C99.16 42.17 99.14 42.00 98.90 41.28C98.41 39.81 97.73 38.70 96.56 37.42C94.91 35.64 92.85 34.16 90.22 32.88C89.09 32.32 88.44 32.04 87.61 31.73C87.32 31.63 87.00 31.51 86.90 31.47C86.42 31.28 86.45 30.91 86.45 37.16C86.45 40.34 86.41 43.21 86.37 43.57C86.32 43.92 86.24 44.58 86.19 45.03C86.10 45.79 86.01 46.30 85.85 47.00C85.81 47.16 85.73 47.49 85.67 47.73C85.48 48.57 85.20 49.43 84.82 50.39C84.45 51.32 83.45 53.13 82.91 53.82C81.24 55.96 79.19 57.49 76.67 58.47C75.12 59.07 73.79 59.42 72.30 59.60C71.85 59.65 71.32 59.74 71.12 59.78C70.68 59.88 66.59 59.87 66.04 59.77ZM71.76 58.58C74.66 58.20 77.07 57.33 79.02 55.93C79.66 55.48 81.08 54.15 81.58 53.55C82.13 52.88 83.12 51.20 83.56 50.17C83.92 49.33 84.48 47.63 84.64 46.91C84.70 46.65 84.78 46.29 84.82 46.10C85.15 44.58 85.25 42.39 85.25 36.49L85.25 30.90L84.58 30.71C84.22 30.60 83.82 30.48 83.70 30.44C82.66 30.12 80.50 29.73 77.83 29.40C76.68 29.26 71.92 29.26 70.84 29.40C68.10 29.77 67.53 29.86 66.40 30.11C65.38 30.34 65.20 30.38 64.92 30.45C64.76 30.49 64.43 30.57 64.19 30.62C63.96 30.68 63.53 30.80 63.25 30.88C61.40 31.45 61.00 31.57 60.85 31.64C60.75 31.69 60.50 31.78 60.29 31.85C59.84 31.99 59.24 32.22 58.88 32.38C58.73 32.44 58.41 32.57 58.15 32.68C57.89 32.78 57.47 32.95 57.22 33.07C56.97 33.18 56.75 33.28 56.73 33.28C56.62 33.28 55.76 33.71 55.68 33.81C55.52 34.01 55.47 34.84 55.43 38.59C55.39 42.25 55.48 45.25 55.66 46.40C55.97 48.31 56.03 48.57 56.40 49.72C56.81 50.98 57.40 52.28 58.00 53.21C58.36 53.76 59.47 55.11 59.65 55.21C59.71 55.25 59.91 55.41 60.09 55.57C60.59 56.02 61.08 56.39 61.50 56.64C61.87 56.86 63.34 57.59 63.68 57.72C64.49 58.03 65.17 58.21 66.47 58.45C67.34 58.61 67.86 58.65 69.31 58.65C70.29 58.66 71.39 58.62 71.76 58.58ZM17.07 53.61C19.22 53.26 19.77 53.15 20.86 52.84C21.02 52.79 21.37 52.70 21.66 52.62C22.43 52.41 24.16 51.81 24.65 51.59C24.89 51.48 25.30 51.30 25.55 51.20C26.77 50.72 29.16 49.54 30.16 48.91C30.39 48.77 30.92 48.45 31.35 48.20C31.99 47.83 33.31 47.00 33.89 46.62C34.89 45.95 37.05 44.40 37.91 43.74C39.23 42.73 41.17 41.12 41.17 41.04C41.17 40.99 41.07 40.89 40.96 40.82C40.85 40.75 40.07 40.23 39.23 39.66C37.54 38.52 36.32 37.80 34.46 36.85C33.35 36.29 32.50 35.90 30.92 35.25C30.60 35.11 29.47 34.73 29.40 34.73C29.28 34.73 29.32 43.45 29.45 44.04C29.76 45.48 30.47 46.01 32.38 46.20C33.00 46.26 33.06 46.29 33.09 46.46L33.12 46.66L25.99 46.66L18.87 46.66L18.87 46.45C18.87 46.25 18.91 46.24 19.45 46.19C21.43 46.02 22.09 45.67 22.63 44.51L22.85 44.04L22.90 38.69C22.93 34.62 22.92 33.33 22.84 33.26C22.52 32.99 17.78 32.87 15.95 33.08C14.58 33.24 12.76 33.59 11.79 33.88C10.02 34.41 9.54 34.61 7.82 35.48C6.18 36.30 5.14 37.05 3.90 38.29C2.45 39.73 1.34 41.64 1.01 43.27C0.87 43.98 0.83 45.53 0.95 46.09C1.19 47.31 1.75 48.58 2.42 49.47C3.28 50.58 4.81 51.72 6.30 52.36C6.49 52.44 6.72 52.54 6.82 52.58C7.12 52.71 8.35 53.11 8.70 53.19C9.53 53.38 10.83 53.61 11.58 53.69C12.41 53.78 16.35 53.72 17.07 53.61ZM49.61 45.60C49.58 45.26 49.52 44.80 49.48 44.58C49.44 44.36 49.38 42.62 49.35 40.72C49.33 38.82 49.29 37.25 49.27 37.23C49.20 37.17 48.85 37.38 47.36 38.36C45.30 39.72 43.30 41.17 43.33 41.30C43.37 41.49 49.38 46.21 49.59 46.22C49.63 46.22 49.64 45.95 49.61 45.60ZM47.86 34.40C49.19 32.94 51.09 30.37 51.89 28.95C53.41 26.24 53.90 24.88 53.89 23.33C53.89 22.46 53.86 22.28 53.67 21.87C53.33 21.11 52.58 20.58 51.85 20.58C51.73 20.58 51.37 20.70 51.07 20.84C50.27 21.20 49.67 21.85 49.14 22.94C48.90 23.41 48.71 23.86 48.71 23.95C48.71 24.03 48.62 24.31 48.50 24.57C48.32 24.99 48.27 25.04 48.03 25.04C47.83 25.04 47.74 24.99 47.64 24.79C47.57 24.65 47.51 24.43 47.51 24.30C47.51 23.69 46.99 22.51 46.47 21.92C45.71 21.05 44.69 20.72 43.86 21.06C43.08 21.39 42.60 21.99 42.23 23.12C42.04 23.70 42.01 23.97 42.00 25.00C41.99 25.75 42.03 26.36 42.10 26.63C42.16 26.87 42.25 27.23 42.30 27.44C42.42 27.99 42.56 28.42 42.64 28.51C42.68 28.56 42.71 28.64 42.71 28.70C42.71 28.92 43.63 30.86 44.10 31.63C44.28 31.93 44.43 32.20 44.43 32.22C44.43 32.27 45.04 33.18 45.57 33.92C46.20 34.79 46.74 35.42 46.85 35.41C46.91 35.41 47.36 34.95 47.86 34.40Z";
    var MONO_W = 100, MONO_H = 59.86;

    var mc = document.createElement("canvas");
    mc.width = mc.height = 512;
    var g = mc.getContext("2d");

    function stampMono(fill, dx, dy){
      var pad = 0.66;                                   /* how much of the face it fills */
      var k = Math.min(512*pad/MONO_W, 512*pad/MONO_H);
      g.save();
      g.translate(256 + dx, 256 + dy);
      g.scale(k, k);
      g.translate(-MONO_W/2, -MONO_H/2);
      g.fillStyle = fill;
      if(typeof Path2D !== "undefined"){
        g.fill(new Path2D(MONO_D), "evenodd");
      }
      g.restore();
    }

    /* a dashed ring around it — radius set clear of the monogram's widest point */
    function stampRing(colour, dx, dy){
      g.save();
      g.translate(256 + dx, 256 + dy);
      g.strokeStyle = colour;
      g.lineWidth = 2.1;
      g.lineCap = "round";
      g.setLineDash([10, 11]);
      g.beginPath();
      g.arc(0, 0, 252, 0, Math.PI*2);
      g.stroke();
      g.restore();
    }

    /* dark pass sits low, light pass sits high — reads as stamped into the gold */
    stampRing("rgba(255,246,220,.32)", -0.9, -1.1);
    stampRing("rgba(96,58,12,.72)",     0,    0);

    stampMono("rgba(88,52,10,.70)",   2.5,  3.0);
    stampMono("rgba(255,246,220,.34)", -2.0, -2.5);
    stampMono("rgba(150,104,26,.62)",  0,    0);

    var mono = new THREE.Mesh(
      new THREE.CircleGeometry(1.12, 72),
      new THREE.MeshPhongMaterial({map:new THREE.CanvasTexture(mc), transparent:true, specular:0x554422, shininess:20})
    );
    mono.position.z = topZ + 0.006;
    group.add(mono);

    var DUST = 220, pos = new Float32Array(DUST*3), vel = [];
    for(var d=0; d<DUST; d++){
      var a = Math.random()*Math.PI*2, rad = 1.5 + Math.random()*2.4;
      pos[d*3]=Math.cos(a)*rad; pos[d*3+1]=Math.sin(a)*rad*0.9; pos[d*3+2]=(Math.random()-0.5)*2.4;
      vel.push({a:a, r:rad, s:0.06+Math.random()*0.16, y:(Math.random()-0.5)*0.5});
    }
    var pgeo = new THREE.BufferGeometry();
    pgeo.setAttribute("position", new THREE.BufferAttribute(pos,3));

    var sc = document.createElement("canvas"); sc.width = sc.height = 64;
    var sg = sc.getContext("2d");
    var grd = sg.createRadialGradient(32,32,0,32,32,32);
    grd.addColorStop(0,"rgba(255,240,196,1)");
    grd.addColorStop(0.3,"rgba(233,199,120,.7)");
    grd.addColorStop(1,"rgba(201,162,75,0)");
    sg.fillStyle = grd; sg.fillRect(0,0,64,64);

    var dust = new THREE.Points(pgeo, new THREE.PointsMaterial({
      size:0.16, map:new THREE.CanvasTexture(sc), transparent:true,
      depthWrite:false, blending:THREE.AdditiveBlending, opacity:.9
    }));
    scene.add(dust);

    scene.add(new THREE.AmbientLight(0xFFE6B8, 0.42));
    var key  = new THREE.PointLight(0xFFF0C8, 1.15, 22); key.position.set(3.4,3.6,5);
    var fill = new THREE.PointLight(0xFF7A5A, 0.55, 20); fill.position.set(-4,-2.4,3.6);
    var rim  = new THREE.DirectionalLight(0xFFFFFF, 0.32); rim.position.set(-1.6,2.4,-3);
    scene.add(key, fill, rim);

    function resize(){
      var w = sealCanvas.clientWidth || 320, h = sealCanvas.clientHeight || 320;
      renderer.setSize(w,h,false); camera.aspect = w/h; camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    var tx=0, ty=0, cx=0, cy=0;
    window.addEventListener("pointermove", function(e){
      var r = sealCanvas.getBoundingClientRect();
      tx = ((e.clientY - r.top)/r.height - .5) * 0.55;
      ty = ((e.clientX - r.left)/r.width  - .5) * 0.75;
    });
    window.addEventListener("deviceorientation", function(e){
      if(e.gamma == null) return;
      ty = Math.max(-.6, Math.min(.6, e.gamma/60)) * .7;
      tx = Math.max(-.6, Math.min(.6, (e.beta-45)/60)) * .5;
    });

    var burst = 0, clock = new THREE.Clock(), raf, sealStopped=false;
    function frame(){
      if(sealStopped)return;
      raf = requestAnimationFrame(frame);
      var t = clock.getElapsedTime();
      cx += (tx-cx)*0.06; cy += (ty-cy)*0.06;
      group.rotation.x = cx + Math.sin(t*0.55)*0.05;
      group.rotation.y = cy + Math.sin(t*0.4)*0.06;
      group.position.y = Math.sin(t*0.85)*0.07;
      key.position.x = Math.cos(t*0.5)*4.2;
      key.position.y = 2.6 + Math.sin(t*0.42)*1.9;

      var p = pgeo.attributes.position.array;
      for(var i=0;i<DUST;i++){
        var v = vel[i]; v.a += v.s*0.007;
        var rr = v.r + burst*4.2;
        p[i*3]   = Math.cos(v.a)*rr;
        p[i*3+1] = Math.sin(v.a)*rr*0.9 + Math.sin(t*0.8+i)*0.16 + v.y;
        p[i*3+2] = Math.sin(v.a*1.4+i)*1.1;
      }
      pgeo.attributes.position.needsUpdate = true;

      if(burst > 0){
        burst += 0.014;
        var k = Math.max(0, 1 - burst*1.5);
        group.scale.setScalar(1 + burst*0.55);
        waxMat.transparent = true; waxMat.opacity = k;
        mono.material.opacity = k;
        dust.material.opacity = Math.max(0, 0.95 - burst*0.9);
        if(burst > 1.2) cancelAnimationFrame(raf);
      }
      renderer.render(scene, camera);
    }
    frame();
    return { break: function(){
      if(burst!==0)return;
      burst=0.001;
      // The seal is off screen after the cover fade. Stop its render loop and
      // release the GPU instead of waiting for a frame-count-based animation.
      setTimeout(function(){
        sealStopped=true;cancelAnimationFrame(raf);
        window.removeEventListener('resize',resize);
        scene.traverse(function(obj){
          if(obj.geometry)obj.geometry.dispose();
          if(obj.material){if(obj.material.map)obj.material.map.dispose();obj.material.dispose();}
        });
        renderer.dispose();
      },1000);
    } };
  }

  /* ==========================================================
     D. FOIL CARDS OVER DATE / TIME / VENUE
     ========================================================== */
  var shell = document.getElementById("detailShell");
  var foils = [];
  var doneCount = 0, allDone = false;

  function finishAll(){
    if(allDone) return;
    allDone = true;
    shell.classList.add("done");
    document.querySelector(".calendar-actions").removeAttribute("aria-hidden");
    document.body.classList.add("unsealed");
    try{ if(navigator.vibrate) navigator.vibrate([10,60,10]); }catch(e){}
    if(window.goldConfetti) window.goldConfetti();
    var hi = document.querySelector(".heart-inner");
    if(hi) hi.classList.add("armed");     /* heart outline, title swap, venue */

  }

  function makeFoil(canvas){
    var stage = canvas.parentNode;              /* .heart-stage */
    var ctx   = canvas.getContext("2d", {willReadFrequently:true});
    var dpr   = Math.min(window.devicePixelRatio || 1, 2);
    var self  = { done:false, painted:false };
    var drawing = false, last = null, moves = 0, startInk = 1;

    /* the same heart the SVG outline uses, scaled to whatever box the stage gives us */
    var HEART_D = "M73.75,0 C63.125,0 54.0625,8.4375 50,17.5 C45.9375,8.4375 36.875,0 26.25,0 C11.875,0 0,11.875 0,26.25 C0,55.625 29.6875,63.4375 50,92.5 C69.0625,63.4375 100,54.6875 100,26.25 C100,11.875 88.125,0 73.75,0 Z", HEART_W = 100, HEART_H = 92.5;

    function heartPath(w, h){ traceHeart(w, h); }

    /* hand-plotted from HEART_D so it works without Path2D too */
    function traceHeart(w, h){
      var X = function(v){ return v * w / HEART_W; },
          Y = function(v){ return v * h / HEART_H; };
      ctx.beginPath();
      ctx.moveTo(X(73.75), Y(0));
      ctx.bezierCurveTo(X(63.125),Y(0),      X(54.0625),Y(8.4375),  X(50),Y(17.5));
      ctx.bezierCurveTo(X(45.9375),Y(8.4375),X(36.875),Y(0),        X(26.25),Y(0));
      ctx.bezierCurveTo(X(11.875),Y(0),      X(0),Y(11.875),        X(0),Y(26.25));
      ctx.bezierCurveTo(X(0),Y(55.625),      X(29.6875),Y(63.4375), X(50),Y(92.5));
      ctx.bezierCurveTo(X(69.0625),Y(63.4375),X(100),Y(54.6875),    X(100),Y(26.25));
      ctx.bezierCurveTo(X(100),Y(11.875),    X(88.125),Y(0),        X(73.75),Y(0));
      ctx.closePath();
    }

    function ink(){
      try{
        var d = ctx.getImageData(0,0,canvas.width,canvas.height).data, n = 0;
        for(var i=3;i<d.length;i+=4*16){ if(d[i] > 60) n++; }
        return n;
      }catch(e){ return 0; }
    }

    self.paint = function(){
      var w = stage.offsetWidth, h = stage.offsetHeight;
      if(!w || !h) return;
      canvas.width = Math.round(w*dpr); canvas.height = Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0,0,w,h);

      ctx.save();
      heartPath(w,h);
      ctx.clip();

      /* deep kumkum wax, the same material as the envelope */
      var g = ctx.createLinearGradient(0,0,w,h);
      g.addColorStop(0,   "#8E1230");
      g.addColorStop(0.28,"#A81A3A");
      g.addColorStop(0.5, "#7A0F26");
      g.addColorStop(0.78,"#9A1433");
      g.addColorStop(1,   "#5E0B1B");
      ctx.fillStyle = g; ctx.fillRect(0,0,w,h);

      /* gold dust caught in the wax */
      var grains = Math.floor(w*h/90);
      for(var i=0;i<grains;i++){
        var a = Math.random();
        ctx.fillStyle = a > 0.72 ? "rgba(255,244,214," + (0.5+Math.random()*0.5) + ")"
                                 : "rgba(235,208,138," + (0.14+Math.random()*0.34) + ")";
        var r = a > 0.94 ? 1.9 : (a > 0.72 ? 1.2 : 0.85);
        ctx.beginPath();
        ctx.arc(Math.random()*w, Math.random()*h, r, 0, Math.PI*2);
        ctx.fill();
      }

      /* soft sheen across the upper-left lobe */
      var sh = ctx.createRadialGradient(w*0.34,h*0.30,0, w*0.34,h*0.30, w*0.5);
      sh.addColorStop(0,"rgba(255,236,190,.22)");
      sh.addColorStop(1,"rgba(255,236,190,0)");
      ctx.fillStyle = sh; ctx.fillRect(0,0,w,h);
      ctx.restore();

      /* gold rim so the heart reads crisply against the ivory */
      ctx.save();
      heartPath(w,h);
      ctx.strokeStyle = "rgba(235,208,138,.75)";
      ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();

      startInk = ink() || 1;
      self.painted = true;
      var inner = stage.querySelector(".heart-inner");
      if(inner) inner.classList.add("armed");   /* safe to sit under the foil now */
    };

    function carve(e){
      var r = canvas.getBoundingClientRect();
      var p = {x:e.clientX - r.left, y:e.clientY - r.top};
      var rad = Math.max(17, stage.offsetWidth*0.082);
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, Math.PI*2); ctx.fill();
      if(last){
        ctx.lineWidth = rad*2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(last.x,last.y); ctx.lineTo(p.x,p.y); ctx.stroke();
      }
      last = p;
    }

    /* measured against the heart's own area, not the whole rectangle */
    function cleared(){ return 1 - (ink() / startInk); }

    self.open = function(){
      if(self.done) return;
      self.done = true;
      stage.classList.add("open");
      doneCount++;
      if(doneCount === foils.length) finishAll();
    };

    canvas.addEventListener("pointerdown", function(e){
      if(self.done) return;
      drawing = true; last = null;
      try{ canvas.setPointerCapture(e.pointerId); }catch(err){}
      carve(e); e.preventDefault();
    });
    canvas.addEventListener("pointermove", function(e){
      if(!drawing || self.done) return;
      carve(e);
      if(++moves > 5){ moves = 0; if(cleared() > 0.62) self.open(); }
      e.preventDefault();
    });
    function stop(){
      if(!drawing) return;
      drawing = false; last = null;
      if(!self.done && cleared() > 0.48) self.open();
    }
    canvas.addEventListener("pointerup", stop);
    canvas.addEventListener("pointercancel", stop);
    canvas.addEventListener("pointerleave", stop);

    return self;
  }

  document.querySelectorAll(".foil").forEach(function(cv){ foils.push(makeFoil(cv)); });

  function paintAllFoils(){
    foils.forEach(function(f){ if(!f.done) f.paint(); });
  }
  function revealAllFoils(){
    foils.forEach(function(f){ f.open(); });
  }
  document.getElementById("revealBtn").addEventListener("click", revealAllFoils);
  window.addEventListener("resize", function(){
    if(!allDone) paintAllFoils();
  });

  /* ==========================================================
     D3. THE COUNTDOWN CARDS — four glitter panels over the clock
     ========================================================== */
  var clockShell = document.querySelector(".clock-shell");
  var clockFoil  = document.getElementById("clockFoil");
  var clockOpen  = false;

  function roundRect(c, x, y, w, hgt, r){
    r = Math.min(r, w/2, hgt/2);
    c.beginPath();
    c.moveTo(x+r, y);
    c.arcTo(x+w, y,     x+w, y+hgt, r);
    c.arcTo(x+w, y+hgt, x,   y+hgt, r);
    c.arcTo(x,   y+hgt, x,   y,     r);
    c.arcTo(x,   y,     x+w, y,     r);
    c.closePath();
  }

  var clockCtx = clockFoil.getContext("2d", {willReadFrequently:true});
  var clockDpr = Math.min(window.devicePixelRatio || 1, 2);
  var clockStart = 1, clockPainted = false;

  function clockPanels(){
    var host = clockShell.getBoundingClientRect();
    var out = [];
    document.querySelectorAll(".clock .unit").forEach(function(u){
      var b = u.getBoundingClientRect();
      out.push({x:b.left-host.left-1, y:b.top-host.top-1, w:b.width+2, h:b.height+2});
    });
    return out;
  }

  function paintClockFoil(){
    var w = clockShell.offsetWidth, hgt = document.getElementById("clock").offsetHeight;
    clockFoil.style.height = hgt+"px";
    if(!w || !hgt) return;
    clockFoil.width = Math.round(w*clockDpr);
    clockFoil.height = Math.round(hgt*clockDpr);
    clockCtx.setTransform(clockDpr,0,0,clockDpr,0,0);
    clockCtx.globalCompositeOperation = "source-over";
    clockCtx.clearRect(0,0,w,hgt);

    clockPanels().forEach(function(p){
      clockCtx.save();
      roundRect(clockCtx, p.x, p.y, p.w, p.h, 12);
      clockCtx.clip();

      /* deep gold bed — the dark between the flakes */
      var g = clockCtx.createLinearGradient(p.x, p.y, p.x+p.w, p.y+p.h);
      g.addColorStop(0,   "#9C7A22");
      g.addColorStop(0.45,"#C9A03C");
      g.addColorStop(1,   "#A8811F");
      clockCtx.fillStyle = g;
      clockCtx.fillRect(p.x, p.y, p.w, p.h);

      /* uneven pools of light, so the sheet isn't flat */
      for(var b=0;b<7;b++){
        var bx = p.x+Math.random()*p.w, by = p.y+Math.random()*p.h;
        var br = (p.w+p.h)*0.16*(0.5+Math.random());
        var bg = clockCtx.createRadialGradient(bx,by,1,bx,by,br);
        bg.addColorStop(0, "rgba(255,240,180,.30)");
        bg.addColorStop(1, "rgba(255,240,180,0)");
        clockCtx.fillStyle = bg;
        clockCtx.fillRect(p.x, p.y, p.w, p.h);
      }

      /* packed flakes: every fleck its own tone, tightly tiled */
      var FLAKE = ["#FFF8DC","#FFEFAF","#F4DC8A","#E8C55F","#D4AC40",
                   "#B98F26","#9A7318","#7C5B12","#FFFFFF","#FFE07A"];
      var grains = Math.floor(p.w*p.h/6);
      for(var i=0;i<grains;i++){
        var fx = p.x + Math.random()*p.w, fy = p.y + Math.random()*p.h;
        var fs = 0.7 + Math.random()*1.7;
        clockCtx.fillStyle = FLAKE[(Math.random()*FLAKE.length)|0];
        clockCtx.globalAlpha = 0.5 + Math.random()*0.5;
        clockCtx.beginPath();
        clockCtx.moveTo(fx, fy-fs);
        clockCtx.lineTo(fx+fs, fy);
        clockCtx.lineTo(fx, fy+fs);
        clockCtx.lineTo(fx-fs, fy);
        clockCtx.closePath();
        clockCtx.fill();
      }

      /* the few flakes that catch the light head-on */
      var hot = Math.floor(p.w*p.h/150);
      for(var j=0;j<hot;j++){
        var hx = p.x+Math.random()*p.w, hy = p.y+Math.random()*p.h;
        var hr = 1.6+Math.random()*2.4;
        var hg = clockCtx.createRadialGradient(hx,hy,0,hx,hy,hr);
        hg.addColorStop(0,  "rgba(255,255,245,.95)");
        hg.addColorStop(0.4,"rgba(255,238,170,.55)");
        hg.addColorStop(1,  "rgba(255,225,140,0)");
        clockCtx.globalAlpha = 1;
        clockCtx.fillStyle = hg;
        clockCtx.beginPath(); clockCtx.arc(hx,hy,hr,0,Math.PI*2); clockCtx.fill();
      }
      clockCtx.globalAlpha = 1;
      clockCtx.restore();

      clockCtx.save();
      roundRect(clockCtx, p.x+0.5, p.y+0.5, p.w-1, p.h-1, 12);
      clockCtx.strokeStyle = "rgba(94,11,27,.3)";
      clockCtx.lineWidth = 1;
      clockCtx.stroke();
      clockCtx.restore();
    });

    clockStart = clockInk() || 1;
    clockPainted = true;
  }

  function clockInk(){
    try{
      var d = clockCtx.getImageData(0,0,clockFoil.width,clockFoil.height).data, n = 0;
      for(var i=3;i<d.length;i+=4*16){ if(d[i] > 60) n++; }
      return n;
    }catch(e){ return 0; }
  }

  function openClock(){
    if(clockOpen) return;
    clockOpen = true;
    document.body.classList.add("clock-open");
    try{ if(navigator.vibrate) navigator.vibrate([10,60,10]); }catch(e){}
    if(window.goldConfetti) window.goldConfetti();
    if(!REDUCED) startSparks();
  }

  (function(){
    var drawing = false, last = null, moves = 0;
    function carve(e){
      var r = clockFoil.getBoundingClientRect();
      var p = {x:e.clientX-r.left, y:e.clientY-r.top};
      var rad = Math.max(14, clockShell.offsetWidth*0.055);
      clockCtx.globalCompositeOperation = "destination-out";
      clockCtx.beginPath(); clockCtx.arc(p.x,p.y,rad,0,Math.PI*2); clockCtx.fill();
      if(last){
        clockCtx.lineWidth = rad*2; clockCtx.lineCap = "round";
        clockCtx.beginPath(); clockCtx.moveTo(last.x,last.y); clockCtx.lineTo(p.x,p.y); clockCtx.stroke();
      }
      last = p;
    }
    function gone(){ return 1 - clockInk()/clockStart; }

    clockFoil.addEventListener("pointerdown", function(e){
      if(clockOpen) return;
      drawing = true; last = null;
      try{ clockFoil.setPointerCapture(e.pointerId); }catch(err){}
      carve(e); e.preventDefault();
    });
    clockFoil.addEventListener("pointermove", function(e){
      if(!drawing || clockOpen) return;
      carve(e);
      if(++moves > 5){ moves = 0; if(gone() > 0.55) openClock(); }
      e.preventDefault();
    });
    function stop(){
      if(!drawing) return;
      drawing = false; last = null;
      if(!clockOpen && gone() > 0.42) openClock();
    }
    clockFoil.addEventListener("pointerup", stop);
    clockFoil.addEventListener("pointercancel", stop);
    clockFoil.addEventListener("pointerleave", stop);
  })();

  document.getElementById("clockRevealBtn").addEventListener("click", openClock);
  window.addEventListener("resize", function(){ if(!clockOpen) paintClockFoil(); });

  /* ==========================================================
     D4. THE SPARK ARC — dotted shimmer across the maroon band
     ========================================================== */
  function startSparks(){
    var cv  = document.getElementById("sparkArc");
    var sec = document.getElementById("countdown");
    var ctx = cv.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = sec.offsetWidth, H = sec.offsetHeight;
    cv.width = Math.round(W*dpr); cv.height = Math.round(H*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);

    /* keep every burst clear of the four cards */
    var hostR = sec.getBoundingClientRect();
    var cardR = clockShell.getBoundingClientRect();
    var box = {
      x: cardR.left - hostR.left, y: cardR.top - hostR.top,
      w: cardR.width, h: cardR.height
    };
    function clearOfCards(x, y, r){
      var pad = 12;
      var nx = Math.max(box.x-pad, Math.min(x, box.x+box.w+pad));
      var ny = Math.max(box.y-pad, Math.min(y, box.y+box.h+pad));
      var dx = x-nx, dy = y-ny;
      return (dx*dx + dy*dy) > r*r;
    }

    var WARM = ["#FFF3C8","#F6E2AC","#EBD08A","#FFD79A"];
    var base = Math.min(W, H);
    var bursts = [];

    /* the band is diced into cells; each burst takes a different one,
       so they land right across the shape and never twice in the same spot */
    var COLS = 4, ROWS = 4, cells = [];
    for(var r=0;r<ROWS;r++) for(var c=0;c<COLS;c++) cells.push([c,r]);
    for(var q=cells.length-1;q>0;q--){
      var j = (Math.random()*(q+1))|0, tmp = cells[q]; cells[q] = cells[j]; cells[j] = tmp;
    }

    function addBurst(cell, at){
      var cw = W/COLS, ch = H/ROWS;
      var x = 0, y = 0, R = 0, ok = false;
      /* sparks may run off the edge of the band — that's fine, it's clipped —
         so the only thing to dodge is the card row */
      for(var k=0;k<40;k++){
        R = base * (0.11 + Math.random()*0.06);
        x = cell[0]*cw + Math.random()*cw;
        y = cell[1]*ch + Math.random()*ch;
        if(clearOfCards(x, y, R*1.08)){ ok = true; break; }
      }
      if(!ok) return false;

      var n = 12 + ((Math.random()*4)|0);
      var off = Math.random()*Math.PI*2;
      var spokes = [];
      for(var i=0;i<n;i++) spokes.push(off + (i/n)*Math.PI*2);   /* dead even */

      bursts.push({
        x:x, y:y, at:at, R:R,
        dur: 1.45 + Math.random()*0.45,
        spokes: spokes,
        c: WARM[(Math.random()*WARM.length)|0]
      });
      return true;
    }

    /* six to eight in total, staggered so only three or four burn at once */
    var WANT = 6 + ((Math.random()*3)|0);
    var slot = 0;
    for(var i=0;i<cells.length && slot<WANT;i++){
      if(addBurst(cells[i], 0.10 + slot*0.46 + Math.random()*0.1)) slot++;
    }

    /* fine gold glitter across the whole band, under the sparks */
    var dust = [], DN = W < 640 ? 70 : 120;
    for(var d=0;d<DN;d++){
      dust.push({
        x: Math.random()*W,
        y: Math.random()*H,
        r: 0.45 + Math.random()*1.25,
        ph: Math.random()*Math.PI*2,
        tw: 0.6 + Math.random()*1.8,
        vy: -(0.05 + Math.random()*0.20),
        vx: (Math.random()-0.5)*0.10,
        c: WARM[(Math.random()*WARM.length)|0]
      });
    }

    var LIFE = 6400, t0 = performance.now();
    cv.classList.add("on");
    ctx.lineCap = "round";

    (function loop(now){
      var ms = now - t0, t = ms/1000;
      ctx.clearRect(0, 0, W, H);
      var tail = Math.max(0, 1 - Math.max(0, ms - (LIFE-1700))/1700);

      /* glitter first, so the sparks sit over it */
      ctx.shadowBlur = 0;
      for(var g=0;g<dust.length;g++){
        var D = dust[g];
        D.y += D.vy; D.x += D.vx;
        if(D.y < -4){ D.y = H + 4; D.x = Math.random()*W; }
        if(D.x < -4) D.x = W + 4; else if(D.x > W + 4) D.x = -4;
        var da = (0.12 + 0.55*Math.pow(Math.abs(Math.sin(t*D.tw + D.ph)), 2.4)) * tail;
        if(da <= 0.01) continue;
        ctx.globalAlpha = da;
        ctx.fillStyle = D.c;
        ctx.beginPath();
        ctx.arc(D.x, D.y, D.r, 0, Math.PI*2);
        ctx.fill();
      }

      for(var b=0;b<bursts.length;b++){
        var B = bursts[b];
        var age = t - B.at;
        if(age <= 0 || age > B.dur) continue;
        var p    = age / B.dur;
        var ease = 1 - Math.pow(1-p, 3);
        var fade = Math.pow(1-p, 1.15) * tail;
        if(fade <= 0) continue;

        var hub  = B.R * 0.34;                       /* the clear middle */
        var rad  = hub + (B.R - hub) * ease;         /* where the dash is now */
        var dash = B.R * 0.3 * (1 - p*0.35);
        var r1 = Math.max(hub, rad - dash*0.5), r2 = rad + dash*0.5;

        ctx.strokeStyle = B.c;

        for(var s=0;s<B.spokes.length;s++){
          var a = B.spokes[s], ca = Math.cos(a), sa = Math.sin(a);

          /* the trail it has drawn out behind it */
          ctx.shadowBlur = 0;
          ctx.globalAlpha = fade * 0.26;
          ctx.lineWidth = Math.max(0.4, B.R*0.009);
          ctx.beginPath();
          ctx.moveTo(B.x + ca*hub, B.y + sa*hub);
          ctx.lineTo(B.x + ca*r1,  B.y + sa*r1);
          ctx.stroke();

          /* the dash itself — kept hairline, but lit so it carries on maroon */
          ctx.shadowColor = B.c;
          ctx.shadowBlur  = Math.max(5, B.R*0.2);
          ctx.globalAlpha = fade;
          ctx.lineWidth = Math.max(0.7, B.R*0.019);
          ctx.beginPath();
          ctx.moveTo(B.x + ca*r1, B.y + sa*r1);
          ctx.lineTo(B.x + ca*r2, B.y + sa*r2);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      if(ms < LIFE){
        requestAnimationFrame(loop);
      }else{
        ctx.clearRect(0, 0, W, H);
        cv.classList.remove("on");
      }
    })(t0);
  }

  /* ==========================================================
     D5. THE GALLERY — snap scrolling, dots, arrows, mouse drag
     ========================================================== */
  (function(){
    var track = document.getElementById("galTrack");
    var dots  = document.getElementById("galDots");
    if(!track) return;
    var cards = [].slice.call(track.querySelectorAll(".gal-card"));
    if(!cards.length) return;

    /* one dot per card */
    cards.forEach(function(card, i){
      var d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", "Go to photo " + (i+1));
      d.setAttribute("data-i18n-aria", "goto_photo");
      d.setAttribute("data-n", String(i+1));
      d.addEventListener("click", function(){ centre(i); });
      dots.appendChild(d);
    });
    var buttons = [].slice.call(dots.children);
    if(window.WeddingLang) window.WeddingLang.refresh();

    function centre(i){
      var card = cards[i];
      if(!card) return;
      track.scrollTo({
        left: card.offsetLeft - (track.clientWidth - card.offsetWidth)/2,
        behavior: "smooth"
      });
    }

    function nearest(){
      var mid = track.scrollLeft + track.clientWidth/2;
      var best = 0, bestD = Infinity;
      for(var i=0;i<cards.length;i++){
        var c = cards[i];
        var d = Math.abs((c.offsetLeft + c.offsetWidth/2) - mid);
        if(d < bestD){ bestD = d; best = i; }
      }
      return best;
    }

    /* size and fade every card by how far it sits from the centre — updates
       on every scroll frame, so a card grows as it arrives rather than snapping */
    function paint(){
      var mid  = track.scrollLeft + track.clientWidth/2;
      var span = cards[0].offsetWidth * 1.05;
      for(var i=0;i<cards.length;i++){
        var c = cards[i];
        var d = Math.min(1, Math.abs((c.offsetLeft + c.offsetWidth/2) - mid) / span);
        var e = d*d*(3 - 2*d);                    /* ease the falloff */
        c.style.transform = "scale(" + (1 - 0.12*e).toFixed(4) + ")";
        c.style.opacity   = (1 - 0.38*e).toFixed(3);
      }
    }

    var active = -1;
    function sync(){
      var i = nearest();
      if(i === active) return;
      active = i;
      cards.forEach(function(c, n){ c.classList.toggle("is-active", n === i); });
      buttons.forEach(function(b, n){
        if(n === i) b.setAttribute("aria-current","true");
        else b.removeAttribute("aria-current");
      });
    }

    var raf = null;
    track.addEventListener("scroll", function(){
      if(raf) return;
      raf = requestAnimationFrame(function(){ raf = null; paint(); sync(); });
    }, {passive:true});

    var prev = document.querySelector(".gal-prev"),
        next = document.querySelector(".gal-next");
    if(prev) prev.addEventListener("click", function(){ centre(Math.max(0, nearest()-1)); });
    if(next) next.addEventListener("click", function(){ centre(Math.min(cards.length-1, nearest()+1)); });

    /* arrow keys when the strip has focus */
    track.addEventListener("keydown", function(e){
      if(e.key === "ArrowRight"){ e.preventDefault(); centre(Math.min(cards.length-1, nearest()+1)); }
      if(e.key === "ArrowLeft"){  e.preventDefault(); centre(Math.max(0, nearest()-1)); }
    });

    /* click-and-drag for people on a mouse (touch already swipes natively) */
    var down = false, startX = 0, startLeft = 0, moved = 0;
    track.addEventListener("pointerdown", function(e){
      if(e.pointerType === "touch") return;
      down = true; moved = 0;
      startX = e.clientX; startLeft = track.scrollLeft;
      track.classList.add("dragging");
    });
    window.addEventListener("pointermove", function(e){
      if(!down) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      track.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", function(){
      if(!down) return;
      down = false;
      track.classList.remove("dragging");
      if(moved > 4) centre(nearest());   /* settle onto the nearest card */
    });

    paint(); sync();
    window.addEventListener("resize", function(){ paint(); sync(); });
    if(window.ResizeObserver){ new ResizeObserver(paint).observe(track); }
  })();

  /* ==========================================================
     E. OPENING SEQUENCE
     ========================================================== */
  var envelope = document.getElementById("envelope");
  var page = document.getElementById("page");
  var opened = false;

  function openInvite(){
    if(opened) return;
    opened = true;
    try{ if(navigator.vibrate) navigator.vibrate(14); }catch(e){}
    envelope.classList.add("opening");
    if(seal) seal.break();

    if(window.WeddingCeremony){
      window.WeddingCeremony.open({
        reducedMotion:REDUCED,
        onReveal:function(){
          startReveals();
          if(REDUCED){ revealAllFoils(); openClock(); }
        },
        onComplete:function(){
          updateReadingProgress();
          /* paint the scratch cards once the phone is idle, after the curtain has settled */
          if(!REDUCED) (window.requestIdleCallback || function(f){ setTimeout(f, 400); })(function(){
            paintAllFoils(); paintClockFoil();
          }, {timeout:1500});
        }
      });
      return;
    }

    setTimeout(function(){
      envelope.classList.add("gone");
      document.body.classList.remove("is-locked");
      page.classList.add("revealed");
      document.body.classList.add("curtains-settled");
      page.inert=false; page.removeAttribute("aria-hidden");
      startReveals();
      window.scrollTo(0,0);
      if(REDUCED){ revealAllFoils(); openClock(); }
      else requestAnimationFrame(function(){
        requestAnimationFrame(function(){ paintAllFoils(); paintClockFoil(); });
      });
    }, REDUCED ? 120 : 1150);
  }

  document.getElementById("openBtn").addEventListener("click", openInvite);
  sealCanvas.addEventListener("click", openInvite);
  sealCanvas.addEventListener("keydown", function(e){
    if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openInvite(); }
  });

  /* ==========================================================
     F. SCROLL REVEALS  +  NAME SHEEN ON SCROLL
     ========================================================== */
  function startReveals(){
    var items = document.querySelectorAll(".rise");
    if(!("IntersectionObserver" in window)){
      items.forEach(function(el){ el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, {threshold:0.12, rootMargin:"0px 0px -8% 0px"});
    items.forEach(function(el){ io.observe(el); });

    /* the sheen re-runs every time the names scroll back into view */
    var names = document.querySelectorAll(".names .n");
    names.forEach(function(el){
      el.addEventListener("animationend", function(){ el.classList.remove("shine"); });
    });
    if("IntersectionObserver" in window && !REDUCED){
      var sio = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(!en.isIntersecting) return;
          var i = Array.prototype.indexOf.call(names, en.target);
          setTimeout(function(){ en.target.classList.add("shine"); }, 700 + i*380);
        });
      }, {threshold:0.6});
      names.forEach(function(el){ sio.observe(el); });
    }
  }

  /* ==========================================================
     G. COUNTDOWN
     ========================================================== */
  var foot = document.getElementById("countFoot");
  var dd = document.getElementById("dd"), hh = document.getElementById("hh"),
      mm = document.getElementById("mm"), ss = document.getElementById("ss");
  function pad(n){ return n < 10 ? "0"+n : ""+n; }
  function tick(){
    var diff = EVENT_DATE - new Date();
    if(diff <= 0){
      dd.textContent = hh.textContent = mm.textContent = ss.textContent = "00";
      foot.setAttribute("data-i18n", "count_over");
      foot.textContent = window.WeddingLang ? window.WeddingLang.t("count_over") : "the evening is here";
      return;
    }
    var s = Math.floor(diff/1000);
    dd.textContent = pad(Math.floor(s/86400));
    hh.textContent = pad(Math.floor(s%86400/3600));
    mm.textContent = pad(Math.floor(s%3600/60));
    ss.textContent = pad(s%60);
  }
  tick(); setInterval(tick, 1000);

  /* ==========================================================
     H. SAVE THE DATE → .ics
     ========================================================== */
  var calBtn = document.getElementById("calBtn");
  if(calBtn) calBtn.addEventListener("click", function(){
    var start = "20261127T133000Z", end = "20261127T180000Z";
    var ics = [
      "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Tushar and Uma//Reception//EN",
      "BEGIN:VEVENT","UID:tushar-uma-reception-2026@invitation",
      "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z"),"DTSTART:"+start,"DTEND:"+end,
      "SUMMARY:"+(window.WeddingLang?window.WeddingLang.t("ics_summary"):"Reception — Tushar & Uma"),"LOCATION:Ideal Palace\\, 32-X\\, PSP-18 Karkardooma Institutional Area\\, Anand Vihar\\, New Delhi 110092",
      "DESCRIPTION:"+(window.WeddingLang?window.WeddingLang.t("ics_desc"):"Reception of Tushar and Uma. RSVP: Gautam Family. Map: https://maps.app.goo.gl/RpbaMXTfAFRkUPfz9"),
      "END:VEVENT","END:VCALENDAR"
    ].join("\r\n");
    var blob = new Blob([ics], {type:"text/calendar;charset=utf-8"});
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Tushar-and-Uma-Reception.ics";
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 1500);
  });

  /* ==========================================================
     I. BOOT
     ========================================================== */
  /* The live map only works from a real http(s) address. Opened straight off disk
     (file://) or inside a sandboxed preview pane, Google refuses the frame and the
     browser shows a grey "content is blocked" box. In those cases drop the frame so
     the drawn map and the address show instead. */
  (function(){
    var frame = document.querySelector(".map-frame iframe");
    if(!frame) return;
    function drop(){ if(frame.parentNode) frame.parentNode.removeChild(frame); }

    var proto = location.protocol;
    var hosted = (proto === "http:" || proto === "https:");
    if(!hosted || navigator.onLine === false) drop();
    window.addEventListener("offline", drop);
  })();

  /* Optional portraits: set their filenames in SETTINGS above. */
  (function(){
    var media=window.WEDDING_MEDIA||{};
    document.querySelectorAll('[data-photo]').forEach(function(fig){
      var group=fig.getAttribute('data-folder')||'photos';
      var slot=Number(fig.getAttribute('data-photo'))-1;
      var file=(media[group]||[])[slot];
      if(!file)return;
      var img=new Image();
      img.alt=window.WeddingLang?window.WeddingLang.t('photo_alt'):'Tushar and Uma';img.decoding='async';
      img.onload=function(){var ph=fig.querySelector('.ph');if(ph)ph.remove();fig.insertBefore(img,fig.firstChild);};
      img.src=file;
    });
  })();

  function updateReadingProgress(){
    var limit=document.documentElement.scrollHeight-window.innerHeight;
    var progress=limit>0?Math.min(1,window.scrollY/limit):0;
    document.getElementById('readingProgress').style.transform='scaleX('+progress+')';
  }
  var readingFrame=0;
  window.addEventListener('scroll',function(){
    if(readingFrame)return;
    readingFrame=requestAnimationFrame(function(){readingFrame=0;updateReadingProgress();});
  },{passive:true});
  window.addEventListener('resize',updateReadingProgress,{passive:true});

  seal = buildSeal();
  if(!seal){
    /* no WebGL, or the 3D library never arrived — show a flat gold seal instead */
    sealCanvas.style.display = "none";
    document.querySelector(".env-stage").classList.add("no-3d");
  }
  var fb = document.getElementById("sealFallback");
  fb.addEventListener("click", openInvite);
  fb.addEventListener("keydown", function(e){
    if(e.key === "Enter" || e.key === " "){ e.preventDefault(); openInvite(); }
  });
})();
