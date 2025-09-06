import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Box, CircularProgress, Typography, Container } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';

const AuthCallbackPage = () => {
  const { handleGoogleCallback } = useAuth();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const token = params.get('token');
  const error = params.get('error');

  useEffect(() => {
    if (token) {
      handleGoogleCallback(token);
    }
  }, [token, handleGoogleCallback]);

  if (error) {
    return (
      <Container maxWidth="sm">
        <Box mt={8} textAlign="center">
          <Typography variant="h5" color="error" gutterBottom>
            Authentication Error
          </Typography>
          <Typography>
            There was an error during authentication. Please try again.
          </Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      flexDirection="column"
    >
      <CircularProgress size={60} thickness={4} />
      <Typography variant="h6" mt={3}>
        Signing you in...
      </Typography>
    </Box>
  );
};

export default AuthCallbackPage;
