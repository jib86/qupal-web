(function initializeThemeModule(namespace) {
const STORAGE_KEY = 'qupal-theme';
const THEME_COLORS = { light: '#f1efe9', dark: '#121212' };

const readStoredTheme = () => {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
};

const storeTheme = (theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable for local files or in strict privacy modes.
  }
};

namespace.initializeTheme = () => {
  const root = document.documentElement;
  const button = document.querySelector('[data-theme-toggle]');
  const metaThemeColor = document.querySelector('meta[name="theme-color"]');

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    button?.setAttribute('aria-pressed', String(theme === 'dark'));
    metaThemeColor?.setAttribute('content', THEME_COLORS[theme]);
  };

  // Light (day) mode is the default until the visitor picks a theme.
  applyTheme(readStoredTheme() || 'light');

  button?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    storeTheme(next);
    applyTheme(next);
  });
};
}(window.QuPAL = window.QuPAL || {}));
