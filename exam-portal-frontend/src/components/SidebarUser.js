import React, { useEffect, useState } from "react";
import "./SidebarUser.css";

import {
  FaBars,
  FaUserAlt,
  FaSignOutAlt,
  FaUserEdit,
} from "react-icons/fa";

import { MdQuiz } from "react-icons/md";
import { TbLayoutGrid, TbReport } from "react-icons/tb";

import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchCategories } from "../actions/categoriesActions";

const SidebarUser = ({ children }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const token = JSON.parse(localStorage.getItem("jwtToken"));

  const [isOpen, setIsOpen] = useState(true);

  const [menuItems, setMenuItems] = useState([
    {
      path: "/profile",
      name: "Profile",
      icon: <FaUserAlt />,
    },
    {
      path: "/quizResults",
      name: "Report Card",
      icon: <TbReport />,
    },
    {
      path: "/quizzes",
      name: "All Quizzes",
      icon: <MdQuiz />,
    },
  ]);

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleEditProfile = () => {
    navigate("/profile");
  };

  useEffect(() => {
    fetchCategories(dispatch, token).then((data) => {
      const tempCategories = data.payload || [];

      const newMenuItems = tempCategories.map((c) => ({
        path: `/quiz/cat${c.title}?catId=${c.catId}`,
        name: c.title,
        icon: <TbLayoutGrid />,
      }));

      setMenuItems((prev) => [...prev, ...newMenuItems]);
    });
  }, [dispatch, token]);

  return (
    <div className="layout">
      <div className={`sidebar-user ${isOpen ? "open" : "close"}`}>
        
        {/* TOP */}
        <div className="sidebar-top">

          <div className="logo-section">
            {isOpen && <h2 className="logo">CampusHire</h2>}
          </div>

          <button className="menu-btn" onClick={toggle}>
            <FaBars />
          </button>

        </div>

        {/* MENU */}
        <div className="sidebar-menu">

          {menuItems.map((item, index) => (
            <NavLink
              to={item.path}
              key={index}
              className={({ isActive }) =>
                isActive
                  ? "sidebar-link active"
                  : "sidebar-link"
              }
            >
              <div className="sidebar-icon">
                {item.icon}
              </div>

              {isOpen && (
                <span className="sidebar-text">
                  {item.name}
                </span>
              )}
            </NavLink>
          ))}

        </div>

        {/* FOOTER */}
        <div className="sidebar-footer">

          <button
            className="edit-btn"
            onClick={handleEditProfile}
          >
            <FaUserEdit />
            {isOpen && (
              <span>Edit Profile</span>
            )}
          </button>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <FaSignOutAlt />

            {isOpen && (
              <span>Logout</span>
            )}
          </button>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <main className="main-content">
        {children}
      </main>
    </div>
  );
};

export default SidebarUser;