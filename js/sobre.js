/* =========================================================
   PA-SPORTS · SCRIPT DA PÁGINA SOBRE
   Mostra uma imagem padrão enquanto a foto do desenvolvedor
   (img/desenvolvedorN.jpg) ainda não foi adicionada.
========================================================= */

(function () {
    "use strict";

    var PADRAO = "img/placeholder.svg";

    function usarPadrao(img) {
        if (img.getAttribute("src") !== PADRAO) img.src = PADRAO;
    }

    document.querySelectorAll(".dev img").forEach(function (img) {
        img.addEventListener("error", function () { usarPadrao(img); });
        // Caso o erro tenha ocorrido antes do script carregar
        if (img.complete && img.naturalWidth === 0) usarPadrao(img);
    });
})();
