import { useState, useEffect } from 'react';

// Types for our dashboard data
export interface StatsCard {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
}

export interface PerformanceData {
  name: string;
  value: number;
}

export interface StatusData {
  name: string;
  value: number;
}

export interface Activity {
  id: number;
  user: string;
  action: string;
  time: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface DashboardData {
  statsCards: StatsCard[];
  performanceData: PerformanceData[];
  statusData: StatusData[];
  recentActivity: Activity[];
  isLoading: boolean;
  error: Error | null;
}

// Mock data fetching hook
export const useData = (): DashboardData => {
  const [data, setData] = useState<DashboardData>({
    statsCards: [],
    performanceData: [],
    statusData: [],
    recentActivity: [],
    isLoading: true,
    error: null
  });

  useEffect(() => {
    // Simulate API fetch with a delay
    const fetchData = async () => {
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data
        setData({
          statsCards: [
            { title: 'Total Users', value: '2,543', change: '+12.5%', trend: 'up' },
            { title: 'Active Sessions', value: '854', change: '+5.2%', trend: 'up' },
            { title: 'Bounce Rate', value: '28.3%', change: '-2.1%', trend: 'down' },
            { title: 'Avg. Session', value: '4m 32s', change: '+9.8%', trend: 'up' },
          ],
          performanceData: [
            { name: 'Jan', value: 400 },
            { name: 'Feb', value: 300 },
            { name: 'Mar', value: 600 },
            { name: 'Apr', value: 800 },
            { name: 'May', value: 500 },
            { name: 'Jun', value: 900 },
          ],
          statusData: [
            { name: 'Completed', value: 540 },
            { name: 'In Progress', value: 310 },
            { name: 'Pending', value: 150 },
          ],
          recentActivity: [
            { id: 1, user: 'Alice Johnson', action: 'Updated profile', time: '5 min ago', status: 'completed' },
            { id: 2, user: 'Bob Smith', action: 'Uploaded document', time: '1 hour ago', status: 'completed' },
            { id: 3, user: 'Carol Williams', action: 'Submitted form', time: '2 hours ago', status: 'pending' },
            { id: 4, user: 'Dave Brown', action: 'Changed settings', time: '3 hours ago', status: 'completed' },
            { id: 5, user: 'Eve Davis', action: 'Created report', time: '5 hours ago', status: 'failed' },
          ],
          isLoading: false,
          error: null
        });
        
        console.log('Dashboard data loaded successfully');
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        setData(prev => ({
          ...prev,
          isLoading: false,
          error: error instanceof Error ? error : new Error('Unknown error occurred')
        }));
      }
    };

    fetchData();
  }, []);

  return data;
};
