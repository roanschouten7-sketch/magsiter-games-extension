const params = new URLSearchParams(window.location.search);
const game = params.get('game') || 'tictactoe';

const GameManager = {
  currentGame: null,
  init() {
    const container = document.getElementById('game-container');
    switch(game) {
      case 'tictactoe': this.currentGame = new TicTacToe(container); break;
      case 'snake': this.currentGame = new Snake(container); break;
      case 'memory': this.currentGame = new Memory(container); break;
      case 'flappy': this.currentGame = new FlappyBird(container); break;
      default: this.currentGame = new TicTacToe(container);
    }
    this.currentGame.init();
  },
  reportScore(score) {
    chrome.runtime.sendMessage({ type: 'gameEnded', score });
  }
};

GameManager.init();
