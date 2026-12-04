import "./Navbar.css";
import ArmyLogo from "../../assets/images/army_logo.png";
import { NavLink } from "react-router-dom";
import api from "../../services/api";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Collapse } from "bootstrap";
import menuItems from "../../data/navbarData.js";

function Navbar() {
  const closeNavbar = () => {
    const navbar = document.getElementById("navbarNav");

    if (navbar) {
      const bsCollapse = Collapse.getOrCreateInstance(navbar);
      bsCollapse.hide();
    }
  };

  const navigate = useNavigate();

  async function handleLogout() {
    try {
      const response = await api.post("/auth/logout");

      if (response.data.status) {
        Swal.fire({
          icon: "success",
          title: "Success",
          text: response.data.message,
        });
        navigate("/");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: error.response?.data?.message || "Please try again later.",
      });
    }
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top ">
      <div className="container-fluid">
        <NavLink
          className="navbar-brand d-flex align-items-center flex-wrap"
          to="/home"
        >
          <img src={ArmyLogo} alt="Logo" className="me-2 ds-logo" />
          <span className="main-title">Army Management</span>
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse  navbar-collapse justify-content-end`}
          id="navbarNav"
        >
          <ul className="navbar-nav">
            {menuItems.map((item) => (
              <li key={item.path} className="nav-item">
                <NavLink
                  className={({ isActive }) =>
                    isActive ? "nav-link active-page" : "nav-link"
                  }
                  to={item.path}
                  onClick={closeNavbar}
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
            <li className="nav-item">
              <a className="nav-link" onClick={handleLogout}>
                Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
