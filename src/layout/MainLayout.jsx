import { Outlet } from "react-router";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div className="bg-[#f8fafc]">
      <Navbar />
      <div className="mx-auto max-w-277.5">
        <Outlet />
      </div>
    </div>
  );
};

export default MainLayout;
