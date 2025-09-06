import React, { useState } from 'react';
import { useTestContext, TestEnvironment, UserRole } from '../context/TestContext';
import { FiChevronDown, FiChevronUp, FiSettings, FiUser, FiFlag, FiToggleLeft, FiToggleRight } from 'react-icons/fi';

const ControlPanel: React.FC = () => {
  const {
    environment,
    setEnvironment,
    currentUrl,
    setCurrentUrl,
    featureFlags,
    toggleFeatureFlag,
    userRole,
    setUserRole,
  } = useTestContext();
  
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTab, setActiveTab] = useState<'environment' | 'features' | 'user'>('environment');
  
  const environmentOptions: { value: TestEnvironment; label: string; description: string }[] = [
    { value: 'alpha', label: 'Alpha', description: 'Unstable features, debug tools enabled' },
    { value: 'beta', label: 'Beta', description: 'Stable features, some debug tools' },
    { value: 'production', label: 'Production', description: 'Stable release, no debug tools' },
  ];
  
  const userRoles: { value: UserRole; label: string; description: string }[] = [
    { value: 'tester', label: 'Tester', description: 'Access to all test features' },
    { value: 'developer', label: 'Developer', description: 'Access to debug tools' },
    { value: 'manager', label: 'Manager', description: 'View analytics and feedback' },
    { value: 'user', label: 'Regular User', description: 'Standard user experience' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden mb-6 transition-all duration-200">
      <div 
        className="px-4 py-3 bg-gray-50 dark:bg-gray-700 flex justify-between items-center cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center">
          <FiSettings className="mr-2 text-gray-600 dark:text-gray-300" />
          <h2 className="font-medium text-gray-800 dark:text-white">Control Panel</h2>
        </div>
        {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
      </div>
      
      {isExpanded && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          {/* URL Input */}
          <div className="mb-4">
            <label htmlFor="website-url" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Website URL
            </label>
            <div className="flex rounded-md shadow-sm">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 text-sm">
                https://
              </span>
              <input
                type="text"
                id="website-url"
                className="flex-1 min-w-0 block w-full px-3 py-2 rounded-none rounded-r-md border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="example.com"
                value={currentUrl.replace(/^https?:\/\//, '')}
                onChange={(e) => setCurrentUrl(`https://${e.target.value}`)}
              />
            </div>
          </div>
          
          {/* Tabs */}
          <div className="border-b border-gray-200 dark:border-gray-700 mb-4">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('environment')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${activeTab === 'environment' 
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'}`}
              >
                <FiFlag className="mr-2" />
                Environment
              </button>
              <button
                onClick={() => setActiveTab('features')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${activeTab === 'features' 
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'}`}
              >
                <FiToggleLeft className="mr-2" />
                Features
              </button>
              <button
                onClick={() => setActiveTab('user')}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${activeTab === 'user' 
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400' 
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'}`}
              >
                <FiUser className="mr-2" />
                User Role
              </button>
            </nav>
          </div>
          
          {/* Tab Content */}
          <div className="mt-4">
            {activeTab === 'environment' && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Environment</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {environmentOptions.map((option) => (
                    <div 
                      key={option.value}
                      onClick={() => setEnvironment(option.value)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        environment === option.value 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full mr-2 ${
                          option.value === 'alpha' ? 'bg-red-500' :
                          option.value === 'beta' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}></div>
                        <span className="font-medium text-gray-900 dark:text-white">{option.label}</span>
                      </div>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{option.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'features' && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">Feature Flags</h3>
                <div className="space-y-2">
                  {Object.entries(featureFlags).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between py-2">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {value ? 'Enabled' : 'Disabled'}
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                          value ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'
                        }`}
                        onClick={() => toggleFeatureFlag(key)}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                            value ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'user' && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">User Role</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {userRoles.map((role) => (
                    <div 
                      key={role.value}
                      onClick={() => setUserRole(role.value)}
                      className={`p-4 border rounded-lg cursor-pointer transition-all ${
                        userRole === role.value 
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
                          : 'border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="font-medium text-gray-900 dark:text-white">{role.label}</div>
                      <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">{role.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ControlPanel;
