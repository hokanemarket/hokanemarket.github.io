/* Hokane · URLs limpias: /encargo.html -> /encargo (conserva ?query y #hash) */
(function () {
  var p = location.pathname;
  if (!/\.html$/i.test(p)) return;
  var q = p.replace(/\/index\.html$/i, "/").replace(/\.html$/i, "");
  location.replace((q || "/") + location.search + location.hash);
})();
