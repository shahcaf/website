"""
Python Learning Platform - Backend Server

This module provides a Flask-based backend server for the Python Learning Platform,
offering secure code execution, user authentication, and progress tracking functionality.
"""

import json
import os
from typing import Dict, Any, List, Optional
from datetime import datetime
from flask import Flask, request, jsonify, session, redirect, url_for
from flask_cors import CORS
from flask_login import LoginManager, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash
from models import db, User, Progress, Exercise

app = Flask(__name__, static_folder='.', static_url_path='')
app.config['SECRET_KEY'] = os.urandom(24)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///pythonlearn.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

CORS(app)
db.init_app(app)
login_manager = LoginManager()
login_manager.init_app(app)
login_manager.login_view = 'login'

@login_manager.user_loader
def load_user(user_id: str) -> Optional[User]:
    """Load user by ID for Flask-Login.
    
    Args:
        user_id: The user ID to load
        
    Returns:
        Optional[User]: The user object if found, None otherwise
    """
    return User.query.get(int(user_id))

def safe_print(*args) -> str:
    """Convert all arguments to strings and join them with spaces.
    
    Args:
        *args: Variable number of arguments to be printed
    
    Returns:
        str: Space-joined string of all arguments
    """
    return ' '.join(str(arg) for arg in args)

def get_safe_globals() -> Dict[str, Any]:
    """Create a safe environment for running student code.
    
    Returns:
        Dict[str, Any]: Dictionary containing safe global variables and functions
    """
    return {
        'print': safe_print,
        '__builtins__': {
            'str': str,
            'int': int,
            'float': float,
            'bool': bool,
            'list': list,
            'dict': dict,
            'len': len,
            'range': range,
            'sum': sum,
            'min': min,
            'max': max
        }
    }

@app.route('/')
@login_required
def home() -> str:
    """Serve the main application page.
    Requires authentication.
    
    Returns:
        str: HTML content of the index page
    """
    return app.send_static_file('index.html')

@app.route('/login')
def login_page() -> str:
    """Serve the login page.
    
    Returns:
        str: HTML content of the login page
    """
    if current_user.is_authenticated:
        return redirect(url_for('home'))
    return app.send_static_file('login.html')

@app.route('/api/register', methods=['POST'])
def register() -> Dict[str, Any]:
    """Register a new user.
    
    Returns:
        Dict[str, Any]: JSON response containing success status
    """
    try:
        data = request.json
        if User.query.filter_by(username=data['username']).first():
            return jsonify({'success': False, 'error': 'Username already exists'})
        if User.query.filter_by(email=data['email']).first():
            return jsonify({'success': False, 'error': 'Email already registered'})
            
        user = User(
            username=data['username'],
            email=data['email']
        )
        user.set_password(data['password'])
        
        db.session.add(user)
        db.session.commit()
        
        login_user(user)
        return jsonify({'success': True})
    except KeyError as e:
        return jsonify({'success': False, 'error': f'Missing field: {str(e)}'})

@app.route('/api/login', methods=['POST'])
def login() -> Dict[str, Any]:
    """Log in an existing user.
    
    Returns:
        Dict[str, Any]: JSON response containing success status
    """
    try:
        data = request.json
        user = User.query.filter_by(username=data['username']).first()
        
        if user and user.check_password(data['password']):
            login_user(user)
            return jsonify({'success': True})
        
        return jsonify({'success': False, 'error': 'Invalid username or password'})
    except KeyError as e:
        return jsonify({'success': False, 'error': f'Missing field: {str(e)}'})

@app.route('/api/run_code', methods=['POST'])
@login_required
def run_code() -> Dict[str, Any]:
    """Execute Python code in a safe environment.
    
    Returns:
        Dict[str, Any]: JSON response containing execution results or error message
    """
    try:
        data = request.json
        code = data.get('code', '')
        module_id = data.get('moduleId')
        exercise_id = data.get('exerciseId')
        
        local_vars: Dict[str, Any] = {}
        global_vars = get_safe_globals()
        
        # Use safer eval for expressions, otherwise return error
        try:
            result = eval(code, global_vars, local_vars)
            output = str(result) if result is not None else ''
            
            # Store exercise attempt if module_id and exercise_id are provided
            if module_id and exercise_id:
                exercise = Exercise(
                    user_id=current_user.id,
                    module_id=module_id,
                    exercise_id=exercise_id,
                    code=code,
                    result=output,
                    is_correct=True  # You might want to add actual validation logic
                )
                db.session.add(exercise)
                db.session.commit()
            
        except SyntaxError:
            return jsonify({
                'success': False,
                'error': 'Only simple expressions are allowed for security reasons'
            })
        
        return jsonify({
            'success': True,
            'output': output
        })
    except (ValueError, TypeError, NameError) as e:
        return jsonify({
            'success': False,
            'error': str(e)
        })

@app.route('/api/track_progress', methods=['POST'])
@login_required
def track_progress() -> Dict[str, Any]:
    """Track user progress through the course modules.
    
    Returns:
        Dict[str, Any]: JSON response containing success status and progress data
    """
    try:
        data = request.json
        module_id = data.get('moduleId')
        completed = data.get('completed', False)
        score = data.get('score', 0)
        
        progress = Progress.query.filter_by(
            user_id=current_user.id,
            module_id=module_id
        ).first()
        
        if progress:
            progress.completed = completed
            progress.score = score
            progress.last_activity = datetime.utcnow()
        else:
            progress = Progress(
                user_id=current_user.id,
                module_id=module_id,
                completed=completed,
                score=score
            )
            db.session.add(progress)
        
        db.session.commit()
        
        return jsonify({
            'success': True,
            'moduleId': module_id,
            'progress': {
                'completed': completed,
                'score': score,
                'lastActivity': progress.last_activity.isoformat()
            }
        })
    except (KeyError, ValueError) as e:
        return jsonify({
            'success': False,
            'error': str(e)
        })

if __name__ == '__main__':
    app.run(debug=True)

