"use client"; // required if using Next.js App Router, optional for Pages Router
import React from "react";
import "@google/model-viewer";

export default function ARViewer({ glbSrc, usdzSrc, alt }) {
  return (
    <model-viewer
      src={glbSrc}
      ios-src={usdzSrc}
      alt={alt}
      ar
      ar-modes="webxr scene-viewer quick-look"
      camera-controls
      auto-rotate
      style={{ width: "100%", height: "500px" }}
    >
    </model-viewer>
  );
}
