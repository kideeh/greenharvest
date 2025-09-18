// script.js: small helpers used on all pages

document.addEventListener('DOMContentLoaded', () => {
  // 1) Footer year
  document.querySelectorAll('#year').forEach(el => el.textContent = new Date().getFullYear());

  // 2) Highlight current nav link by pathname
  const links = document.querySelectorAll('.nav-list a');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) {
      a.classList.add('is-active');
    } else {
      a.classList.remove('is-active');
    }
  });

  // 3) Contact form demo handling (if present)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Thanks — we received your message. We will reply soon.');
      contactForm.reset();
    });
  }
});
