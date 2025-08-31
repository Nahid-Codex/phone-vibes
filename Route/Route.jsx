import React from "react";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "../src/pages/Root/Root";
import About from "../src/pages/About/About";
import Home from "../src/pages/Home/Home";
import PhoneDetails from "../src/pages/PhoneDetails/PhoneDetails";
import Favorites from "../src/pages/Favorites/Favorites";

export const router = createBrowserRouter([
  {
    path: "/",
    errorElement: <h1>404 error</h1>,
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
        loader: () => fetch("../phones.json"),
        hydrateFallbackElement: <h1>Loading.....</h1>,
      },
      {
        path: "about",
        Component: About,
      },
      {
        path: "phoneDetails/:id",
        loader: () => fetch("../phones.json"),
        Component: PhoneDetails,
      },
      {
        path: "favorite",
        Component: Favorites,
      },
    ],
  },
]);
