const field = document.querySelector('#query');
const collection = document.querySelector('#collection');
const cards = [...document.querySelectorAll('.card')].map(card => ({
  card,
  text: (card.dataset.group + ' ' + card.textContent).toLowerCase()
}));
function filterLibrary() {
  const words = field.value.trim().toLowerCase().split(/\s+/);
  let visible = 0;
  for (const {card, text} of cards) {
    const groupMatches = !collection.value || collection.value === card.dataset.group;
    card.hidden = !(groupMatches && words.every(word => text.includes(word)));
    if (!card.hidden) visible++;
  }
  document.querySelector('#count').textContent = visible + (visible === 1 ? ' reference' : ' references');
  document.querySelector('#empty').hidden = visible > 0;
}
field.addEventListener('input', filterLibrary);
collection.addEventListener('change', filterLibrary);
