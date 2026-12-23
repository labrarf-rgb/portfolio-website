// Applies the saved theme before the page first draws. Loaded by a plain <script> in <head>,
// so it can't import: src/store/theme.test.ts keeps it in step with the store.
(function () {
  var colors = { green: "#0f5134", paper: "#e9e0cd", dark: "#231f19" };
  var theme = "green";
  try {
    var saved = JSON.parse(localStorage.getItem("mahjong:prefs")).theme;
    if (Object.prototype.hasOwnProperty.call(colors, saved)) theme = saved;
  } catch (e) {
    // Nothing saved, damaged or blocked: the default.
  }
  document.documentElement.setAttribute("data-theme", theme);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", colors[theme]);
})();
