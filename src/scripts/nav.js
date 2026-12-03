/**
 * Shared dropdown navigation menu controller.
 */
export function initNavDropdown() {
  const navTrigger = document.getElementById('navTrigger');
  const navMenu = document.getElementById('navMenu');
  if (!navTrigger || !navMenu) return;

  function toggleNavDropdown(e) {
    if (e) e.stopPropagation();
    const isOpen = navMenu.classList.toggle('is-open');
    navTrigger.classList.toggle('is-active', isOpen);
    navTrigger.setAttribute('aria-expanded', String(isOpen));
  }

  function closeNavDropdown() {
    navMenu.classList.remove('is-open');
    navTrigger.classList.remove('is-active');
    navTrigger.setAttribute('aria-expanded', 'false');
  }

  navTrigger.addEventListener('click', toggleNavDropdown);

  document.addEventListener('click', (e) => {
    if (!navTrigger.contains(e.target) && !navMenu.contains(e.target)) {
      closeNavDropdown();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeNavDropdown();
    }
  });
}
