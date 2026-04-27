import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Root from "./Components/Root/Root.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [{ index: true }],
  },
  {
    path: "about",
    element: <div>About me</div>,
  },
  {
    path: "nh",
    element: <div>NH</div>,
  },
  {
    path: "hello",
    element: <div>Hello</div>,
  },
  {
    path: "app",
    Component: App,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
);
