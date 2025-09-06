# Dashboard Application

A modern dashboard application featuring a responsive design with dark mode toggle and navigation menu.

## Features

1. **Dashboard Page** - A comprehensive dashboard with statistics, charts, and activity logs
2. **Dark Mode Toggle** - Switch between light and dark themes with automatic system preference detection
3. **Navigation Menu** - Responsive sidebar navigation with collapsible functionality

## Project Structure

- `src/components/` - UI components (Navbar, Sidebar)
- `src/context/` - React context for theme management
- `src/pages/` - Page components (Dashboard)

## Technologies Used

- React with TypeScript
- Tailwind CSS for styling
- React Router for navigation
- Recharts for data visualization
- Lucide React for icons

## Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```
   cd C:\Users\משתמש\CascadeProjects\dashboard-app
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## Usage

- Use the sun/moon icon in the navbar to toggle between light and dark modes
- Click the menu icon to collapse or expand the sidebar on mobile devices
- Navigate through different sections using the sidebar menu

## Customization

- Modify the `ThemeContext.tsx` file to customize theme settings
- Update chart data in `Dashboard.tsx` to display your own statistics
- Add more routes in `App.tsx` and corresponding components in the `pages/` directory
