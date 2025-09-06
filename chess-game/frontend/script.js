const socket = io();
let board = null;
let game = new chess();
let selectedSquare = null;

// Initialize the board
function createBoard() {
    const boardElement = document.getElementById('board');
    board = [];
    
    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {
            const square = document.createElement('div');
            square.className = `square ${((row + col) % 2 === 0) ? 'light' : 'dark'}`;
            square.dataset.row = row;
            square.dataset.col = col;
            square.addEventListener('click', () => handleSquareClick(square));
            boardElement.appendChild(square);
            board.push(square);
        }
    }
    
    // Add piece images
    const pieces = {
        'p': '♙', 'n': '♘', 'b': '♗', 'r': '♖', 'q': '♕', 'k': '♔',
        'P': '♟', 'N': '♞', 'B': '♝', 'R': '♜', 'Q': '♛', 'K': '♚'
    };
    
    board.forEach(square => {
        const piece = game.getPiece(square.dataset.row, square.dataset.col);
        if (piece) {
            square.innerHTML = pieces[piece];
        }
    });
}

// Handle square click
function handleSquareClick(square) {
    if (selectedSquare) {
        const move = `${selectedSquare.dataset.col}${8 - parseInt(selectedSquare.dataset.row)}-${square.dataset.col}${8 - parseInt(square.dataset.row)}`;
        socket.emit('make_move', { gameId: '1', move });
        selectedSquare = null;
    } else {
        const piece = game.getPiece(square.dataset.row, square.dataset.col);
        if (piece) {
            selectedSquare = square;
            square.classList.add('selected');
        }
    }
}

// Handle new game
const newGameButton = document.getElementById('newGame');
newGameButton.addEventListener('click', () => {
    game = new chess();
    updateBoard();
    document.querySelector('.status').textContent = 'White to move';
    socket.emit('create_game');
});

// Update the board display
function updateBoard() {
    board.forEach(square => {
        const piece = game.getPiece(square.dataset.row, square.dataset.col);
        if (piece) {
            square.innerHTML = pieces[piece];
        } else {
            square.innerHTML = '';
        }
    });
    
    // Update status
    const status = document.querySelector('.status');
    status.textContent = game.turn() === 'w' ? 'White to move' : 'Black to move';
}

// Socket.IO event handlers
socket.on('connect', () => {
    console.log('Connected to server');
});

socket.on('game_created', (data) => {
    console.log('Game created:', data.gameId);
});

socket.on('move_made', (data) => {
    console.log('Move made:', data);
    updateBoard();
});

socket.on('invalid_move', (data) => {
    console.log('Invalid move:', data.gameId);
    if (selectedSquare) {
        selectedSquare.classList.remove('selected');
        selectedSquare = null;
    }
    alert('Invalid move!');
});

// Initialize the game
document.addEventListener('DOMContentLoaded', () => {
    createBoard();
});
