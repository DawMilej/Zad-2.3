const form = document.getElementById('contact-form');
const toast = document.getElementById('success-toast');

const firstName = document.getElementById('first-name');
const lastName = document.getElementById('last-name');
const email = document.getElementById('email');
const queryType = document.querySelectorAll('input[name="query-type"]');
const message = document.getElementById('message');
const consent = document.getElementById('consent');

const radioLabels = document.querySelectorAll('.radio-label');
const radioInputs = document.querySelectorAll('.radio-label input[type="radio"]');

radioInputs.forEach(radio => {
  radio.addEventListener('change', () => {
    radioLabels.forEach(label => label.classList.remove('selected'));
    if (radio.checked) {
      radio.closest('.radio-label').classList.add('selected');
    }
  });
});

function showError(inputId) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(`${inputId}-error`);
  if (input) {
    input.classList.add('error');
  }
  if (errorEl) {
    errorEl.classList.add('visible');
  }
}

function clearError(inputId) {
  const input = document.getElementById(inputId);
  const errorEl = document.getElementById(`${inputId}-error`);
  if (input) {
    input.classList.remove('error');
  }
  if (errorEl) {
    errorEl.classList.remove('visible');
  }
}

function clearAllErrors() {
  document.querySelectorAll('.error-message').forEach(el => el.classList.remove('visible'));
  document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
}

function validateText(value) {
  return value.trim().length > 0;
}

function validateEmail(value) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(value.trim());
}

function validateQueryType() {
  return [...queryType].some(radio => radio.checked);
}

function validateForm() {
  let isValid = true;

  clearAllErrors();

  if (!validateText(firstName.value)) {
    showError('first-name');
    isValid = false;
  }

  if (!validateText(lastName.value)) {
    showError('last-name');
    isValid = false;
  }

  if (!validateText(email.value)) {
    showError('email');
    document.getElementById('email-error').textContent = 'This field is required';
    isValid = false;
  } else if (!validateEmail(email.value)) {
    showError('email');
    document.getElementById('email-error').textContent = 'Please enter a valid email address';
    isValid = false;
  }

  if (!validateQueryType()) {
    const errorEl = document.getElementById('query-type-error');
    if (errorEl) errorEl.classList.add('visible');
    isValid = false;
  }

  if (!validateText(message.value)) {
    showError('message');
    isValid = false;
  }

  if (!consent.checked) {
    const errorEl = document.getElementById('consent-error');
    if (errorEl) errorEl.classList.add('visible');
    isValid = false;
  }

  return isValid;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (validateForm()) {
    toast.classList.remove('hidden');

    setTimeout(() => {
      toast.classList.add('hidden');
    }, 5000);

    form.reset();
    radioLabels.forEach(label => label.classList.remove('selected'));
    clearAllErrors();
  }
});

[firstName, lastName, email, message].forEach(input => {
  input.addEventListener('input', () => {
    if (input.classList.contains('error')) {
      clearError(input.id);
    }
  });
  input.addEventListener('blur', () => {
    if (input.value.trim() && input.classList.contains('error')) {
      clearError(input.id);
    }
  });
});

queryType.forEach(radio => {
  radio.addEventListener('change', () => {
    const errorEl = document.getElementById('query-type-error');
    if (errorEl) errorEl.classList.remove('visible');
  });
});

consent.addEventListener('change', () => {
  const errorEl = document.getElementById('consent-error');
  if (consent.checked && errorEl) {
    errorEl.classList.remove('visible');
  }
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    clearAllErrors();
    radioLabels.forEach(label => label.classList.remove('selected'));
  }, 0);
});
