class TicTacToe {
  constructor(container) {
    this.container = container;
    this.board = ['', '', '', '', '', '', '', '', ''];
    this.currentPlayer = 'X';
    this.gameOver = false;
    this.cells = [];
  }
  init() {
    const boardDiv = document.createElement('div');
    boardDiv.className = 'tictactoe-board';
    for (let i = 0; i < 9; i++) {
      const cell = document.createElement('button');
      cell.className = 'tictactoe-cell';
      cell.dataset.index = i;
      cell.addEventListener('click', () => this.makeMove(i, cell));
      boardDiv.appendChild(cell);
      this.cells.push(cell);
    }
    this.container.appendChild(boardDiv);
  }
  makeMove(index, cell) {
    if (this.board[index] !== '' || this.gameOver) return;
    this.board[index] = this.currentPlayer;
    cell.textContent = this.currentPlayer;
    if (this.checkWin()) {
      this.gameOver = true;
      setTimeout(() => alert(`${this.currentPlayer} wins!`), 100);
      GameManager.reportScore(this.currentPlayer === 'X' ? 10 : 0);
      return;
    }
    if (this.board.every(cell => cell !== '')) {
      this.gameOver = true;
      setTimeout(() => alert('Draw!'), 100);
      GameManager.reportScore(5);
      return;
    }
    this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    if (this.currentPlayer === 'O') {
      setTimeout(() => this.aiMove(), 500);
    }
  }
  aiMove() {
    const emptyIndices = this.board.map((cell, i) => cell === '' ? i : null).filter(i => i !== null);
    if (emptyIndices.length === 0) return;
    const randomIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    this.makeMove(randomIndex, this.cells[randomIndex]);
  }
  checkWin() {
    const winPatterns = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];
    return winPatterns.some(pattern => 
      this.board[pattern[0]] === this.currentPlayer &&
      this.board[pattern[1]] === this.currentPlayer &&
      this.board[pattern[2]] === this.currentPlayer
    );
  }
}
