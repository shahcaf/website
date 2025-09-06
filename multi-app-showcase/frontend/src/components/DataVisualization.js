import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Form, Badge } from 'react-bootstrap';
import api from '../services/api';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  ArcElement
} from 'chart.js';
import { Line, Bar, Pie } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend,
  ArcElement
);

function DataVisualization() {
  const [salesData, setSalesData] = useState(null);
  const [chartType, setChartType] = useState('line');
  
  useEffect(() => {
    fetchSalesData();
  }, []);
  
  const fetchSalesData = async () => {
    try {
      const response = await api.get('/api/data/sales');
      setSalesData(response.data);
    } catch (error) {
      console.error('Error fetching sales data:', error);
    }
  };
  
  const getChartData = () => {
    if (!salesData) return null;
    
    return {
      labels: salesData.months,
      datasets: [
        {
          label: 'Sales',
          data: salesData.sales,
          backgroundColor: 'rgba(53, 162, 235, 0.5)',
          borderColor: 'rgb(53, 162, 235)',
          borderWidth: 1,
        },
        {
          label: 'Expenses',
          data: salesData.expenses,
          backgroundColor: 'rgba(255, 99, 132, 0.5)',
          borderColor: 'rgb(255, 99, 132)',
          borderWidth: 1,
        }
      ]
    };
  };
  
  const getPieData = () => {
    if (!salesData) return null;
    
    // Calculate profit for each month
    const profits = salesData.months.map((_, index) => {
      return salesData.sales[index] - salesData.expenses[index];
    });
    
    // Sum values for the pie chart
    const totalSales = salesData.sales.reduce((sum, value) => sum + value, 0);
    const totalExpenses = salesData.expenses.reduce((sum, value) => sum + value, 0);
    const totalProfit = profits.reduce((sum, value) => sum + value, 0);
    
    return {
      labels: ['Total Sales', 'Total Expenses', 'Total Profit'],
      datasets: [
        {
          data: [totalSales, totalExpenses, totalProfit],
          backgroundColor: [
            'rgba(53, 162, 235, 0.8)',
            'rgba(255, 99, 132, 0.8)',
            'rgba(75, 192, 192, 0.8)',
          ],
          borderColor: [
            'rgb(53, 162, 235)',
            'rgb(255, 99, 132)',
            'rgb(75, 192, 192)',
          ],
          borderWidth: 1,
        },
      ],
    };
  };
  
  const renderChart = () => {
    if (!salesData) {
      return <p className="text-center">Loading data...</p>;
    }
    
    const chartData = getChartData();
    const pieData = getPieData();
    
    switch (chartType) {
      case 'line':
        return <Line data={chartData} options={{ responsive: true }} />;
      case 'bar':
        return <Bar data={chartData} options={{ responsive: true }} />;
      case 'pie':
        return <Pie data={pieData} options={{ responsive: true }} />;
      default:
        return <Line data={chartData} options={{ responsive: true }} />;
    }
  };
  
  // Calculate summary metrics
  const getSummaryMetrics = () => {
    if (!salesData) return null;
    
    const totalSales = salesData.sales.reduce((sum, value) => sum + value, 0);
    const totalExpenses = salesData.expenses.reduce((sum, value) => sum + value, 0);
    const totalProfit = totalSales - totalExpenses;
    const avgSales = totalSales / salesData.months.length;
    const avgExpenses = totalExpenses / salesData.months.length;
    
    // Find highest sales month
    const highestSalesIndex = salesData.sales.indexOf(Math.max(...salesData.sales));
    const highestSalesMonth = salesData.months[highestSalesIndex];
    
    return {
      totalSales,
      totalExpenses,
      totalProfit,
      avgSales,
      avgExpenses,
      highestSalesMonth,
      highestSales: salesData.sales[highestSalesIndex]
    };
  };

  const metrics = getSummaryMetrics();

  return (
    <div className="section-container">
      <h2 className="mb-4">Data Visualization</h2>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Chart Options</Card.Title>
              <Form.Group>
                <Form.Label>Chart Type</Form.Label>
                <Form.Select 
                  value={chartType} 
                  onChange={(e) => setChartType(e.target.value)}
                >
                  <option value="line">Line Chart</option>
                  <option value="bar">Bar Chart</option>
                  <option value="pie">Pie Chart (Summary)</option>
                </Form.Select>
              </Form.Group>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Body>
              <Card.Title>Sales & Expenses Visualization</Card.Title>
              <div className="chart-container">
                {renderChart()}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      {metrics && (
        <Row>
          <Col md={12}>
            <Card>
              <Card.Body>
                <Card.Title>Summary Metrics</Card.Title>
                <Row>
                  <Col md={4} className="mb-3">
                    <Card className="h-100 bg-light">
                      <Card.Body className="text-center">
                        <h6>Total Sales</h6>
                        <h4 className="text-primary">${metrics.totalSales.toLocaleString()}</h4>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Card className="h-100 bg-light">
                      <Card.Body className="text-center">
                        <h6>Total Expenses</h6>
                        <h4 className="text-danger">${metrics.totalExpenses.toLocaleString()}</h4>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Card className="h-100 bg-light">
                      <Card.Body className="text-center">
                        <h6>Total Profit</h6>
                        <h4 className="text-success">${metrics.totalProfit.toLocaleString()}</h4>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Card className="h-100 bg-light">
                      <Card.Body className="text-center">
                        <h6>Average Monthly Sales</h6>
                        <h4 className="text-primary">${metrics.avgSales.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h4>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Card className="h-100 bg-light">
                      <Card.Body className="text-center">
                        <h6>Average Monthly Expenses</h6>
                        <h4 className="text-danger">${metrics.avgExpenses.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h4>
                      </Card.Body>
                    </Card>
                  </Col>
                  <Col md={4} className="mb-3">
                    <Card className="h-100 bg-light">
                      <Card.Body className="text-center">
                        <h6>Best Sales Month</h6>
                        <h4 className="text-success">{metrics.highestSalesMonth} (${metrics.highestSales.toLocaleString()})</h4>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}
    </div>
  );
}

export default DataVisualization;
