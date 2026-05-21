import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ApplicationList from './components/ApplicationList';
import ApplicationForm from './components/ApplicationForm';
import ApplicationDetail from './components/ApplicationDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 pb-12">
        {/* Simple Navbar */}
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="max-w-6xl mx-auto">
            <Link to="/" className="text-xl font-black text-blue-600 tracking-tight">WorkflowTracker</Link>
          </div>
        </nav>

        {/* Page Content */}
        <Routes>
          <Route path="/" element={<ApplicationList />} />
          <Route path="/create" element={<ApplicationForm />} />
          <Route path="/edit/:id" element={<ApplicationForm />} />
          <Route path="/application/:id" element={<ApplicationDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;