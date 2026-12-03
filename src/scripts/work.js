import '../styles/nav.css';
import '../styles/work.css';
import { initNavDropdown } from './nav.js';

let projectCards = [];
let tocLinks = [];
let tocContainer = null;

function updateActiveToc() {
  if (projectCards.length === 0) return;
  const viewportReadingLine = window.innerHeight * 0.45;
  let bestCard = projectCards[0];
  let minDistance = Infinity;

  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
    bestCard = projectCards[projectCards.length - 1];
  } else {
    for (let i = 0; i < projectCards.length; i++) {
      const card = projectCards[i];
      const rect = card.getBoundingClientRect();

      if (rect.top <= viewportReadingLine && rect.bottom >= viewportReadingLine) {
        bestCard = card;
        break;
      }

      const cardCenter = (rect.top + rect.bottom) / 2;
      const dist = Math.abs(cardCenter - viewportReadingLine);
      if (dist < minDistance) {
        minDistance = dist;
        bestCard = card;
      }
    }
  }

  const activeCardId = bestCard ? bestCard.id : '';

  tocLinks.forEach((link) => {
    const href = link.getAttribute('href').substring(1);
    if (href === activeCardId) {
      link.classList.add('is-active');
      if (tocContainer) {
        const linkTop = link.offsetTop;
        const containerHeight = tocContainer.clientHeight;
        if (linkTop < tocContainer.scrollTop || linkTop > tocContainer.scrollTop + containerHeight - 40) {
          tocContainer.scrollTo({
            top: linkTop - containerHeight / 2,
            behavior: 'smooth',
          });
        }
      }
    } else {
      link.classList.remove('is-active');
    }
  });
}

function initScrollSpy() {
  projectCards = Array.from(document.querySelectorAll('.project-card'));
  tocLinks = Array.from(document.querySelectorAll('.toc-link'));
  tocContainer = document.querySelector('.toc-container');
  updateActiveToc();
}

/**
 * Play looping project videos only when near the viewport to keep scrolling fast.
 */
function initLazyVideos() {
  const videos = document.querySelectorAll('video.project-img');
  if (!videos.length || typeof IntersectionObserver === 'undefined') return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: '250px 0px' }
  );

  videos.forEach((v) => observer.observe(v));
}

function init() {
  initNavDropdown();

  const scrollDownBtn = document.getElementById('scrollDownBtn');
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const workFeed = document.getElementById('work-feed');
      if (workFeed) workFeed.scrollIntoView({ behavior: 'smooth' });
    });
  }

  initScrollSpy();
  initLazyVideos();
}

window.addEventListener('scroll', updateActiveToc, { passive: true });
window.addEventListener('resize', updateActiveToc, { passive: true });
document.addEventListener('DOMContentLoaded', init);

window.addEventListener('load', () => {
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'auto' });
        updateActiveToc();
      }, 50);
    }
  }
});
