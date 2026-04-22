import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import About from './pages/About/About';
import Research from './pages/Research/Research';
import Technologies from './pages/Technologies/Technologies';
import Insights from './pages/Insights/Insights';
import Ecosystem from './pages/Ecosystem/Ecosystem';
import Partnerships from './pages/Partnerships/Partnerships';
import Contact from './pages/Contact/Contact';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/research" element={<Research />} />
        <Route path="/technologies" element={<Technologies />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/ecosystem" element={<Ecosystem />} />
        <Route path="/partnerships" element={<Partnerships />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Router>
  );
}

export default App;
