import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import DocsSite, { docsPages } from "./docs/site";
import "../design-system/components/styles.css";
import "./docs/styles.css";

const root = document.getElementById("root")!;
const path = root.dataset.page ?? window.location.pathname.replace(/^\/+|\/+$/g, "");
const page = docsPages.find((entry) => entry.path === path) ?? docsPages[0];
document.title = `${page.title} | Design System`;

if (page.path === "gallery") {
  void import("./gallery/gallery-page").then(({ default: GalleryPage }) => {
    createRoot(root).render(<StrictMode><GalleryPage /></StrictMode>);
  });
} else {
  const site = <StrictMode><DocsSite path={page.path} /></StrictMode>;
  if (root.hasChildNodes()) hydrateRoot(root, site);
  else createRoot(root).render(site);
}
