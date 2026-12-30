import { renderToString } from "react-dom/server";
import { App } from "./App";
import { ui, type Lang } from "./content";

export const render = (lang: Lang) => ({ html: renderToString(<App lang={lang} />), title: ui.metaTitle[lang], description: ui.metaDescription[lang] });
