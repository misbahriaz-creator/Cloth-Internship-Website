import React, { useState, useEffect } from "react";
import './App.css'
import { AiOutlineMessage } from "react-icons/ai";
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Landingpage from './Components/Landingpage/Landingpage';
import { FaArrowUp } from "react-icons/fa";
export default function App() {
  const [visible, setVisible] = useState(false);

  // Show button after scrolling down 300px
  const toggleVisible = () => {
    if (window.scrollY > 300) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  };// Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisible);
    return () => window.removeEventListener("scroll", toggleVisible);
  }, []);

  return (
    
    <div>
      <Router>
        <Routes>
        <Route path="/" element={<Landingpage/>} />
        
      </Routes>
       {/* Floating WhatsApp icon */}
        <a
          href="https://wa.me/1234567890" // replace with your number
          target="_blank"
          rel="noopener noreferrer"
          className="message-icon"
        >
          <AiOutlineMessage  size={30}  />

        </a>
         <button
      className="back-to-top"
      onClick={scrollToTop}
      style={{ display: visible ? "flex" : "none" }}
    >
      <FaArrowUp size={20} />
    </button>
      </Router>
    </div>
  )
}
