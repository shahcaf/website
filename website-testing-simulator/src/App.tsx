import React, { useState, useEffect, useCallback } from 'react';
import { TestProvider } from './context/TestContext';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import WebsiteViewer from './components/WebsiteViewer';
import DebugPanel from './components/DebugPanel';
import FeedbackForm from './components/FeedbackForm';
import { FiLoader } from 'react-icons/fi';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'viewer' | 'debug' | 'feedback'>('viewer');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'debug':
        return <DebugPanel />;
      case 'feedback':
        return <FeedbackForm />;
      case 'viewer':
      default:
        return <WebsiteViewer isLoading={isLoading} setIsLoading={setIsLoading} />;
    }
  };

  return (
    <ThemeProvider>
      <TestProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-200">
          <Header />
          <main className="container mx-auto px-4 py-6">
            <ControlPanel />
            
            <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
              <div className="border-b border-gray-200 dark:border-gray-700">
                <nav className="flex -mb-px">
                  <button
                    onClick={() => setActiveTab('viewer')}
                    className={`px-6 py-4 font-medium text-sm ${activeTab === 'viewer' 
                      ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' 
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
                  >
                    Website Viewer
                  </button>
                  <button
                    onClick={() => setActiveTab('debug')}
                    className={`px-6 py-4 font-medium text-sm ${activeTab === 'debug' 
                      ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' 
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
                  >
                    Debug Console
                  </button>
                  <button
                    onClick={() => setActiveTab('feedback')}
                    className={`px-6 py-4 font-medium text-sm ${activeTab === 'feedback' 
                      ? 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400' 
                      : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}`}
                  >
                    Feedback
                  </button>
                </nav>
              </div>
              
              <div className="p-6">
                {isLoading ? (
                  <div className="flex items-center justify-center h-64">
                    <FiLoader className="animate-spin text-2xl text-primary-500" />
                    <span className="ml-2">Loading website...</span>
                  </div>
                ) : (
                  renderTabContent()
                )}
              </div>
            </div>
          </main>
        </div>
      </TestProvider>
    </ThemeProvider>
  );
};

export default App;
