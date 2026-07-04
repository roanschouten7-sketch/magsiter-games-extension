document.querySelectorAll('.game-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const game = btn.dataset.game;
    chrome.storage.local.set({ currentGame: game });
    chrome.tabs.create({ url: `game.html?game=${game}` });
  });
});

function loadStats() {
  chrome.storage.local.get(['gamesPlayed', 'totalScore'], (result) => {
    document.getElementById('gamesPlayed').textContent = result.gamesPlayed || 0;
    document.getElementById('totalScore').textContent = result.totalScore || 0;
  });
}

document.getElementById('resetStats').addEventListener('click', () => {
  if (confirm('Are you sure you want to reset all stats?')) {
    chrome.storage.local.set({ gamesPlayed: 0, totalScore: 0 });
    loadStats();
  }
});

loadStats();
