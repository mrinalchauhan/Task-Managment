import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom"; // ✅ import this
import App from "./App.jsx";
import './index.css';

const root = createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter> {/* ✅ Wrap your app */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
