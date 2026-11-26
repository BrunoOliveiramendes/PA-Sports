/* =========================================================
   PA-SPORTS · SCRIPT DA PÁGINA DOWNLOADS
   Evita um link quebrado enquanto o endereço real do
   aplicativo não tiver sido colocado em downloads.html.
========================================================= */

(function () {
    "use strict";

    var link = document.getElementById("appLink");
    var status = document.getElementById("appStatus");

    link.addEventListener("click", function (e) {
        if (link.getAttribute("href") === "LINK_DO_APLICATIVO") {
            e.preventDefault();
            status.textContent = "O link do aplicativo ainda não foi disponibilizado. Volte em breve!";
        }
    });
})();
