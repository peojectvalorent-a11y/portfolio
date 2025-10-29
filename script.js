// DOM helper
const $ = sel => document.querySelector(sel);

document.addEventListener('DOMContentLoaded', () => {
  // Toggle nav for mobile
  const navToggle = $('#navToggle');
  navToggle.addEventListener('click', () => {
    const links = document.querySelector('.nav-links');
    links.style.display = links.style.display === 'block' ? 'none' : 'block';
  });

  // Contact form submission
  const form = $('#contact-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('Message sent! (This is a demo)');
    form.reset();
  });

  // Smooth scroll
  document.querySelectorAll('a[href^=\"#\"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
