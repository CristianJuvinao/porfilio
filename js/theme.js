const themeToggle = document.getElementById('theme-toggle');

// 🌙 Modo oscuro por defecto
if (localStorage.getItem('theme') === 'light') {
  document.documentElement.classList.add('light-mode');
  themeToggle.textContent = '☀️';
} else {
  document.documentElement.classList.remove('light-mode'); // asegúrate de que inicie oscuro
  themeToggle.textContent = '🌙';
}

// 🌓 Alternar entre claro y oscuro
themeToggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('light-mode');
  const isLight = document.documentElement.classList.contains('light-mode');
  themeToggle.textContent = isLight ? '☀️' : '🌙';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});
