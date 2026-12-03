import '../styles/nav.css';
import '../styles/den.css';
import { initNavDropdown } from './nav.js';
import { denProjects as projects, denLayoutPositions as layoutPositions } from '../data/den-projects.js';

let currentModalIndex = 0;

function init() {
  initNavDropdown();

  const playground = document.getElementById('playground');
  const modalOverlay = document.getElementById('projectModalOverlay');
  if (!playground || !modalOverlay) return;

  function openModal(index) {
    currentModalIndex = index;
    const proj = projects[index];
    if (!proj) return;

    document.getElementById('modalImage').src = proj.image;
    document.getElementById('modalImage').alt = proj.title;
    document.getElementById('modalTitle').textContent = proj.title;
    document.getElementById('modalCategory').textContent = proj.category;
    document.getElementById('modalYear').textContent = proj.year;
    document.getElementById('modalDesc').innerHTML = proj.description || '';

    const bodyEl = document.getElementById('modalBody');
    if (proj.body && proj.body.trim()) {
      bodyEl.innerHTML = proj.body;
      bodyEl.style.display = 'block';
    } else {
      bodyEl.innerHTML = '';
      bodyEl.style.display = 'none';
    }

    const linkBtn = document.getElementById('modalLink');
    const linkText = document.getElementById('modalLinkText');
    if (proj.link && proj.link.trim()) {
      linkBtn.href = proj.link;
      linkText.textContent = proj.linkText || 'Open Project';
      linkBtn.style.display = 'inline-flex';
    } else {
      linkBtn.style.display = 'none';
    }

    modalOverlay.classList.add('is-open');
  }

  function closeModal() {
    modalOverlay.classList.remove('is-open');
  }

  function nextProject() {
    openModal((currentModalIndex + 1) % projects.length);
  }

  function prevProject() {
    openModal((currentModalIndex - 1 + projects.length) % projects.length);
  }

  function renderCrowdedStickers() {
    document.querySelectorAll('.sticker-item').forEach((e) => e.remove());
    const isMobile = window.innerWidth <= 768;

    projects.forEach((proj, idx) => {
      const pos = layoutPositions[idx % layoutPositions.length];
      const el = document.createElement('div');
      el.className = 'sticker-item' + (pos.isLarge ? ' is-large' : '');
      el.dataset.index = idx;

      if (!isMobile) {
        el.style.top = pos.top;
        el.style.left = pos.left;
      }
      el.style.transform = `rotate(${pos.rot}deg)`;
      el.style.zIndex = idx + 1;
      el.innerHTML = `<img class="sticker-img" src="${proj.image}" alt="${proj.title}" loading="lazy" />`;
      el.addEventListener('click', () => openModal(idx));
      playground.appendChild(el);
    });
  }

  document.getElementById('modalCloseBtn')?.addEventListener('click', closeModal);
  document.getElementById('modalNextBtn')?.addEventListener('click', nextProject);
  document.getElementById('modalPrevBtn')?.addEventListener('click', prevProject);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  window.addEventListener('keydown', (e) => {
    if (!modalOverlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') nextProject();
    if (e.key === 'ArrowLeft') prevProject();
  });

  window.addEventListener('resize', renderCrowdedStickers);
  renderCrowdedStickers();
}

document.addEventListener('DOMContentLoaded', init);
