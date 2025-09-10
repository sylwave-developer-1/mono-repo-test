import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";

console.log('main.jsx loading...');

const root = document.getElementById("root");
console.log('Root element:', root);

if (!root) {
  console.error('Root element not found!');
} else {
  console.log('Root element found, creating React app...');
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  );
  console.log('React app rendered');
}
