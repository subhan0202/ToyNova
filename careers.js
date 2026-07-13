const progressBar = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');
const form = document.getElementById('resumeForm');
const formStatus = document.getElementById('formStatus');

const updateScrollProgress = () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (scrollTop / height) * 100 : 0;
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (backToTop) backToTop.classList.toggle('visible', scrollTop > 400);
};

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('load', updateScrollProgress);
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

if (form) {
  const validateField = (field) => {
    if (field.type === 'file') {
      return field.files && field.files.length > 0;
    }

    const value = field.value.trim();
    if (!value) return false;

    if (field.type === 'email') {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    if (field.type === 'tel') {
      return /^[0-9+().\s-]{7,15}$/.test(value);
    }

    return true;
  };

  const requiredFields = [...form.querySelectorAll('input[required], textarea[required], select[required]')];

  requiredFields.forEach((field) => {
    field.addEventListener('input', () => {
      const isValid = validateField(field);
      field.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    });

    field.addEventListener('change', () => {
      const isValid = validateField(field);
      field.setAttribute('aria-invalid', isValid ? 'false' : 'true');
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let isValid = true;
    requiredFields.forEach((field) => {
      const fieldIsValid = validateField(field);
      field.setAttribute('aria-invalid', fieldIsValid ? 'false' : 'true');
      if (!fieldIsValid) {
        isValid = false;
      }
    });

    if (!isValid) {
      if (formStatus) {
        formStatus.textContent = 'Please complete every required field before submitting your application.';
        formStatus.style.color = 'var(--warning)';
      }
      return;
    }

    if (formStatus) {
      formStatus.textContent = 'Your application has been received. Our team will contact you soon.';
      formStatus.style.color = 'var(--success)';
    }
    form.reset();
  });
}
