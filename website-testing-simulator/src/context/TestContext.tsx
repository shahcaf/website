import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';

export type TestEnvironment = 'alpha' | 'beta' | 'production';
export type UserRole = 'tester' | 'developer' | 'manager' | 'user';

export interface FeatureFlags {
  debugOverlay: boolean;
  performanceMetrics: boolean;
  experimentalFeatures: boolean;
  userFeedback: boolean;
  consoleLogs: boolean;
  networkRequests: boolean;
  [key: string]: boolean;
}

interface TestContextType {
  environment: TestEnvironment;
  setEnvironment: (env: TestEnvironment) => void;
  currentUrl: string;
  setCurrentUrl: (url: string) => void;
  featureFlags: FeatureFlags;
  toggleFeatureFlag: (flag: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  consoleLogs: string[];
  addConsoleLog: (log: string) => void;
  clearConsoleLogs: () => void;
  performanceMetrics: {
    loadTime: number | null;
    pageSize: number | null;
    requests: number | null;
  };
  updatePerformanceMetrics: (metrics: Partial<TestContextType['performanceMetrics']>) => void;
  feedbacks: Array<{ id: string; message: string; rating: number; timestamp: string }>;
  addFeedback: (message: string, rating: number) => void;
}

const defaultFeatureFlags: Record<TestEnvironment, FeatureFlags> = {
  alpha: {
    debugOverlay: true,
    performanceMetrics: true,
    experimentalFeatures: true,
    userFeedback: true,
    consoleLogs: true,
    networkRequests: true,
  },
  beta: {
    debugOverlay: true,
    performanceMetrics: true,
    experimentalFeatures: true,
    userFeedback: true,
    consoleLogs: false,
    networkRequests: false,
  },
  production: {
    debugOverlay: false,
    performanceMetrics: false,
    experimentalFeatures: false,
    userFeedback: false,
    consoleLogs: false,
    networkRequests: false,
  },
};

const TestContext = createContext<TestContextType | undefined>(undefined);

export const TestProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [environment, setEnvironmentState] = useState<TestEnvironment>('production');
  const [currentUrl, setCurrentUrl] = useState<string>('');
  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>({...defaultFeatureFlags.production});
  const [userRole, setUserRole] = useState<UserRole>('user');
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState<TestContextType['performanceMetrics']>({
    loadTime: null,
    pageSize: null,
    requests: null,
  });
  const [feedbacks, setFeedbacks] = useState<TestContextType['feedbacks']>([]);

  // Load saved feedback from localStorage
  React.useEffect(() => {
    const savedFeedbacks = localStorage.getItem('feedbacks');
    if (savedFeedbacks) {
      try {
        setFeedbacks(JSON.parse(savedFeedbacks));
      } catch (e) {
        console.error('Failed to parse saved feedbacks', e);
      }
    }
  }, []);

  const setEnvironment = useCallback((env: TestEnvironment) => {
    setEnvironmentState(env);
    // Update feature flags based on environment
    setFeatureFlags(prev => ({
      ...prev,
      ...defaultFeatureFlags[env]
    }));
  }, []);

  const toggleFeatureFlag = useCallback((flag: string) => {
    setFeatureFlags(prev => ({
      ...prev,
      [flag]: !prev[flag]
    }));
  }, []);

  const addConsoleLog = useCallback((log: string) => {
    setConsoleLogs(prev => [log, ...prev].slice(0, 100)); // Keep last 100 logs
  }, []);

  const clearConsoleLogs = useCallback(() => {
    setConsoleLogs([]);
  }, []);

  const updatePerformanceMetrics = useCallback((metrics: Partial<TestContextType['performanceMetrics']>) => {
    setPerformanceMetrics(prev => ({
      ...prev,
      ...metrics
    }));
  }, []);

  const addFeedback = useCallback((message: string, rating: number) => {
    const newFeedback = {
      id: Date.now().toString(),
      message,
      rating,
      timestamp: new Date().toISOString(),
    };
    
    const updatedFeedbacks = [newFeedback, ...feedbacks];
    setFeedbacks(updatedFeedbacks);
    
    // Save to localStorage
    localStorage.setItem('feedbacks', JSON.stringify(updatedFeedbacks));
  }, [feedbacks]);

  return (
    <TestContext.Provider
      value={{
        environment,
        setEnvironment,
        currentUrl,
        setCurrentUrl,
        featureFlags,
        toggleFeatureFlag,
        userRole,
        setUserRole,
        consoleLogs,
        addConsoleLog,
        clearConsoleLogs,
        performanceMetrics,
        updatePerformanceMetrics,
        feedbacks,
        addFeedback,
      }}
    >
      {children}
    </TestContext.Provider>
  );
};

export const useTestContext = (): TestContextType => {
  const context = useContext(TestContext);
  if (context === undefined) {
    throw new Error('useTestContext must be used within a TestProvider');
  }
  return context;
};

export default TestContext;
