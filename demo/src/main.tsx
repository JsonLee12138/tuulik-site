import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import "driver.js/dist/driver.css";
import "@/styles/globals.css";
import "@/styles/driver-theme.css";
import { demoRouter } from "./demo-router";

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <RouterProvider router={demoRouter} />
    </StrictMode>,
  );
}
