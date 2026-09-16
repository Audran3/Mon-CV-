/* =========================================================
   CV Audran — Script minimal (chargé via defer)
   Menu mobile accessible + année courante automatique
   ========================================================= */

(function () {
  "use strict";

  /* --- Menu hamburger mobile --- */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("nav-menu");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);

      // Focus trap : garder le focus dans le menu ouvert
      if (!isOpen) {
        const firstLink = nav.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    // Fermer le menu avec Echap
    nav.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
        toggle.focus();
      }
    });

    // Fermer le menu quand on clique sur un lien
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  /* --- Année courante dans le footer --- */
  var annee = document.getElementById("annee-courante");
  if (annee) {
    annee.textContent = new Date().getFullYear();
  }
})();