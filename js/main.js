// Shared interactions for all pages
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}

document.querySelectorAll('.year').forEach((item) => {
  item.textContent = new Date().getFullYear();
});

// Contact form: client-side validation and confirmation only.
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  const status = document.querySelector('#formStatus');
  const fields = ['name', 'email', 'subject', 'message'];

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;

    fields.forEach((fieldName) => {
      const field = contactForm.elements[fieldName];
      const error = document.querySelector(`[data-error="${fieldName}"]`);
      let message = '';

      if (!field.value.trim()) {
        message = 'This field is required.';
      } else if (fieldName === 'name' && field.value.trim().length < 2) {
        message = 'Please enter at least 2 characters.';
      } else if (fieldName === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
        message = 'Please enter a valid email address.';
      } else if (fieldName === 'message' && field.value.trim().length < 10) {
        message = 'Please enter at least 10 characters.';
      }

      error.textContent = message;
      if (message) valid = false;
    });

    if (!valid) {
      status.textContent = 'Please correct the highlighted fields.';
      status.classList.add('error-status');
      return;
    }

    status.textContent = `Thank you, ${contactForm.elements.name.value.trim()}! Your demo message is ready.`;
    status.classList.remove('error-status');
    contactForm.reset();
  });
}
