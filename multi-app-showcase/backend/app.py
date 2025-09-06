from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import os
import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib
import random

# Initialize Flask app
app = Flask(__name__, static_folder=None)
# Configure CORS to allow requests from any origin
CORS(app, resources={r"/*": {"origins": "*"}}, supports_credentials=True)

# In-memory data storage (replace with a database in production)
tasks = []
game_scores = []

# Sample data for visualization
data = {
    'months': ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    'sales': [1000, 1200, 900, 1500, 2000, 1800],
    'expenses': [700, 800, 750, 850, 900, 950]
}

# Pre-trained ML model (will be created on first prediction)
model = None

# Routes for Task Management
@app.route('/api/tasks', methods=['GET'])
def get_tasks():
    return jsonify({'tasks': tasks})

@app.route('/api/tasks', methods=['POST'])
def add_task():
    task = request.json
    task['id'] = len(tasks) + 1
    task['completed'] = False
    tasks.append(task)
    return jsonify(task), 201

@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
def update_task(task_id):
    task = next((t for t in tasks if t['id'] == task_id), None)
    if task:
        data = request.json
        task.update(data)
        return jsonify(task)
    return jsonify({'error': 'Task not found'}), 404

@app.route('/api/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    global tasks
    tasks = [t for t in tasks if t['id'] != task_id]
    return jsonify({'message': 'Task deleted'})

# Routes for Game
@app.route('/api/game/scores', methods=['GET'])
def get_scores():
    return jsonify({'scores': game_scores})

@app.route('/api/game/scores', methods=['POST'])
def add_score():
    score = request.json
    score['id'] = len(game_scores) + 1
    game_scores.append(score)
    return jsonify(score), 201

# Routes for Data Visualization
@app.route('/api/data/sales', methods=['GET'])
def get_sales_data():
    return jsonify(data)

# Routes for ML Prediction
@app.route('/api/ml/predict', methods=['POST'])
def predict():
    global model
    
    # For demo purposes, we'll use a simple linear regression model
    if model is None:
        # Create a sample model if none exists
        X = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).reshape(-1, 1)
        y = np.array([2, 4, 6, 8, 10, 12, 14, 16, 18, 20])
        model = LinearRegression().fit(X, y)
    
    # Get input data from request
    input_data = request.json.get('data', [])
    
    if not input_data:
        return jsonify({'error': 'No data provided'}), 400
    
    # Convert to numpy array
    X_pred = np.array(input_data).reshape(-1, 1)
    
    # Make prediction
    predictions = model.predict(X_pred).tolist()
    
    return jsonify({
        'predictions': predictions,
        'input': input_data
    })

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'version': '1.0.0'
    })

# Add some initial sample data
if not tasks:
    sample_tasks = [
        {'id': 1, 'title': 'Learn React', 'description': 'Study React fundamentals', 'completed': False},
        {'id': 2, 'title': 'Build API', 'description': 'Create RESTful API with Flask', 'completed': True},
        {'id': 3, 'title': 'Deploy App', 'description': 'Deploy application to production', 'completed': False}
    ]
    tasks.extend(sample_tasks)

if not game_scores:
    sample_scores = [
        {'id': 1, 'username': 'player1', 'score': 120},
        {'id': 2, 'username': 'player2', 'score': 150},
        {'id': 3, 'username': 'player3', 'score': 100}
    ]
    game_scores.extend(sample_scores)

if __name__ == '__main__':
    # Use port 5000 and listen on all interfaces
    try:
        print("Starting Flask server. Press CTRL+C to quit.")
        print("API will be available at http://localhost:5000")
        print("To test if the API is running, visit: http://localhost:5000/api/health")
        app.run(host='0.0.0.0', port=5000, debug=True, threaded=True)
    except Exception as e:
        print(f"Error starting server: {e}")
        print("Try checking if port 5000 is already in use and close any running applications on that port.")
