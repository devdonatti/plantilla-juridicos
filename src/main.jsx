import React from "react"; // <--- necesario para JSX (aunque con React 18+ puede no ser obligatorio,
// depende de la configuración)
import "./index.css";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
