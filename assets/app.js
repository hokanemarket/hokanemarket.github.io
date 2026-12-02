/* Hokane · lógica común a todas las páginas */
document.documentElement.classList.add("js");

const CONFIG = {
  // Cambia a true para abrir la tienda y permitir compras.
  salesOpen: false,
  email: "hokanemarket@gmail.com",
  // Pega aquí el Client ID de tu cuenta PayPal Business para activar el pago online.
  paypalClientId: "BAATOfskCvDsNSaRFFsLZoj1SdUR9JoZqyToYAZx18fjr0bY0c_AVJBbbAiKYw_nZdjsnQ4s8z81-Be_Cs",
  currency: "EUR",
  shipping: [
    {id: "envio", label: "Envío a España peninsular", price: 4.95}
  ]
};

/* ---------- Catálogo ---------- */
const COLLECTIONS = [
  {
    id: "c01", num: "01", name: "Los 7 pecados", status: "soon",
    blurb: "Hoki, el diablillo de Hokane, cae en los siete pecados capitales. Y la secreta se hace la buena.",
    size: "7–9 cm", boxPrice: 13, setPrice: 70, secretOdds: 12, edition: "Limitada",
    figs: [
      {key: "pereza", name: "Pereza", desc: "Dormido en una nube que se derrite.", c: "#8aa0b3", img: "assets/hoki/pereza.webp"},
      {key: "gula", name: "Gula", desc: "Una tarta más grande que él.", c: "#d6402a", img: "assets/hoki/gula.webp"},
      {key: "avaricia", name: "Avaricia", desc: "Sentado sobre su tesoro, sin soltar el saco.", c: "#d4a73a", img: "assets/hoki/avaricia.webp"},
      {key: "ira", name: "Ira", desc: "Rabieta contra su peluche, sobre el relleno.", c: "#d6402a", img: "assets/hoki/ira.webp"},
      {key: "envidia", name: "Envidia", desc: "Se prueba unos cuernos de demonio grande.", c: "#6f8f4e", img: "assets/hoki/envidia.webp"},
      {key: "vanidad", name: "Vanidad", desc: "Su espejo, su cojín y su lazo.", c: "#9a82c4", img: "assets/hoki/vanidad.webp"},
      {key: "soberbia", name: "Soberbia", desc: "Capa, corona y la barbilla bien alta.", c: "#9b968e", img: "assets/hoki/soberbia.webp"},
      {key: "virtud", name: "???", reveal: "Virtud", desc: "La figura secreta.", c: "#d6402a", secret: true, img: "assets/hoki/virtud.webp"}
    ]
  },
  {id: "c02", num: "02", name: "Por anunciar", status: "future", blurb: "La segunda caja ya está en el taller."},
  {id: "c03", num: "03", name: "Por anunciar", status: "future", blurb: "Una colección nueva cada 2–3 meses."}
];

const PRODUCTS = {
  "c01-box": {name: "Caja sorpresa · Colección 01", price: 13, thumb: "01"},
  "c01-set": {name: "Colección 01 completa (8 figuras)", price: 70, thumb: "01"},
  "rol-grupo": {name: "Grupo de aventureros (5 minis)", price: 9, thumb: "R"},
  "rol-goblin": {name: "Horda goblin (10 minis)", price: 16, thumb: "R"},
  "rol-nomuerta": {name: "Guardia no muerta (5 minis)", price: 9, thumb: "R"},
  "rol-tropa": {name: "Tropa suelta", price: 2.5, thumb: "R"},
  "rol-tropa3": {name: "Tropa suelta (3 minis)", price: 6, thumb: "R"},
  "rol-suelta": {name: "Personaje suelto", price: 3, thumb: "R"}
};

/* ---------- Datos de la base (Supabase), con copia guardada en el navegador ---------- */
const HK = window.HK = window.HK || {};
HK.esc = HK.esc || (v => String(v ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c])));
HK.apply = function (d) {
  if (!d || !Array.isArray(d.products)) return;
  d.products.forEach(p => {
    if (!p.active) { delete PRODUCTS[p.id]; return; }
    const old = PRODUCTS[p.id] || {};
    PRODUCTS[p.id] = {...old, name: p.name, price: Number(p.price), thumb: old.thumb || (p.section === "colecciones" ? "01" : "R"),
      img: p.image_url || old.img || "", model: p.model_url || "", desc: p.description || "", section: p.section, builtin: !!p.builtin, sort: p.sort};
  });
  if (d.settings && "sales_open" in d.settings) CONFIG.salesOpen = d.settings.sales_open === true;
  const c = COLLECTIONS[0];
  if (PRODUCTS["c01-box"]) c.boxPrice = PRODUCTS["c01-box"].price;
  if (PRODUCTS["c01-set"]) c.setPrice = PRODUCTS["c01-set"].price;
};
try { HK.apply(JSON.parse(localStorage.getItem("hk-db") || "null")); } catch (e) {}

