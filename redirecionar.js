// Para onde cada endereço antigo do site (/site/...) deve ir.
// O site antigo virou dois: "dev" (projetos) e "carreira". Os links já enviados em currículos
// e mensagens apontavam para /site/..., então a página 404 leva cada um ao lugar certo.
// Quem não tem lugar certo cai no painel (/site/), que tem as duas portas.

(function () {
  var PAINEL = "https://otaviofelix-in.github.io/site/";
  var DEV = "https://otaviofelix-in.github.io/dev/";

  // Caminho depois de /site/ (ex.: "projetos/prumo.html"), sem barra no começo
  var caminho = location.pathname.replace(/^\/site\/?/, "");
  var destino = PAINEL;

  if (caminho === "projetos.html" || caminho.indexOf("projetos/") === 0) {
    // as páginas de projeto continuam existindo, agora no dev, com o mesmo nome
    destino = DEV + caminho;
  } else if (/^assets\/(curriculo-otavio-felix|resume-otavio-felix)\.pdf$/.test(caminho)) {
    // os currículos em PDF ainda estão no dev
    destino = DEV + caminho;
  }

  location.replace(destino + location.search + location.hash);
})();
