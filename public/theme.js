/* Sets the light or dark look before the first paint, from the saved choice or the system. */
(function () {
  var root = document.documentElement;
  var saved = null;
  try {
    saved = localStorage.getItem('kebab-theme');
  } catch (error) {
    /* Private windows may refuse storage. The system setting is used then. */
  }
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'dark' : 'light';
})();
