import { createBrowserRouter, Link } from "react-router-dom";
import HomePage from "../home/home.tsx";

export const routers = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/demo",
    element: (
        <h1 className="text-4xl">teste.</h1>
    ),    
  },
]);