import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import InboxPage from './pages/InboxPage';
import PromptBrainPage from './pages/PromptBrainPage';
import AgentPage from './pages/AgentPage';

function App() {
  return (
    <Router>
      <div className="flex h-screen bg-background text-foreground font-sans">
        <Sidebar />
        <main className="flex-1 overflow-auto p-8 bg-muted/20">
          <Routes>
            <Route path="/" element={<InboxPage />} />
            <Route path="/brain" element={<PromptBrainPage />} />
            <Route path="/agent" element={<AgentPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
