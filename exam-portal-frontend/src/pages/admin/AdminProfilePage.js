import React, { useEffect } from "react";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import Image from "react-bootstrap/Image";

import {
  FaUser,
  FaPhone,
  FaUserShield,
  FaCheckCircle,
} from "react-icons/fa";

import Sidebar from "../../components/Sidebar";

import {
  fetchCategories,
} from "../../actions/categoriesActions";

import {
  fetchQuizzes,
} from "../../actions/quizzesActions";

import "./AdminProfilePage.css";

const AdminProfilePage = () => {

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const loginReducer = useSelector(
    (state) => state.loginReducer
  );

  const user = loginReducer.user;

  const token = JSON.parse(
    localStorage.getItem("jwtToken")
  );

  useEffect(() => {

    if (!localStorage.getItem("jwtToken")) {
      navigate("/");
    }

  }, [navigate]);

  useEffect(() => {
    fetchCategories(dispatch, token);
  }, [dispatch, token]);

  useEffect(() => {
    fetchQuizzes(dispatch, token);
  }, [dispatch, token]);

  return (

    <div className="admin-layout">

      {/* SIDEBAR */}
      <Sidebar />

      {/* CONTENT */}
      <div className="admin-profile-page">

        {user && (

          <div className="admin-profile-card">

            {/* HEADER */}
            <div className="admin-profile-header">

              <Image
                className="admin-profile-image"
                roundedCircle
                src="/images/user.png"
              />

              <h2>
                {user.firstName} {user.lastName}
              </h2>

              <p>
                Administrator Dashboard
              </p>

            </div>

            {/* INFO GRID */}
            <div className="admin-profile-grid">

              <div className="admin-info-card">

                <div className="admin-info-icon">
                  <FaUser />
                </div>

                <div>
                  <span className="admin-info-label">
                    Username
                  </span>

                  <h5>{user.username}</h5>
                </div>

              </div>

              <div className="admin-info-card">

                <div className="admin-info-icon">
                  <FaPhone />
                </div>

                <div>
                  <span className="admin-info-label">
                    Phone Number
                  </span>

                  <h5>{user.phoneNumber}</h5>
                </div>

              </div>

              <div className="admin-info-card">

                <div className="admin-info-icon">
                  <FaUserShield />
                </div>

                <div>
                  <span className="admin-info-label">
                    Role
                  </span>

                  <h5>{user.roles[0].roleName}</h5>
                </div>

              </div>

              <div className="admin-info-card">

                <div className="admin-info-icon success">
                  <FaCheckCircle />
                </div>

                <div>
                  <span className="admin-info-label">
                    Status
                  </span>

                  <h5>
                    {user.active
                      ? "Active"
                      : "Disabled"}
                  </h5>
                </div>

              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
};

export default AdminProfilePage;