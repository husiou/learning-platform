import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// React takes over <main id="topic-list"> and renders the course cards into it.
createRoot(document.getElementById("topic-list")).render(
    <StrictMode>
        <App />
    </StrictMode>
);
