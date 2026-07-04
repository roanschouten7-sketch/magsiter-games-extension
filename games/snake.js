class Snake {
  constructor(container) {
    this.container = container;
    this.gridSize = 20;
    this.tileCount = 15;
    this.snake = [{x: 7, y: 7}];
    this.food = {x: 10, y: 10};
    this.dx = 1; this.dy = 0;
    this.nextDx = 1; this.nextDy = 0;
    this.score = 0;
    this.gameOver = false;
  }
  init() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.gridSize * this.tileCount;
    this.canvas.height = this.gridSize * this.tileCount;
    this.canvas.className = 'snake-canvas';
    this.ctx = this.canvas.getContext('2d');
    this.container.appendChild(this.canvas);
    document.addEventListener('keydown', (e) => this.handleInput(e));
    this.gameLoop();
  }
  handleInput(e) {
    switch(e.key) {
      case 'ArrowUp': if (this.dy === 0) { this.nextDx = 0; this.nextDy = -1; } break;
      case 'ArrowDown': if (this.dy === 0) { this.nextDx = 0; this.nextDy = 1; } break;
      case 'ArrowLeft': if (this.dx === 0) { this.nextDx = -1; this.nextDy = 0; } break;
      case 'ArrowRight': if (this.dx === 0) { this.nextDx = 1; this.nextDy = 0; } break;
    }
  }
  gameLoop() {
    if (this.gameOver) return;
    setTimeout(() => { this.update(); this.draw(); this.gameLoop(); }, 100);
  }
  update() {
    this.dx = this.nextDx;
    this.dy = this.nextDy;
    const head = {x: this.snake[0].x + this.dx, y: this.snake[0].y + this.dy};
    if (head.x < 0 || head.x >= this.tileCount || head.y < 0 || head.y >= this.tileCount) {
      this.gameOver = true;
      alert(`Game Over! Score: ${this.score}`);
      GameManager.reportScore(this.score);
      return;
    }
    if (this.snake.some(s => s.x === head.x && s.y === head.y)) {
      this.gameOver = true;
      alert(`Game Over! Score: ${this.score}`);
      GameManager.reportScore(this.score);
      return;
    }
    this.snake.unshift(head);
    if (head.x === this.food.x && head.y === this.food.y) {
      this.score += 10;
      this.food = {x: Math.floor(Math.random() * this.tileCount), y: Math.floor(Math.random() * this.tileCount)};
    } else {
      this.snake.pop();
    }
  }
  draw() {
    this.ctx.fillStyle = '#1a1a1a';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    this.ctx.fillStyle = '#00ff00';
    this.snake.forEach(segment => {
      this.ctx.fillRect(segment.x * this.gridSize, segment.y * this.gridSize, this.gridSize - 1, this.gridSize - 1);
    });
    this.ctx.fillStyle = '#ff0000';
    this.ctx.fillRect(this.food.x * this.gridSize, this.food.y * this.gridSize, this.gridSize - 1, this.gridSize - 1);
    this.ctx.fillStyle = 'white';
    this.ctx.font = '16px Arial';
    this.ctx.fillText(`Score: ${this.score}`, 10, 20);
  }
}
