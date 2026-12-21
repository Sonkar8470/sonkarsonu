import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/geist-sans/400.css";
import "@fontsource/geist-sans/500.css";
import "@fontsource/geist-sans/600.css";
import "@fontsource/geist-mono/400.css";
import "@fontsource/geist-mono/500.css";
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
