/* Portada: una figura de Las Corrupciones Empíricas en 3D (HD), girando despacio.
   Cambia de figura cada media hora (la misma para todos los visitantes en ese momento). */
(function () {
  "use strict";
  var host = document.getElementById("heroCube");
  if (!host || !window.THREE || !THREE.GLTFLoader) return;
  var FIGS = [
    ["ascendido", "El Ascendido"], ["portador", "El Portador de Brazos"], ["pastor", "El Pastor del Vacío"],
    ["madre", "La Madre de las Costuras"], ["gloton", "El Glotón"], ["reptador", "El Reptador de Ceniza"], ["sonriente", "El Sonriente del Pozo"]
  ];
  var SLOT = 30 * 60 * 1000, V = 2, REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var slot = function () { return Math.floor(Date.now() / SLOT) % FIGS.length; };

  host.style.cssText = "position:absolute;inset:0;height:auto;display:block";
  var canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y;cursor:grab;opacity:0;transition:opacity .9s ease";
  canvas.setAttribute("aria-label", "Figura de Las Corrupciones Empíricas en 3D");
  host.appendChild(canvas);
  var cap = document.querySelector(".stage .caption");
  var setCaption = function (name) { if (cap) cap.innerHTML = '<span><b>Nueva colección</b> · <a href="rol#corrupciones" style="color:inherit;text-decoration:underline">' + name + "</a></span>"; };

  var r = new THREE.WebGLRenderer({canvas: canvas, antialias: true, alpha: true});
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  if (r.outputEncoding !== undefined) r.outputEncoding = THREE.sRGBEncoding;
  var s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
  s.add(new THREE.HemisphereLight(0xffe0d0, 0x2a1410, 0.32));
  var k = new THREE.DirectionalLight(0xffffff, 0.62); k.position.set(0.4, 0.8, 0.6); s.add(k);
  var f = new THREE.DirectionalLight(0xffb48a, 0.22); f.position.set(-0.6, 0.2, 0.3); s.add(f);
  var rim = new THREE.DirectionalLight(0xff5a2a, 0.75); rim.position.set(0, 0.4, -0.9); s.add(rim);
  var holder = new THREE.Group(); s.add(holder);
  var mat = new THREE.MeshStandardMaterial({color: 0x66686c, roughness: 0.55, metalness: 0.08});
  var rot = 0, vel = 0, drag = null, visible = true, cur = -1, loading = false;

  function fit() { var b = canvas.getBoundingClientRect(); if (!b.width) return; r.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); frame(); }
  var half = 0.05;
  function frame() { var vf = cam.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * cam.aspect), d = Math.max(0.078 / Math.tan(vf), 0.066 / Math.tan(hf)); cam.position.set(0, 0.05 + d * 0.1, d); cam.lookAt(0, 0.046, 0); }
  addEventListener("resize", fit);

  function load(i) {
    if (loading) return; loading = true; cur = i; setCaption(FIGS[i][1]);
    new THREE.GLTFLoader().load("modelos/corrupciones/" + FIGS[i][0] + "_hd.glb?v=" + V, function (g) {
      g.scene.traverse(function (o) { if (o.isMesh) { o.material = mat; o.geometry.computeVertexNormals(); } });
      var box = new THREE.Box3().setFromObject(g.scene), c = box.getCenter(new THREE.Vector3());
      g.scene.position.x -= c.x; g.scene.position.z -= c.z; g.scene.position.y -= box.min.y;
      while (holder.children.length) { var o = holder.children[0]; holder.remove(o); o.traverse(function (m) { if (m.isMesh) m.geometry.dispose(); }); }
      holder.add(g.scene); loading = false; canvas.style.opacity = 1; fit();
    }, undefined, function () { loading = false; });
  }
  function swap(i) { canvas.style.opacity = 0; setTimeout(function () { load(i); }, 900); }

  canvas.addEventListener("pointerdown", function (e) { drag = e.clientX; vel = 0; canvas.style.cursor = "grabbing"; try { canvas.setPointerCapture(e.pointerId); } catch (x) {} });
  canvas.addEventListener("pointermove", function (e) { if (drag === null) return; var d = (e.clientX - drag) * 0.012; rot += d; vel = d; drag = e.clientX; });
  var up = function () { drag = null; canvas.style.cursor = "grab"; }; canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(canvas);

  var last = performance.now();
  (function loop(t) {
    requestAnimationFrame(loop);
    var dt = Math.min((t - last) / 16.67, 3); last = t;
    if (!visible || !holder.children.length) return;
    if (drag === null) { vel *= 0.94; rot += vel + (REDUCE ? 0 : 0.0032 * dt); }
    holder.rotation.y = rot; r.render(s, cam);
  })(last);

  fit(); load(slot());
  setInterval(function () { var n = slot(); if (n !== cur && !loading) swap(n); }, 30000);
})();
