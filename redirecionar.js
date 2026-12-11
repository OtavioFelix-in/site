// Para onde cada endereço antigo do site (/site/...) deve ir.
// O site antigo virou dois: "dev" (projetos) e "carreira". Os links já enviados em currículos
// e mensagens apontavam para /site/..., então esta página leva cada um ao lugar certo.
//
// Para mudar o destino principal, troque só a linha CARREIRA abaixo.

(function () {
  var CARREIRA = "https://otaviofelix-in.github.io/carreira/";
  var DEV = "https://otaviofelix-in.github.io/dev/";

  // Caminho depois de /site/ (ex.: "projetos/prumo.html"), sem barra no começo
  var caminho = location.pathname.replace(/^\/site\/?/, "");
  var destino = CARREIRA;

  if (caminho === "projetos.html" || caminho.indexOf("projetos/") === 0) {
    // as páginas de projeto continuam existindo, agora no dev, com o mesmo nome
    destino = DEV + caminho;
  } else if (/^assets\/(curriculo-otavio-felix|resume-otavio-felix)\.pdf$/.test(caminho)) {
    // os currículos em PDF ainda estão no dev
    destino = DEV + caminho;
  }

  location.replace(destino + location.search + location.hash);
})();
