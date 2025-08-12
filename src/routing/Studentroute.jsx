import React from "react";
import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/admin/Login";
import Signup from "../pages/admin/Signup";
import Studentadd from "../pages/Studentadd";
import Studentlist from "../pages/Studentlist";
import Studentview from "../pages/Studentview";
import Setting from "../pages/Setting";
// import Productadd from "../pages/Productadd";
import Wrapper from "../components/Wrapper"; // adjust path if different

export const Studentroute = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/admin",
  element: <Wrapper />,
  children: [
    {
      path: "list",
      element: <Studentlist />,
    },
      {
        path: "add",
        element: <Studentadd />,
      },
      {
        path: "view",
        element: <Studentview />,
      },
      {
        path: "setting",
        element: <Setting />,
      },
      {
  path: "edit/:id", // ✅ relative to /admin
  element: <Studentadd />,
}

    //   {
    //     path: "edit/:id",
    //     element: <Productadd />,
    //   },
    //   {
    //     path: "delete/:id", // changed from "edit/:delete"
    //     element: <Productadd />,
    //   },
    ],
  },
]);
