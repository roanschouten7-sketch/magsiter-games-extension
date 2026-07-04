class Memory {
  constructor(container) {
    this.container = container;
    this.symbols = ['🍎', '🍌', '🍒', '🍊', '🍎', '🍌', '🍒', '🍊', '🎨', '🎭', '🎪', '🎬', '🎨', '🎭', '🎪', '🎬'];
    this.cards = [];
    this.flipped = [];
    this.matched = [];
    this.moves = 0;
  }
  init() {
    for (let i = this.symbols.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.symbols[i], this.symbols[j]] = [this.symbols[j], this.symbols[i]];
    }
    const grid = document.createElement('div');
    grid.className = 'memory-grid';
    this.symbols.forEach((symbol, index) => {
      const card = document.createElement('button');
      card.className = 'memory-card';
      card.dataset.index = index;
      card.dataset.symbol = symbol;
      card.addEventListener('click', () => this.flipCard(index, card));
      grid.appendChild(card);
      this.cards.push(card);
    });
    this.container.appendChild(grid);
  }
  flipCard(index, card) {
    if (this.flipped.length === 2 || this.matched.includes(index) || this.flipped.includes(index)) return;
    card.classList.add('revealed');
    card.textContent = this.symbols[index];
    this.flipped.push(index);
    if (this.flipped.length === 2) {
      this.moves++;
      this.checkMatch();
    }
  }
  checkMatch() {
    const [idx1, idx2] = this.flipped;
    const match = this.symbols[idx1] === this.symbols[idx2];
    setTimeout(() => {
      if (match) {
        this.matched.push(idx1, idx2);
      } else {
        this.cards[idx1].classList.remove('revealed');
        this.cards[idx1].textContent = '';
        this.cards[idx2].classList.remove('revealed');
        this.cards[idx2].textContent = '';
      }
      this.flipped = [];
      if (this.matched.length === this.symbols.length) {
        const score = Math.max(0, 100 - this.moves * 5);
        alert(`You won in ${this.moves} moves! Score: ${score}`);
        GameManager.reportScore(score);
      }
    }, 500);
  }
}
