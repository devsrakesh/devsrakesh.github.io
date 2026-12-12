import { refreshExperience } from './experience.mjs';
document.documentElement.classList.add('js');
refreshExperience(document);
// Refresh after a suspended tab is restored and across a year boundary.
document.addEventListener('visibilitychange', () => { if (!document.hidden) refreshExperience(document); });
setInterval(() => refreshExperience(document), 60 * 60 * 1000);
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-navigation');
toggle?.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation?.addEventListener('click', event => {
  if (event.target.closest('a')) { toggle?.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') { toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); toggle.focus(); }
});
const header = document.querySelector('.site-header');
const markHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
markHeader();
document.addEventListener('scroll', markHeader, { passive: true });
const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!motionQuery.matches) {
  const nodes = [...document.querySelectorAll([
    '.hero-copy', '.portrait-frame',
    '.expertise-grid > article', '.process-card', '.project', '.company-card',
    '.writing-row', '.learning-link', '.research-item',
    '.inquiry-intro', '.contact-form',
    '.course-card', '.chapter-item', '.post-item', '.post-header',
  ].join(','))];
  const groups = new Map();
  for (const el of nodes) {
    const list = groups.get(el.parentElement) || [];
    list.push(el);
    groups.set(el.parentElement, list);
  }
  for (const list of groups.values()) {
    list.forEach((el, index) => {
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 50}ms`);
    });
  }
  const settle = event => {
    if (event.target !== event.currentTarget) return;
    event.currentTarget.classList.add('is-settled');
  };
  const show = el => el.classList.add('is-in');
  const hero = new Set(document.querySelectorAll('.hero-copy, .portrait-frame'));
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      show(entry.target);
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  for (const el of nodes) {
    el.addEventListener('animationend', settle);
    if (hero.has(el)) requestAnimationFrame(() => requestAnimationFrame(() => show(el)));
    else observer.observe(el);
  }
}
const search = document.querySelector('#project-search');
search?.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  document.querySelectorAll('[data-project]').forEach(card => {
    card.hidden = !card.textContent.toLowerCase().includes(query);
    if (!card.hidden) count++;
  });
  document.querySelector('#project-status').textContent = `${count} ${count === 1 ? 'project' : 'projects'} found`;
});
