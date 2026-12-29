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

const cards = document.querySelector('.cards');
const API_URL = 'https://api.github.com/users/godmooner/repos?sort=updated&per_page=12';
let projects = { status: 'loading', repos: [] };

const createCard = ({ name, description, html_url, stargazers_count, language }) => `
  <article class="card">
    <h3><a href="${html_url}">${name}</a></h3>
    <p>${description || '설명이 없습니다.'}</p>
    <p>⭐ ${stargazers_count} · ${language || '기타'}</p>
  </article>
`;

const renderProjects = () => {
  const { status, repos } = projects;

  if (status === 'loading') {
    cards.innerHTML = '<p>로딩 중...</p>';
  } else if (status === 'error') {
    cards.innerHTML = `
      <p>프로젝트를 불러올 수 없습니다.</p>
      <button class="btn retry-btn" type="button">다시 시도</button>
    `;
    document.querySelector('.retry-btn').addEventListener('click', loadProjects);
  } else if (repos.length === 0) {
    cards.innerHTML = '<p>표시할 프로젝트가 없습니다.</p>';
  } else {
    cards.innerHTML = repos.map((repo) => createCard(repo)).join('');
  }
};

const loadProjects = async () => {
  projects = { status: 'loading', repos: [] };
  renderProjects();

  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`GitHub API 오류: ${response.status}`);
    }
    const data = await response.json();
    projects = { status: 'success', repos: data.filter((repo) => !repo.fork) };
  } catch (error) {
    console.error(error);
    projects = { status: 'error', repos: [] };
  }

  renderProjects();
};

loadProjects();
