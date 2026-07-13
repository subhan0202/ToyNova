const progressBar = document.querySelector('.scroll-progress span');
const backToTop = document.querySelector('.back-to-top');
const newsletterForm = document.getElementById('pressNewsletterForm');
const newsletterStatus = document.getElementById('pressFormStatus');

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scrollTop / height) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle('visible', scrollTop > 500);
};

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('load', updateScrollProgress);
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const email = input?.value.trim() || '';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (newsletterStatus) {
        newsletterStatus.textContent = 'Please enter a valid email address.';
        newsletterStatus.style.color = 'var(--warning)';
      }
      return;
    }

    if (newsletterStatus) {
      newsletterStatus.textContent = 'Thank you for subscribing!';
      newsletterStatus.style.color = 'var(--success)';
    }
    newsletterForm.reset();
  });
}

const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

revealElements.forEach((element) => observer.observe(element));

const counters = document.querySelectorAll('.counter-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.getAttribute('data-target'));
    const suffix = el.textContent.includes('+') ? '+' : '';
    const duration = 1200;
    const startTime = performance.now();

    const tick = (time) => {
      const progress = Math.min((time - startTime) / duration, 1);
      const current = target * progress;
      el.textContent = Number.isInteger(target) ? `${Math.floor(current).toLocaleString()}${suffix}` : current.toFixed(1);
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.6 });

counters.forEach((counter) => counterObserver.observe(counter));
