import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home";
import FriendDetails from "../pages/FriendDetails";
import Timeline from "../pages/Timeline";
import ErrorPage from "../components/ErrorPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        element: <Home />,
        loader: () => fetch("/friends.json"),
      },
      {
        path: "friendDetails/:ID",
        element: <FriendDetails />,
        loader: () => fetch("/friends.json"),
      },
      {
        path: '/timeline',
        element: <Timeline />,
        loader: () => fetch("/friends.json"),
      },
      
    ],
    errorElement: <ErrorPage />,
    
  },
]);
