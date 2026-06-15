import { useState } from "react";
import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  FaChartPie,
  FaUsers,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

function Sidebar() {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] =
    useState(false);

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    navigate("/login");
  };

  return (
    <>
      <button
        className="mobile-menu-btn"
        onClick={() =>
          setShowMenu(!showMenu)
        }
      >
        {showMenu ? (
          <FaTimes />
        ) : (
          <FaBars />
        )}
      </button>

      <div
        className={`sidebar ${
          showMenu
            ? "sidebar-show"
            : ""
        }`}
      >
        <div className="sidebar-header">
          <h3 className="logo">
            Lead CRM
          </h3>
        </div>

        <div className="nav-menu">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active-link"
                : "sidebar-link"
            }
            onClick={() =>
              setShowMenu(false)
            }
          >
            <FaChartPie className="menu-icon" />

            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/leads"
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active-link"
                : "sidebar-link"
            }
            onClick={() =>
              setShowMenu(false)
            }
          >
            <FaUsers className="menu-icon" />

            <span>Leads</span>
          </NavLink>
        </div>

        <div className="logout-wrapper">
          <button
            className="logout-btn"
            onClick={logout}
          >
            <FaSignOutAlt />

            <span>Logout</span>
          </button>
        </div>
      </div>
    </>
  );
}

export default Sidebar;