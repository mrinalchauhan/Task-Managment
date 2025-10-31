import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import AnalyticsPage from "./pages/AnalyticsPage";
import ProgressPage from "./pages/ProgressPage";
import About from "./pages/About";

export default function App(){
  const [dark, setDark] = useState(() => localStorage.getItem("dark") === "1");
  useEffect(() => {
    localStorage.setItem("dark", dark ? "1" : "0");
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="min-h-screen">
      <Navbar dark={dark} setDark={setDark} />
      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </div>
  );
}
