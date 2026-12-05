(function () {
  // Animates the desktop nav folding into the burger (and back out) when the
  // viewport crosses the 860px breakpoint. The CSS lives in chrome.css (.is-nav-*).
  var header = document.querySelector(".site-header");
  if (!header) {
    return;
  }
  var mobileMenu = header.querySelector(".mobile-nav");

  window.__papercut.animateOnBreakpoint(header, "(min-width: 861px)", {
    expandClass: "is-nav-expanding",
    collapseClass: "is-nav-collapsing",
    expandMs: 520,
    collapseMs: 520,
    onChange: function (wide) {
      if (wide && mobileMenu && mobileMenu.open) {
        mobileMenu.open = false;
      }
    },
  });
})();
