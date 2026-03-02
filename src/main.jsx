import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import App from "./app.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
// import Motion from "framer-motion";

// import Header from "./component/header";
// import About from "./component/about.jsx";

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
