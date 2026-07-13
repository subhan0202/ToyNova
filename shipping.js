const readingProgressBar = document.getElementById('readingProgressBar');
const backToTop = document.getElementById('backToTop');
const printButtons = document.querySelectorAll('.print-btn');
const revealItems = document.querySelectorAll('.reveal');

const updateProgress = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scrollTop / height) * 100 : 0;
  if (readingProgressBar) {
    readingProgressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }
  if (backToTop) {
    backToTop.classList.toggle('visible', scrollTop > 500);
  }
};

window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('load', updateProgress);

printButtons.forEach(button => {
  button.addEventListener('click', () => window.print());
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(item => revealObserver.observe(item));
