import { createRoot } from "react-dom/client";
import { HomePage } from "./pages-layer/home";
import "../app/globals.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The Vite application root element is missing.");
}

createRoot(rootElement).render(<HomePage />);
