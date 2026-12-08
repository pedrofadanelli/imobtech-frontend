import * as ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "../home/home.tsx";

export const routers = createBrowserRouter([
  {
    path: "/home",
    element: <HomePage />,
  },
  {
    path: "/teste",
    element: <div>Teste</div>,
  }
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
    <RouterProvider router={routers} />
);