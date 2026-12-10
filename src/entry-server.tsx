/**
 * Build-time render of the page (scripts/prerender.mjs), so crawlers and AI agents that don't run
 * JavaScript get the real text instead of an empty <div id="root">.
 */
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App.tsx";

export { projects } from "./data/projects";

export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
