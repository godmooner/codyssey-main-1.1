const themeBtn = document.querySelector('.theme-btn');

let theme = localStorage.getItem('theme') || 'light';
document.documentElement.dataset.theme = theme;

themeBtn.addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
});


const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('active');
});

const navLinks = document.querySelectorAll('nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('active');
  });
});


const header = document.querySelector('header');
const topBtn = document.querySelector('.top-btn');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  topBtn.classList.toggle('show', window.scrollY >= 300);
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.fade').forEach((section) => {
  observer.observe(section);
});