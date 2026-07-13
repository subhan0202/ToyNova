const readingProgressBar = document.getElementById('readingProgressBar');
const backToTop = document.getElementById('backToTop');
const printButtons = document.querySelectorAll('.print-btn');
const revealItems = document.querySelectorAll('.reveal');
const returnForm = document.getElementById('returnForm');
const formSuccess = document.getElementById('formSuccess');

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

// ===== Returns form validation & submit handling =====
if (returnForm) {
  const submitBtn = returnForm.querySelector('button[type="submit"]');
  const resetBtn = returnForm.querySelector('button[type="reset"]');

  const fields = {
    orderNumber: returnForm.elements['orderNumber'],
    fullName: returnForm.elements['fullName'],
    email: returnForm.elements['email'],
    reason: returnForm.elements['reason'],
    message: returnForm.elements['message']
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function trimValue(el) {
    if (!el) return '';
    return String(el.value || '').trim();
  }

  function showFieldError(el, msg) {
    if (!el) return;
    el.setAttribute('aria-invalid', 'true');
    let err = el.parentElement.querySelector('.form-error');
    if (!err) {
      err = document.createElement('div');
      err.className = 'form-error';
      err.setAttribute('role', 'alert');
      el.parentElement.appendChild(err);
    }
    err.textContent = msg;
    // Visual indicator: add a red border to the input itself
    try {
      if (el && el.style) {
        el.style.border = '2px solid var(--danger)';
      }
    } catch (e) {
      // ignore styling errors
    }
  }

  function clearFieldError(el) {
    if (!el) return;
    el.removeAttribute('aria-invalid');
    const err = el.parentElement.querySelector('.form-error');
    if (err) err.remove();
    try {
      if (el && el.style) {
        el.style.border = '';
      }
    } catch (e) {
      // ignore
    }
  }

  function validateField(name) {
    const el = fields[name];
    const val = trimValue(el);
    clearFieldError(el);

    if (name === 'orderNumber') {
      // Order number: required, numeric only, at least 3 digits
      const orderNumRegex = /^\d{3,}$/;
      if (!val || !orderNumRegex.test(val)) {
        showFieldError(el, 'Please enter a valid numeric order number (digits only, min 3).');
        return false;
      }
      return true;
    }

    if (name === 'fullName') {
      // Full name: required, letters and spaces only, at least 2 characters
      const nameRegex = /^[A-Za-z\u00C0-\u017F'\-\s]{2,}$/;
      if (!val || !nameRegex.test(val) || /\d|@|\S+@\S+/.test(val)) {
        showFieldError(el, 'Please enter your full name (letters and spaces only).');
        return false;
      }
      return true;
    }

    if (name === 'email') {
      if (!val) {
        showFieldError(el, 'Email is required.');
        return false;
      }
      if (!emailRegex.test(val)) {
        showFieldError(el, 'Please enter a valid email address.');
        return false;
      }
      return true;
    }

    if (name === 'reason') {
      if (!val || val.length < 3) {
        showFieldError(el, 'Please provide a reason for the return.');
        return false;
      }
      return true;
    }

    return true;
  }

  // Remove error on input when valid
  Object.keys(fields).forEach(key => {
    const el = fields[key];
    if (!el) return;
    el.addEventListener('input', () => {
      if (validateField(key)) clearFieldError(el);
    });
  });

  // Reset behavior: clear errors and success
  resetBtn?.addEventListener('click', () => {
    Object.values(fields).forEach(clearFieldError);
    if (formSuccess) {
      formSuccess.textContent = '';
      formSuccess.classList.remove('visible');
    }
    submitBtn?.removeAttribute('disabled');
    submitBtn?.removeAttribute('aria-busy');
  });

  returnForm.addEventListener('submit', event => {
    event.preventDefault();

    // Trim values back into fields (preserve user input but normalize)
    Object.values(fields).forEach(el => { if (el) el.value = String(el.value || '').trim(); });

    const toValidate = ['orderNumber', 'fullName', 'email', 'reason'];
    const errors = [];
    toValidate.forEach(name => {
      if (!validateField(name)) errors.push(name);
    });

    if (errors.length) {
      const first = fields[errors[0]];
      if (first && typeof first.focus === 'function') first.focus();
      return;
    }

    // Prevent duplicate submits
    if (submitBtn?.disabled) return;
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute('aria-busy', 'true');
    }

    // Show success only after validation passes (simulate async processing)
    setTimeout(() => {
      if (formSuccess) {
        formSuccess.textContent = 'Your return request has been received. Our support team will contact you shortly.';
        formSuccess.classList.add('visible');
        formSuccess.setAttribute('role', 'status');
        formSuccess.setAttribute('aria-live', 'polite');
      }
      if (returnForm) {
        // Clear the form only after successful submit
        try {
          returnForm.reset();
          Array.from(returnForm.querySelectorAll('.form-error')).forEach(el => el.remove());
          Array.from(returnForm.querySelectorAll('[aria-invalid]')).forEach(el => el.removeAttribute('aria-invalid'));
        } catch (e) {
          // ignore errors resetting the form
        }
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.removeAttribute('aria-busy');
      }
    }, 600);
  });
}
