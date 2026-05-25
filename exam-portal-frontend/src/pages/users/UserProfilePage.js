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

import {
  fetchCategories,
} from "../../actions/categoriesActions";

import {
  fetchQuizzes,
} from "../../actions/quizzesActions";

import SidebarUser from "../../components/SidebarUser";

import "./UserProfilePage.css";

const UserProfilePage = () => {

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
    fetchCategories(dispatch, token);
  }, [dispatch, token]);

  useEffect(() => {
    fetchQuizzes(dispatch, token);
  }, [dispatch, token]);

  useEffect(() => {

    if (!localStorage.getItem("jwtToken")) {
      navigate("/");
    }

  }, [navigate]);

  return (
    <div className="profile-layout">

      {/* SIDEBAR */}
      <SidebarUser />

      {/* CONTENT */}
      <div className="profile-page">

        {user && (

          <div className="profile-card">

            {/* TOP */}
            <div className="profile-header">

              <Image
                className="profile-image"
                roundedCircle
                src="/images/user.png"
              />

              <h2>
                {user.firstName} {user.lastName}
              </h2>

              <p>
                Welcome to your dashboard
              </p>

            </div>

            {/* INFO GRID */}
            <div className="profile-grid">

              <div className="profile-info-card">

                <div className="info-icon">
                  <FaUser />
                </div>

                <div>
                  <span className="info-label">
                    Username
                  </span>

                  <h5>{user.username}</h5>
                </div>

              </div>

              <div className="profile-info-card">

                <div className="info-icon">
                  <FaPhone />
                </div>

                <div>
                  <span className="info-label">
                    Phone Number
                  </span>

                  <h5>{user.phoneNumber}</h5>
                </div>

              </div>

              <div className="profile-info-card">

                <div className="info-icon">
                  <FaUserShield />
                </div>

                <div>
                  <span className="info-label">
                    Role
                  </span>

                  <h5>{user.roles[0].roleName}</h5>
                </div>

              </div>

              <div className="profile-info-card">

                <div className="info-icon success">
                  <FaCheckCircle />
                </div>

                <div>
                  <span className="info-label">
                    Account Status
                  </span>

                  <h5>
                    {user.enabled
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

export default UserProfilePage;