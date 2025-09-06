# Multi-App Showcase

A comprehensive web application showcasing multiple capabilities:

1. **Task Management Interface** - A web-based to-do list application
2. **Browser Game** - A simple interactive game
3. **Data Visualization** - Charts and graphs for data analysis
4. **Machine Learning Component** - Prediction features
5. **API Service** - RESTful endpoints for data access

## Project Structure

- `/frontend` - React-based user interface
- `/backend` - Flask API and server logic

## System Requirements

- **Node.js** (v14.0.0 or higher)
- **Python** (v3.8 or higher)
- **npm** (comes with Node.js)
- **pip** (Python package manager)

## Setup Instructions

This project includes helper scripts to make setup and running easier:

### Quick Start (Recommended)

1. Open PowerShell in the project directory
2. Run: `./start-app.ps1`
3. Choose option 3 to start both the backend and frontend
4. Access the application at http://localhost:3000

### Running Components Separately

#### Backend Only
1. Open PowerShell in the project directory
2. Run: `./start-backend.ps1` or use the launcher and select option 1
3. The server will start at http://localhost:5000

#### Frontend Only
1. Open a new PowerShell window in the project directory
2. Run: `./start-frontend.ps1` or use the launcher and select option 2
3. The application will open in your browser at http://localhost:3000

### Manual Setup (if scripts don't work)

#### Backend Setup
```
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r .\backend\requirements.txt
cd backend
python app.py
```

#### Frontend Setup
```
cd frontend
npm install
npm start
```

## Troubleshooting

- **PowerShell Script Execution Error**: If you encounter an error about script execution policy, run: `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

- **Node.js Not Found**: Ensure Node.js is installed and added to your system PATH

- **Python Version**: This project requires Python 3.8+. Check your version with `python --version`

## Getting Started

### Frontend Setup
```
cd frontend
npm install
npm start
```

### Backend Setup
```
cd backend
pip install -r requirements.txt
python app.py
```

## Features

- User authentication
- Task creation and management
- Simple browser game
- Data visualization dashboard
- API endpoints for external access
