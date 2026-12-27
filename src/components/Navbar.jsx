
import { NavLink } from "react-router";
import { House, Clock3, ChartNoAxesColumnIncreasing } from "lucide-react";

const Navbar = () => {
  const navLinks = [
    {
      name: "Home",
      path: "/",
      icon: <House size={15} />,
    },
    {
      name: "Timeline",
      path: "/timeline",
      icon: <Clock3 size={15} />,
    },
    {
      name: "Stats",
      path: "/stats",
      icon: <ChartNoAxesColumnIncreasing size={15} />,
    },
  ];

  return (
    <div className="navbar bg-base-100 border-b border-base-200 px-4 md:px-8 lg:px-12">
      <div className="navbar-start">
        <NavLink to="/" className="text-xl font-bold tracking-tight">
          Keen<span className="text-emerald-800">Keeper</span>
        </NavLink>
      </div>

      <div className="navbar-end">
        <ul className="menu menu-horizontal items-center gap-1 p-0">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `flex flex-row items-center gap-1.5 rounded-md px-3 py-2 text-sm transition-all ${
                    isActive
                      ? "bg-emerald-900 text-white hover:bg-emerald-800"
                      : "text-gray-500 hover:bg-base-200"
                  }`
                }
              >
                {link.icon}
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
