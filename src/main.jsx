import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./Router/Router.jsx";
import TimelineProvider from "./context/TimelineContex.jsx";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <TimelineProvider> */}
    <TimelineProvider>
      <RouterProvider router={router}></RouterProvider>
      <ToastContainer />
    </TimelineProvider>
    {/* </TimelineProvider> */}
  </StrictMode>,
);
