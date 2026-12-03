import '../styles/boringversion.css';
import { fetchSheetCsv, formatMarkdown, parseCsvProjects } from './sheets.js';

function renderColumn(selector, heading, projects, extraHtml = '') {
  if (!projects || projects.length === 0) return;
  const col = document.querySelector(selector);
  if (!col) return;

  let html = `<h2 class="column-heading">${heading}</h2>`;
  projects.forEach((proj) => {
    const titleDisplay = proj.year ? `${proj.title} (${proj.year})` : proj.title;
    html += '<article class="item-block">';
    if (proj.links.length === 1 && !proj.description) {
      html += `<h3 class="item-title"><a href="${proj.links[0].url}" target="_blank" rel="noopener noreferrer">${titleDisplay}</a></h3>`;
    } else {
      html += `<h3 class="item-title">${titleDisplay}</h3>`;
    }

    if (proj.description) {
      html += formatMarkdown(proj.description, 'item-desc');
    }

    if (proj.links.length > 0) {
      const linksHtml = proj.links
        .map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
        .join(' / ');
      html += `<p class="item-desc" style="font-size: 13.5px; color: #666666;">(${linksHtml})</p>`;
    }

    html += '</article>';
  });

  html += extraHtml;
  col.innerHTML = html;
}

function loadGoogleSheetData() {
  fetchSheetCsv('work')
    .then((text) => renderColumn('.column-work', 'work', parseCsvProjects(text)))
    .catch((err) => console.warn('Using static fallback for work:', err));

  const denFooter = `
    <article class="item-block">
      <h3 class="item-title"><a href="den.html">hoarder den</a></h3>
      <p class="item-desc">An archive of early projects and experiments from before all this.</p>
    </article>
  `;

  fetchSheetCsv('art')
    .then((text) => renderColumn('.column-art', 'art', parseCsvProjects(text), denFooter))
    .catch((err) => console.warn('Using static fallback for art:', err));
}

function initScrollEffects() {
  const configs = [
    { el: document.querySelector('.column-work'), cls: 'scrolling-work' },
    { el: document.querySelector('.column-art'), cls: 'scrolling-art' },
    { el: document.querySelector('.column-about'), cls: 'scrolling-about' },
  ];

  let scrollTimeout = null;
  let currentClass = '';

  function onScrollActive(cls) {
    if (window.innerWidth <= 768) return;

    if (currentClass !== cls) {
      if (currentClass) document.body.classList.remove(currentClass);
      document.body.classList.add(cls);
      currentClass = cls;
    }

    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      if (currentClass) {
        document.body.classList.remove(currentClass);
        currentClass = '';
      }
    }, 180);
  }

  configs.forEach(({ el, cls }) => {
    if (!el) return;
    el.addEventListener('scroll', () => onScrollActive(cls), { passive: true });
    el.addEventListener('wheel', () => onScrollActive(cls), { passive: true });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initScrollEffects();
  loadGoogleSheetData();
});
