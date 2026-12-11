import { useEffect } from "react";
import ComponentGallery from "./component-gallery";
import "./gallery-base.css";
import "./component-gallery.css";

export default function GalleryPage() {
  useEffect(() => {
    if (window.location.hash.startsWith("#component-")) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, []);

  return (
    <>
      <a className="docs-gallery-return" href="../">← Documentation</a>
      <ComponentGallery />
    </>
  );
}
