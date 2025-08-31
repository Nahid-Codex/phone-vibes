import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "../Route/Route.jsx";
import CardProvider from "./Provider/CardProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CardProvider>
      <RouterProvider router={router} />
    </CardProvider>
  </StrictMode>
);
