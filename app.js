'use strict';
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
if (menu && nav) {
  document.documentElement.classList.add('js');
  const mobile = window.matchMedia('(max-width: 760px)');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
  function syncMenu() { menu.hidden = !mobile.matches; closeMenu(); }
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  nav.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
  mobile.addEventListener('change', syncMenu);
  syncMenu();
}

const contactForm = document.querySelector('#contact form');

if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const status = contactForm.querySelector('.form-status');

  contactForm.addEventListener('submit', () => {
    if (!contactForm.checkValidity()) return;

    status.hidden = false;
    status.textContent =
      'Submitting… You may be asked to complete a verification step. If this page does not change, use the direct email link below.';

    submitButton.textContent = 'Submitting…';
    submitButton.disabled = true;
  });

  window.addEventListener('pageshow', () => {
    submitButton.disabled = false;
    submitButton.textContent = 'Send message ↗';
    status.hidden = true;
  });
}