(() => { const s = document.createElement("style"); s.textContent = ".art,.slot,.got .mini{position:relative;overflow:hidden;min-width:0}.art>img,.slot>img,.mini>img{position:absolute;inset:0}"; document.head.appendChild(s); })();
function figArt(f, on = true) {
  if (f.img) {
    if (!on && f.secret) return '<svg viewBox="0 0 80 80" aria-hidden="true"><text x="40" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="#9b968e" font-family="sans-serif">?</text></svg>';
    return `<img src="${f.img}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;border-radius:inherit${on ? "" : ";filter:grayscale(1);opacity:.25"}">`;
  }
  const eye = on ? f.c : "#bdb7ad";
  const extra =
    (f.key === "musgo" ? '<path d="M24 22c4-8 28-8 32 0-6-3-26-3-32 0z" fill="#6f8f4e"/>' : "") +
    (f.key === "brasa" ? '<path d="M40 2c5 6 6 10 0 14-6-4-5-8 0-14z" fill="#e2862f"/>' : "") +
    (f.key === "grieta" ? '<path d="M44 14l-3 6 4 3-3 5" stroke="#d6402a" stroke-width="1.8" fill="none"/>' : "") +
    (f.key === "niebla" ? '<path d="M20 20h14M46 18h12M24 14h10" stroke="#8aa0b3" stroke-width="2" stroke-linecap="round"/>' : "") +
    (f.key === "eco" ? '<path d="M60 26c3 3 3 9 0 12M65 22c5 5 5 15 0 20" stroke="#9a82c4" stroke-width="1.8" fill="none" stroke-linecap="round"/>' : "") +
    (f.key === "lunes" ? '<text x="52" y="14" font-size="9" font-weight="700" fill="#9b968e" font-family="sans-serif">z z</text>' : "") +
    (f.secret && !on ? '<text x="40" y="36" text-anchor="middle" font-size="18" font-weight="800" fill="#fff" font-family="sans-serif">?</text>' : "") +
    (f.secret && on ? '<path d="M28 10l5 5 7-8 7 8 5-5-2 9H30z" fill="#d4a73a"/>' : "");
  return `<svg viewBox="0 0 80 80" aria-hidden="true"><ellipse cx="40" cy="72" rx="22" ry="4" fill="#000" opacity=".08"/><path d="M24 70c-3-14 1-26 16-26s19 12 16 26z" fill="#8b8f95"/><ellipse cx="18" cy="56" rx="5" ry="8" fill="#80848a"/><ellipse cx="62" cy="56" rx="5" ry="8" fill="#80848a"/><circle cx="40" cy="30" r="18" fill="#9a9ea4"/><circle cx="33" cy="31" r="2.8" fill="${eye}"/><circle cx="47" cy="31" r="2.8" fill="${eye}"/><path d="M37 50v12M37 51l7 4-7 3 7 4" stroke="${eye}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${extra}</svg>`;
}

function cubeHTML(num, opts = {}) {
  const cls = ["cube", opts.big ? "big" : "", opts.ghost ? "ghost" : ""].join(" ");
  return `<div class="${cls}" ${opts.id ? `id="${opts.id}"` : ""}><div class="s f">hokane</div><div class="s b"></div><div class="s r">${opts.ghost ? "" : "?"}</div><div class="s l">${num}</div><div class="s u"></div><div class="s d"></div></div>`;
}

const euro = n => n.toLocaleString("es-ES", {style: "currency", currency: "EUR"});

