"""Database models for the Python Learning Platform."""

from datetime import datetime
try:
    from flask_sqlalchemy import SQLAlchemy
    from flask_login import UserMixin
    from werkzeug.security import generate_password_hash, check_password_hash
    HAS_REQUIREMENTS = True
except ImportError:
    print("Please install required packages: pip install flask-sqlalchemy flask-login werkzeug")
    HAS_REQUIREMENTS = False

db = SQLAlchemy() if HAS_REQUIREMENTS else None

class User(UserMixin, db.Model if HAS_REQUIREMENTS else object):
    """User model for authentication and profile management."""
    id = db.Column(db.Integer, primary_key=True) if HAS_REQUIREMENTS else None
    username = db.Column(db.String(80), unique=True, nullable=False) if HAS_REQUIREMENTS else None
    email = db.Column(db.String(120), unique=True, nullable=False) if HAS_REQUIREMENTS else None
    password_hash = db.Column(db.String(128)) if HAS_REQUIREMENTS else None
    created_at = db.Column(db.DateTime, default=datetime.utcnow) if HAS_REQUIREMENTS else None
    progress = db.relationship('Progress', backref='user', lazy=True) if HAS_REQUIREMENTS else None

    def set_password(self, password: str) -> None:
        """Hash and set the user's password."""
        if HAS_REQUIREMENTS:
            self.password_hash = generate_password_hash(password)

    def check_password(self, password: str) -> bool:
        """Check if the provided password matches the hash."""
        if HAS_REQUIREMENTS:
            return check_password_hash(self.password_hash, password)
        return False

    def __repr__(self) -> str:
        return f'<User {getattr(self, "username", "unknown")}>'
