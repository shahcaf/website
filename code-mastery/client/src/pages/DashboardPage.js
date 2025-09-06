import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  Button,
  Avatar,
  Grid,
  Paper,
} from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await axios.get('/api/users/progress');
        setProgress(response.data);
      } catch (error) {
        console.error('Error fetching progress:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  const handleStartLearning = (language) => {
    navigate(`/courses/${language}`);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Box display="flex" flexDirection="column" alignItems="center" mb={3}>
              <Avatar
                src={user?.image}
                alt={user?.displayName}
                sx={{ width: 100, height: 100, mb: 2 }}
              />
              <Typography variant="h6" gutterBottom>
                {user?.displayName}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {user?.email}
              </Typography>
              <Button 
                variant="outlined" 
                onClick={logout}
                size="small"
                sx={{ mt: 2 }}
              >
                Sign Out
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Progress Overview */}
        <Grid item xs={12} md={8}>
          <Typography variant="h5" gutterBottom>
            Your Learning Progress
          </Typography>
          
          {progress.map((course) => (
            <Card key={course.language} sx={{ mb: 3 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="h6" component="div">
                    {course.language.charAt(0).toUpperCase() + course.language.slice(1)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Level {course.currentLevel} of {course.totalLevels}
                  </Typography>
                </Box>
                
                <LinearProgress 
                  variant="determinate" 
                  value={(course.completedLevels / course.totalLevels) * 100} 
                  sx={{ height: 10, borderRadius: 5, mb: 1 }}
                />
                
                <Box display="flex" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    {Math.round((course.completedLevels / course.totalLevels) * 100)}% Complete
                  </Typography>
                  <Button 
                    size="small" 
                    onClick={() => handleStartLearning(course.language)}
                    variant="contained"
                    disableElevation
                  >
                    {course.completedLevels > 0 ? 'Continue' : 'Start Learning'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Grid>
    </Container>
  );
};

export default DashboardPage;
