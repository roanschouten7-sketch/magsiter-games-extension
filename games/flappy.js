class FlappyBird {
  constructor(container) {
    this.container = container;
    this.width = 400;
    this.height = 600;
    this.bird = {x: 50, y: 250, width: 20, height: 20, velocity: 0};
    this.pipes = [];
    this.score = 0;
    this.gameOver = false;
    this.frameCount = 0;
  }
  init() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.canvas.className = 'flappy-canvas';
    this.ctx = this.canvas.getContext('2d');
    this.container.appendChild(this.canvas);
    document.addEventListener('keydown', (e) => {
      if (e.key === ' ') { e.preventDefault(); this.bird.velocity = -10; }
    });
    this.canvas.addEventListener('click', () => { this.bird.velocity = -10; });
    this.gameLoop();
  }
  gameLoop() {
    this.update();
    this.draw();
    if (!this.gameOver) requestAnimationFrame(() => this.gameLoop());
  }
  update() {
    this.frameCount++;
    this.bird.velocity += 0.5;
    this.bird.y += this.bird.velocity;
    if (this.frameCount % 90 === 0) {
      const pipeHeight = Math.random() * (this.height * 0.5 - 50) + 50;
      const gap = 120;
      this.pipes.push({x: this.width, topHeight: pipeHeight, bottomY: pipeHeight + gap});
    }
    this.pipes.forEach((pipe, index) => {
      pipe.x -= 5;
      if (pipe.x + 60 < 0) {
        this.pipes.splice(index, 1);
        this.score++;
      }
      if (this.checkCollision(pipe)) {
        this.gameOver = true;
        alert(`Game Over! Score: ${this.score}`);
        GameManager.reportScore(this.score * 10);
      }
    });
    if (this.bird.y < 0 || this.bird.y + this.bird.height > this.height) {
      this.gameOver = true;
      alert(`Game Over! Score: ${this.score}`);
      GameManager.reportScore(this.score * 10);
    }
  }
  checkCollision(pipe) {
    const bird = this.bird;
    const pipeWidth = 60;
    if (bird.x + bird.width > pipe.x && bird.x < pipe.x + pipeWidth) {
      if (bird.y < pipe.topHeight || bird.y + bird.height > pipe.bottomY) return true;
    }
    return false;
  }
  draw() {
    this.ctx.fillStyle = '#87CEEB';
    this.ctx.fillRect(0, 0, this.width, this.height);
    this.ctx.fillStyle = '#FFD700';
    this.ctx.fillRect(this.bird.x, this.bird.y, this.bird.width, this.bird.height);
    this.ctx.fillStyle = '#228B22';
    this.pipes.forEach(pipe => {
      this.ctx.fillRect(pipe.x, 0, 60, pipe.topHeight);
      this.ctx.fillRect(pipe.x, pipe.bottomY, 60, this.height - pipe.bottomY);
    });
    this.ctx.fillStyle = 'white';
    this.ctx.font = '20px Arial';
    this.ctx.fillText(`Score: ${this.score}`, 20, 30);
  }
}
