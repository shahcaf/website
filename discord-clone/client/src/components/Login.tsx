import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';
import { setServers } from '../features/channels/channelSlice';

// Mock data
const mockServers = [
  {
    id: '1',
    name: 'My Server',
    icon: '👋',
    channels: [
      {
        id: '1',
        name: 'general',
        type: 'text' as const,
        messages: [
          {
            id: '1',
            content: 'Welcome to the general channel!',
            timestamp: new Date().toISOString(),
            user: {
              id: 'system',
              name: 'System',
              avatar: '🤖',
            },
          },
        ],
      },
    ],
  },
];

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state: any) => state.auth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real app, you would make an API call here
    dispatch(loginStart());
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const mockUser = {
        id: '1',
        name: 'Test User',
        email: email,
        avatar: '👤',
      };
      
      dispatch(loginSuccess(mockUser));
      dispatch(setServers(mockServers));
      navigate('/channels');
    } catch (err) {
      dispatch(loginFailure('Failed to log in. Please check your credentials.'));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-discord-dark">
      <div className="w-full max-w-md p-8 space-y-8 bg-discord-gray rounded-lg">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-white">Welcome back!</h2>
          <p className="mt-2 text-discord-lighterGray">We're so excited to see you again!</p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-discord-lighterGray mb-1">
                EMAIL OR PHONE NUMBER
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none relative block w-full px-3 py-2 bg-discord-inputBg border border-discord-inputBorder rounded text-white placeholder-discord-placeholder focus:outline-none focus:ring-2 focus:ring-discord-blue focus:border-transparent"
                placeholder="Email"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-discord-lighterGray mb-1">
                PASSWORD
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none relative block w-full px-3 py-2 bg-discord-inputBg border border-discord-inputBorder rounded text-white placeholder-discord-placeholder focus:outline-none focus:ring-2 focus:ring-discord-blue focus:border-transparent"
                placeholder="Password"
              />
            </div>
          </div>

          {error && (
            <div className="text-red-500 text-sm text-center">{error}</div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-discord-blue hover:bg-discord-hoverBlue focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-discord-blue disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Log In'}
            </button>
          </div>
        </form>
        
        <div className="text-sm text-center text-discord-lighterGray">
          <span>Need an account? </span>
          <button className="text-discord-blue hover:underline">Register</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
