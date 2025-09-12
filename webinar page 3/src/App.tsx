import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import SingleWebinar from './pages/SingleWebinar';
import MultipleWebinars from './pages/MultipleWebinars';
import WebinarDetail from './pages/WebinarDetail';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/webinars" />} />
          <Route path="/webinar/:id" element={<SingleWebinar />} />
          <Route path="/webinars" element={<MultipleWebinars />} />
          <Route path="/webinar-detail/:id" element={<WebinarDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;