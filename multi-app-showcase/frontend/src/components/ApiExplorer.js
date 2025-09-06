import React, { useState } from 'react';
import { Card, Form, Button, Alert, Accordion, Badge } from 'react-bootstrap';
import api from '../services/api';

function ApiExplorer() {
  const [endpoint, setEndpoint] = useState('/api/health');
  const [method, setMethod] = useState('GET');
  const [requestBody, setRequestBody] = useState('');
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const apiEndpoints = [
    { 
      path: '/api/health', 
      method: 'GET', 
      description: 'Get API health status',
      requestBody: null
    },
    { 
      path: '/api/tasks', 
      method: 'GET', 
      description: 'Get all tasks',
      requestBody: null
    },
    { 
      path: '/api/tasks', 
      method: 'POST', 
      description: 'Create a new task',
      requestBody: { title: 'New Task', description: 'Task description' }
    },
    { 
      path: '/api/tasks/1', 
      method: 'PUT', 
      description: 'Update a task',
      requestBody: { title: 'Updated Task', description: 'Updated description', completed: true }
    },
    { 
      path: '/api/tasks/1', 
      method: 'DELETE', 
      description: 'Delete a task',
      requestBody: null
    },
    { 
      path: '/api/game/scores', 
      method: 'GET', 
      description: 'Get all game scores',
      requestBody: null
    },
    { 
      path: '/api/game/scores', 
      method: 'POST', 
      description: 'Add a new game score',
      requestBody: { username: 'player1', score: 100 }
    },
    { 
      path: '/api/data/sales', 
      method: 'GET', 
      description: 'Get sales data for visualization',
      requestBody: null
    },
    { 
      path: '/api/ml/predict', 
      method: 'POST', 
      description: 'Make a prediction using the ML model',
      requestBody: { data: [5, 10, 15] }
    }
  ];

  const handleEndpointSelect = (e) => {
    const selectedPath = e.target.value;
    const selectedEndpoint = apiEndpoints.find(
      endpoint => endpoint.path === selectedPath && endpoint.method === method
    );
    
    setEndpoint(selectedPath);
    
    if (selectedEndpoint && selectedEndpoint.requestBody) {
      setRequestBody(JSON.stringify(selectedEndpoint.requestBody, null, 2));
    } else {
      setRequestBody('');
    }
  };

  const handleMethodSelect = (e) => {
    const selectedMethod = e.target.value;
    setMethod(selectedMethod);
    
    const selectedEndpoint = apiEndpoints.find(
      endpoint => endpoint.path === endpoint && endpoint.method === selectedMethod
    );
    
    if (selectedEndpoint && selectedEndpoint.requestBody) {
      setRequestBody(JSON.stringify(selectedEndpoint.requestBody, null, 2));
    } else {
      setRequestBody('');
    }
  };

  const executeRequest = async () => {
    setLoading(true);
    setError(null);
    setResponse(null);
    
    try {
      let responseData;
      
      switch (method) {
        case 'GET':
          responseData = await api.get(endpoint);
          break;
        case 'POST':
          responseData = await api.post(
            endpoint, 
            requestBody ? JSON.parse(requestBody) : {}
          );
          break;
        case 'PUT':
          responseData = await api.put(
            endpoint, 
            requestBody ? JSON.parse(requestBody) : {}
          );
          break;
        case 'DELETE':
          responseData = await api.delete(endpoint);
          break;
        default:
          responseData = await api.get(endpoint);
      }
      
      setResponse({
        status: responseData.status,
        statusText: responseData.statusText,
        data: responseData.data,
        headers: responseData.headers
      });
    } catch (err) {
      console.error('API request error:', err);
      setError({
        message: err.message,
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-container">
      <h2 className="mb-4">API Explorer</h2>
      
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Available Endpoints</Card.Title>
          <p>
            Use this explorer to test the different API endpoints available in this application.
            Select an endpoint, choose the HTTP method, modify the request body if needed, and click "Send Request".
          </p>
          
          <Accordion>
            {apiEndpoints.map((api, index) => (
              <Accordion.Item eventKey={index.toString()} key={index}>
                <Accordion.Header>
                  <Badge bg={getBadgeColor(api.method)} className="me-2">{api.method}</Badge>
                  {api.path}
                </Accordion.Header>
                <Accordion.Body>
                  <p>{api.description}</p>
                  {api.requestBody && (
                    <div>
                      <h6>Example Request Body:</h6>
                      <pre className="bg-light p-2 rounded">
                        {JSON.stringify(api.requestBody, null, 2)}
                      </pre>
                    </div>
                  )}
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => {
                      setEndpoint(api.path);
                      setMethod(api.method);
                      setRequestBody(api.requestBody ? JSON.stringify(api.requestBody, null, 2) : '');
                    }}
                  >
                    Use This Endpoint
                  </Button>
                </Accordion.Body>
              </Accordion.Item>
            ))}
          </Accordion>
        </Card.Body>
      </Card>
      
      <div className="row">
        <div className="col-md-6">
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Request</Card.Title>
              
              <Form.Group className="mb-3">
                <Form.Label>HTTP Method</Form.Label>
                <div>
                  {['GET', 'POST', 'PUT', 'DELETE'].map(httpMethod => (
                    <Form.Check
                      inline
                      key={httpMethod}
                      type="radio"
                      label={httpMethod}
                      name="httpMethod"
                      id={`method-${httpMethod}`}
                      checked={method === httpMethod}
                      onChange={() => setMethod(httpMethod)}
                    />
                  ))}
                </div>
              </Form.Group>
              
              <Form.Group className="mb-3">
                <Form.Label>Endpoint</Form.Label>
                <Form.Select value={endpoint} onChange={handleEndpointSelect}>
                  {apiEndpoints
                    .filter(api => api.method === method)
                    .map((api, index) => (
                      <option key={index} value={api.path}>
                        {api.path} - {api.description}
                      </option>
                    ))
                  }
                </Form.Select>
              </Form.Group>
              
              {['POST', 'PUT'].includes(method) && (
                <Form.Group className="mb-3">
                  <Form.Label>Request Body (JSON)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={5}
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                  />
                </Form.Group>
              )}
              
              <Button 
                variant="primary" 
                onClick={executeRequest}
                disabled={loading}
              >
                {loading ? 'Sending...' : 'Send Request'}
              </Button>
            </Card.Body>
          </Card>
        </div>
        
        <div className="col-md-6">
          <Card>
            <Card.Body>
              <Card.Title>Response</Card.Title>
              
              {error && (
                <Alert variant="danger">
                  <Alert.Heading>Error: {error.status} {error.statusText}</Alert.Heading>
                  <p>{error.message}</p>
                  {error.data && (
                    <pre className="mt-3 bg-light p-2 rounded">
                      {JSON.stringify(error.data, null, 2)}
                    </pre>
                  )}
                </Alert>
              )}
              
              {response && (
                <div>
                  <Alert variant="success">
                    <strong>Status:</strong> {response.status} {response.statusText}
                  </Alert>
                  
                  <h6>Response Body:</h6>
                  <pre className="bg-light p-3 rounded" style={{ maxHeight: '300px', overflow: 'auto' }}>
                    {JSON.stringify(response.data, null, 2)}
                  </pre>
                </div>
              )}
              
              {!response && !error && (
                <p className="text-muted">
                  Send a request to see the response here.
                </p>
              )}
            </Card.Body>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Helper function to get badge color based on HTTP method
function getBadgeColor(method) {
  switch (method) {
    case 'GET':
      return 'primary';
    case 'POST':
      return 'success';
    case 'PUT':
      return 'warning';
    case 'DELETE':
      return 'danger';
    default:
      return 'secondary';
  }
}

export default ApiExplorer;