/* ---------- Cabecera y pie compartidos ---------- */
const PAGES = [
  ["./", "Inicio", "inicio"],
  ["colecciones", "Colecciones", "colecciones"],
  ["rol", "Minis", "rol"],
  ["encargos", "Encargos", "encargos"],
  ["ayuda", "Ayuda", "ayuda"]
];
(function chrome() {
  const page = document.body.dataset.page;
  const h = document.getElementById("site-header");
  if (h) {
    h.className = "site";
    h.innerHTML = `<div class="wrap">
      <a class="logo" href="./" aria-label="Hokane, inicio">hokane<i></i></a>
      <nav class="main" id="mainNav" aria-label="Páginas">${PAGES.slice(1).map(([href, label, key]) => `<a href="${href}"${key === page ? ' aria-current="page"' : ""}>${label}</a>`).join("")}</nav>
      <div class="tools">
        <button class="icon-btn" id="themeBtn" type="button" aria-label="Cambiar entre modo día y modo noche">
          <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>
          <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
        </button>
        <a class="icon-btn" href="cuenta" id="accountBtn" aria-label="Mi cuenta"${page === "cuenta" || page === "admin" ? ' aria-current="page"' : ""}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>
        </a>
        <a class="icon-btn" href="carrito" aria-label="Carrito"${page === "carrito" ? ' aria-current="page"' : ""}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1.5 12h-11z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
          <span class="cart-count" id="cartCount"></span>
        </a>
        <button class="icon-btn menu-btn" id="menuBtn" type="button" aria-label="Abrir menú" aria-expanded="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div></div>`;
  }
  const f = document.getElementById("site-footer");
  if (f) {
    f.className = "site";
    f.innerHTML = `<div class="wrap"><span class="logo">hokane<i></i></span>
      <div class="meta"><span>Estudio de figuras de resina · Madrid</span>
      <span><a href="ayuda#comprar">Cómo comprar</a> · <a href="ayuda#faq">Preguntas</a> · <a href="privacidad">Privacidad</a> · <a href="mailto:${CONFIG.email}">${CONFIG.email}</a></span></div></div>`;
  }
  document.getElementById("menuBtn")?.addEventListener("click", e => {
    const nav = document.getElementById("mainNav"); const open = nav.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });
})();

/* ---------- Tema ---------- */
(function theme() {
  const r = document.documentElement;
  let s = null; try { s = localStorage.getItem("hk-theme"); } catch (e) {}
  if (s) r.dataset.theme = s;
  document.getElementById("themeBtn")?.addEventListener("click", () => {
    const dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    r.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("hk-theme", r.dataset.theme); } catch (e) {}
  });
})();

/* Packs con minis a elegir: en qué categoría del catálogo se eligen */
HK.PICK_CAT = {"rol-grupo": "aventureros", "rol-suelta": "aventureros", "rol-tropa": "goblins", "rol-tropa3": "goblins"};
/* ---------- Carrito (se guarda en el navegador) ---------- */
const Cart = (function () {
  let mem = [];
  const read = () => { try { return JSON.parse(localStorage.getItem("hk-cart") || "[]"); } catch (e) { return mem; } };
  const write = items => { mem = items; try { localStorage.setItem("hk-cart", JSON.stringify(items)); } catch (e) {} paintCount(); };
  function paintCount() { const n = read().reduce((a, i) => a + i.qty, 0); const el = document.getElementById("cartCount"); if (el) el.textContent = n ? n : ""; }
  // Cada línea: {id, qty, opt?}. "opt" = minis elegidas; misma id con otra elección = otra línea.
  const key = i => i.id + (i.opt ? "|" + i.opt : "");
  return {
    items: read, key,
    add(id, qty = 1, opt = "") { opt = String(opt || "").slice(0, 300); const it = read(); const f = it.find(i => key(i) === key({id, opt})); f ? f.qty += qty : it.push(opt ? {id, qty, opt} : {id, qty}); write(it); toast(`${PRODUCTS[id].name} añadido`, true); },
    set(k, qty) { let it = read(); it = qty > 0 ? it.map(i => key(i) === k ? {...i, qty} : i) : it.filter(i => key(i) !== k); write(it); },
    clear() { write([]); },
    subtotal() { return read().reduce((a, i) => a + (PRODUCTS[i.id]?.price || 0) * i.qty, 0); },
    paintCount
  };
})();
Cart.paintCount();
document.addEventListener("click", e => {
  const b = e.target.closest("[data-add]"); if (!b) return;
  if (!CONFIG.salesOpen) { toast("La tienda abre muy pronto"); return; }
  if (!PRODUCTS[b.dataset.add]) { toast("Este producto ya no está disponible"); return; }
  // Packs en los que el cliente elige las minis: se eligen marcándolas en el catálogo
  const cat = HK.PICK_CAT[b.dataset.add];
  if (cat && !b.dataset.opt) {
    if (HK.pickFor) HK.pickFor(b.dataset.add); else location.href = "rol#" + cat;
    return;
  }
  const q = b.dataset.qtyFrom ? Math.max(1, parseInt(document.querySelector(b.dataset.qtyFrom).value || "1", 10)) : 1;
  Cart.add(b.dataset.add, q, b.dataset.opt || "");
});

