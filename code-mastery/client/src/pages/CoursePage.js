import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  CircularProgress,
  Paper,
} from '@mui/material';
import {
  Code as CodeIcon,
  CheckCircle as CheckCircleIcon,
  Lock as LockIcon,
} from '@mui/icons-material';
import axios from 'axios';

const CoursePage = () => {
  const { language } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`/api/courses/${language}`);
        setCourse(response.data);
      } catch (err) {
        console.error('Error fetching course:', err);
        setError('Failed to load course. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [language]);

  const handleLessonClick = (moduleId, lessonId) => {
    navigate(`/courses/${language}/lessons/${moduleId}/${lessonId}`);
  };

  const isLessonCompleted = (moduleIndex, lessonIndex) => {
    // In a real app, this would check against the user's progress
    return false;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <Typography color="error" variant="h6">
          {error}
        </Typography>
        <Button onClick={() => window.location.reload()} sx={{ mt: 2 }}>
          Retry
        </Button>
      </Container>
    );
  }

  if (!course) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h6">Course not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box mb={4}>
        <Typography variant="h4" component="h1" gutterBottom>
          {course.title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {course.description}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {course.modules.map((module, moduleIndex) => (
            <Card key={module._id} sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Module {moduleIndex + 1}: {module.title}
                </Typography>
                <List>
                  {module.lessons.map((lesson, lessonIndex) => (
                    <React.Fragment key={lesson._id}>
                      <ListItem disablePadding>
                        <ListItemButton
                          onClick={() => handleLessonClick(module._id, lesson._id)}
                          disabled={!isLessonCompleted(moduleIndex, lessonIndex - 1) && lessonIndex > 0}
                        >
                          <ListItemIcon>
                            {isLessonCompleted(moduleIndex, lessonIndex) ? (
                              <CheckCircleIcon color="success" />
                            ) : lessonIndex === 0 || isLessonCompleted(moduleIndex, lessonIndex - 1) ? (
                              <CodeIcon color="primary" />
                            ) : (
                              <LockIcon color="disabled" />
                            )}
                          </ListItemIcon>
                          <ListItemText
                            primary={`Lesson ${lessonIndex + 1}: ${lesson.title}`}
                            secondary={lesson.description}
                          />
                        </ListItemButton>
                      </ListItem>
                      {lessonIndex < module.lessons.length - 1 && <Divider component="li" />}
                    </React.Fragment>
                  ))}
                </List>
              </CardContent>
            </Card>
          ))}
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 20 }}>
            <Typography variant="h6" gutterBottom>
              Course Progress
            </Typography>
            <Box mb={3}>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                Overall Completion
              </Typography>
              <Box display="flex" alignItems="center">
                <Box width="100%" mr={1}>
                  <LinearProgress 
                    variant="determinate" 
                    value={30} // This would come from user progress
                    sx={{ height: 10, borderRadius: 5 }}
                  />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  30%
                </Typography>
              </Box>
            </Box>
            <Button 
              variant="contained" 
              fullWidth
              onClick={() => navigate(`/courses/${language}/lessons/0/0`)}
            >
              Continue Learning
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CoursePage;
