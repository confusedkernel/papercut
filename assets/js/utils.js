window.__papercut = {
  hasSelection: function () {
    var selection = window.getSelection ? window.getSelection() : null;
    return Boolean(selection && String(selection).trim());
  },

  // Index a list keyboard key moves to: Home/End jump to the ends, ArrowDown
  // stops at the last item, ArrowUp returns index - 1 (callers decide what -1
  // means). Returns null for any other key.
  moveIndex: function (key, index, count) {
    if (key === "Home") return 0;
    if (key === "End") return count - 1;
    if (key === "ArrowDown") return Math.min(count - 1, index + 1);
    if (key === "ArrowUp") return index - 1;
    return null;
  },

  // Plays a one-shot CSS animation on `el` when the media `query` starts or
  // stops matching (never on page load). opts: expandClass/collapseClass,
  // expandMs/collapseMs, and an optional onChange(matches) callback.
  animateOnBreakpoint: function (el, query, opts) {
    if (!el || !window.matchMedia) {
      return;
    }
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    var timer = null;

    function clear() {
      el.classList.remove(opts.expandClass, opts.collapseClass);
    }

    window.matchMedia(query).addEventListener("change", function (event) {
      if (opts.onChange) {
        opts.onChange(event.matches);
      }
      clearTimeout(timer);
      clear();
      if (reduceMotion.matches) {
        return;
      }
      // Force a reflow so a quick back-and-forth resize restarts the animation.
      void el.offsetWidth;
      el.classList.add(event.matches ? opts.expandClass : opts.collapseClass);
      timer = setTimeout(clear, event.matches ? opts.expandMs : opts.collapseMs);
    });
  },
};
