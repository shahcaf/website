import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Divider,
  CircularProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Check as CheckIcon,
  Code as CodeIcon,
  Lightbulb as HintIcon,
} from '@mui/icons-material';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import axios from 'axios';

const LessonPage = () => {
  const { language, moduleId, lessonId } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  useEffect(() => {
    const fetchLesson = async () => {
      try {
        setLoading(true);
        // In a real app, this would fetch the actual lesson content
        const response = await axios.get(`/api/courses/${language}/modules/${moduleId}/lessons/${lessonId}`);
        setLesson(response.data);
        setCode(response.data.starterCode || '');
      } catch (err) {
        console.error('Error fetching lesson:', err);
        setError('Failed to load lesson. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchLesson();
  }, [language, moduleId, lessonId]);

  const handleRunCode = async () => {
    try {
      // In a real app, this would send the code to a code execution service
      const response = await axios.post('/api/execute', { code, language });
      setOutput(response.data.output);
    } catch (err) {
      console.error('Error executing code:', err);
      setSnackbar({
        open: true,
        message: 'Error executing code. Please try again.',
        severity: 'error',
      });
    }
  };

  const handleSubmit = async () => {
    try {
      // In a real app, this would validate the code against test cases
      const response = await axios.post('/api/submit', { code, language, lessonId });
      
      if (response.data.success) {
        setSnackbar({
          open: true,
          message: 'Congratulations! You completed this lesson!',
          severity: 'success',
        });
        
        // Update user progress
        await axios.post(`/api/courses/${language}/progress`, {
          level: lesson.level,
          score: response.data.score,
        });
        
        // Navigate to next lesson after a delay
        setTimeout(() => {
          // This would navigate to the next lesson
          // navigate(`/courses/${language}/lessons/${nextLessonId}`);
        }, 2000);
      }
    } catch (err) {
      console.error('Error submitting code:', err);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || 'Submission failed. Please try again.',
        severity: 'error',
      });
    }
  };

  const handleHintClick = () => {
    setShowHint(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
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
        <Typography color="error" variant="h6" gutterBottom>
          {error}
        </Typography>
        <Button onClick={() => window.location.reload()} variant="contained">
          Retry
        </Button>
      </Container>
    );
  }

  if (!lesson) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="h6">Lesson not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      <Box display="flex" alignItems="center" mb={3}>
        <IconButton onClick={() => navigate(-1)} sx={{ mr: 1 }}>
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h5" component="h1">
          {lesson.title}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Lesson Content */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, mb: 3, minHeight: '60vh', overflowY: 'auto' }}>
            <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
            
            {lesson.codeExamples && lesson.codeExamples.length > 0 && (
              <Box mt={4}>
                <Typography variant="h6" gutterBottom>
                  Example
                </Typography>
                <SyntaxHighlighter 
                  language={language} 
                  style={atomDark}
                  customStyle={{ borderRadius: 4, fontSize: '0.9rem' }}
                >
                  {lesson.codeExamples[0].code}
                </SyntaxHighlighter>
              </Box>
            )}
            
            <Box mt={4}>
              <Typography variant="h6" gutterBottom>
                Instructions
              </Typography>
              <Typography variant="body1" paragraph>
                {lesson.instructions}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        {/* Code Editor */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2, mb: 2, height: '60vh', display: 'flex', flexDirection: 'column' }}>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography variant="subtitle2" color="text.secondary">
                editor.js
              </Typography>
              <IconButton size="small" onClick={handleHintClick}>
                <HintIcon fontSize="small" />
              </IconButton>
            </Box>
            
            <Box flexGrow={1} position="relative">
              <SyntaxHighlighter 
                language={language} 
                style={atomDark}
                customStyle={{
                  margin: 0,
                  height: '100%',
                  borderRadius: 4,
                  fontSize: '0.9rem',
                }}
                wrapLines
                showLineNumbers
              >
                {code}
              </SyntaxHighlighter>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  opacity: 0,
                  cursor: 'text',
                  fontFamily: 'monospace',
                  fontSize: '0.9rem',
                  lineHeight: 1.5,
                  padding: '1em',
                  border: 'none',
                  resize: 'none',
                  outline: 'none',
                }}
                spellCheck="false"
              />
            </Box>
          </Paper>

          {/* Controls */}
          <Box display="flex" gap={2} mb={2}>
            <Button
              variant="outlined"
              startIcon={<CodeIcon />}
              onClick={handleRunCode}
              fullWidth
            >
              Run Code
            </Button>
            <Button
              variant="contained"
              color="primary"
              startIcon={<CheckIcon />}
              onClick={handleSubmit}
              fullWidth
            >
              Submit
            </Button>
          </Box>

          {/* Output */}
          {output && (
            <Paper sx={{ p: 2, mb: 2 }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Output
              </Typography>
              <Box
                component="pre"
                sx={{
                  margin: 0,
                  padding: 1,
                  backgroundColor: '#1e1e1e',
                  color: '#f0f0f0',
                  borderRadius: 1,
                  fontFamily: 'monospace',
                  fontSize: '0.9rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  maxHeight: '150px',
                  overflowY: 'auto',
                }}
              >
                {output}
              </Box>
            </Paper>
          )}
        </Grid>
      </Grid>

      {/* Hint Dialog */}
      <Dialog open={showHint} onClose={() => setShowHint(false)}>
        <DialogTitle>Hint</DialogTitle>
        <DialogContent>
          <Typography>{lesson.hint || 'No hint available for this lesson.'}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowHint(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseSnackbar} severity={snackbar.severity}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default LessonPage;
