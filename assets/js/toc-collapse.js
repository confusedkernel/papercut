(function () {
  // Animates the outside ToC folding away (and back in) when the viewport
  // crosses the 1280px (xl) breakpoint. The CSS lives in toc-timeline.css (.is-toc-*).
  var toc = document.querySelector(".toc-outside");
  if (!toc) {
    return;
  }

  // Stagger index for each row, top to bottom (capped so long ToCs stay snappy).
  var rows = toc.querySelectorAll(".toc-outside__title, .toc a");
  for (var i = 0; i < rows.length; i++) {
    rows[i].style.setProperty("--toc-i", Math.min(i, 8));
  }

  // Durations: longest row animation + max stagger (8 rows x 10ms), plus a 10ms
  // buffer. Keep in sync with the .is-toc-* animations in toc-timeline.css.
  window.__papercut.animateOnBreakpoint(toc, "(min-width: 1280px)", {
    expandClass: "is-toc-expanding",
    collapseClass: "is-toc-collapsing",
    expandMs: 370, // 280ms + 80ms
    collapseMs: 270, // 180ms + 80ms
  });
})();
