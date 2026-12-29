(function () {
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  if (!btn) return;

  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  function currentTheme() {
    return root.dataset.theme || (mq.matches ? "dark" : "light");
  }

  function render() {
    var isDark = currentTheme() === "dark";
    var label = isDark ? "Switch to light theme" : "Switch to dark theme";
    btn.setAttribute("aria-label", label);
    btn.title = label;
  }

  btn.addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
    render();
  });

  if (mq.addEventListener) {
    mq.addEventListener("change", function () {
      if (!root.dataset.theme) render();
    });
  }

  render();
})();
