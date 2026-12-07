(function initializeNavigationModule(namespace) {
namespace.initializeNavigation = () => {
  const header = document.querySelector('[data-site-header]');
  const progress = document.querySelector('[data-reading-progress]');
  const indexToggle = document.querySelector('.index-toggle');
  const indexPanel = document.querySelector('#siteIndex');
  const indexClose = document.querySelector('.close-index');
  const indexBackdrop = document.querySelector('.index-backdrop');
  const indexLinks = [...document.querySelectorAll('#siteIndex a[href^="#"]')];
  const chapters = [...document.querySelectorAll('section[data-run]')];
  const sectionLinks = [...document.querySelectorAll('[data-section-link]')];
  let currentChapter = null;
  let ticking = false;
  let lastFocused = null;

  const openIndex = () => {
    if (!indexPanel || !indexToggle) return;
    lastFocused = document.activeElement;
    indexPanel.classList.add('is-open');
    indexBackdrop?.classList.add('is-open');
    document.body.classList.add('index-open');
    indexPanel.setAttribute('aria-hidden', 'false');
    indexToggle.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => indexClose?.focus());
  };

  const closeIndex = ({ restoreFocus = true } = {}) => {
    if (!indexPanel || !indexToggle) return;
    indexPanel.classList.remove('is-open');
    indexBackdrop?.classList.remove('is-open');
    document.body.classList.remove('index-open');
    indexToggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus && lastFocused instanceof HTMLElement) lastFocused.focus();
    indexPanel.setAttribute('aria-hidden', 'true');
  };

  indexToggle?.addEventListener('click', () => {
    if (indexPanel?.classList.contains('is-open')) closeIndex();
    else openIndex();
  });
  indexClose?.addEventListener('click', () => closeIndex());
  indexBackdrop?.addEventListener('click', () => closeIndex());
  indexLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const selector = link.getAttribute('href');
      const target = selector ? document.querySelector(selector) : null;
      if (!target) return;
      event.preventDefault();
      closeIndex();
      target.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
      });
      try {
        window.history.pushState(null, '', selector);
      } catch {
        window.location.hash = selector;
      }
    });
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && indexPanel?.classList.contains('is-open')) closeIndex();
  });

  const updateCurrentChapter = () => {
    const readingLine = window.innerHeight * 0.35;
    const nextChapter = chapters.find((chapter) => {
      const bounds = chapter.getBoundingClientRect();
      return bounds.top <= readingLine && bounds.bottom > readingLine;
    }) ?? null;

    if (nextChapter !== currentChapter) {
      currentChapter = nextChapter;
      sectionLinks.forEach((link) => {
        const isCurrent = currentChapter?.id === link.dataset.sectionLink;
        if (isCurrent) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    }
  };

  const render = () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
    const maximumScroll = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = maximumScroll > 0 ? Math.min(100, Math.max(0, window.scrollY / maximumScroll * 100)) : 0;
    if (progress) progress.style.transform = `scaleX(${percentage / 100})`;
    updateCurrentChapter();
    ticking = false;
  };

  const queueRender = () => {
    if (ticking) return;
    requestAnimationFrame(render);
    ticking = true;
  };

  window.addEventListener('scroll', queueRender, { passive: true });
  window.addEventListener('resize', queueRender, { passive: true });
  render();
};
}(window.QuPAL = window.QuPAL || {}));
