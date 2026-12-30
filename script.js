const state = {
  total: 0,
  heads: 0,
  tails: 0,  
  history: []
};
const totalEl = document.getElementById('total-count');
const headsEl = document.getElementById('heads-count');
const tailsEl = document.getElementById('tails-count');
const headsPctEl = document.getElementById('heads-pct');
const barHeads = document.getElementById('bar-heads');  
const barTails = document.getElementById('bar-tails');
const barHeadsText = document.getElementById('bar-heads-text');
const barTailsText = document.getElementById('bar-tails-text');
const historyList = document.getElementById('history-list');
function flipCoin() {
  return Math.random() < 0.5 ? 'H' : 'T';
}  
function runFlips(count) {
  let newHeads = 0;
  let newTails = 0;
  const batch = [];
  for (let i = 0; i < count; i++) {
    const outcome = flipCoin();
    if (outcome === 'H') {  
      newHeads++;
    } else {
      newTails++;
    }
    batch.push(outcome);
  }
  state.total += count;  
  state.heads += newHeads;
  state.tails += newTails;
  state.history = batch.concat(state.history).slice(0, 50);
  updateUI();
}
function resetData() {
  state.total = 0;  
  state.heads = 0;
  state.tails = 0;
  state.history = [];
  updateUI();
}
function updateUI() {
  totalEl.textContent = state.total;  
  headsEl.textContent = state.heads;
  tailsEl.textContent = state.tails;
  const headsPct = state.total > 0 ? (state.heads / state.total) * 100 : 50;
  const tailsPct = state.total > 0 ? (state.tails / state.total) * 100 : 50;
  headsPctEl.textContent = headsPct.toFixed(2) + '%';
  barHeads.style.width = headsPct + '%';
  barTails.style.width = tailsPct + '%';  
  barHeadsText.textContent = 'heads ' + headsPct.toFixed(1) + '%';
  barTailsText.textContent = 'tails ' + tailsPct.toFixed(1) + '%';
  if (state.history.length === 0) {
    historyList.innerHTML = '<span class="muted">no flips recorded yet</span>';
    return;
  }
  historyList.innerHTML = '';  
  state.history.forEach(function(item) {
    const span = document.createElement('span');
    span.textContent = item;
    span.className = item === 'H' ? 'font-mono' : 'font-mono muted';
    historyList.appendChild(span);
  });
}  
document.getElementById('flip-one').addEventListener('click', function() {
  runFlips(1);
});
document.getElementById('flip-ten').addEventListener('click', function() {
  runFlips(10);
});
document.getElementById('flip-hundred').addEventListener('click', function() {  
  runFlips(100);
});
document.getElementById('flip-thousand').addEventListener('click', function() {
  runFlips(1000);
});
document.getElementById('reset').addEventListener('click', function() {
  resetData();  
});
updateUI();


