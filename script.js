// Shared site interactions for Nandish Softwares Solutions.
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open menu');
    };
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 650) closeMenu(); });
  }
});

function sendEnquiry(event) {
  event.preventDefault();
  const get = id => document.getElementById(id)?.value?.trim() || '';
  const name = get('name');
  const phone = get('phone');
  const need = get('need');
  const message = get('message');
  if (!name || !phone) return;
  const body = `Hello Nandish Softwares Solutions,\nName: ${name}\nPhone: ${phone}\nRequirement: ${need}\nDetails: ${message}`;
  window.open('https://wa.me/919896469453?text=' + encodeURIComponent(body), '_blank', 'noopener,noreferrer');
}


// Customer support ticket hand-off. Ticket references are generated client-side;
// the customer confirms submission by pressing Send in WhatsApp.
function raiseTicket(event) {
  event.preventDefault();
  const val = id => document.getElementById(id)?.value?.trim() || '';
  const name = val('ticket-name'), phone = val('ticket-phone');
  const product = val('ticket-product'), type = val('ticket-type'), description = val('ticket-description');
  if (!name || !phone || !product || !type || !description) return;
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 13) { alert('Please enter a valid mobile number.'); return; }
  const ticketId = 'NSS-' + new Date().toISOString().slice(2,10).replace(/-/g,'') + '-' + Math.random().toString(36).slice(2,7).toUpperCase();
  const body = `NEW CUSTOMER SUPPORT TICKET\nTicket Reference: ${ticketId}\nName: ${name}\nMobile: ${phone}\nEmail: ${val('ticket-email') || 'Not provided'}\nProduct: ${product}\nIssue: ${type}\nPriority: ${val('ticket-priority')}\nDescription: ${description}\n\nPlease acknowledge this support request.`;
  window.open('https://wa.me/919896469453?text=' + encodeURIComponent(body), '_blank', 'noopener,noreferrer');
  const button = event.currentTarget.querySelector('button[type="submit"]');
  if (button) button.innerHTML = 'WhatsApp opened · Send your ticket ↗';
}


// Cinematic homepage slideshow (gracefully pauses for reduced-motion users)
(() => {
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (slides.length < 2) return;
  const titles = ['Restaurant POS & Billing', 'Retail Billing Solutions', 'Digital Token Display'];
  const bars = [...document.querySelectorAll('.slide-progress i')];
  const title = document.getElementById('slide-title');
  const count = document.getElementById('slide-count');
  let current = 0;
  const show = n => {
    slides.forEach((slide, i) => slide.classList.toggle('is-active', i === n));
    bars.forEach((bar, i) => bar.classList.toggle('active', i === n));
    if (title) title.textContent = titles[n] || 'Business Software Solutions';
    if (count) count.textContent = String(n + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
  };
  show(0);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.setInterval(() => { current = (current + 1) % slides.length; show(current); }, 4800);
  }
})();
