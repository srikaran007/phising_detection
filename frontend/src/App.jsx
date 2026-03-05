import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UrlScanner from './pages/UrlScanner';
import SmsScanner from './pages/SmsScanner';
import ScreenshotScanner from './pages/ScreenshotScanner';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cyber-dark text-cyber-text font-sans selection:bg-cyber-accent selection:text-cyber-dark">
        <Navbar />
        <main className="relative">
          {/* Subtle background glow effects */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyber-accent/10 rounded-full blur-[128px] pointer-events-none"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyber-safe/10 rounded-full blur-[128px] pointer-events-none"></div>

          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/scan-url" element={<UrlScanner />} />
              <Route path="/scan-sms" element={<SmsScanner />} />
              <Route path="/scan-screenshot" element={<ScreenshotScanner />} />
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
