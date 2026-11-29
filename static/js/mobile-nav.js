(function () {
  // Closes the <details> mobile menu on Escape, outside click, or nav link click,
  // and keeps the toggle's label in sync with its state.
  var menu = document.querySelector(".mobile-nav");
  if (!menu) {
    return;
  }
  var toggle = menu.querySelector("summary");

  function close(returnFocus) {
    if (!menu.open) {
      return;
    }
    menu.open = false;
    if (returnFocus && toggle) {
      toggle.focus({ preventScroll: true });
    }
  }

  menu.addEventListener("toggle", function () {
    if (toggle) {
      toggle.setAttribute("aria-label", menu.open ? "Close navigation menu" : "Open navigation menu");
    }
  });

  document.addEventListener("keydown", function (event) {
    // The search input handles its own Escape (clearing the query) first.
    if (event.key === "Escape" && !event.defaultPrevented && menu.open) {
      event.preventDefault();
      close(true);
    }
  });

  document.addEventListener("click", function (event) {
    if (menu.open && !menu.contains(event.target)) {
      close(false);
    }
  });

  menu.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (link && menu.contains(link)) {
      close(false);
    }
  });
})();
