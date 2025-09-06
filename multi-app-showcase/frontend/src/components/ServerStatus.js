import React, { useState, useEffect } from 'react';
import { Alert } from 'react-bootstrap';
import api from '../services/api';

function ServerStatus() {
  const [status, setStatus] = useState('checking');
  
  useEffect(() => {
    checkServerStatus();
    
    // Check server status periodically
    const intervalId = setInterval(checkServerStatus, 10000);
    
    return () => clearInterval(intervalId);
  }, []);
  
  const checkServerStatus = async () => {
    try {
      const response = await api.get('/api/health');
      if (response.data && response.data.status === 'healthy') {
        setStatus('connected');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('disconnected');
    }
  };
  
  if (status === 'connected') {
    return (
      <Alert variant="success" className="d-flex align-items-center">
        <div className="me-2" style={{ 
          width: '12px', 
          height: '12px', 
          backgroundColor: '#28a745', 
          borderRadius: '50%',
          display: 'inline-block'
        }}></div>
        Backend server connected and running
      </Alert>
    );
  }
  
  if (status === 'checking') {
    return (
      <Alert variant="info" className="d-flex align-items-center">
        <div className="me-2" style={{ 
          width: '12px', 
          height: '12px', 
          backgroundColor: '#17a2b8', 
          borderRadius: '50%',
          display: 'inline-block'
        }}></div>
        Checking backend server status...
      </Alert>
    );
  }
  
  return (
    <Alert variant="danger" className="d-flex align-items-center">
      <div className="me-2" style={{ 
        width: '12px', 
        height: '12px', 
        backgroundColor: '#dc3545', 
        borderRadius: '50%',
        display: 'inline-block'
      }}></div>
      <div>
        Backend server not connected! 
        <div className="mt-1 small">
          Please make sure the backend server is running. Use the <code>start-backend.ps1</code> script 
          or run the launcher with option 1 or 3.
        </div>
      </div>
    </Alert>
  );
}

export default ServerStatus;
