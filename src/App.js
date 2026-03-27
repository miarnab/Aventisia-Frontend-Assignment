import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './components/Navbar';
import Main from './components/Main';
import Knowledge from './components/Knowledge';

function App() {
  return (
    <div className="App">
      <Navbar />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/knowledge" element={<Knowledge />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
