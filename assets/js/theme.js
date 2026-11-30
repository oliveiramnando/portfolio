(function () {
  var root = document.documentElement;

  // Light/dark toggle. Defaults to the OS setting; remembers the visitor's choice.
  var btn = document.querySelector(".theme-toggle");
  if (btn) {
    btn.addEventListener("click", function () {
      var t = root.getAttribute("data-theme") ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      var next = t === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // Live New York time wherever [data-nyc-time] appears.
  var slots = document.querySelectorAll("[data-nyc-time]");
  if (!slots.length || !window.Intl) return;
  var fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York", hour: "numeric", minute: "2-digit", timeZoneName: "short"
  });
  function tick() {
    var s = fmt.format(new Date());
    slots.forEach(function (el) {
      el.textContent = s;
      var wrap = el.closest(".nyc-time");
      if (wrap) wrap.hidden = false;
    });
  }
  tick();
  setInterval(tick, 15000);
})();
