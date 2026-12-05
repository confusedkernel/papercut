(function () {
  // Makes [data-card-href] cards behave like links: click or Enter/Space on the
  // card navigates, unless the event came from a control inside it or the user is
  // selecting text. Search results built later (search-core.js) set their own
  // role/tabindex; the delegated listeners below cover them too.
  var cardSelector = "[data-card-href]";
  var hasSelection = window.__papercut.hasSelection;

  function shouldIgnore(target) {
    return !!target.closest("a, button, input, textarea, select, summary, label, [data-no-card-nav]");
  }

  function getCard(event) {
    var target = event.target;
    if (!target || !target.closest || event.defaultPrevented || shouldIgnore(target)) {
      return null;
    }
    var card = target.closest(cardSelector);
    return card && card.getAttribute("data-card-href") ? card : null;
  }

  document.querySelectorAll(cardSelector).forEach(function (card) {
    if (!card.getAttribute("data-card-href")) {
      return;
    }
    if (!card.hasAttribute("role")) {
      card.setAttribute("role", "link");
    }
    if (!card.hasAttribute("tabindex")) {
      card.setAttribute("tabindex", "0");
    }
  });

  document.addEventListener("click", function (event) {
    var card = getCard(event);
    if (card && !hasSelection()) {
      window.location.href = card.getAttribute("data-card-href");
    }
  });

  document.addEventListener("keydown", function (event) {
    var card = getCard(event);
    if (!card || (event.key !== "Enter" && event.key !== " ")) {
      return;
    }
    event.preventDefault();
    if (!hasSelection()) {
      window.location.href = card.getAttribute("data-card-href");
    }
  });
})();
