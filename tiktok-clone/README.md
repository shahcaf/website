# TikTok Clone

A TikTok-like short video sharing platform built with Next.js, TypeScript, Tailwind CSS, and more.

## Features

- 🎥 Short video feed with auto-play
- 💬 Like, comment, and share videos
- 👤 User profiles and authentication
- 🔍 Discover trending content
- 📱 Responsive design for mobile and desktop
- 🌓 Light/dark theme support

## Tech Stack

- **Frontend**: Next.js 13+ with TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query
- **Form Handling**: React Hook Form with Zod
- **Backend**: Node.js with Express
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js
- **Storage**: Cloudinary for video and image storage
- **Deployment**: Vercel (Frontend) and Railway/Heroku (Backend)

## Getting Started

### Prerequisites

- Node.js 16.8 or later
- npm or yarn
- MongoDB Atlas account (for database)
- Cloudinary account (for media storage)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/tiktok-clone.git
   cd tiktok-clone
   ```

2. Install dependencies for both client and server:
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

3. Set up environment variables:
   - Create a `.env.local` file in the `client` directory:
     ```
     NEXT_PUBLIC_API_URL=http://localhost:5000
     NEXTAUTH_URL=http://localhost:3000
     NEXTAUTH_SECRET=your_nextauth_secret
     CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
     CLOUDINARY_API_KEY=your_cloudinary_api_key
     CLOUDINARY_API_SECRET=your_cloudinary_api_secret
     ```

   - Create a `.env` file in the `server` directory:
     ```
     PORT=5000
     MONGODB_URI=your_mongodb_uri
     JWT_SECRET=your_jwt_secret
     CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
     CLOUDINARY_API_KEY=your_cloudinary_api_key
     CLOUDINARY_API_SECRET=your_cloudinary_api_secret
     ```

4. Start the development servers:
   ```bash
   # In the client directory
   npm run dev

   # In a new terminal, in the server directory
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
tiktok-clone/
├── client/                  # Next.js frontend
│   ├── app/                 # App router pages and layouts
│   ├── components/          # Reusable components
│   ├── lib/                 # Utility functions
│   ├── public/              # Static files
│   └── styles/              # Global styles
└── server/                  # Express backend
    ├── config/             # Configuration files
    ├── controllers/        # Route controllers
    ├── middleware/         # Custom middleware
    ├── models/             # Database models
    ├── routes/             # API routes
    └── utils/              # Utility functions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Contact

Your Name - [@your_twitter](https://twitter.com/your_twitter)

Project Link: [https://github.com/your-username/tiktok-clone](https://github.com/your-username/tiktok-clone)
