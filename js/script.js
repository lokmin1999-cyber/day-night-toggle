const toggle = document.querySelector('.toggle');

toggle.addEventListener('click', () => {
  const isDay = document.body.classList.toggle('day');
  toggle.setAttribute('aria-checked', String(isDay));
});
