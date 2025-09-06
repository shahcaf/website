import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Box, Typography, Paper } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import { useAuth } from '../contexts/AuthContext';

const HomePage = () => {
  const { isAuthenticated, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      loginWithGoogle();
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Container maxWidth="lg" sx={{ mt: 8, mb: 4 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <CodeIcon sx={{ fontSize: 80, mb: 2, color: 'primary.main' }} />
          <Typography variant="h2" component="h1" gutterBottom>
            Welcome to CodeMastery
          </Typography>
          <Typography variant="h5" color="text.secondary" paragraph>
            Learn to code from beginner to advanced with our interactive platform
          </Typography>
          
          <Button
            variant="contained"
            size="large"
            onClick={handleGetStarted}
            sx={{ mt: 4, px: 4, py: 1.5, fontSize: '1.1rem' }}
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Get Started with Google'}
          </Button>
          
          <Box sx={{ mt: 8, display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
            {['Python', 'JavaScript', 'HTML/CSS'].map((lang) => (
              <Paper
                key={lang}
                elevation={3}
                sx={{
                  p: 3,
                  width: 280,
                  borderRadius: 2,
                  textAlign: 'center',
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                  },
                }}
              >
                <Typography variant="h6" gutterBottom>
                  {lang}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Master {lang} with our comprehensive learning path
                </Typography>
              </Paper>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
