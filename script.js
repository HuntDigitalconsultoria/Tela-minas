const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.main-nav');
const toggleProducts = document.querySelector('#toggle-products');
const productGrid = document.querySelector('.product-grid');

window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 120), { passive: true });

menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

toggleProducts.addEventListener('click', () => {
  const expanded = productGrid.classList.toggle('expanded');
  toggleProducts.setAttribute('aria-expanded', String(expanded));
  toggleProducts.innerHTML = expanded ? 'Mostrar menos <span aria-hidden="true">−</span>' : 'Ver linha completa <span aria-hidden="true">＋</span>';
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
document.querySelector('#year').textContent = new Date().getFullYear();
