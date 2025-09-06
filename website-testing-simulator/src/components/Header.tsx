import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon, FiGithub } from 'react-icons/fi';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-md flex items-center justify-center text-white font-bold">
            TS
          </div>
          <h1 className="text-xl font-bold text-gray-800 dark:text-white">
            Website Testing Simulator
          </h1>
        </div>
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/yourusername/website-testing-simulator"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-gray-800 dark:text-gray-300 dark:hover:text-white transition-colors"
            aria-label="GitHub Repository"
          >
            <FiGithub className="w-6 h-6" />
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <FiMoon className="w-5 h-5" />
            ) : (
              <FiSun className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
