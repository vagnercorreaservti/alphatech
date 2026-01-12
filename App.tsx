
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import BioPage from './pages/BioPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-cyber-black overflow-x-hidden">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/bio" element={<BioPage />} />
        </Routes>
      </div>
    </HashRouter>
  );
};

export default App;
