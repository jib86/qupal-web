(function initializeApplication(namespace) {
const {
  initializeLanguage,
  initializeNavigation,
  initializeProfiles,
  initializeReveal,
  initializeTextures,
  initializeTheme,
} = namespace;

initializeTextures();
initializeTheme();
initializeReveal();
initializeLanguage();
initializeNavigation();
initializeProfiles();

// SVG (SMIL) animations do not follow CSS, so pause them explicitly for
// visitors who ask for reduced motion.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const syncSvgAnimations = () => {
  document.querySelectorAll('svg').forEach((svg) => {
    if (typeof svg.pauseAnimations !== 'function') return;
    if (reducedMotion.matches) svg.pauseAnimations();
    else svg.unpauseAnimations();
  });
};
syncSvgAnimations();
reducedMotion.addEventListener?.('change', syncSvgAnimations);

const year = document.querySelector('#yr');
if (year) year.textContent = new Date().getFullYear();
}(window.QuPAL = window.QuPAL || {}));
