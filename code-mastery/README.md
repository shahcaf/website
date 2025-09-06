# Code Mastery Platform

An interactive coding education platform that teaches users programming through gamified lessons and challenges.

## Features

- User authentication (Register/Login)
- Multiple programming languages (Python, JavaScript, HTML/CSS)
- 100 levels per language, grouped into 10 modules
- Interactive coding challenges and quizzes
- Progress tracking and certification
- User dashboard

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB (local or Atlas)

### Backend Setup
1. Navigate to the server directory:
   ```
   cd server
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Create a `.env` file in the server directory with:
   ```
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```
4. Start the development server:
   ```
   npm run dev
   ```

### Frontend Setup
1. Navigate to the client directory:
   ```
   cd client
   ```
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm start
   ```

## Project Structure

```
code-mastery/
├── client/                 # Frontend React application
├── server/                 # Backend Node.js/Express application
│   ├── config/            # Configuration files
│   ├── controllers/       # Route controllers
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── utils/             # Utility functions
│   ├── .env               # Environment variables
│   └── server.js          # Main server file
└── README.md              # Project documentation
```