function toast(msg, withLink) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.textContent = String(msg);
  if (withLink) { const a = document.createElement("a"); a.href = "carrito"; a.textContent = "Ver carrito"; t.append(" · ", a); }
  t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2600);
}

/* ---------- Pedidos por correo (presupuestos y respaldo) ---------- */
(function orderDialog() {
  const d = document.createElement("dialog"); d.id = "dlg"; d.setAttribute("aria-labelledby", "dTitle");
  d.innerHTML = `<h3 id="dTitle" style="font-size:1.4rem">Tu mensaje</h3>
    <p class="soft" style="margin-top:6px">Cópialo y envíalo por correo. Te respondemos con el precio, el pago y la fecha.</p>
    <pre id="dText"></pre><p class="soft" style="font-size:.9rem">Correo: <b style="color:var(--ink)">${CONFIG.email}</b></p>
    <div class="dacts" style="margin-top:14px"><button class="btn" type="button" id="dCopy">Copiar mensaje</button>
    <a class="btn line" id="dMail" href="#">Abrir correo</a><button class="btn line" type="button" id="dClose">Cerrar</button></div>
    <div class="note" id="dNote" role="status"></div>
    <div id="dAcc" hidden style="margin-top:16px;border-top:1px solid var(--line);padding-top:14px;display:grid;gap:10px">
      <b>O envíalo desde tu cuenta</b>
      <textarea id="dIdea" rows="4" placeholder="Cuéntanos tu idea: personaje, tamaño, pose, colores…" style="font:inherit;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--paper);color:inherit"></textarea>
      <label style="display:grid;gap:6px;font-size:.9rem"><span>¿Tienes ya un modelo 3D o imágenes de referencia? <small class="soft">(opcional · STL, GLB, JPG, PNG o WEBP · hasta 3 archivos)</small></span>
        <input type="file" id="dFiles" multiple accept=".stl,.glb,.png,.jpg,.jpeg,.webp"></label>
      <button class="btn" type="button" id="dSend">Enviar y guardar en mi cuenta</button>
    </div>`;
  document.body.appendChild(d);
  let reqKind = null, reqSummary = "";
  window.openOrder = (text, kind, summary) => {
    reqKind = kind || null; reqSummary = summary || "";
    document.getElementById("dAcc").hidden = true;
    if (reqKind && window.HK && HK.whenSupa) HK.whenSupa().then(async () => {
      if (!HK.ok) return; const db = await HK.client(); const {data: {session}} = await db.auth.getSession();
      if (session) { document.getElementById("dAcc").hidden = false; document.getElementById("dIdea").value = text.replace(/^Hola,[^\n]*\n?/, "").replace(/\n\nMi nombre:[\s\S]*$/, "").trim(); }
    }).catch(() => {});
    document.getElementById("dText").textContent = text;
    document.getElementById("dMail").href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent("Pedido Hokane") + "&body=" + encodeURIComponent(text);
    document.getElementById("dNote").textContent = "";
    d.showModal ? d.showModal() : d.setAttribute("open", "");
  };
  document.getElementById("dClose").onclick = () => d.close();
  document.getElementById("dSend").onclick = async () => {
    const idea = document.getElementById("dIdea").value.trim(), nt = document.getElementById("dNote");
    if (idea.length < 3) { nt.textContent = "Cuéntanos un poco más de tu idea."; return; }
    try {
      const db = await HK.client();
      const files = [...(document.getElementById("dFiles")?.files || [])];
      if (files.length > 3) { nt.textContent = "Máximo 3 archivos."; return; }
      const MAXB = 45 * 1024 * 1024, OKX = ["stl", "glb", "png", "jpg", "jpeg", "webp"];
      for (const f of files) {
        const x = (f.name.split(".").pop() || "").toLowerCase();
        if (!OKX.includes(x)) { nt.textContent = `"${f.name}" no es un formato válido (STL, GLB, JPG, PNG o WEBP).`; return; }
        if (f.size > 400 * 1024 * 1024) { nt.textContent = `"${f.name}" es demasiado grande.`; return; }
      }
      document.getElementById("dSend").disabled = true; nt.textContent = "Enviando…";
      const {data, error} = await db.rpc("create_request", {p_kind: reqKind, p_summary: reqSummary, p_details: idea, p_email: ""});
      if (error) { document.getElementById("dSend").disabled = false; throw error; }
      let fileErr = "";
      if (files.length) {
        try {
          const {data: {session}} = await db.auth.getSession(), paths = [];
          for (const f of files) {
            const x = (f.name.split(".").pop() || "").toLowerCase();
            let body = f, path = `${session.user.id}/${crypto.randomUUID()}.${x}`;
            if (f.size > MAXB && x === "stl") { body = await new Response(f.stream().pipeThrough(new CompressionStream("gzip"))).blob(); path += ".gz"; }
            if (body.size > MAXB) throw new Error(`"${f.name}" pesa demasiado (máx. 45 MB). Simplifícalo o mándanoslo por el chat.`);
            nt.textContent = `Subiendo ${f.name}…`;
            const u = await db.storage.from("referencias").upload(path, body, {contentType: ({png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp"})[x] || "application/octet-stream"});
            if (u.error) throw u.error;
            paths.push(path);
          }
          const r = await db.rpc("add_request_files", {p_number: data, p_paths: paths});
          if (r.error) throw r.error;
        } catch (e) { fileErr = e.message || "error desconocido"; }
      }
      nt.textContent = fileErr
        ? `¡Recibido! Tu encargo es el nº ${data}, pero los archivos no se pudieron subir (${fileErr}). Mándalos por el chat del encargo o por correo.`
        : `¡Recibido! Tu encargo es el nº ${data}${files.length ? " con tus archivos" : ""}. Lo verás en Mi cuenta y te escribiremos con el presupuesto.`;
    } catch (e) { nt.textContent = "No se pudo enviar desde la cuenta. Usa el correo, por favor."; }
  };
  document.getElementById("dCopy").onclick = async () => {
    try { await navigator.clipboard.writeText(document.getElementById("dText").textContent); document.getElementById("dNote").textContent = "Copiado. Pégalo en tu correo."; }
    catch (e) { document.getElementById("dNote").textContent = "No se pudo copiar: selecciona el texto y cópialo."; }
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-order]");
    if (b) openOrder("Hola, me interesa: " + b.dataset.order + ".\n\nMi nombre:\nCiudad y código postal para el envío:", b.dataset.kind, b.dataset.order.replace(/\. Mi idea:$/, ""));
  });
})();

/* ---------- Estado de los botones de compra y precios ---------- */
HK.paintSales = () => document.querySelectorAll("[data-add]").forEach(b => {
  if (b.dataset.label == null) b.dataset.label = b.innerHTML;
  const gone = !PRODUCTS[b.dataset.add], off = !CONFIG.salesOpen || gone;
  b.disabled = off;
  b.innerHTML = off ? (gone ? "No disponible" : "Próximamente") : b.dataset.label;
  b.title = off ? (gone ? "Este producto ya no está disponible" : "La tienda abre muy pronto") : "";
});
HK.paintPrices = () => document.querySelectorAll("[data-price-of]").forEach(el => {
  const p = PRODUCTS[el.dataset.priceOf]; if (p) el.textContent = (el.dataset.prefix || "") + euro(p.price);
});
document.addEventListener("hk:data", () => { HK.paintSales(); HK.paintPrices(); });

/* ---------- Conexión con la base de datos (cuentas, productos, ajustes) ---------- */
HK.whenSupa = () => new Promise(r => HK.client ? r() : document.addEventListener("hk:supa", () => r(), {once: true}));
if (!document.querySelector('script[src*="supa.js"]')) { const s = document.createElement("script"); s.src = "assets/supa.js?v=2"; s.async = true; document.head.appendChild(s); }

/* ---------- Aparición al hacer scroll ---------- */
window.addEventListener("DOMContentLoaded", () => {
  HK.paintSales(); HK.paintPrices();
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold: .1});
    document.querySelectorAll(".rise").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else document.querySelectorAll(".rise").forEach(el => el.classList.add("in"));
});
