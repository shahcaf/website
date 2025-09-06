# CodeLearn - Interactive Code Learning Platform

An interactive platform for learning programming languages with in-browser code execution and course management.

## Features

- Interactive code editor with real-time execution
- Course management system
- User authentication and progress tracking
- Admin dashboard for content management
- Support for multiple programming languages

## Tech Stack

- Backend: Flask (Python)
- Frontend: HTML5, CSS3, JavaScript
- Database: SQLite (can be upgraded to PostgreSQL)
- Code Editor: CodeMirror

## Getting Started

1. Clone the repository
2. Set up the backend:
   ```bash
   cd backend
   python -m venv venv
   .\venv\Scripts\activate
   pip install -r requirements.txt
   python app.py
   ```

3. Open the frontend in your browser:
   ```bash
   cd frontend
   python -m http.server 8000
   ```

## Project Structure

```
codelearn/
├── backend/          # Flask API
│   ├── app.py
│   ├── models/
│   ├── routes/
│   └── venv/
├── frontend/         # Static frontend
│   ├── index.html
│   ├── styles/
│   └── scripts/
└── README.md
```
