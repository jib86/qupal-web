(function initializeProfilesModule(namespace) {
namespace.initializeProfiles = () => {
  const dialog = document.querySelector('#profileDialog');
  const cards = [...document.querySelectorAll('.member-card')];
  if (!dialog || typeof dialog.showModal !== 'function' || !cards.length) return;

  const photoSlot = dialog.querySelector('[data-profile-photo]');
  const roleSlot = dialog.querySelector('[data-profile-role]');
  const nameSlot = dialog.querySelector('[data-profile-name]');
  const emailSlot = dialog.querySelector('[data-profile-email]');
  const bodySlot = dialog.querySelector('[data-profile-body]');
  const closeButton = dialog.querySelector('.profile-close');
  const root = document.documentElement;

  const copyTranslations = (from, to) => {
    ['data-en', 'data-es'].forEach((attribute) => {
      if (from.hasAttribute(attribute)) to.setAttribute(attribute, from.getAttribute(attribute));
      else to.removeAttribute(attribute);
    });
  };

  const fill = (card) => {
    const image = card.querySelector('.member-photo img');
    const role = card.querySelector('.role');
    const email = card.dataset.email;
    const profile = card.querySelector('.member-profile');

    photoSlot.replaceChildren();
    if (image) {
      const copy = document.createElement('img');
      copy.src = image.getAttribute('src');
      copy.alt = image.getAttribute('alt') || '';
      copy.width = 240;
      copy.height = 240;
      photoSlot.append(copy);
    }

    roleSlot.innerHTML = role ? role.innerHTML : '';
    if (role) copyTranslations(role, roleSlot);

    nameSlot.textContent = card.querySelector('.member-open')?.textContent.trim() || '';

    emailSlot.hidden = !email;
    if (email) {
      emailSlot.href = `mailto:${email}`;
      emailSlot.textContent = email;
    }

    bodySlot.replaceChildren(...(profile ? [...profile.children].map((node) => node.cloneNode(true)) : []));
    bodySlot.hidden = !bodySlot.children.length;
  };

  const open = (card) => {
    fill(card);
    root.classList.add('profile-open');
    dialog.showModal();
  };

  cards.forEach((card) => {
    const trigger = card.querySelector('.member-open');
    trigger?.addEventListener('click', () => open(card));
  });

  const unlockScroll = () => root.classList.remove('profile-open');
  const close = () => {
    dialog.close();
    unlockScroll();
  };

  closeButton?.addEventListener('click', close);

  // A click on the dimmed area around the sheet lands on the <dialog> itself.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  // Escape and any other way of closing the dialog.
  dialog.addEventListener('close', unlockScroll);
  dialog.addEventListener('cancel', unlockScroll);
};
}(window.QuPAL = window.QuPAL || {}));
