// Theme toggle (dark/light)
(function () {
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  function getPreferred() {
    const saved = localStorage.getItem('lux-theme');
    if (saved) return saved;
    if (window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
    return 'dark';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem('lux-theme', theme);
    if (toggle) {
      toggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    }
  }

  // Init
  setTheme(getPreferred());

  if (toggle) {
    toggle.addEventListener('click', function () {
      const current = html.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
})();
