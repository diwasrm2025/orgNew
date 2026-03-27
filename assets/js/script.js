// HERO SLIDER
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  indicators[currentSlide].classList.remove('active');
  currentSlide = n;
  slides[currentSlide].classList.add('active');
  indicators[currentSlide].classList.add('active');
}
function nextSlide() {
  goToSlide((currentSlide + 1) % slides.length);
}
let autoSlide = setInterval(nextSlide, 5000);
slides.forEach((s, i) => s.addEventListener('click', () => { clearInterval(autoSlide); goToSlide(i); }));

// POPUP
function closePopup() {
  document.getElementById('admissionPopup').classList.remove('show');
}
setTimeout(() => {
  document.getElementById('admissionPopup').classList.add('show');
}, 3000);

// SEARCH
function toggleSearch() {
  const overlay = document.getElementById('searchOverlay');
  overlay.classList.toggle('show');
  if (overlay.classList.contains('show')) {
    setTimeout(() => document.getElementById('searchInput').focus(), 100);
  }
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('searchOverlay').classList.remove('show');
    document.getElementById('admissionPopup').classList.remove('show');
  }
});

// SCROLL TOP
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollTopBtn');
  if (window.scrollY > 400) btn.classList.add('show');
  else btn.classList.remove('show');
});
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// COUNTER ANIMATION
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const text = el.textContent;
    const num = parseFloat(text.replace(/[^0-9.]/g, ''));
    if (isNaN(num)) return;
    const prefix = text.match(/^[^0-9]*/)[0];
    const suffix = text.replace(/^[^0-9]*[0-9.,]+/, '');
    let start = 0, dur = 1800;
    const step = timestamp => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / dur, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + (num < 10 ? (eased * num).toFixed(1) : Math.floor(eased * num).toLocaleString()) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounters(); statsObs.disconnect(); } });
}, { threshold: 0.3 });
statsObs.observe(document.querySelector('.stats-section'));

// FADE IN ON SCROLL
const fadeEls = document.querySelectorAll('.prog-card,.testi-card,.research-card,.news-card,.event-card,.p-stat');
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => { e.target.style.opacity = '1'; e.target.style.transform = 'translateY(0)'; }, i * 60);
      fadeObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  fadeObs.observe(el);
});