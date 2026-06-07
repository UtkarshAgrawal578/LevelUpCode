import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing"; 
import Content from "./pages/Content"; // Ensure your file is named 'About.jsx' or 'About.js'

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Landing Page */}
        <Route path="/" element={<Landing />} />
        
        {/* Dynamic Route for Modules (Catches /module/1, /module/2, etc.) */}
        <Route path="/module/:id" element={<Content/>} />
      </Routes>
    </Router>
  );
}

export default App;