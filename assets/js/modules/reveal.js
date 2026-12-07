(function initializeRevealModule(namespace) {
namespace.initializeReveal = () => {
  const elements = [...document.querySelectorAll('.rv')];

  if (
    !('IntersectionObserver' in window)
    || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const revealLimit = window.innerHeight - 40;
  elements.forEach((element) => {
    const bounds = element.getBoundingClientRect();
    if (bounds.top < revealLimit && bounds.bottom > 0) {
      element.classList.add('in');
    }
  });

  document.documentElement.classList.add('motion-enabled');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, {
    rootMargin: '0px 0px -40px',
    threshold: 0.08,
  });

  elements
    .filter((element) => !element.classList.contains('in'))
    .forEach((element) => observer.observe(element));
};
}(window.QuPAL = window.QuPAL || {}));
