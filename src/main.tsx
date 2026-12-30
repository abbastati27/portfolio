import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App";
import type { Lang } from "./content";
import "./fonts";
import "./styles.css";

const root = document.getElementById("root")!;
const app = <App lang={document.documentElement.lang as Lang} />;
// The build writes the full page into the HTML, so visitors see it before any script runs.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
