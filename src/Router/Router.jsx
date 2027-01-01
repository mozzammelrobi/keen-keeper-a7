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
      },
      {
        path: "friendDetails/:ID",
        element: <FriendDetails />,
      },
      {
        path: '/timeline',
        element: <Timeline />,
      },
      
    ],
    errorElement: <ErrorPage />,
    
  },
]);
