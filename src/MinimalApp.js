import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';

const MinimalApp = () => (
  <div style={{
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    color: '#333',
    fontSize: '24px',
    fontFamily: 'Arial, sans-serif'
  }}>
    <Routes>
      <Route path="/" element={<div>Minimal Test - It Works!</div>} />
    </Routes>
  </div>
);

const root = createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <HashRouter>
      <MinimalApp />
    </HashRouter>
  </React.StrictMode>
);
