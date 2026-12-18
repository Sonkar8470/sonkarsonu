import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;
const hasPrerenderedContent =
  container.hasChildNodes() && !container.innerHTML.includes("<!--app-html-->");

if (hasPrerenderedContent) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
