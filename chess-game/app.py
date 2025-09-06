from flask import Flask, render_template, jsonify, send_from_directory
from flask_socketio import SocketIO, emit
import chess
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='frontend', template_folder='frontend')
app.config['SECRET_KEY'] = 'your-secret-key'
CORS(app)
socketio = SocketIO(app, cors_allowed_origins="*")

games = {}  # Store active games

@app.route('/')
def index():
    return send_from_directory('frontend', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    try:
        return send_from_directory('frontend', path)
    except:
        return send_from_directory('frontend', 'index.html')

@socketio.on('connect')
def handle_connect():
    print('Client connected')

@socketio.on('disconnect')
def handle_disconnect():
    print('Client disconnected')

@socketio.on('create_game')
def create_game(data):
    game_id = str(len(games) + 1)
    games[game_id] = chess.Board()
    emit('game_created', {'gameId': game_id})

@socketio.on('make_move')
def make_move(data):
    game_id = data['gameId']
    move = data['move']
    
    if game_id in games:
        board = games[game_id]
        try:
            board.push_san(move)
            emit('move_made', {
                'gameId': game_id,
                'fen': board.fen()
            }, broadcast=True)
        except ValueError:
            emit('invalid_move', {'gameId': game_id})

if __name__ == '__main__':
    print('Starting server...')
    print('Visit http://localhost:5000 in your browser')
    socketio.run(app, debug=True, port=5000, host='0.0.0.0')
