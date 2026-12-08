
document.querySelectorAll('[data-scroll]').forEach(button => button.addEventListener('click', () => {
  const list = document.getElementById(button.dataset.target);
  list.scrollBy({left: Number(button.dataset.scroll) * Math.min(400, list.clientWidth * .8), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
}));
document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  form.querySelector('[role=status]').textContent = 'Пример заявки заполнен. Данные не отправлены.';
}));
