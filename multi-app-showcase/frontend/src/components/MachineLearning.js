import React, { useState } from 'react';
import { Card, Form, Button, Row, Col, Alert } from 'react-bootstrap';
import api from '../services/api';

function MachineLearning() {
  const [inputValues, setInputValues] = useState([5]);
  const [predictions, setPredictions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [numInputs, setNumInputs] = useState(1);

  const handleInputChange = (index, value) => {
    const newInputs = [...inputValues];
    newInputs[index] = Number(value);
    setInputValues(newInputs);
  };

  const addInput = () => {
    if (numInputs < 5) {
      setNumInputs(numInputs + 1);
      setInputValues([...inputValues, 0]);
    }
  };

  const removeInput = () => {
    if (numInputs > 1) {
      setNumInputs(numInputs - 1);
      setInputValues(inputValues.slice(0, numInputs - 1));
    }
  };

  const makePrediction = async () => {
    setLoading(true);
    setError(null);
    setPredictions(null);

    try {
      const response = await api.post('/api/ml/predict', {
        data: inputValues
      });
      
      setPredictions(response.data.predictions);
    } catch (err) {
      setError('Error making prediction. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-container">
      <h2 className="mb-4">Machine Learning Predictions</h2>
      
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>About This Model</Card.Title>
          <p>
            This is a simple linear regression model that predicts output values based on input numbers.
            The model follows the pattern y = 2x, so for any input x, the output will be approximately 2x.
          </p>
          <p>
            This demonstrates a basic machine learning prediction workflow:
          </p>
          <ol>
            <li>Enter input values</li>
            <li>Submit to the model for prediction</li>
            <li>Get prediction results</li>
          </ol>
          <Alert variant="info">
            Try entering different numbers and see how the predictions follow the pattern!
          </Alert>
        </Card.Body>
      </Card>
      
      <Row>
        <Col md={6}>
          <Card className="mb-4">
            <Card.Body>
              <Card.Title>Input Values</Card.Title>
              <Form className="prediction-form">
                {Array.from({ length: numInputs }).map((_, index) => (
                  <Form.Group className="mb-3" key={index}>
                    <Form.Label>Input Value {index + 1}</Form.Label>
                    <Form.Control
                      type="number"
                      value={inputValues[index]}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                    />
                  </Form.Group>
                ))}
                
                <div className="d-flex mb-3">
                  <Button 
                    variant="outline-secondary" 
                    onClick={addInput}
                    disabled={numInputs >= 5}
                    className="me-2"
                  >
                    + Add Input
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    onClick={removeInput}
                    disabled={numInputs <= 1}
                  >
                    - Remove Input
                  </Button>
                </div>
                
                <Button 
                  variant="primary" 
                  onClick={makePrediction}
                  disabled={loading}
                >
                  {loading ? 'Predicting...' : 'Make Prediction'}
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
        
        <Col md={6}>
          <Card>
            <Card.Body>
              <Card.Title>Prediction Results</Card.Title>
              
              {error && (
                <Alert variant="danger">
                  {error}
                </Alert>
              )}
              
              {predictions ? (
                <div>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Input</th>
                        <th>Predicted Output</th>
                      </tr>
                    </thead>
                    <tbody>
                      {inputValues.map((input, index) => (
                        <tr key={index}>
                          <td>{input}</td>
                          <td>{predictions[index]?.toFixed(2)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  
                  <Alert variant="success" className="mt-3">
                    <Alert.Heading>How it works</Alert.Heading>
                    <p>
                      The model predicts that the output is approximately 2 times the input. 
                      This demonstrates a simple linear relationship (y = 2x).
                    </p>
                    <p className="mb-0">
                      In real ML applications, models can find much more complex patterns in data.
                    </p>
                  </Alert>
                </div>
              ) : (
                <p className="text-muted">
                  Enter input values and click "Make Prediction" to see results.
                </p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default MachineLearning;
