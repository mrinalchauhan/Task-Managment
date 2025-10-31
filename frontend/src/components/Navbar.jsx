import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar({ dark, setDark }){
  const loc = useLocation();
  const linkClass = (p) => `px-3 py-2 rounded ${loc.pathname===p ? 'bg-white/20 dark:bg-white/10' : ''} header-link`;

  return (
    <header className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-gray-800 dark:to-gray-700 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold">Task<span className="text-yellow-300">ly</span></div>
          <nav className="hidden md:flex items-center gap-1">
            <Link to="/" className={linkClass("/")}>Home</Link>
            <Link to="/analytics" className={linkClass("/analytics")}>Analytics</Link>
            <Link to="/progress" className={linkClass("/progress")}>Progress</Link>
            <Link to="/about" className={linkClass("/about")}>About</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <div className="md:hidden">
            <Link to="/" className="mr-2 header-link">Home</Link>
          </div>
          <button
            onClick={() => setDark(d => !d)}
            className="bg-white/20 hover:bg-white/30 rounded p-2"
            aria-label="toggle dark"
          >
            {dark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </header>
  );
}
