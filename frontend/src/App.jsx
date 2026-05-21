import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ApplicationList from './components/ApplicationList';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<ApplicationList />} />
          {/* We will add Detail and Create routes in the next step */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;