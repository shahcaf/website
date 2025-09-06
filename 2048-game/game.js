class Game2048 {
    constructor() {
        this.grid = [];
        this.score = 0;
        this.bestScore = localStorage.getItem('bestScore') || 0;
        this.gameOver = false;
        this.setupGame();
    }

    setupGame() {
        this.grid = Array(4).fill().map(() => Array(4).fill(0));
        this.addRandomTile();
        this.addRandomTile();
        this.updateScore();
        this.updateBestScore();
        this.updateGrid();
        this.bindEvents();
    }

    bindEvents() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.querySelector('.restart-button').addEventListener('click', () => this.restartGame());
    }

    handleKeyPress(e) {
        if (this.gameOver) return;
        
        let moved = false;
        switch(e.key) {
            case 'ArrowUp':
                moved = this.moveUp();
                break;
            case 'ArrowDown':
                moved = this.moveDown();
                break;
            case 'ArrowLeft':
                moved = this.moveLeft();
                break;
            case 'ArrowRight':
                moved = this.moveRight();
                break;
        }

        if (moved) {
            this.addRandomTile();
            this.updateGrid();
            this.checkGameOver();
        }
    }

    moveUp() {
        return this.moveDirection('up');
    }

    moveDown() {
        return this.moveDirection('down');
    }

    moveLeft() {
        return this.moveDirection('left');
    }

    moveRight() {
        return this.moveDirection('right');
    }

    moveDirection(direction) {
        let moved = false;
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.grid[i][j] !== 0) {
                    const [newI, newJ] = this.findMergePosition(i, j, direction);
                    if (newI !== i || newJ !== j) {
                        const value = this.grid[i][j];
                        this.grid[i][j] = 0;
                        this.grid[newI][newJ] += value;
                        if (this.grid[newI][newJ] === value * 2) {
                            this.score += value * 2;
                        }
                        moved = true;
                    }
                }
            }
        }
        return moved;
    }

    findMergePosition(i, j, direction) {
        let pos = [i, j];
        while (true) {
            const [newI, newJ] = this.getAdjacentPosition(pos[0], pos[1], direction);
            if (newI < 0 || newI >= 4 || newJ < 0 || newJ >= 4) break;
            if (this.grid[newI][newJ] === 0) {
                pos = [newI, newJ];
            } else if (this.grid[newI][newJ] === this.grid[i][j]) {
                pos = [newI, newJ];
                break;
            } else {
                break;
            }
        }
        return pos;
    }

    getAdjacentPosition(i, j, direction) {
        switch(direction) {
            case 'up': return [i - 1, j];
            case 'down': return [i + 1, j];
            case 'left': return [i, j - 1];
            case 'right': return [i, j + 1];
        }
    }

    addRandomTile() {
        const emptyCells = [];
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.grid[i][j] === 0) {
                    emptyCells.push([i, j]);
                }
            }
        }

        if (emptyCells.length === 0) return false;

        const [i, j] = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        this.grid[i][j] = Math.random() < 0.9 ? 2 : 4;
        return true;
    }

    updateGrid() {
        const gridContainer = document.querySelector('.grid-container');
        gridContainer.innerHTML = '';

        for (let i = 0; i < 4; i++) {
            const row = document.createElement('div');
            row.className = 'grid-row';
            
            for (let j = 0; j < 4; j++) {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                
                if (this.grid[i][j] !== 0) {
                    const tile = document.createElement('div');
                    tile.className = `tile tile-${this.grid[i][j]}`;
                    tile.textContent = this.grid[i][j];
                    cell.appendChild(tile);
                }
                
                row.appendChild(cell);
            }
            gridContainer.appendChild(row);
        }
    }

    updateScore() {
        document.querySelector('.score-container').textContent = this.score;
    }

    updateBestScore() {
        document.querySelector('.best-container').textContent = this.bestScore;
    }

    checkGameOver() {
        if (this.hasAvailableMoves()) return;
        
        this.gameOver = true;
        const message = document.querySelector('.game-message');
        message.style.display = 'block';
        message.querySelector('p').textContent = 'Game Over!';
    }

    hasAvailableMoves() {
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (this.grid[i][j] === 0) return true;
                
                // Check adjacent cells
                if (i > 0 && this.grid[i][j] === this.grid[i - 1][j]) return true;
                if (j > 0 && this.grid[i][j] === this.grid[i][j - 1]) return true;
                if (i < 3 && this.grid[i][j] === this.grid[i + 1][j]) return true;
                if (j < 3 && this.grid[i][j] === this.grid[i][j + 1]) return true;
            }
        }
        return false;
    }

    restartGame() {
        this.gameOver = false;
        this.score = 0;
        this.setupGame();
        document.querySelector('.game-message').style.display = 'none';
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new Game2048();
});
