/* Hokane · anuncio de nueva colección (una vez por visita, se cierra con X, Esc, fuera o "Ahora no") */
(function () {
  var KEY = "hk-anuncio-corrupciones";
  try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
  var page = document.body && document.body.getAttribute("data-page");
  if (page !== "inicio" && page !== "rol") return;
  setTimeout(function () {
    var ov = document.createElement("div");
    ov.className = "ad-ov";
    ov.innerHTML =
      '<div class="ad-card" role="dialog" aria-modal="true" aria-labelledby="adT">' +
      '<button type="button" class="ad-x" aria-label="Cerrar">×</button>' +
      '<picture><source media="(max-width:699px)" srcset="assets/anuncio_portador_m.jpg"><img src="assets/anuncio_portador.jpg" alt="El Portador de Brazos, figura de Las Corrupciones Empíricas" width="1600" height="800"></picture>' +
      '<div class="ad-txt"><span class="ad-tag">Nueva colección</span>' +
      '<h2 id="adT">Las Corrupciones Empíricas</h2>' +
      '<p>Nuevas figuras de 100 mm. Ya puedes verlas en 3D y girarlas.</p>' +
      '<div class="ad-btns"><a class="btn" href="rol#corrupciones" id="adGo">Ver la colección <span class="arrow">→</span></a>' +
      '<button type="button" class="btn line" id="adNo">Ahora no</button></div></div></div>';
    document.body.appendChild(ov);
    var prev = document.activeElement;
    function close() {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
      ov.classList.remove("on");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () { ov.remove(); if (prev && prev.focus) try { prev.focus(); } catch (e) {} }, 250);
    }
    function onKey(e) { if (e.key === "Escape") close(); }
    document.addEventListener("keydown", onKey);
    ov.addEventListener("click", function (e) { if (e.target === ov) close(); });
    ov.querySelector(".ad-x").onclick = close;
    ov.querySelector("#adNo").onclick = close;
    ov.querySelector("#adGo").addEventListener("click", function () { try { sessionStorage.setItem(KEY, "1"); } catch (e) {} if (page === "rol") { ov.remove(); } });
    requestAnimationFrame(function () { ov.classList.add("on"); ov.querySelector("#adGo").focus(); });
  }, 1200);
})();
