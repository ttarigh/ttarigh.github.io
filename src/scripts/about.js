import '../styles/nav.css';
import '../styles/about.css';
import { initNavDropdown } from './nav.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavDropdown();

  const emailLink = document.getElementById('email-link');
  if (emailLink) {
    emailLink.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'tinatarighianwork@gmail.com';
      navigator.clipboard
        .writeText(email)
        .then(() => {
          const originalText = emailLink.innerText;
          emailLink.innerText = 'copied!';
          emailLink.style.backgroundColor = '#ffff00';
          emailLink.style.color = '#000000';
          setTimeout(() => {
            emailLink.innerText = originalText;
            emailLink.style.backgroundColor = '';
            emailLink.style.color = '';
          }, 2000);
        })
        .catch((err) => {
          console.error('Failed to copy email to clipboard', err);
          window.location.href = `mailto:${email}`;
        });
    });
  }

  const bioDrawer = document.getElementById('bio-drawer');
  if (bioDrawer) {
    const bioBadge = bioDrawer.querySelector('.bio-badge');
    bioDrawer.addEventListener('toggle', () => {
      if (bioBadge) {
        bioBadge.textContent = bioDrawer.open ? 'collapse' : 'expand';
      }
      if (bioDrawer.open) {
        setTimeout(() => {
          bioDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      }
    });
  }
});
