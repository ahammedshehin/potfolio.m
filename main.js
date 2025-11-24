// main.js

// -------- CONFIG - REPLACE THESE WITH YOUR REAL VALUES --------
// Get these from your EmailJS dashboard
const EMAILJS_PUBLIC_KEY = 'fLkB5AYF8lxZvssms';    // e.g. 'fLkB5AYF8lxZvssms'
const EMAILJS_SERVICE_ID = 'service_pa252zb';         // e.g. 'service_xxxxxx'
const EMAILJS_TEMPLATE_ID = 'template_x9fkfdj';       // e.g. 'template_abc123'
// -------------------------------------------------------------

// Wait for DOM content (defer on script tag ensures DOM is ready)
(function () {
  // initialize EmailJS (must be called after the library loads)
  if (typeof emailjs === 'undefined') {
    console.error('EmailJS SDK not loaded. Make sure the script tag is present.');
    return;
  }
  emailjs.init(EMAILJS_PUBLIC_KEY);

  // Smooth scrolling for nav links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Form and validation
  const form = document.getElementById('contact-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const messageError = document.getElementById('message-error');
  const successMessage = document.getElementById('success-message');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function showError(input, errorElement, message) {
    input.classList.add('invalid');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
    // for screen readers
    errorElement.setAttribute('aria-live', 'assertive');
  }

  function clearError(input, errorElement) {
    input.classList.remove('invalid');
    errorElement.textContent = '';
    errorElement.style.display = 'none';
    errorElement.removeAttribute('aria-live');
  }

  function clearAllMessages() {
    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(messageInput, messageError);
    successMessage.style.display = 'none';
    successMessage.textContent = '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    clearAllMessages();

    let isValid = true;

    if (nameInput.value.trim() === '') {
      showError(nameInput, nameError, 'Name is required.');
      isValid = false;
    }

    const emailValue = emailInput.value.trim();
    if (emailValue === '') {
      showError(emailInput, emailError, 'Email is required.');
      isValid = false;
    } else if (!emailRegex.test(emailValue)) {
      showError(emailInput, emailError, 'Please enter a valid email address.');
      isValid = false;
    }

    if (messageInput.value.trim() === '') {
      showError(messageInput, messageError, 'Message is required.');
      isValid = false;
    }

    if (!isValid) {
      return;
    }

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;

    // Use explicit service & template IDs for predictable behavior
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
      .then(() => {
        submitButton.textContent = 'Send Message';
        submitButton.disabled = false;
        successMessage.textContent = 'Thank you! Your message has been sent.';
        successMessage.style.display = 'block';
        form.reset();
        setTimeout(clearAllMessages, 5000);
      }, (error) => {
        submitButton.textContent = 'Send Message';
        submitButton.disabled = false;
        console.error('EMAILJS FAILED:', error);
        showError(messageInput, messageError, 'Oops! Something went wrong. Please try again later.');
      });
  });

})();
