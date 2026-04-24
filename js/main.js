/* Theme */
const themeBtn = document.getElementById('themeBtn');
const htmlEl   = document.documentElement;
const saved    = localStorage.getItem('brulee-theme') || 'light';
htmlEl.setAttribute('data-theme', saved);
themeBtn.textContent = saved === 'dark' ? '☀️' : '🌙';
themeBtn.addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('brulee-theme', next);
});

/* Progress + shadow */
const navbar = document.getElementById('navbar');
const bar    = document.getElementById('progressBar');
function onScroll() {
    const sy = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (sy / total * 100).toFixed(1) + '%';
    navbar.classList.toggle('scrolled', sy > 8);
    highlightNav();
}
window.addEventListener('scroll', onScroll, { passive: true });

/* Active nav highlight */
const SECTIONS = ['coffee','cold','desserts','snacks','food'];
function highlightNav() {
    const offset = window.innerHeight * 0.38;
    let active = '';
    SECTIONS.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= offset) active = id;
    });
    document.querySelectorAll('.nav-link, .mob-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href').replace('#','') === active);
    });
}

/* Smooth scroll accounting for sticky nav */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight - 6;
    window.scrollTo({ top, behavior: 'smooth' });
    });
});

/* Card reveal */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) {
    document.querySelectorAll('.card').forEach(c => c.classList.add('visible'));
} else {
    const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card  = entry.target;
        const idx   = [...card.parentElement.children].indexOf(card);
        setTimeout(() => card.classList.add('visible'), idx * 62);
        io.unobserve(card);
    });
    }, { threshold: 0.1, rootMargin: '0px 0px -28px 0px' });
    document.querySelectorAll('.card').forEach(c => io.observe(c));
}

highlightNav();