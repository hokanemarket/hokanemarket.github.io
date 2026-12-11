/* Hokane · catálogo de minis con visor 3D giratorio */
(function () {
  const CATS = [
    {id: "goblins", name: "Horda goblin", desc: "Una banda de goblins con jefe, chamán y tropa.", scale: "28 mm", pack: "rol-goblin", dir: "modelos/goblins/", v: 4, hd: true,
     minis: [
      ["jefe", "Jefe goblin", "Lidera la horda con estandarte y mala leche."],
      ["chaman", "Chamán", "Bastón de hueso, plumas y conjuros dudosos."],
      ["bombardero", "Bombardero", "Lleva la bomba encendida y ningún plan B."],
      ["lancero", "Lancero", "Primera fila: lanza larga y escudo."],
      ["arquero", "Arquero", "Dispara desde atrás, cuando nadie mira."],
      ["ballestero_a", "Ballestero I", "Ballesta cargada y apuntando."],
      ["ballestero_b", "Ballestero II", "Recargando para la siguiente ronda."]
     ]},
    {id: "aventureros", name: "Grupo de aventureros", desc: "Catorce héroes para tu partida: guerreros, magos, pícaros, clérigos, exploradores, arqueros y cartógrafos.", scale: "32 mm", pack: "rol-grupo", dir: "modelos/aventureros/", v: 2, hd: true,
     minis: [
      ["guerrero", "Guerrero", "Espada y escudo, siempre en primera línea."],
      ["guerrera", "Guerrera", "Armadura ligera y escudo redondo."],
      ["mago_elfo", "Mago elfo", "Bastón de cristal y grimorio abierto."],
      ["maga_elfa", "Maga elfa", "Túnica bordada y bastón arcano."],
      ["picaro", "Pícaro", "Encapuchado, con una daga en cada mano."],
      ["picara", "Pícara", "Agazapada y lista para el golpe."],
      ["clerigo_enano", "Clérigo enano", "Maza, escudo solar y barba trenzada."],
      ["enana_clerigo", "Clériga enana", "Maza en alto y escudo sagrado."],
      ["explorador", "Explorador", "Capa de viaje y espada corta."],
      ["exploradora", "Exploradora", "Carcaj a la espalda y hoja en mano."],
      ["arquero", "Arquero", "Flecha cargada y apuntando."],
      ["arquera_elfa", "Arquera elfa", "Tensando el arco, capa al viento."],
      ["cartografo", "Cartógrafo", "Gafas, mochila y mapa desplegado."],
      ["cartografa", "Cartógrafa", "Libro de rutas y brújula."]
     ]},
    {id: "nomuertos", name: "Guardia no muerta", desc: "Un necromante y su guardia de esqueletos.", scale: "28 mm", pack: "rol-nomuerta", dir: "modelos/nomuertos/", v: 3, hd: true,
     minis: [
      ["necromante", "Necromante", "Bastón de hueso, grimorio y muy pocos amigos vivos."],
      ["espadachin", "Esqueleto espadachín", "Espada en alto y escudo con calavera."],
      ["lancero", "Esqueleto lancero", "Casco con cuernos, lanza larga y escudo torre."],
      ["arquero", "Esqueleto arquero", "Arco corto y carcaj a mano. Paciencia eterna."],
      ["ballestero", "Esqueleto ballestero", "Apunta desde la segunda fila. Nunca parpadea."]
     ]}
  ];
  CATS.push({id: "acorazados", name: "La Legión de Ceniza", desc: "Zelotes acorazados de capa quemada y respirador de fuelle. Tropa, comandante, lanzallamas y su santo.", scale: "32 mm", dir: "modelos/acorazados/", v: 1, hd: true, fit: 40,
   minis: [
    ["soldado", "Zelote de Ceniza", "Tropa. Capa quemada por los bordes, hoja al cinto y casco cerrado."],
    ["capitan", "Comandante de Ceniza", "Líder. Espada dentada en alto y capa al viento."],
    ["artillero", "Lanzallamas de Ceniza", "Arma pesada. Armadura maciza, tanques de combustible y mangueras."],
    ["veterano", "El Santo de Ceniza", "Jefe. Sacerdote de guerra con horno a la espalda, maza y antorcha."]
   ]});
  CATS.push({id: "cripta", name: "La Cofradía del Hueso Hueco", desc: "Huesos reales unidos con latón y relojería, con una vela viva dentro. Tropa, abad, asedio y jefe.", scale: "32 mm", dir: "modelos/cripta/", v: 2, hd: true, fit: 40,
   minis: [
    ["guardian", "Revenante de la Cofradía", "Tropa. Esqueleto de relojería con alabarda y un farol que nunca se apaga."],
    ["rey", "Abad de la Cofradía", "Líder. Túnica andrajosa, corona y bastón con farol."],
    ["osario", "Autómata de asedio", "Arma pesada. Gigante encorvado de huesos con velas sobre el lomo."],
    ["automata", "El Osario de Relojería", "Jefe. Catedral de huesos y latón con cadenas, faroles y maza."]
   ]});
  CATS.push({id: "monstruos", name: "Monstruos y jefes", desc: "Dragones, ogros y jefes finales para tus partidas.", scale: "32 mm", dir: "modelos/monstruos/", v: 1, hd: true, fit: 52,
   minis: [
    ["dragon_jefe", "El Dragón de Ceniza", "Posado en su roca, cuello erguido, listo para respirar fuego."],
    ["dragon", "Aullador, dragón de tormenta", "Alas extendidas y cola enroscada. Pieza de vitrina."],
    ["ogro", "Gorrak Machacahuesos", "Músculo, mala leche y una maza llena de pinchos."]
   ]});
  CATS.push({id: "alba", name: "Alba Quebrada", desc: "Una orden de ángeles de aureola rota: arqueras, lanceros, heraldos y su serafín. Estética de catedral gótica.", scale: "32–100 mm", dir: "modelos/alba/", v: 1, hd: true, fit: 52,
   minis: [
    ["arquera", "Arquera de la Aurora", "Tropa · 32 mm. Arco de pétalos y corona de flores."],
    ["acolito", "Querubín Portero", "Tropa · 32 mm. Llave gigante y rueda de ojos a la espalda."],
    ["guardian_coro", "Guardián del Coro", "Tropa · 32 mm. Espada, escudo de vitral y plumas en el yelmo."],
    ["lancero_loto", "Lancero del Loto", "Tropa · 32 mm. Lanza de loto y capa larga."],
    ["heraldo", "Heraldo del Alba", "Élite · 40 mm. Trompeta de lirio y seis alas."],
    ["sanadora", "Sanadora del Incensario", "Élite · 40 mm. Incensario con humo y corona de loto."],
    ["caballero", "Caballero de las Siete Vidrieras", "Líder · 54 mm. Armadura de vitral y rosetón por aureola."],
    ["serafin", "El Serafín Roto", "Jefe · 100 mm. Seis alas, doble aureola, campana, incensario y espada."]
   ]});
  CATS.push({id: "corrupciones", name: "Las Corrupciones Empíricas", desc: "Siete figuras nuevas de 100 mm: criaturas de otro mundo para tu mesa. Nueva colección.", scale: "100 mm", dir: "modelos/corrupciones/", v: 2, hd: true, cardhd: true, price: 25, fit: 42,
   minis: [
    ["ascendido", "El Ascendido", "Figura · 100 mm · 25 €"],
    ["portador", "El Portador de Brazos", "Figura · 100 mm · 25 €"],
    ["pastor", "El Pastor del Vacío", "Figura · 100 mm · 25 €"],
    ["madre", "La Madre de las Costuras", "Figura · 100 mm · 25 €"],
    ["gloton", "El Glotón", "Figura · 100 mm · 25 €"],
    ["reptador", "El Reptador de Ceniza", "Figura · 100 mm · 25 €"],
    ["sonriente", "El Sonriente del Pozo", "Figura · 100 mm · 25 €"]
   ]});
  // Minis añadidas desde el panel de administración (se guardan en la base de datos)
  const base = CATS.map(c => ({...c, minis: c.minis.slice()}));
  function mergeDb() {
    let extra = []; try { extra = (JSON.parse(localStorage.getItem("hk-db") || "null") || {}).minis || []; } catch (e) {}
    CATS.length = 0;
    base.forEach(c => {
      const add = extra.filter(m => m.category === c.id).map(m => [m.model_url, m.name, m.description || "", true]);
      const minis = c.minis.concat(add);
      CATS.push({...c, minis, soon: minis.length ? false : true});
    });
  }
  mergeDb();
  const catsEl = document.getElementById("miniCats"), gal = document.getElementById("miniGal");
  if (!catsEl || !gal) return;
  const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const has3D = !!(window.THREE && THREE.GLTFLoader);

  let cardViewers = [], cintaOff = 0, cintaPause = false, cintaInit = false, cintaInert = 0;
  const REP = {alba: "serafin", corrupciones: "ascendido"};   // figura que se ve girando en la tarjeta de cada categoría (por defecto, la primera)
  const paintCats = () => {
    cardViewers.forEach(v => v.dispose()); cardViewers = [];
    const card = c => `<button type="button" class="mcat mcard${c.soon ? " soon" : ""}" data-cat="${c.id}" ${c.soon ? "disabled" : ""}>${(has3D && !c.soon) ? `<canvas width="420" height="560" aria-hidden="true"></canvas>` : ""}<span class="mcat-top"><span>${c.soon ? "Próximamente" : c.minis.length + (c.minis.length === 1 ? " modelo" : " modelos")}</span><span>${c.scale}</span></span><b>${c.name}</b></button>`;
    const h = CATS.map(card).join("");
    catsEl.classList.add("cinta");
    catsEl.innerHTML = `<div class="cinta-track">${h}${h}</div>`;
    const kids = [].slice.call(catsEl.firstChild.children), n = CATS.length;
    CATS.forEach((c, i) => {
      if (c.soon || !has3D) return;
      const cv = kids[i].querySelector("canvas"); cv._m = kids[i + n].querySelector("canvas");
      let ri = REP[c.id] ? c.minis.findIndex(m => m[0] === REP[c.id]) : 0; if (ri < 0) ri = 0;
      const m = c.minis[ri];
      cardViewers.push(m[3] ? viewer(cv, m[0], c.id === "monstruos" ? 52 : 40, false, true) : viewer(cv, c.dir + m[0] + (c.cardhd ? "_hd" : "") + ".glb?v=" + (c.v || 1), c.fit, false, true));
    });
    if (!cintaInit) {
      cintaInit = true;
      catsEl.addEventListener("mouseenter", () => { cintaPause = true; }); catsEl.addEventListener("mouseleave", () => { cintaPause = false; });
      // en el móvil la cinta se desliza con el dedo (con algo de inercia) y sigue sola al soltar
      let tx = 0, lx = 0, lt = 0, off0 = 0, moved = false, resume = 0;
      const wrap = o => { const tr = catsEl.firstChild, half = tr ? tr.scrollWidth / 2 : 0; return half > 0 ? ((o % half) + half) % half : o; };
      catsEl.addEventListener("touchstart", e => { cintaPause = true; clearTimeout(resume); tx = lx = e.touches[0].clientX; lt = performance.now(); off0 = cintaOff; moved = false; cintaInert = 0; }, {passive: true});
      catsEl.addEventListener("touchmove", e => {
        const x = e.touches[0].clientX, now = performance.now();
        if (Math.abs(x - tx) > 6) moved = true;
        cintaOff = wrap(off0 - (x - tx));
        if (now > lt) cintaInert = -(x - lx) / (now - lt);
        lx = x; lt = now;
      }, {passive: true});
      catsEl.addEventListener("touchend", () => { resume = setTimeout(() => { cintaPause = false; }, 2500); }, {passive: true});
      // en PC también se arrastra con el ratón
      let md = false, mx = 0, mo0 = 0;
      catsEl.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button) return; md = true; moved = false; mx = e.clientX; mo0 = cintaOff; cintaPause = true; cintaInert = 0; lx = e.clientX; lt = performance.now(); catsEl.classList.add("grab"); });
      addEventListener("pointermove", e => { if (!md) return; const dx = e.clientX - mx; if (Math.abs(dx) > 5) moved = true; cintaOff = wrap(mo0 - dx); const now = performance.now(); if (now > lt) cintaInert = -(e.clientX - lx) / (now - lt); lx = e.clientX; lt = now; });
      const mup = () => { if (!md) return; md = false; catsEl.classList.remove("grab"); setTimeout(() => { cintaPause = false; }, 1500); };
      addEventListener("pointerup", mup); addEventListener("pointercancel", mup);
      catsEl.addEventListener("dragstart", e => e.preventDefault());
      catsEl.addEventListener("click", e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
      let last = performance.now();
      (function tick(t) {
        requestAnimationFrame(tick);
        const dt = Math.min(t - last, 50); last = t;
        const tr = catsEl.firstChild; if (!tr || !tr.scrollWidth) return;
        const half = tr.scrollWidth / 2;
        if (!cintaPause && !REDUCE && half > 0) { cintaOff += dt * .035; if (cintaOff >= half) cintaOff -= half; }
        if (Math.abs(cintaInert) > 0.01) { cintaOff += cintaInert * dt; cintaInert *= 0.94; if (half > 0) cintaOff = ((cintaOff % half) + half) % half; } else cintaInert = 0;
        tr.style.transform = "translateX(" + (-cintaOff) + "px)";
      })(last);
    }
  };
  paintCats();

  let viewers = [];
  function stopAll() { viewers.forEach(v => v.dispose()); viewers = []; }

  function viewer(canvas, url, fitH, zoomable, shared) {
    const r = shared ? (window._hkSR || (window._hkSR = new THREE.WebGLRenderer({antialias: true, alpha: true}))) : new THREE.WebGLRenderer({canvas, antialias: true, alpha: true});
    r.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    if (r.outputEncoding !== undefined) r.outputEncoding = THREE.sRGBEncoding;
    const s = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 1000);
    s.add(new THREE.HemisphereLight(0xffffff, 0x55524e, .55));
    const k = new THREE.DirectionalLight(0xffffff, .85); k.position.set(40, 80, 60); s.add(k);
    const f = new THREE.DirectionalLight(0xffffff, .35); f.position.set(-60, 20, 30); s.add(f);
    const rim = new THREE.DirectionalLight(0xffffff, .4); rim.position.set(0, 40, -80); s.add(rim);
    const holder = new THREE.Group(); s.add(holder);
    let alive = true, visible = true, drag = null, rot = 0, vel = 0, p0 = null, zf = 1;
    const tgt = new THREE.Vector3(0, 23, 0);
    const setZ = z => { zf = Math.min(1, Math.max(.4, z)); if (p0) { cam.position.copy(tgt).addScaledVector(p0.clone().sub(tgt), zf); cam.lookAt(tgt); } };
    if (zoomable) canvas.addEventListener("wheel", e => { e.preventDefault(); setZ(zf * (e.deltaY > 0 ? 1.1 : .9)); }, {passive: false});
    const fit = () => { const b = canvas.getBoundingClientRect(); if (!b.width) return; r.setSize(b.width, b.height, false); cam.aspect = b.width / b.height; cam.updateProjectionMatrix(); };
    fit(); addEventListener("resize", fit);
    (function(){const L=new THREE.GLTFLoader(); if (window.MeshoptDecoder) L.setMeshoptDecoder(MeshoptDecoder); return L;})().load(url, g => {
      const mat = new THREE.MeshStandardMaterial({color: 0x6f7378, roughness: .5, metalness: .08});
      g.scene.traverse(o => { if (o.isMesh) { o.material = mat; const pa0 = o.geometry.attributes.position; if (pa0 && pa0.normalized && !(pa0.array instanceof Float32Array)) { const den = pa0.array instanceof Int16Array ? 32767 : pa0.array instanceof Uint16Array ? 65535 : pa0.array instanceof Int8Array ? 127 : 255, f = new Float32Array(pa0.count * 3); for (let i = 0; i < pa0.count; i++) { f[i * 3] = Math.max(-1, pa0.getX(i) / den); f[i * 3 + 1] = Math.max(-1, pa0.getY(i) / den); f[i * 3 + 2] = Math.max(-1, pa0.getZ(i) / den); } o.geometry.setAttribute("position", new THREE.BufferAttribute(f, 3)); o.geometry.computeBoundingBox(); o.geometry.computeBoundingSphere(); } if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals(); } });
      if (fitH) { g.scene.updateMatrixWorld(true); const h0 = new THREE.Box3().setFromObject(g.scene).getSize(new THREE.Vector3()).y || 1; g.scene.scale.multiplyScalar(fitH / h0); g.scene.updateMatrixWorld(true); }
      const box = new THREE.Box3().setFromObject(g.scene), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
      g.scene.updateMatrixWorld(true); let bx0=Infinity,bx1=-Infinity,bz0=Infinity,bz1=-Infinity; const P=new THREE.Vector3(); g.scene.traverse(o=>{ if(!o.isMesh) return; const pa=o.geometry.attributes.position; for(let i=0;i<pa.count;i+=3){ P.fromBufferAttribute(pa,i).applyMatrix4(o.matrixWorld); if(P.y<box.min.y+size.y*0.03){ bx0=Math.min(bx0,P.x); bx1=Math.max(bx1,P.x); bz0=Math.min(bz0,P.z); bz1=Math.max(bz1,P.z);} } }); const cx=isFinite(bx0)?(bx0+bx1)/2:c.x, cz=isFinite(bz0)?(bz0+bz1)/2:c.z; g.scene.position.set(-cx, -box.min.y, -cz);
      holder.add(g.scene);
      const diag = Math.hypot(size.x, size.z) + 2 * Math.hypot(c.x - cx, c.z - cz), vf = cam.fov * Math.PI / 360, hf = Math.atan(Math.tan(vf) * cam.aspect);
      // cámara fija igual para todas: misma escala (todas tienen peana de 25 mm)
      const VIEW = 58, d = Math.max(VIEW / 2 / Math.tan(vf), 46 / 2 / Math.tan(hf));
      cam.position.set(0, 25 + d * .16, d); cam.lookAt(0, 23, 0); p0 = cam.position.clone();
      canvas.parentElement.classList.add("ready");
    }, undefined, () => canvas.parentElement.classList.add("err"));
    canvas.addEventListener("pointerdown", e => { drag = e.clientX; vel = 0; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", e => { if (drag === null) return; const d = (e.clientX - drag) * .012; rot += d; vel = d; drag = e.clientX; });
    const up = () => { drag = null; }; canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; }); io.observe(canvas);
    (function loop() {
      if (!alive) return;
      if (visible) {
        if (drag === null) { vel *= .94; rot += vel + (REDUCE ? 0 : .008); }
        holder.rotation.y = rot; r.render(s, cam);
        if (shared) { [canvas, canvas._m].forEach(cv => { if (!cv) return; const x = cv.getContext("2d"); x.clearRect(0, 0, cv.width, cv.height); x.drawImage(r.domElement, 0, 0, cv.width, cv.height); }); }
      }
      requestAnimationFrame(loop);
    })();
    return {zoom(d) { setZ(zf * (d > 0 ? .8 : 1.25)); }, dispose() { alive = false; io.disconnect(); removeEventListener("resize", fit); if (!shared) r.dispose(); }};
  }

  function offers(c, pk) {
    const P = (typeof PRODUCTS !== "undefined" ? PRODUCTS : {}), e = n => (typeof euro === "function") ? euro(n) : n + " €", it = [];
    if (!pk) return "";
    const one = P[pk.single], three = P[pk.three], pack = P[c.pack];
    if (one) it.push(`<b>Suelta</b> ${e(one.price)}`);
    if (three) it.push(`<b>3 sueltas</b> ${e(three.price)}`);
    if (pack) {
      const m = /\((\d+) minis\)/.exec(pack.name || ""), n = pk.size || (m && +m[1]);
      const save = one && n ? n * one.price - pack.price : 0;
      it.push(`<b>${pk.size ? "Pack de " + n + " a elegir" : "Set completo" + (n ? " de " + n : "")}</b> ${e(pack.price)}${save > 0.01 ? ` <span class="soft">(ahorras ${e(save)})</span>` : ""}`);
    }
    return it.length ? `<p class="moffers" style="margin:8px 0 0;font-size:.92rem">${it.join(" · ")}</p>` : "";
  }

  function open(id, scroll) {
    const c = CATS.find(x => x.id === id && !x.soon); if (!c) return;
    catsEl.querySelectorAll(".mcat").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === id));
    stopAll();
    const p = (typeof PRODUCTS !== "undefined" ? PRODUCTS : {})[c.pack], pk = PICK[c.id];
    gal.hidden = false;
    gal.innerHTML = `<div class="mgal-head"><div><span class="label">Categoría</span><h2>${c.name}</h2>
      <p class="soft">${c.id === "corrupciones" ? "Gira cada figura arrastrando. Resina gris sin pintar, figuras de 100 mm." : "Gira cada mini arrastrando. Resina gris sin pintar, base de 25 mm con la marca Hokane."}</p>${offers(c, pk)}${pk && pk.per ? `<p class="moffers" id="perRange" style="margin:8px 0 0;font-size:.92rem"></p>` : ""}${c.price ? `<p class="moffers" style="margin:8px 0 0;font-size:.92rem"><b>${c.price} €</b> por figura · sin pintar</p>` : ""}</div>
      ${p ? `<div class="mgal-buy"><div style="text-align:right"><span class="price num">${p.price} €</span>${(m => m ? `<small class="soft" style="display:block">${pk && pk.size ? "Pack de " + m[1] + " minis a elegir" : "Set de " + m[1] + " minis"}</small>` : "")(/\((\d+) minis\)/.exec(p.name || ""))}</div>${(typeof CONFIG !== "undefined" && !CONFIG.salesOpen) ? `<button class="btn" type="button" disabled title="La tienda abre muy pronto">Próximamente</button>` : `<button class="btn" type="button" data-add="${c.pack}">Añadir el pack <span class="arrow">→</span></button>`}</div>` : ""}</div>
      <div class="mgrid">${c.minis.map(([file, name, txt], i) => `<figure class="mini3d" data-i="${i}"><div class="mstage">${has3D ? `<canvas aria-label="Modelo 3D de ${(window.HK && HK.esc) ? HK.esc(name) : name}"></canvas>` : ""}<span class="mload">Cargando 3D…</span></div>
      <figcaption><b>${(window.HK && HK.esc) ? HK.esc(name) : name}</b><small>${(window.HK && HK.esc) ? HK.esc(txt) : txt}</small>${pk && pk.per && pk.per[file] ? `<small class="mpr num" data-pf="${file}" style="display:block;margin-top:2px"></small>` : ""}</figcaption>
      <div class="mini-acts">${has3D ? `<button type="button" class="btn line small" data-big="${i}">Ver en grande</button>` : ""}${pk ? `<button type="button" class="btn line small mpick" data-pick="${i}" aria-pressed="false">Elegir</button>` : ""}</div></figure>`).join("")}</div>
      ${pk ? `<div class="mpickbar" id="pickBar"><span id="pickTxt" class="soft">${esc(pk.hint)}</span><span class="mpb-acts"><button type="button" class="btn line small" id="pickClear" hidden>Quitar selección</button><button type="button" class="btn small" id="pickAdd" disabled>Añadir al carrito</button></span></div>` : ""}`;
    sel = []; cur = c; paintPick(); paintPrices();
    if (has3D) gal.querySelectorAll("canvas").forEach((cv, i) => { const m = c.minis[i];
      if (m[3]) return viewers.push(viewer(cv, m[0], c.id === "monstruos" ? 52 : 40));
      const url = c.dir + m[0] + (c.cardhd ? "_hd" : "") + ".glb?v=" + (c.v || 1);
      if (!c.cardhd) return viewers.push(viewer(cv, url, c.fit));
      // categorías en HD: cada figura se carga cuando se acerca a la pantalla (pesan unos 3 MB)
      const h = {v: null, dispose() { if (this.v) this.v.dispose(); this.dead = true; if (lz) lz.disconnect(); }, zoom(d) { if (this.v) this.v.zoom(d); }};
      const lz = new IntersectionObserver(es => { if (es[0].isIntersecting && !h.dead && !h.v) { h.v = viewer(cv, url, c.fit); lz.disconnect(); } }, {rootMargin: "300px"});
      lz.observe(cv); viewers.push(h); });
    if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
    if (scroll) gal.scrollIntoView({behavior: REDUCE ? "auto" : "smooth", block: "start"});
  }

  /* ---------- Elegir minis para los packs ---------- */
  const esc = v => (window.HK && HK.esc) ? HK.esc(v) : String(v);
  const PICK = {
    aventureros: {pack: "rol-grupo", size: 5, single: "rol-suelta", hint: "Marca 5 héroes para el pack, o los que quieras sueltos."},
    goblins: {single: "rol-tropa", three: "rol-tropa3", hint: "¿Te faltan tropas? Marca las que quieras sueltas."},
    nomuertos: {single: "rol-tropa", three: "rol-tropa3", hint: "¿Te faltan tropas? Marca las que quieras sueltas."},
    // precio por figura (cada una enlaza con su producto de la tienda)
    alba: {hint: "Marca las figuras que quieras y pulsa «Añadir al carrito».", per: {arquera: "rol-tropa", acolito: "rol-tropa", guardian_coro: "rol-tropa", lancero_loto: "rol-tropa", heraldo: "alba-elite", sanadora: "alba-elite", caballero: "alba-lider", serafin: "alba-jefe"}},
    monstruos: {hint: "Marca los monstruos que quieras y pulsa «Añadir al carrito».", per: {ogro: "mon-ogro", dragon_jefe: "mon-dragon-ceniza", dragon: "mon-dragon-tormenta"}}
  };
  let sel = [], cur = null;
  const P = () => (typeof PRODUCTS !== "undefined" ? PRODUCTS : {});
  const eur = n => (typeof euro === "function") ? euro(n) : n.toFixed(2) + " €";
  function lines() {
    const pk = cur && PICK[cur.id]; if (!pk || !sel.length) return [];
    const names = sel.map(i => cur.minis[i][1]), out = [], tag = n => (cur.name + ": " + n.join(", ")).slice(0, 300);
    if (pk.per) { const g = {}; sel.forEach(i => { const m = cur.minis[i], id = pk.per[m[0]]; if (id && P()[id]) (g[id] = g[id] || []).push(m[1]); }); return Object.keys(g).map(id => ({id, qty: g[id].length, opt: tag(g[id])})); }
    let rest = names;
    if (pk.pack && P()[pk.pack]) { while (rest.length >= pk.size) { out.push({id: pk.pack, qty: 1, opt: tag(rest.slice(0, pk.size))}); rest = rest.slice(pk.size); } }
    if (pk.three && P()[pk.three] && rest.length >= 3) { const k = Math.floor(rest.length / 3); out.push({id: pk.three, qty: k, opt: tag(rest.slice(0, 3 * k))}); rest = rest.slice(3 * k); }
    if (rest.length && P()[pk.single]) out.push({id: pk.single, qty: rest.length, opt: tag(rest)});
    return out;
  }
  function paintPrices() {
    const pk = cur && PICK[cur.id]; if (!pk || !pk.per) return;
    const pr = id => (P()[id] || {}).price;
    gal.querySelectorAll("[data-pf]").forEach(el => { const v = pr(pk.per[el.dataset.pf]); el.innerHTML = v != null ? `<b>${eur(v)}</b>` : ""; });
    const vals = Object.values(pk.per).map(pr).filter(v => v != null), r = document.getElementById("perRange");
    if (r) r.innerHTML = vals.length ? `<b>${eur(Math.min(...vals))}${Math.max(...vals) > Math.min(...vals) ? " – " + eur(Math.max(...vals)) : ""}</b> por figura · sin pintar` : "";
  }
  function paintPick() {
    const bar = document.getElementById("pickBar"); if (!bar) return;
    gal.querySelectorAll(".mini3d").forEach(f => { const on = sel.includes(+f.dataset.i); f.classList.toggle("picked", on); const b = f.querySelector(".mpick"); if (b) { b.setAttribute("aria-pressed", on); b.textContent = on ? "Elegida ✓" : "Elegir"; } });
    const L = lines(), tot = L.reduce((a, l) => a + P()[l.id].price * l.qty, 0), pk = PICK[cur.id];
    const desc = pk.per ? L.map(l => l.qty + "× " + (P()[l.id].short || P()[l.id].name)).join(" + ") : L.map(l => l.id === pk.pack ? "pack de " + pk.size : l.id === pk.three ? l.qty + "× pack de 3" : l.qty + (l.qty === 1 ? " suelta" : " sueltas")).join(" + ");
    document.getElementById("pickTxt").innerHTML = sel.length ? `<b>${sel.length} elegida${sel.length === 1 ? "" : "s"}</b> · ${desc} · <b class="num">${eur(tot)}</b>` : esc(pk.hint);
    const add = document.getElementById("pickAdd"), closed = typeof CONFIG !== "undefined" && !CONFIG.salesOpen;
    add.disabled = !L.length || closed; add.textContent = closed ? "Próximamente" : "Añadir al carrito";
    document.getElementById("pickClear").hidden = !sel.length;
    bar.classList.toggle("on", !!sel.length);
  }
  gal.addEventListener("click", e => {
    const pb = e.target.closest("[data-pick]");
    if (pb) { const i = +pb.dataset.pick; sel = sel.includes(i) ? sel.filter(x => x !== i) : sel.concat(i); paintPick(); return; }
    const bb = e.target.closest("[data-big]");
    if (bb) { big(+bb.dataset.big); return; }
    if (e.target.closest("#pickClear")) { sel = []; paintPick(); return; }
    if (e.target.closest("#pickAdd")) {
      if (typeof CONFIG !== "undefined" && !CONFIG.salesOpen) return;
      lines().forEach(l => Cart.add(l.id, l.qty, l.opt));
      sel = []; paintPick();
    }
  });
  gal.addEventListener("dblclick", e => { const f = e.target.closest(".mini3d"); if (f && has3D) big(+f.dataset.i); });
  // Desde un botón de pack que necesita elegir (p. ej. el de la lista de packs)
  if (window.HK) HK.pickFor = id => {
    const cat = (HK.PICK_CAT || {})[id] || "aventureros";
    if (!cur || !PICK[cur.id] || (cur.id !== cat && !(cat === "goblins" && cur.id === "nomuertos"))) open(cat, true); else gal.scrollIntoView({behavior: REDUCE ? "auto" : "smooth", block: "start"});
    if (typeof toast === "function") toast(id === "rol-grupo" ? "Marca 5 héroes en el catálogo y pulsa «Añadir al carrito»" : id === "rol-suelta" ? "Marca los héroes que quieras en el catálogo" : "Marca las tropas que quieras (goblins o esqueletos)");
  };

  /* ---------- Ver una mini en grande ---------- */
  let bigV = null;
  function big(i) {
    if (!cur || !has3D) return; const m = cur.minis[i]; if (!m) return;
    let d = document.getElementById("miniBig");
    if (!d) {
      d = document.createElement("dialog"); d.id = "miniBig"; d.className = "dlg3d";
      d.innerHTML = `<div class="dlg3d-top"><b id="mbName"></b><span class="mbz"><button class="btn line small" type="button" data-z="-1" aria-label="Alejar">−</button><button class="btn line small" type="button" data-z="1" aria-label="Acercar">+</button><button class="btn line small" type="button" id="mbClose">Cerrar</button></span></div>
        <div id="mbStage"></div><p class="soft" id="mbTxt" style="margin:10px 0 0"></p>`;
      document.body.appendChild(d);
      d.querySelector("#mbClose").onclick = () => d.close();
      d.addEventListener("click", e => { const z = e.target.closest("[data-z]"); if (z && bigV) bigV.zoom(+z.dataset.z); if (e.target === d) d.close(); });
      d.addEventListener("close", () => { if (bigV) bigV.dispose(); bigV = null; d.querySelector("#mbStage").innerHTML = ""; });
    }
    d.querySelector("#mbName").textContent = m[1];
    d.querySelector("#mbTxt").textContent = (m[2] || "") + " Arrastra para girar; rueda o +/− para acercar.";
    d.querySelector("#mbStage").innerHTML = `<div class="mstage mbig"><canvas aria-label="Modelo 3D de ${esc(m[1])} en grande"></canvas><span class="mload">Cargando 3D…</span></div>`;
    d.showModal();
    const cv = d.querySelector("#mbStage canvas");
    bigV = m[3] ? viewer(cv, m[0], cur.id === "monstruos" ? 52 : 40, true) : viewer(cv, cur.dir + m[0] + (cur.hd ? "_hd" : "") + ".glb?v=" + (cur.v || 1), cur.fit, true);
  }

  catsEl.addEventListener("click", e => { const b = e.target.closest(".mcat"); if (b && !b.disabled) open(b.dataset.cat, true); });
  open((location.hash || "").slice(1) || "goblins", !!location.hash);
  addEventListener("hashchange", () => { const h = (location.hash || "").slice(1); if (h && (!cur || cur.id !== h) && CATS.some(c => c.id === h && !c.soon)) open(h, true); });
  // si llegan minis nuevas de la base, repintar
  document.addEventListener("hk:data", () => {
    const before = JSON.stringify(CATS.map(c => c.minis.length)); mergeDb();
    if (JSON.stringify(CATS.map(c => c.minis.length)) === before) { paintPrices(); paintPick(); return; }
    paintCats(); const cur = (location.hash || "").slice(1) || "goblins"; open(CATS.some(c => c.id === cur && !c.soon) ? cur : "goblins", false);
  });
})();
