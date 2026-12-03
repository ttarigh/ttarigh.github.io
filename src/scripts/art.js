import '../styles/nav.css';
import '../styles/art.css';
import { initNavDropdown } from './nav.js';

function bindArtTableEvents() {
  const projectRows = document.querySelectorAll('.project-row');
  const imageStage = document.querySelector('.image-stage');
  const isMobile =
    window.innerWidth <= 768 ||
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  let isAnyProjectExpanded = false;

  if (!isMobile && imageStage) {
    imageStage.innerHTML = '';
    const previewImage = document.createElement('img');
    imageStage.appendChild(previewImage);

    projectRows.forEach((row) => {
      row.addEventListener('mouseenter', function () {
        if (isAnyProjectExpanded) return;
        const imgPath = this.getAttribute('data-preview-image');
        if (imgPath) {
          previewImage.src = imgPath;
          previewImage.classList.add('visible');
        }
      });

      row.addEventListener('mousemove', function (e) {
        if (isAnyProjectExpanded) return;
        if (previewImage.classList.contains('visible')) {
          previewImage.style.left = `${e.clientX}px`;
          previewImage.style.top = `${e.clientY}px`;
        }
      });

      row.addEventListener('mouseleave', function () {
        previewImage.classList.remove('visible');
      });
    });
  }

  projectRows.forEach((row) => {
    row.addEventListener('click', function () {
      const projectId = this.getAttribute('data-project-id');
      const detailsRow = document.getElementById(`${projectId}-details`);
      if (!detailsRow) return;

      const isActive = this.classList.contains('active-row');

      document.querySelectorAll('.project-details').forEach((d) => {
        d.style.display = 'none';
      });
      document.querySelectorAll('.project-row').forEach((r) => {
        r.classList.remove('active-row');
      });

      if (!isActive) {
        detailsRow.style.display = 'table-row';
        this.classList.add('active-row');
        isAnyProjectExpanded = true;

        if (imageStage) {
          const previewImg = imageStage.querySelector('img');
          if (previewImg) previewImg.classList.remove('visible');
        }

        setTimeout(() => {
          detailsRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 50);
      } else {
        isAnyProjectExpanded = false;
      }
    });
  });

  if (isMobile) {
    projectRows.forEach((row) => {
      const title = row.querySelector('.col-project')?.textContent || '';
      if (title.includes('☆')) {
        const projectId = row.getAttribute('data-project-id');
        const detailsRow = document.getElementById(`${projectId}-details`);
        if (detailsRow) {
          detailsRow.style.display = 'table-row';
          row.classList.add('active-row');
          isAnyProjectExpanded = true;
        }
      }
    });
  }
}

function initLetterMorph() {
  const PHRASE = 'Tina Tarighian is an artist using technology';
  const HERO_LINES = ['Tina Tarighian', 'is an artist', 'using technology'];

  const heroSplash = document.getElementById('artHeroSplash');
  const heroTitle = document.getElementById('artHeroTitle');
  const letterStage = document.getElementById('artLetterStage');
  const blurbCard = document.getElementById('artBlobCard');
  const blurbLead = document.getElementById('blurbTargetLead');
  const blurbRemaining = document.getElementById('blurbRemainingText');

  if (!heroSplash || !heroTitle || !letterStage || !blurbCard || !blurbLead) return;

  function generateRandomRanks(n) {
    const arr = Array.from({ length: n }, (_, i) => i);
    let seed = 42;
    function random() {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    }
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    const ranks = [];
    arr.forEach((idx, r) => {
      ranks[idx] = r;
    });
    return ranks;
  }

  const ranks = generateRandomRanks(PHRASE.length);
  let chars = [];
  let letterElements = [];
  let heroCharSpans = [];
  let blurbCharSpans = [];

  function buildDOM() {
    heroTitle.innerHTML = '';
    heroCharSpans = [];
    HERO_LINES.forEach((line, lineIdx) => {
      const lineDiv = document.createElement('div');
      lineDiv.className = 'hero-title-line';
      for (let i = 0; i < line.length; i++) {
        const span = document.createElement('span');
        span.textContent = line[i];
        if (line[i] === ' ') span.innerHTML = '&nbsp;';
        if (line === 'is an artist' && line[i] === 'r' && line[i + 1] === 't') {
          span.style.marginRight = '0.06em';
        }
        lineDiv.appendChild(span);
        heroCharSpans.push(span);
      }

      if (lineIdx === HERO_LINES.length - 1) {
        const arrow = document.createElement('a');
        arrow.href = '#artProjects';
        arrow.className = 'art-hero-arrow';
        arrow.id = 'heroArrow';
        arrow.setAttribute('aria-label', 'Scroll to art projects');
        arrow.textContent = ' ⤵';
        lineDiv.appendChild(arrow);
      }

      heroTitle.appendChild(lineDiv);

      if (lineIdx < HERO_LINES.length - 1) {
        const brSpan = document.createElement('span');
        brSpan.innerHTML = '&nbsp;';
        brSpan.style.display = 'inline-block';
        brSpan.style.width = '0px';
        lineDiv.appendChild(brSpan);
        heroCharSpans.push(brSpan);
      }
    });

    blurbLead.innerHTML = '';
    blurbCharSpans = [];
    for (let i = 0; i < PHRASE.length; i++) {
      const span = document.createElement('span');
      span.textContent = PHRASE[i];
      if (PHRASE[i] === ' ') span.innerHTML = '&nbsp;';
      if (PHRASE.slice(i).startsWith('rtist') && PHRASE[i] === 'r') {
        span.style.marginRight = '0.06em';
      }
      blurbLead.appendChild(span);
      blurbCharSpans.push(span);
    }

    letterStage.innerHTML = '';
    letterElements = [];
    for (let i = 0; i < PHRASE.length; i++) {
      const el = document.createElement('span');
      el.className = 'art-morph-char';
      el.textContent = PHRASE[i];
      if (PHRASE[i] === ' ') el.innerHTML = '&nbsp;';
      letterStage.appendChild(el);
      letterElements.push(el);
    }

    chars = [];
    for (let i = 0; i < PHRASE.length; i++) {
      chars.push({
        char: PHRASE[i],
        rank: ranks[i],
        heroSpan: heroCharSpans[i] || heroCharSpans[heroCharSpans.length - 1],
        blurbSpan: blurbCharSpans[i],
        heroX0: 0,
        heroY0: 0,
        fontSize0: 72,
        blurbX1: 0,
        blurbY1: 0,
        fontSize1: 22,
        scaleRatio: 0.3,
      });
    }
  }

  buildDOM();

  function measurePositions() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft;

    chars.forEach((item, idx) => {
      if (item.heroSpan) {
        const hRect = item.heroSpan.getBoundingClientRect();
        item.heroX0 = hRect.left + scrollX;
        item.heroY0 = hRect.top + scrollY;
        item.fontSize0 = parseFloat(window.getComputedStyle(item.heroSpan).fontSize) || 72;
      }
      if (item.blurbSpan) {
        const bRect = item.blurbSpan.getBoundingClientRect();
        item.blurbX1 = bRect.left + scrollX;
        item.blurbY1 = bRect.top + scrollY;
        item.fontSize1 = parseFloat(window.getComputedStyle(item.blurbSpan).fontSize) || 22;
        item.scaleRatio = item.fontSize0 > 0 ? item.fontSize1 / item.fontSize0 : 0.3;
      }

      const el = letterElements[idx];
      if (el) el.style.fontSize = `${item.fontSize0}px`;
    });
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  const N = chars.length;
  const START_OFFSET = 0.05;
  const STAGGER_SPREAD = 0.58;
  const CHAR_DURATION = 0.32;

  function renderMorph() {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    const scrollX = window.pageXOffset || document.documentElement.scrollLeft;

    const blurbRect = blurbCard.getBoundingClientRect();
    const blurbAbsTop = blurbRect.top + scrollY;
    const targetScroll = Math.max(180, blurbAbsTop - window.innerHeight * 0.4);
    const progress = Math.max(0, Math.min(1, scrollY / targetScroll));

    const heroArrow = document.getElementById('heroArrow');
    if (heroArrow) {
      const arrowOpacity = Math.max(0, 1 - progress * 3.5);
      heroArrow.style.opacity = arrowOpacity;
      heroArrow.style.pointerEvents = arrowOpacity > 0.05 ? 'auto' : 'none';
    }

    const isFullyLanded = progress >= 0.99;

    chars.forEach((item, i) => {
      const el = letterElements[i];
      if (!el) return;

      if (isFullyLanded) {
        el.style.display = 'none';
        return;
      }
      el.style.display = 'inline-block';

      const charStart = START_OFFSET + (item.rank / Math.max(1, N - 1)) * STAGGER_SPREAD;
      const rawP = (progress - charStart) / CHAR_DURATION;
      const charP = Math.max(0, Math.min(1, rawP));
      const eased = easeInOutCubic(charP);

      const curAbsX = item.heroX0 + (item.blurbX1 - item.heroX0) * eased;
      const curAbsY = item.heroY0 + (item.blurbY1 - item.heroY0) * eased;
      const curScale = 1 + (item.scaleRatio - 1) * eased;

      const viewX = curAbsX - scrollX;
      const viewY = curAbsY - scrollY;

      el.style.color = '#ffffff';
      el.style.fontWeight = '400';
      el.style.textShadow = charP < 0.15 ? '0 2px 30px rgba(0,0,0,0.7)' : 'none';
      el.style.transform = `translate3d(${viewX}px, ${viewY}px, 0) scale(${curScale})`;
    });

    blurbCharSpans.forEach((span) => {
      span.style.visibility = isFullyLanded ? 'visible' : 'hidden';
    });

    const restProg = Math.max(0, Math.min(1, (progress - 0.65) / 0.3));
    if (blurbRemaining) {
      blurbRemaining.style.opacity = restProg;
      blurbRemaining.style.transform = `translateY(${(1 - restProg) * 6}px)`;
      blurbRemaining.classList.toggle('is-visible', restProg > 0.05);
    }
  }

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          renderMorph();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    measurePositions();
    renderMorph();
  });

  measurePositions();
  renderMorph();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measurePositions();
      renderMorph();
    });
  }

  window.addEventListener('load', () => {
    measurePositions();
    renderMorph();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavDropdown();
  bindArtTableEvents();
  initLetterMorph();
});
