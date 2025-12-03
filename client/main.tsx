import { createRoot } from "react-dom/client";
import App from "./App";

let root: ReturnType<typeof createRoot> | null = null;

function render() {
  const container = document.getElementById("root");
  if (!container) return;

  if (!root) {
    root = createRoot(container);
  }
  root.render(<App />);
}

render();

if (import.meta.hot) {
  import.meta.hot.accept("./App", () => {
    render();
  });
}
