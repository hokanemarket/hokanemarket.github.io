/* Hokane · portada nueva (prueba): una figura 3D (El Ascendido HD) que sigue el ratón y se acerca al hacer scroll */
(function () {
  const stage = document.getElementById("ptStage"), canvas = document.getElementById("ptGl"), track = document.getElementById("ptTrack");
  if (!stage || !canvas) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // luz que sigue al cursor en las tarjetas
  document.querySelectorAll(".pt-card, .pt-race").forEach(el => {
    el.addEventListener("pointermove", e => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", (e.clientX - r.left) + "px"); el.style.setProperty("--my", (e.clientY - r.top) + "px"); });
  });

  if (!(window.THREE && THREE.GLTFLoader)) return;          // sin 3D se queda la imagen de la colección
  let r;
  try { r = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); } catch (e) { return; }
  r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  if (r.outputEncoding !== undefined) r.outputEncoding = THREE.sRGBEncoding;

  const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
  s.add(new THREE.HemisphereLight(0x8a93a8, 0x120f10, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 0.9); key.position.set(4, 6, 5); s.add(key);
  const rim = new THREE.PointLight(0xef5a40, 2.8, 30); rim.position.set(-5, 3.5, -3); s.add(rim);
  const rim2 = new THREE.PointLight(0xef5a40, 1.2, 22); rim2.position.set(5, 1, -4); s.add(rim2);
  const holder = new THREE.Group(); s.add(holder);
  let baseZ = 12, narrow = false, model = null;

  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false); cam.aspect = w / h; narrow = w < 860;
    holder.position.set(narrow ? 0 : 2.3, narrow ? 2.6 : 0, 0); baseZ = narrow ? 20 : 12; cam.updateProjectionMatrix();
  }
  addEventListener("resize", size); size();

  const L = new THREE.GLTFLoader(); if (window.MeshoptDecoder) L.setMeshoptDecoder(MeshoptDecoder);
  L.load("modelos/corrupciones/ascendido_hd.glb", g => {
    const mat = new THREE.MeshStandardMaterial({color: 0x8d9096, roughness: 0.55, metalness: 0.08});
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      o.material = mat;
      const pa = o.geometry.attributes.position;
      if (pa && pa.normalized && !(pa.array instanceof Float32Array)) {   // posiciones comprimidas: se pasan a decimales
        const den = pa.array instanceof Int16Array ? 32767 : pa.array instanceof Uint16Array ? 65535 : pa.array instanceof Int8Array ? 127 : 255, f = new Float32Array(pa.count * 3);
        for (let i = 0; i < pa.count; i++) { f[i * 3] = Math.max(-1, pa.getX(i) / den); f[i * 3 + 1] = Math.max(-1, pa.getY(i) / den); f[i * 3 + 2] = Math.max(-1, pa.getZ(i) / den); }
        o.geometry.setAttribute("position", new THREE.BufferAttribute(f, 3)); o.geometry.computeBoundingBox(); o.geometry.computeBoundingSphere();
      }
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
    });
    g.scene.updateMatrixWorld(true);
    let box = new THREE.Box3().setFromObject(g.scene), sz = box.getSize(new THREE.Vector3());
    g.scene.scale.multiplyScalar(4.6 / (sz.y || 1)); g.scene.updateMatrixWorld(true);
    box = new THREE.Box3().setFromObject(g.scene); const c = box.getCenter(new THREE.Vector3());
    g.scene.position.set(-c.x, -box.min.y, -c.z);
    model = new THREE.Group(); model.add(g.scene); holder.add(model);
    stage.classList.add("on");
  }, undefined, () => {});

  let p = 0, mx = 0, my = 0, tx = 0, ty = 0, spin = 0, visible = true, last = performance.now();
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, {passive: true});
  function progress() { const b = track.getBoundingClientRect(), span = Math.max(1, b.height - innerHeight); p = Math.min(1, Math.max(0, -b.top / span)); }
  addEventListener("scroll", progress, {passive: true}); progress();
  if ("IntersectionObserver" in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);

  (function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!visible || document.hidden || !model) return;
    mx += (tx - mx) * 0.06; my += (ty - my) * 0.06;
    if (!reduce) spin += dt * 0.35;
    model.rotation.y = spin + p * Math.PI * 1.6 + mx * 0.7;
    holder.rotation.x = my * 0.07;
    const z = baseZ - p * (narrow ? 2.5 : 4.2); cam.position.set(0, 2.6 - p * 0.4, z); cam.lookAt(holder.position.x * 0.6, 2.2, 0);
    rim.position.x = -5 + mx * 3; rim.position.y = 3.5 - my * 2; rim.intensity = 2.8 * (1 - p * 0.7);
    r.render(s, cam);
  })(performance.now());
})();
