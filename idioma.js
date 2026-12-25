// Português e inglês no painel. Usa a mesma chave dos sites dev e carreira ("of-lang"),
// então o idioma escolhido aqui continua valendo quando a pessoa entra em um deles.

(function () {
  var CHAVE = "of-lang";
  var botao = document.getElementById("botao-idioma");

  function aplicar(idioma) {
    var ingles = idioma === "en";
    document.querySelectorAll("[data-en]").forEach(function (elemento) {
      if (!elemento.hasAttribute("data-pt")) elemento.setAttribute("data-pt", elemento.textContent);
      elemento.textContent = elemento.getAttribute(ingles ? "data-en" : "data-pt");
    });
    document.documentElement.lang = ingles ? "en" : "pt-BR";
    botao.textContent = ingles ? "PT" : "EN";
    botao.setAttribute("aria-label", ingles ? "Mudar para português" : "Switch to English");
  }

  // O localStorage pode estar bloqueado; nesse caso o botão funciona, só não lembra a escolha.
  try { if (localStorage.getItem(CHAVE) === "en") aplicar("en"); } catch (erro) {}

  botao.addEventListener("click", function () {
    var proximo = document.documentElement.lang === "en" ? "pt" : "en";
    aplicar(proximo);
    try { localStorage.setItem(CHAVE, proximo); } catch (erro) {}
  });
})();
