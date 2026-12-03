import '../styles/index.css';
import {
  GOOGLE_SHEET_ID,
  formatTextWithLinks,
  parseGvizRnResponse,
} from './sheets.js';

const GOOGLE_SHEET_TAB_NAME = '';

const DEFAULT_RN_DATA = {
  intro: 'Currently working on upcoming exhibitions and projects. Follow along on [instagram](https://www.instagram.com/).',
  events: [
    {
      title: 'Upcoming Project',
      description: 'Connect your Google Sheet to update this list automatically.',
      link: '',
    },
  ],
};

function handleImageHover(imageId, hoverSrc, bgColor) {
  const image = document.getElementById(imageId);
  if (image) image.src = hoverSrc;
  document.body.style.background = bgColor;
}

function handleImageLeave(imageId, normalSrc) {
  const image = document.getElementById(imageId);
  if (image) image.src = normalSrc;
  document.body.style.background = 'linear-gradient(to bottom, white, #999 258.64%)';
}

function adjustScales() {
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let fontSize = 200;
  if (vw < 1143) {
    fontSize = Math.max(123, 0.277 * vw - 116);
  }
  const scale = Math.max(0.5, 0.002 * vh + 0.07);

  const titleEl = document.querySelector('.title');
  const imagesEl = document.querySelector('.images');
  if (titleEl) titleEl.style.fontSize = `${fontSize}px`;
  if (imagesEl) imagesEl.style.transform = `translateX(-50%) scale(${scale})`;
}

function init() {
  adjustScales();

  // Hover label for clickable letter links
  const label = document.getElementById('label');
  document.querySelectorAll('.clickable[data-label]').forEach((el) => {
    el.addEventListener('mouseover', () => {
      if (!label) return;
      label.textContent = el.dataset.label;
      const rect = el.getBoundingClientRect();
      label.style.left = `${rect.right + 5}px`;
      label.style.top = `${rect.bottom + 5}px`;
      label.style.display = 'block';
    });
    el.addEventListener('mouseout', () => {
      if (label) label.style.display = 'none';
    });
  });

  // Hand & bunny hover states
  const handArea = document.getElementById('handHoverArea');
  if (handArea) {
    handArea.addEventListener('mouseover', () =>
      handleImageHover('handImage', 'splash/handhover.webp', '#fffc00')
    );
    handArea.addEventListener('mouseout', () =>
      handleImageLeave('handImage', 'splash/hand.webp')
    );
  }

  const bunnyArea = document.getElementById('bunnyHoverArea');
  if (bunnyArea) {
    bunnyArea.addEventListener('mouseover', () =>
      handleImageHover('bunnyImage', 'splash/bunnyhover.webp', '#ff5757')
    );
    bunnyArea.addEventListener('mouseout', () =>
      handleImageLeave('bunnyImage', 'splash/bunny.webp')
    );
  }

  // RN Modal
  const modalOverlay = document.getElementById('rnModalOverlay');
  const rnButton = document.querySelector('.nav-box.rn');
  const closeModal = document.getElementById('closeModal');
  const modalBody = document.getElementById('modalBody');

  function populateModal(data) {
    if (!modalBody) return;
    let bodyHtml = '';
    const introText = data.intro || data.description || '';
    if (introText) {
      if (data.instagramUrl && !introText.includes('href=')) {
        bodyHtml += `<p>${formatTextWithLinks(
          introText.replace(
            'instagram',
            `<a href="${data.instagramUrl}" target="_blank" rel="noopener noreferrer" style="color: white; text-decoration: underline;">instagram</a>`
          )
        )}</p>`;
      } else {
        bodyHtml += `<p>${formatTextWithLinks(introText)}</p>`;
      }
    }

    if (data.events && data.events.length > 0) {
      bodyHtml += '<ul>';
      data.events.forEach((ev) => {
        if (!ev.title && !ev.description) return;
        bodyHtml += '<li>';
        if (ev.title) {
          if (ev.link) {
            bodyHtml += `<span><a href="${ev.link}" target="_blank" rel="noopener noreferrer" style="color: inherit; text-decoration: underline;">${ev.title}</a></span>`;
          } else {
            bodyHtml += `<span>${ev.title}</span>`;
          }
        }
        if (ev.description) {
          bodyHtml += `<p>${formatTextWithLinks(ev.description)}</p>`;
        }
        bodyHtml += '</li>';
      });
      bodyHtml += '</ul>';
    }

    modalBody.innerHTML = bodyHtml;
  }

  function loadFallbackRn() {
    fetch('rn.json')
      .then((res) => {
        if (!res.ok) throw new Error('No local rn.json');
        return res.json();
      })
      .then(populateModal)
      .catch(() => populateModal(DEFAULT_RN_DATA));
  }

  function loadModalData() {
    let gvizUrl = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?tqx=out:json&t=${Date.now()}`;
    if (GOOGLE_SHEET_TAB_NAME) {
      gvizUrl += `&sheet=${encodeURIComponent(GOOGLE_SHEET_TAB_NAME)}`;
    }

    fetch(gvizUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Network error fetching sheet');
        return res.text();
      })
      .then((text) => populateModal(parseGvizRnResponse(text)))
      .catch((err) => {
        console.warn('Could not load RN from Google Sheet, falling back to rn.json:', err);
        loadFallbackRn();
      });
  }

  if (rnButton && modalOverlay) {
    rnButton.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.style.display = 'flex';
      rnButton.style.visibility = 'hidden';
      loadModalData();
    });
  }

  function hideModal() {
    if (modalOverlay) modalOverlay.style.display = 'none';
    if (rnButton) rnButton.style.visibility = 'visible';
  }

  if (closeModal) closeModal.addEventListener('click', hideModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) hideModal();
    });
  }

  loadModalData();
}

window.addEventListener('resize', adjustScales);
document.addEventListener('DOMContentLoaded', init);
