/* Colecciones: caja 01 real y cajas siguientes misteriosas, en foto fija y bien enmarcadas */
(function () {
  var box = document.getElementById("boxes");
  if (!box) return;
  function media(kind) {
    var src = kind === "real" ? "assets/caja_poster.jpg" : "assets/misterio_poster.jpg";
    var alt = kind === "real" ? "Caja 01 de Hokane: Hoki, Los 7 pecados" : "Próxima caja de Hokane: sorpresa";
    return '<img src="' + src + '" alt="' + alt + '" loading="lazy" decoding="async" style="width:100%;height:100%;object-fit:cover;object-position:50% 50%;display:block">';
  }
  function paint() {
    var cards = box.querySelectorAll(".boxcard");
    for (var i = 0; i < cards.length; i++) {
      var sc = cards[i].querySelector(".scene");
      if (!sc || sc.getAttribute("data-caja")) continue;
      var kind = cards[i].classList.contains("soon") ? "misterio" : "real";
      sc.setAttribute("data-caja", kind);
      sc.style.cssText += ";padding:0;overflow:hidden;background:#0b0b0d;aspect-ratio:4/5;height:auto;min-height:0;border-radius:16px;border:1px solid rgba(0,0,0,.10);box-shadow:0 1px 2px rgba(0,0,0,.06),0 10px 28px -14px rgba(0,0,0,.35)";
      sc.innerHTML = media(kind === "real" ? "real" : "misterio");
    }
  }
  paint();
  new MutationObserver(paint).observe(box, { childList: true });
})();
