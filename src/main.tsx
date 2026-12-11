import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "@talkmazing/broadcast-shared/fonts.css";
// only our fonts: Talkmazing Display (board), Talkmazing Sans (Japanese race name, pundit names), IBM Plex Mono (BK / PP), all from shared fonts.css
import "./styles/app.css";

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
