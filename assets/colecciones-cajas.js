/* Colecciones: caja 01 real y cajas siguientes misteriosas (misma caja, "?" y textos ilegibles) */
(function () {
  var box = document.getElementById("boxes");
  if (!box) return;
  function media(kind) {
    var base = kind === "real" ? "assets/caja" : "assets/misterio";
    var alt = kind === "real" ? "Caja 01 de Hokane: Hoki, Los 7 pecados" : "Próxima caja de Hokane: sorpresa";
    return '<video src="' + base + '_giro.mp4" poster="' + base + '_poster.jpg" autoplay muted loop playsinline preload="metadata" aria-label="' + alt + '" style="width:100%;height:100%;object-fit:cover;object-position:50% 62%;border-radius:inherit;display:block"></video>';
  }
  function paint() {
    var cards = box.querySelectorAll(".boxcard");
    for (var i = 0; i < cards.length; i++) {
      var sc = cards[i].querySelector(".scene");
      if (!sc || sc.getAttribute("data-caja")) continue;
      var kind = cards[i].classList.contains("soon") ? "misterio" : "real";
      sc.setAttribute("data-caja", kind);
      sc.style.padding = "0"; sc.style.overflow = "hidden"; sc.style.background = "#0b0b0d";
      sc.innerHTML = media(kind === "real" ? "real" : "misterio");
    }
  }
  paint();
  new MutationObserver(paint).observe(box, { childList: true });
})();
