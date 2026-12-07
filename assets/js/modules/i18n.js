(function initializeI18nModule(namespace) {
const SUPPORTED_LANGUAGES = new Set(['en', 'es']);
const STORAGE_KEY = 'qupal-language';

const readStoredLanguage = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const storeLanguage = (language) => {
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage can be unavailable for local files or in strict privacy modes.
  }
};

const getInitialLanguage = () => {
  const storedLanguage = readStoredLanguage();

  if (SUPPORTED_LANGUAGES.has(storedLanguage)) {
    return storedLanguage;
  }

  return (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';
};

namespace.initializeLanguage = ({ onChange } = {}) => {
  let currentLanguage = getInitialLanguage();

  const applyLanguage = (requestedLanguage) => {
    currentLanguage = SUPPORTED_LANGUAGES.has(requestedLanguage)
      ? requestedLanguage
      : 'en';

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll('[data-en]').forEach((element) => {
      const translation = element.getAttribute(`data-${currentLanguage}`);
      if (translation !== null) element.innerHTML = translation;
    });

    document.querySelectorAll('[data-aria-en]').forEach((element) => {
      const label = element.getAttribute(`data-aria-${currentLanguage}`);
      if (label !== null) element.setAttribute('aria-label', label);
    });

    document.querySelectorAll('[data-lang]').forEach((button) => {
      const isActive = button.dataset.lang === currentLanguage;
      button.setAttribute('aria-pressed', String(isActive));
      button.classList.toggle('active', isActive);
    });

    storeLanguage(currentLanguage);
    document.documentElement.classList.remove('i18n-pending');
    onChange?.(currentLanguage);
  };

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => applyLanguage(button.dataset.lang));
  });

  applyLanguage(currentLanguage);

  return {
    get language() {
      return currentLanguage;
    },
    applyLanguage,
  };
};
}(window.QuPAL = window.QuPAL || {}));
