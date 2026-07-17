// theme toggle (initial theme is set inline in <head> to avoid flash)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('theme', next); } catch (e) {}
});

// nav scroll state
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 20));

// mobile menu
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => { navLinks.classList.toggle('open'); menuBtn.classList.toggle('open'); });
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); menuBtn.classList.remove('open'); }));

// reveal on scroll
const revealIO = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

// active nav link
const sections = ['profile', 'journey', 'experience', 'casestudy', 'skills', 'contact'].map(id => document.getElementById(id));
const links = [...document.querySelectorAll('.nav-links a')];
const navIO = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => s && navIO.observe(s));

// case study stepper
const steps = [...document.querySelectorAll('.cs-step')];
const panels = [...document.querySelectorAll('.cs-panel')];
function showStep(i) {
  steps.forEach((s, k) => {
    const active = k === i;
    s.classList.toggle('active', active);
    s.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  panels.forEach((p, k) => p.classList.toggle('active', k === i));
}
steps.forEach((s, i) => s.addEventListener('click', () => showStep(i)));
