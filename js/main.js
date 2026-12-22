const themeButton = document.querySelector('#theme-toggle');

// 화면에 테마 적용
const renderTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
};

// 저장해 둔 테마 불러오기
renderTheme(localStorage.getItem('theme') || 'light');

// 버튼을 누르면 테마 바꾸고 저장
themeButton.addEventListener('click', () => {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const nextTheme = isDark ? 'light' : 'dark';
  renderTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});