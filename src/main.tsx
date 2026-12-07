import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "@otamasing/broadcast-shared/fonts.css";
// only our fonts: Otamasing Display (board), Otamasing Sans (Japanese race name, pundit names), IBM Plex Mono (BK / PP), all from shared fonts.css
import "./styles/app.css";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
