import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';

// Import our component pages
import TaskManager from './components/TaskManager';
import Game from './components/Game';
import DataVisualization from './components/DataVisualization';
import MachineLearning from './components/MachineLearning';
import ApiExplorer from './components/ApiExplorer';
import Home from './components/Home';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand as={Link} to="/">Multi-App Showcase</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/tasks">Task Manager</Nav.Link>
                <Nav.Link as={Link} to="/game">Game</Nav.Link>
                <Nav.Link as={Link} to="/data">Data Visualization</Nav.Link>
                <Nav.Link as={Link} to="/ml">Machine Learning</Nav.Link>
                <Nav.Link as={Link} to="/api">API Explorer</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Container className="mt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tasks" element={<TaskManager />} />
            <Route path="/game" element={<Game />} />
            <Route path="/data" element={<DataVisualization />} />
            <Route path="/ml" element={<MachineLearning />} />
            <Route path="/api" element={<ApiExplorer />} />
          </Routes>
        </Container>
      </div>
    </Router>
  );
}

export default App;
