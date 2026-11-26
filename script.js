/* =========================================================
   CV Audran — Navigation façon menu Paramètres de console
   - un panneau affiché à la fois (lien partageable via #ancre)
   - navigation clavier : ↑ ↓ pour se déplacer, → / Entrée pour
     entrer dans un panneau, ← / Échap pour revenir au menu
   - horloge en direct, année courante, impression dépliée
   ========================================================= */

(function () {
  "use strict";

  var menuItems = Array.prototype.slice.call(document.querySelectorAll(".menu-item"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".panel"));
  var ITEM_SELECTOR = ".option[tabindex], a.option, .option-entry > summary, .btn";

  if (!menuItems.length || !panels.length) return;

  function findPanel(id) {
    for (var i = 0; i < panels.length; i++) {
      if (panels[i].id === id) return panels[i];
    }
    return null;
  }

  function activePanel() {
    return document.querySelector(".panel.is-active");
  }

  function activeMenuItem() {
    return document.querySelector(".menu-item.is-active");
  }

  /* Sur mobile, le menu défile horizontalement : centrer l'élément actif
     sans faire défiler la page verticalement */
  function revealInMenu(item) {
    var list = item.closest(".menu-list");
    if (!list || list.scrollWidth <= list.clientWidth) return;
    var li = item.parentNode;
    list.scrollLeft = li.offsetLeft - (list.clientWidth - li.offsetWidth) / 2;
  }

  /* --- Affiche une catégorie --- */
  function activate(id, updateHash) {
    var panel = findPanel(id) || panels[0];
    id = panel.id;

    panels.forEach(function (p) {
      p.classList.toggle("is-active", p === panel);
    });

    menuItems.forEach(function (item) {
      var on = item.getAttribute("data-target") === id;
      item.classList.toggle("is-active", on);
      if (on) {
        item.setAttribute("aria-current", "page");
        revealInMenu(item);
      } else {
        item.removeAttribute("aria-current");
      }
    });

    if (updateHash && window.history && history.replaceState) {
      history.replaceState(null, "", "#" + id);
    }
  }

  function panelItems() {
    var panel = activePanel();
    return panel ? Array.prototype.slice.call(panel.querySelectorAll(ITEM_SELECTOR)) : [];
  }

  function focusFirstPanelItem() {
    var items = panelItems();
    if (items.length) items[0].focus();
  }

  /* --- Clics sur le menu --- */
  menuItems.forEach(function (item) {
    item.addEventListener("click", function (e) {
      e.preventDefault();
      activate(item.getAttribute("data-target"), true);
    });
  });

  /* --- Navigation clavier --- */
  document.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    var current = document.activeElement;
    var inMenu = menuItems.indexOf(current) !== -1;
    var items = panelItems();
    var inPanel = items.indexOf(current) !== -1;
    var index;

    if (inMenu) {
      index = menuItems.indexOf(current);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        var step = e.key === "ArrowDown" ? 1 : -1;
        var next = menuItems[(index + step + menuItems.length) % menuItems.length];
        activate(next.getAttribute("data-target"), true);
        next.focus();
      } else if (e.key === "ArrowRight" || e.key === "Enter") {
        e.preventDefault();
        activate(current.getAttribute("data-target"), true);
        focusFirstPanelItem();
      }
      return;
    }

    if (inPanel) {
      index = items.indexOf(current);
      if (e.key === "ArrowDown" && index < items.length - 1) {
        e.preventDefault();
        items[index + 1].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (index > 0) {
          items[index - 1].focus();
        } else {
          activeMenuItem().focus();
        }
      } else if (e.key === "ArrowLeft" || e.key === "Escape" || e.key === "Backspace") {
        e.preventDefault();
        activeMenuItem().focus();
      }
      return;
    }

    /* Focus ailleurs (page tout juste chargée) : les flèches entrent dans le menu */
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      activeMenuItem().focus();
    }
  });

  /* --- Ancre dans l'URL (#experience, #contact, ...) --- */
  window.addEventListener("hashchange", function () {
    activate(location.hash.slice(1), false);
  });

  activate(location.hash.slice(1), false);

  /* --- Horloge de la barre supérieure --- */
  var horloge = document.getElementById("horloge");
  function majHorloge() {
    var d = new Date();
    var h = String(d.getHours()).padStart(2, "0");
    var m = String(d.getMinutes()).padStart(2, "0");
    horloge.textContent = h + ":" + m;
    horloge.setAttribute("datetime", h + ":" + m);
  }
  if (horloge) {
    majHorloge();
    setInterval(majHorloge, 15000);
  }

  /* --- Année courante --- */
  var annee = document.getElementById("annee-courante");
  if (annee) annee.textContent = new Date().getFullYear();

  /* --- Impression : tout déplier, puis restaurer --- */
  var fermes = [];
  window.addEventListener("beforeprint", function () {
    fermes = Array.prototype.slice.call(document.querySelectorAll("details:not([open])"));
    fermes.forEach(function (d) { d.open = true; });
  });
  window.addEventListener("afterprint", function () {
    fermes.forEach(function (d) { d.open = false; });
    fermes = [];
  });
})();
