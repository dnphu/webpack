import '../styles/main.scss';

let count = 0;

const countEl = document.getElementById('count');
const increaseBtn = document.querySelector('.btn-increase');
const decreaseBtn = document.querySelector('.btn-danger');

function renderCount() {
  countEl.textContent = count;
}

increaseBtn.addEventListener('click', () => {
  count++;
  renderCount();
});

decreaseBtn.addEventListener('click', () => {
  count = 0;
  renderCount();
});         

renderCount();