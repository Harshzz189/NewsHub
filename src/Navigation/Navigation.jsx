import { NavLink, Outlet } from "react-router";
import { Logout } from "../Redux/Slice";
import { useDispatch, useSelector } from "react-redux";
import "./navigation.css";
import { motion } from "framer-motion";
import { logoutUser } from "../slices/userSlice";
export function Navigation() {
  const dispatch = useDispatch();
  const Styling = ({ isActive }) => ({
    color: isActive ? "#f2f2f2" : "#ffffff",
    fontWeight: isActive ? "800" : "600",
    textDecoration: isActive ? "underline" : "none",
    textUnderlineOffset: "6px",
    textDecorationThickness: "2px",
    fontSize: "clamp(8px, .95rem + .5vw, 24px)",
    transition: "0.2s ease",
  });
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >
      <nav className="Nav-bar-main">
        <div className="nav-container">
          <motion.h2
            className="logo"
            initial={{ opacity: 1 }}
            whileHover={{
              opacity: [1, 0.45, 1],
              scale: [1, 0.98, 1],
              filter: ["blur(0px)", "blur(2px)", "blur(0px)"],
            }}
            transition={{
              duration: 0.85,
              ease: "easeInOut",
            }}
          >
            📰 NewsHub
          </motion.h2>

          <div className="navlinks-div">
            <NavLink style={Styling} to="/home">
              Home
            </NavLink>
            <NavLink style={Styling} to="bookmark">
              Bookmarks
            </NavLink>
            <NavLink style={Styling} to="profile">
              Profile
            </NavLink>
          </div>

          <button
            className="logout-button"
            onClick={() => dispatch(logoutUser())}
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="page-wrapper">
        <Outlet />
      </div>
    </div>
  );
}
