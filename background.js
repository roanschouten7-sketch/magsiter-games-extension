chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ gamesPlayed: 0, totalScore: 0 });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'gameEnded') {
    chrome.storage.local.get(['gamesPlayed', 'totalScore'], (result) => {
      const gamesPlayed = (result.gamesPlayed || 0) + 1;
      const totalScore = (result.totalScore || 0) + request.score;
      chrome.storage.local.set({ gamesPlayed, totalScore });
      sendResponse({ success: true });
    });
  }
});
