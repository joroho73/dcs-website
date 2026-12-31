export function initializeCarousel() {
    const carousel = document.querySelector('.hero-carousel');
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const pauseBtn = document.querySelector('.carousel-toggle');
    if (!carousel || slides.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentSlide = 0;
    let autoplayInterval;
    let paused = reducedMotion.matches;
    let hovered = false;
    let focused = false;

    function showSlide(n) {
        slides.forEach((slide, index) => {
            const active = index === n;
            slide.classList.toggle('active', active);
            slide.setAttribute('aria-hidden', String(!active));
            slide.inert = !active;
        });
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === n);
            dot.setAttribute('aria-pressed', String(index === n));
        });
        currentSlide = n;
    }
    function updateAutoplay() {
        clearInterval(autoplayInterval);
        if (!paused && !hovered && !focused && !document.hidden && slides.length > 1) {
            autoplayInterval = setInterval(() => showSlide((currentSlide + 1) % slides.length), 9000);
        }
        if (pauseBtn) {
            pauseBtn.textContent = paused ? 'Play' : 'Pause';
            pauseBtn.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
        }
    }
    function move(n) { showSlide(n); updateAutoplay(); }
    prevBtn?.addEventListener('click', () => move((currentSlide - 1 + slides.length) % slides.length));
    nextBtn?.addEventListener('click', () => move((currentSlide + 1) % slides.length));
    dots.forEach((dot, index) => dot.addEventListener('click', () => move(index)));
    pauseBtn?.addEventListener('click', () => { paused = !paused; updateAutoplay(); });
    carousel.addEventListener('mouseenter', () => { hovered = true; updateAutoplay(); });
    carousel.addEventListener('mouseleave', () => { hovered = false; updateAutoplay(); });
    carousel.addEventListener('focusin', () => { focused = true; updateAutoplay(); });
    carousel.addEventListener('focusout', event => {
        focused = carousel.contains(event.relatedTarget);
        updateAutoplay();
    });
    reducedMotion.addEventListener('change', event => { paused = event.matches; updateAutoplay(); });
    document.addEventListener('visibilitychange', updateAutoplay);
    showSlide(0);
    updateAutoplay();
}
