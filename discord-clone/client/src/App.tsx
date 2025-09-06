import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './app/store';
import './App.css';

// Components
import Sidebar from './components/Sidebar';
import Chat from './components/Chat';
import Login from './components/Login';

function App() {
  return (
    <Provider store={store}>
      <div className="app">
        <Router>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route 
              path="/channels" 
              element={
                <div className="app__body">
                  <Sidebar />
                  <Chat />
                </div>
              } 
            />
          </Routes>
        </Router>
      </div>
    </Provider>
  );
}

export default App;
