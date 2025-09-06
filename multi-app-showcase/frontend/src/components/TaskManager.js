import React, { useState, useEffect } from 'react';
import { Form, Button, ListGroup, Badge, Card, Modal } from 'react-bootstrap';
import api from '../services/api';

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    // Fetch tasks from API
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await api.get('/api/tasks');
      setTasks(response.data.tasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) return;
    
    try {
      await api.post('/api/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const toggleComplete = async (taskId, completed) => {
    try {
      await api.put(`/api/tasks/${taskId}`, { completed: !completed });
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/api/tasks/${taskId}`);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || '');
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTask(null);
    setTitle('');
    setDescription('');
  };

  const updateTask = async () => {
    if (!title.trim() || !editingTask) return;
    
    try {
      await api.put(`/api/tasks/${editingTask.id}`, { 
        title, 
        description,
        completed: editingTask.completed 
      });
      closeModal();
      fetchTasks();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  return (
    <div className="section-container">
      <h2 className="mb-4">Task Manager</h2>
      
      <Card className="mb-4">
        <Card.Body>
          <Card.Title>Add New Task</Card.Title>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Task Title</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter task title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={2} 
                placeholder="Task description (optional)" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
            
            <Button variant="primary" type="submit">
              Add Task
            </Button>
          </Form>
        </Card.Body>
      </Card>
      
      <Card>
        <Card.Body>
          <Card.Title>My Tasks</Card.Title>
          {tasks.length === 0 ? (
            <p className="text-muted">No tasks yet. Add one above!</p>
          ) : (
            <ListGroup>
              {tasks.map((task) => (
                <ListGroup.Item key={task.id} className="task-item">
                  <div>
                    <h5>
                      <span 
                        style={{ 
                          textDecoration: task.completed ? 'line-through' : 'none',
                          color: task.completed ? '#6c757d' : 'inherit'
                        }}
                      >
                        {task.title}
                      </span>{' '}
                      <Badge bg={task.completed ? "success" : "warning"}>
                        {task.completed ? "Completed" : "Pending"}
                      </Badge>
                    </h5>
                    <p className="mb-0">{task.description}</p>
                  </div>
                  <div>
                    <Button 
                      variant="outline-primary" 
                      size="sm" 
                      className="me-2"
                      onClick={() => toggleComplete(task.id, task.completed)}
                    >
                      {task.completed ? "Mark Incomplete" : "Mark Complete"}
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      size="sm" 
                      className="me-2"
                      onClick={() => openEditModal(task)}
                    >
                      Edit
                    </Button>
                    <Button 
                      variant="outline-danger" 
                      size="sm"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
          )}
        </Card.Body>
      </Card>
      
      {/* Edit Task Modal */}
      <Modal show={showModal} onHide={closeModal}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Task Title</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter task title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </Form.Group>
            
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control 
                as="textarea" 
                rows={2} 
                placeholder="Task description (optional)" 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={closeModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={updateTask}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default TaskManager;
