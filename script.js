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
