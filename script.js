// Счётчики работают независимо для каждого азкара.
const cards = document.querySelectorAll('.card[data-target]');
function updateTotal() {
  const completed = [...cards].filter(card => Number(card.dataset.count) === Number(card.dataset.target)).length;
  const summary = document.querySelector('#summary');
  if (summary) summary.textContent = `Завершено: ${completed} из ${cards.length}`;
}
function render(card) {
  const count = Number(card.dataset.count);
  const target = Number(card.dataset.target);
  const button = card.querySelector('.count');
  card.querySelector('progress').value = count;
  button.textContent = count === target ? `Готово ✓ ${count}/${target}` : `Прочитано ${count}/${target} · +1`;
  button.disabled = count >= target;
  updateTotal();
}
cards.forEach(card => {
  card.dataset.count = 0;
  card.querySelector('.count').addEventListener('click', () => {
    card.dataset.count = Math.min(Number(card.dataset.target), Number(card.dataset.count) + 1);
    render(card);
  });
  card.querySelector('.reset').addEventListener('click', () => { card.dataset.count = 0; render(card); });
  render(card);
});
document.querySelector('#reset-all')?.addEventListener('click', () => {
  cards.forEach(card => { card.dataset.count = 0; render(card); });
});
