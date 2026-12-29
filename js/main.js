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

const form = document.querySelector('form');
const successMsg = document.querySelector('.success');
const fields = ['name', 'email', 'message'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let errors = {};

const validate = () => {
  const { name, email, message } = Object.fromEntries(new FormData(form));
  errors = {};

  if (name.trim() === '') {
    errors.name = '이름을 입력해주세요.';
  }

  if (email.trim() === '') {
    errors.email = '이메일을 입력해주세요.';
  } else if (!emailPattern.test(email.trim())) {
    errors.email = '이메일 형식이 올바르지 않습니다.';
  }

  if (message.trim() === '') {
    errors.message = '메시지를 입력해주세요.';
  }
};

const renderErrors = () => {
  fields.forEach((field) => {
    document.querySelector(`#${field}-error`).textContent = errors[field] || '';
  });
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successMsg.textContent = '';
  validate();
  renderErrors();

  if (Object.keys(errors).length > 0) {
    return;
  }

  successMsg.textContent = '작성이 완료되었습니다. 감사합니다!';
  form.reset();
});

form.addEventListener('input', (event) => {
  delete errors[event.target.name];
  renderErrors();
  successMsg.textContent = '';
});
