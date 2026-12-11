import { useEffect } from "react";
import Home from "../page";
import "../globals.css";
import "../library.css";

export default function Gallery() {
  useEffect(() => {
    if (window.location.hash.startsWith("#component-")) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, []);

  return (
    <>
      <a className="docs-gallery-return" href="../">← Documentation</a>
      <Home />
    </>
  );
}
