import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";
import { Menu, X } from "lucide-react";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success("Logout Successfully");
    navigate("/");
    setMenuOpen(false);
  };

  return (
    <div className="w-full bg-blue-500 px-6 py-4">
      <div className="flex justify-between items-center">
        {/* Logo */}
        <h1 className="font-bold text-2xl text-white">
          <NavLink to="/">WhichToDo</NavLink>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex">
          {user ? (
            <ul className="flex items-center gap-4">
              <li>
                <NavLink
                  to="/add"
                  className={({ isActive }) =>
                    isActive ? "text-yellow-300" : "text-white"
                  }
                >
                  Add Todo
                </NavLink>
              </li>

              <li className="text-white">|</li>

              <li>
                <NavLink
                  to="/all"
                  className={({ isActive }) =>
                    isActive ? "text-yellow-300" : "text-white"
                  }
                >
                  See Added Todo
                </NavLink>
              </li>

              <li>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-600 text-white rounded-2xl font-bold"
                >
                  Logout
                </button>
              </li>
            </ul>
          ) : (
            <button className="px-4 py-2 bg-green-600 text-white rounded-2xl font-bold">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "text-yellow-300" : "text-white"
                }
              >
                Login
              </NavLink>
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden mt-4">
          {user ? (
            <ul className="flex flex-col gap-4 bg-blue-600 p-4 rounded-xl">
              <li>
                <NavLink
                  to="/add"
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "text-yellow-300" : "text-white"
                  }
                >
                  Add Todo
                </NavLink>
              </li>

              <li>
                <NavLink
                  to="/all"
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    isActive ? "text-yellow-300" : "text-white"
                  }
                >
                  See Added Todo
                </NavLink>
              </li>

              <li>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 bg-red-600 text-white rounded-2xl font-bold"
                >
                  Logout
                </button>
              </li>
            </ul>
          ) : (
            <div className="bg-blue-600 p-4 rounded-xl">
              <NavLink
                to="/login"
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  isActive ? "text-yellow-300" : "text-white"
                }
              >
                <button className="w-full px-4 py-2 bg-green-600 text-white rounded-2xl font-bold">
                  Login
                </button>
              </NavLink>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Navbar;
