import React, { useState } from "react";

import {
  FaBars,
  FaUserAlt,
  FaSignOutAlt,
  FaUserEdit,
} from "react-icons/fa";

import {
  TbLayoutGrid,
  TbLayoutGridAdd,
  TbReport,
} from "react-icons/tb";

import {
  MdQuiz,
  MdQueue,
} from "react-icons/md";

import {
  NavLink,
  useNavigate,
} from "react-router-dom";

import "./Sidebar.css";

const Sidebar = ({ children }) => {

  const [isOpen, setIsOpen] = useState(true);

  const navigate = useNavigate();

  const toggle = () => {
    setIsOpen(!isOpen);
  };

  const menuItem = [
    {
      path: "/adminProfile",
      name: "Profile",
      icon: <FaUserAlt />,
    },
    {
      path: "/adminCategories",
      name: "Categories",
      icon: <TbLayoutGrid />,
    },
    {
      path: "/adminAddCategory",
      name: "Add Category",
      icon: <TbLayoutGridAdd />,
    },
    {
      path: "/adminQuizzes",
      name: "Quizzes",
      icon: <MdQuiz />,
    },
    {
      path: "/adminAddQuiz",
      name: "Add Quiz",
      icon: <MdQueue />,
    },
    {
      path: "/adminallResult",
      name: "All Results",
      icon: <TbReport />,
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("jwtToken");
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleEditProfile = () => {
    navigate("/adminProfile");
  };

  return (
    <div className="layout">

      {/* SIDEBAR */}
      <div className={`sidebar ${isOpen ? "open" : "close"}`}>

        {/* TOP */}
        <div className="sidebar-top">

          {isOpen && (
            <h2 className="logo">
              CampusHire
            </h2>
          )}

          <button className="menu-btn" onClick={toggle}>
            <FaBars />
          </button>

        </div>

        {/* MENU */}
        <div className="sidebar-menu">

          {menuItem.map((item, index) => (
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

export default Sidebar;