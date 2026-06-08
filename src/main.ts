import './style.css';
import { Lang, translations } from './i18n';

// ─── State ───────────────────────────────────────────────────────
type Route = 'home' | 'standard' | 'pro' | 'portfolio' | 'reviews';

let lang: Lang = 'ru';
let route: Route = 'home';
let sidebarOpen = false;
let slideIdx = 0;

const INSTAGRAM_URL = 'https://www.instagram.com/'; // ← вставить ссылку

// Photo placeholder colors — warm, muted, photographic-feeling
const SLIDE_COLORS = [
  'linear-gradient(145deg, #C4BEB6 0%, #AEA89F 100%)',
  'linear-gradient(145deg, #B4C0AE 0%, #9FADA2 100%)',
  'linear-gradient(145deg, #C6B8AF 0%, #B0A49A 100%)',
  'linear-gradient(145deg, #ADBDBC 0%, #9AACAB 100%)',
  'linear-gradient(145deg, #C0BACC 0%, #A8A0B8 100%)',
];
const PORTFOLIO_COLORS = [
  'linear-gradient(145deg, #C4BEB6 0%, #AEA89F 100%)',
  'linear-gradient(145deg, #B4C0AE 0%, #9FADA2 100%)',
  'linear-gradient(145deg, #C6B8AF 0%, #B0A49A 100%)',
  'linear-gradient(145deg, #ADBDBC 0%, #9AACAB 100%)',
  'linear-gradient(145deg, #C0BACC 0%, #A8A0B8 100%)',
  'linear-gradient(145deg, #BFC4AE 0%, #A9AE9A 100%)',
];

// ─── Translation helper ───────────────────────────────────────────
const t = () => translations[lang];

// ─── Render ───────────────────────────────────────────────────────
function render() {
  const app = document.getElementById('app')!;
  app.innerHTML = html();
  bind();
}

function html(): string {
  return `
    ${header()}
    <div class="overlay" id="overlay"></div>
    ${sidebar()}
    <main class="main">
      ${homeSection()}
      ${standardSection()}
      ${proSection()}
      ${portfolioSection()}
      ${reviewsSection()}
    </main>
  `;
}

// ─── Header ──────────────────────────────────────────────────────
function header(): string {
  return `
    <header class="header">
      <button class="logo" id="logoBtn">
        <span class="logo-name">${t().logoName}</span>
        <span class="logo-sub">${t().logoSub}</span>
      </button>
      <div class="header-right">
        <button class="lang-btn" id="langBtn">${t().langSwitch}</button>
        <button class="burger" id="burgerBtn" aria-label="Меню">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `;
}

// ─── Sidebar ─────────────────────────────────────────────────────
function sidebar(): string {
  const nav = t().nav;
  const links: Array<{ key: Route; label: string }> = [
    { key: 'home',     label: nav.home },
    { key: 'standard', label: nav.standard },
    { key: 'pro',      label: nav.pro },
    { key: 'portfolio',label: nav.portfolio },
    { key: 'reviews',  label: nav.reviews },
  ];
  return `
    <nav class="sidebar ${sidebarOpen ? 'open' : ''}" id="sidebar">
      <button class="sidebar-close" id="sidebarClose">✕</button>
      <ul class="sidebar-nav">
        ${links.map(l => `
          <li>
            <a href="#" data-route="${l.key}" class="${route === l.key ? 'active-link' : ''}">
              ${l.label}
            </a>
          </li>
        `).join('')}
      </ul>
    </nav>
  `;
}

// ─── Home ────────────────────────────────────────────────────────
function homeSection(): string {
  const h = t().home;
  const slides = SLIDE_COLORS.map((bg, i) => `
    <div class="carousel-slide">
      <div class="photo-ph" style="background:${bg}">фото ${i + 1}</div>
    </div>
  `).join('');

  const dots = SLIDE_COLORS.map((_, i) => `
    <button class="dot ${i === slideIdx ? 'active' : ''}" data-dot="${i}"></button>
  `).join('');

  return `
    <section class="section ${route === 'home' ? 'active' : ''}" id="s-home">
      <div class="carousel-wrap">
        <div class="carousel">
          <div class="carousel-track" id="track" style="transform:translateX(-${slideIdx * 100}%)">
            ${slides}
          </div>
        </div>
        <button class="carousel-btn prev" id="prevBtn">&#8249;</button>
        <button class="carousel-btn next" id="nextBtn">&#8250;</button>
        <div class="carousel-dots">${dots}</div>
      </div>

      <div class="about">
        <h1>${h.greeting}</h1>
        ${h.bio.map(p => `<p>${p}</p>`).join('')}
      </div>

      <div class="insta-cta">
        <p>${h.instagramNote}</p>
        <a class="btn" href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">
          ${h.instagramBtn}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </a>
      </div>
    </section>
  `;
}

