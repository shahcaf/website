import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Alert, Form, ListGroup, Badge } from 'react-bootstrap';
import api from '../services/api';

function Game() {
  const [gameActive, setGameActive] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [playerName, setPlayerName] = useState('');
  const [highScores, setHighScores] = useState([]);
  const [nameSubmitted, setNameSubmitted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [targetPosition, setTargetPosition] = useState({ x: 50, y: 50 });
  
  const gameContainerRef = useRef(null);
  const timerRef = useRef(null);
  
  useEffect(() => {
    fetchHighScores();
    
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);
  
  const fetchHighScores = async () => {
    try {
      const response = await api.get('/api/game/scores');
      // Sort by score (highest first)
      const sortedScores = [...response.data.scores].sort((a, b) => b.score - a.score);
      setHighScores(sortedScores);
    } catch (error) {
      console.error('Error fetching high scores:', error);
    }
  };
  
  const startGame = () => {
    if (!nameSubmitted) return;
    
    setGameActive(true);
    setScore(0);
    setTimeLeft(30);
    setGameOver(false);
    moveTarget();
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerRef.current);
          endGame();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);
  };
  
  const endGame = async () => {
    setGameActive(false);
    setGameOver(true);
    
    try {
      await api.post('/api/game/scores', {
        username: playerName,
        score: score
      });
      fetchHighScores();
    } catch (error) {
      console.error('Error saving score:', error);
    }
  };
  
  const moveTarget = () => {
    if (!gameContainerRef.current) return;
    
    const container = gameContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    
    // Calculate new random position
    const maxX = containerRect.width - 50;
    const maxY = containerRect.height - 50;
    
    const newX = Math.floor(Math.random() * maxX);
    const newY = Math.floor(Math.random() * maxY);
    
    setTargetPosition({ x: newX, y: newY });
  };
  
  const handleTargetClick = () => {
    if (!gameActive) return;
    
    setScore(score + 1);
    moveTarget();
  };
  
  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (playerName.trim()) {
      setNameSubmitted(true);
    }
  };
  
  const resetGame = () => {
    setGameOver(false);
    setNameSubmitted(false);
    setPlayerName('');
    setScore(0);
    setTimeLeft(30);
  };

  return (
    <div className="section-container">
      <h2 className="mb-4">Simple Click Game</h2>
      
      <div className="row">
        <div className="col-md-8">
          <Card className="mb-4">
            <Card.Body>
              {!nameSubmitted ? (
                <div>
                  <Card.Title>Enter Your Name</Card.Title>
                  <Form onSubmit={handleNameSubmit}>
                    <Form.Group className="mb-3">
                      <Form.Control
                        type="text"
                        placeholder="Enter your name"
                        value={playerName}
                        onChange={(e) => setPlayerName(e.target.value)}
                        required
                      />
                    </Form.Group>
                    <Button variant="primary" type="submit">
                      Submit
                    </Button>
                  </Form>
                </div>
              ) : (
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <div>
                      <h5>Player: {playerName}</h5>
                      <h5>Score: {score}</h5>
                    </div>
                    <div className="text-center">
                      <h5>Time Left: {timeLeft}s</h5>
                    </div>
                    <div>
                      {!gameActive && !gameOver && (
                        <Button variant="success" onClick={startGame}>
                          Start Game
                        </Button>
                      )}
                      {gameOver && (
                        <Button variant="primary" onClick={resetGame}>
                          Play Again
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {gameOver && (
                    <Alert variant="info">
                      Game Over! Your final score: {score}
                    </Alert>
                  )}
                  
                  <div 
                    ref={gameContainerRef}
                    className="game-container" 
                    style={{ cursor: gameActive ? 'pointer' : 'default' }}
                  >
                    {gameActive && (
                      <div 
                        className="game-target"
                        style={{ 
                          left: `${targetPosition.x}px`, 
                          top: `${targetPosition.y}px`
                        }}
                        onClick={handleTargetClick}
                      />
                    )}
                    
                    {!gameActive && !gameOver && nameSubmitted && (
                      <div className="d-flex justify-content-center align-items-center h-100">
                        <p className="text-center mb-0">
                          Click the "Start Game" button to begin!<br />
                          Click on the red targets as quickly as possible.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>
        </div>
        
        <div className="col-md-4">
          <Card>
            <Card.Body>
              <Card.Title>High Scores</Card.Title>
              {highScores.length === 0 ? (
                <p className="text-muted">No scores yet. Be the first!</p>
              ) : (
                <ListGroup>
                  {highScores.map((highScore, index) => (
                    <ListGroup.Item key={highScore.id || index} className="d-flex justify-content-between align-items-center">
                      <div>
                        <span className="fw-bold">{index + 1}. {highScore.username}</span>
                      </div>
                      <Badge bg="primary" pill>
                        {highScore.score} pts
                      </Badge>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Game;
