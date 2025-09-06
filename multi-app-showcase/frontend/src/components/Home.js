import React from 'react';
import { Card, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ServerStatus from './ServerStatus';

function Home() {
  return (
    <div className="section-container">
      <h1 className="text-center mb-4">Welcome to Multi-App Showcase</h1>
      <p className="lead text-center mb-4">
        Explore various web technologies in one application
      </p>
      
      <ServerStatus />
      
      <Row>
        <Col md={4} className="mb-4">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Task Manager</Card.Title>
              <Card.Text>
                A simple task management application to create, update, and delete tasks.
              </Card.Text>
              <Button as={Link} to="/tasks" variant="primary">Go to Tasks</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Browser Game</Card.Title>
              <Card.Text>
                A simple interactive browser game to test your reflexes.
              </Card.Text>
              <Button as={Link} to="/game" variant="primary">Play Game</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={4} className="mb-4">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Data Visualization</Card.Title>
              <Card.Text>
                Interactive charts and graphs displaying business metrics.
              </Card.Text>
              <Button as={Link} to="/data" variant="primary">View Data</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6} className="mb-4">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>Machine Learning</Card.Title>
              <Card.Text>
                A simple prediction model that forecasts values based on input data.
              </Card.Text>
              <Button as={Link} to="/ml" variant="primary">Try ML Model</Button>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6} className="mb-4">
          <Card className="h-100">
            <Card.Body>
              <Card.Title>API Explorer</Card.Title>
              <Card.Text>
                Explore and test the various API endpoints available in this application.
              </Card.Text>
              <Button as={Link} to="/api" variant="primary">Explore API</Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Home;
