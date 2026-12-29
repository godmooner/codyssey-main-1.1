const themeBtn = document.querySelector('.theme-btn');
let theme = localStorage.getItem('theme') || 'light';


themeBtn.addEventListener('click', () => {
  theme = theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
});