# Discord Clone

A real-time chat application inspired by Discord, built with React, TypeScript, Node.js, and Socket.IO.

## Features

- Real-time messaging
- Multiple channels
- User authentication
- Responsive design
- Modern UI/UX

## Tech Stack

- **Frontend**: React, TypeScript, Redux Toolkit, TailwindCSS
- **Backend**: Node.js, Express, Socket.IO
- **Database**: PostgreSQL
- **Authentication**: JWT

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- PostgreSQL

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/discord-clone.git
   cd discord-clone
   ```

2. Install server dependencies:
   ```bash
   cd server
   npm install
   ```

3. Install client dependencies:
   ```bash
   cd ../client
   npm install
   ```

4. Set up environment variables:
   - Create a `.env` file in the `server` directory with:
     ```
     PORT=5000
     JWT_SECRET=your_jwt_secret
     DATABASE_URL=postgresql://username:password@localhost:5432/discord_clone
     ```

   - The client `.env` file is already configured

5. Start the development servers:
   - In the server directory:
     ```bash
     npm run dev
     ```
   - In the client directory:
     ```bash
     npm start
     ```

6. Open [http://localhost:3000](http://localhost:3000) to view the app in the browser.

## Project Structure

```
discord-clone/
├── client/                 # Frontend React app
│   ├── public/             # Static files
│   └── src/                # Source files
│       ├── components/      # Reusable components
│       ├── features/        # Redux slices and API logic
│       ├── app/             # Redux store configuration
│       └── ...
└── server/                 # Backend Node.js app
    ├── src/
    │   ├── controllers/    # Route controllers
    │   ├── middleware/     # Custom middleware
    │   ├── models/         # Database models
    │   ├── routes/         # API routes
    │   └── index.ts        # Server entry point
    └── ...
```

## Available Scripts

### Client

- `npm start` - Start the development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from create-react-app

### Server

- `npm start` - Start the production server
- `npm run dev` - Start the development server with hot-reload
- `npm test` - Run tests

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
