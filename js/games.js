/* Mouse-tracking glow on cards */
const cards = document.querySelectorAll('.neon-card');
cards.forEach(card => {
    const glow = document.createElement('div');
    glow.className = 'card-glow';
    card.appendChild(glow);

    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        glow.style.left = x + 'px';
        glow.style.top = y + 'px';
    });
});

/* Card reveal with staggered neon entrance */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduced) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const card = entry.target;
            const idx = [...card.parentElement.children].indexOf(card);
            setTimeout(() => card.classList.add('visible'), idx * 100);
            io.unobserve(card);
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    cards.forEach(c => io.observe(c));
} else {
    cards.forEach(c => c.classList.add('visible'));
}
