import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import DocsSite, { docsPages } from "./docs/site";

export const pages = docsPages.map(({ path, title }) => ({
  path,
  title,
  html: path === "gallery" ? "" : renderToString(
    <StrictMode><DocsSite path={path} /></StrictMode>,
  ),
}));