// ─── Standard ────────────────────────────────────────────────────
function standardSection(): string {
  const s = t().standard;
  return `
    <section class="section ${route === 'standard' ? 'active' : ''}" id="s-standard">
      <div class="page-wrap">
        <a href="#" class="back-link" data-route="home">${s.backLabel}</a>
        <h2 class="page-title">${s.title}</h2>
        <p class="page-subtitle">${s.subtitle}</p>
        ${s.cards.map(c => `
          <div class="price-card">
            <div class="price-name">${c.name}</div>
            <div class="price-amount">${c.price}</div>
            <ul class="price-features">
              ${c.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
        <p class="price-note">${s.note}</p>
        <a class="btn" href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">${s.cta}</a>
      </div>
    </section>
  `;
}

// ─── Pro ─────────────────────────────────────────────────────────
function proSection(): string {
  const p = t().pro;
  return `
    <section class="section ${route === 'pro' ? 'active' : ''}" id="s-pro">
      <div class="page-wrap">
        <a href="#" class="back-link" data-route="home">${p.backLabel}</a>
        <h2 class="page-title">${p.title}</h2>
        <p class="page-subtitle">${p.subtitle}</p>
        ${p.cards.map(c => `
          <div class="price-card">
            <div class="price-name">${c.name}</div>
            <div class="price-amount">${c.price}</div>
            <ul class="price-features">
              ${c.features.map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
        <p class="price-note">${p.note}</p>
        <a class="btn" href="${INSTAGRAM_URL}" target="_blank" rel="noopener noreferrer">${p.cta}</a>
      </div>
    </section>
  `;
}

// ─── Portfolio ───────────────────────────────────────────────────
function portfolioSection(): string {
  const port = t().portfolio;
  return `
    <section class="section ${route === 'portfolio' ? 'active' : ''}" id="s-portfolio">
      <div class="portfolio-wrap">
        <a href="#" class="back-link" data-route="home">${port.backLabel}</a>
        <h2 class="page-title">${port.title}</h2>
        <p class="page-subtitle">${port.subtitle}</p>
        <div class="portfolio-grid">
          ${PORTFOLIO_COLORS.map((bg, i) => `
            <div class="portfolio-ph" style="background:${bg}">${port.labels[i] ?? ''}</div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

// ─── Reviews ─────────────────────────────────────────────────────
function reviewsSection(): string {
  const rev = t().reviews;
  return `
    <section class="section ${route === 'reviews' ? 'active' : ''}" id="s-reviews">
      <div class="page-wrap">
        <a href="#" class="back-link" data-route="home">${rev.backLabel}</a>
        <h2 class="page-title">${rev.title}</h2>
        <p class="page-subtitle">${rev.subtitle}</p>
        ${rev.items.map(item => `
          <div class="review-card">
            <div class="review-author">${item.author}</div>
            <p class="review-text">&ldquo;${item.text}&rdquo;</p>
          </div>
        `).join('')}
      </div>
    </section>
  `;
}

// ─── Navigation ──────────────────────────────────────────────────
function navigate(to: Route) {
  route = to;
  closeSidebar();
  document.querySelectorAll<HTMLElement>('.section').forEach(el => {
    el.classList.toggle('active', el.id === `s-${to}`);
  });
  document.querySelectorAll<HTMLAnchorElement>('.sidebar-nav a').forEach(a => {
    a.classList.toggle('active-link', a.dataset['route'] === to);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ─── Carousel ────────────────────────────────────────────────────
function setSlide(idx: number) {
  slideIdx = (idx + SLIDE_COLORS.length) % SLIDE_COLORS.length;
  const track = document.getElementById('track');
  if (track) track.style.transform = `translateX(-${slideIdx * 100}%)`;
  document.querySelectorAll<HTMLButtonElement>('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === slideIdx);
  });
}

// ─── Sidebar ─────────────────────────────────────────────────────
function openSidebar() {
  sidebarOpen = true;
  document.getElementById('sidebar')?.classList.add('open');
  document.getElementById('overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeSidebar() {
  sidebarOpen = false;
  document.getElementById('sidebar')?.classList.remove('open');
  document.getElementById('overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

// ─── Event binding ───────────────────────────────────────────────
function bind() {
  // Logo → home
  document.getElementById('logoBtn')?.addEventListener('click', () => navigate('home'));

  // Language toggle
  document.getElementById('langBtn')?.addEventListener('click', () => {
    lang = lang === 'ru' ? 'en' : 'ru';
    render();
  });

  // Burger / overlay / close
  document.getElementById('burgerBtn')?.addEventListener('click', openSidebar);
  document.getElementById('sidebarClose')?.addEventListener('click', closeSidebar);
  document.getElementById('overlay')?.addEventListener('click', closeSidebar);

  // All route links (sidebar + back buttons)
  document.querySelectorAll<HTMLElement>('[data-route]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      navigate(el.dataset['route'] as Route);
    });
  });

  // Carousel buttons
  document.getElementById('prevBtn')?.addEventListener('click', () => setSlide(slideIdx - 1));
  document.getElementById('nextBtn')?.addEventListener('click', () => setSlide(slideIdx + 1));

  // Carousel dots
  document.querySelectorAll<HTMLButtonElement>('.dot').forEach(dot => {
    dot.addEventListener('click', () => setSlide(Number(dot.dataset['dot'])));
  });

  // Touch swipe on carousel
  let touchX = 0;
  const carousel = document.querySelector('.carousel');
  carousel?.addEventListener('touchstart', (e: Event) => {
    touchX = (e as TouchEvent).touches[0].clientX;
  }, { passive: true });
  carousel?.addEventListener('touchend', (e: Event) => {
    const diff = touchX - (e as TouchEvent).changedTouches[0].clientX;
    if (Math.abs(diff) > 45) setSlide(slideIdx + (diff > 0 ? 1 : -1));
  });
}

// ─── Boot ────────────────────────────────────────────────────────
render();
