# AI Assistant

A modern AI assistant web application built with Next.js, Supabase, and OpenAI.

## Features

- User authentication with Supabase Auth
- Chat interface with message history
- Rate limiting for API usage
- Responsive design with Tailwind CSS
- Server-side rendering for better SEO and performance

## Prerequisites

- Node.js 18 or later
- npm or yarn
- Supabase account
- OpenAI API key

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   # or
   yarn
   ```

3. Create a `.env.local` file in the root directory with the following variables:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   OPENAI_API_KEY=your_openai_api_key
   ```

4. Set up your Supabase project:
   - Create a new project in Supabase
   - Enable Email/Password authentication
   - Create the following tables:
     ```sql
     -- Messages table
     create table messages (
       id uuid default uuid_generate_v4() primary key,
       user_id uuid references auth.users not null,
       role text not null,
       content text not null,
       created_at timestamp with time zone default timezone('utc'::text, now()) not null
     );

     -- User usage tracking
     create table user_usage (
       id uuid default uuid_generate_v4() primary key,
       user_id uuid references auth.users not null,
       date date not null,
       message_count integer default 0 not null,
       unique(user_id, date)
     );
     ```

5. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

1. Push your code to a GitHub repository
2. Deploy to Vercel:
   - Import your repository in Vercel
   - Add the same environment variables as in your `.env.local`
   - Deploy!

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
