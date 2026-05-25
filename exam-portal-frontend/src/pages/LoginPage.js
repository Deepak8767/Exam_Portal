import React, { useEffect, useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  Form,
  Button,
  Row,
  Col,
  InputGroup,
  Card,
} from "react-bootstrap";

import {
  FaEye,
  FaEyeSlash,
  FaUserGraduate,
} from "react-icons/fa";

import FormContainer from "../components/FormContainer";

import {
  login,
} from "../actions/authActions";

import Loader from "../components/Loader";

import * as authConstants from "../constants/authConstants";

import "./LoginPage.css";

const LoginPage = () => {

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const token = JSON.parse(
    localStorage.getItem("jwtToken")
  );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const loginReducer = useSelector(
    (state) => state.loginReducer
  );

  const showPasswordHandler = () => {
    setShowPassword(!showPassword);
  };

  const submitHandler = (e) => {

    e.preventDefault();

    login(dispatch, username, password)
      .then((data) => {

        if (
          data.type ===
          authConstants.USER_LOGIN_SUCCESS
        ) {

          data.payload.roles.map((r) => {

            if (r["roleName"] === "ADMIN") {
              return navigate("/adminProfile");
            } else {
              return navigate("/profile");
            }

          });

        }

      });

  };

  useEffect(() => {

    if (token && user) {

      user.roles.map((r) => {

        if (r["roleName"] === "ADMIN") {
          return navigate("/adminProfile");
        } else {
          return navigate("/profile");
        }

      });

    }

  }, [navigate, token, user]);

  return (

    <div className="login-page">

      <Card className="login-card">

        {/* LEFT SIDE */}
        <div className="login-left">

          <div className="login-brand">

            <div className="brand-icon">
              <FaUserGraduate />
            </div>

            <h1>Campus Hire</h1>

            <p>
              Smart Exam & Placement Portal
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">

          <h2 className="login-title">
            Welcome Back
          </h2>

          <p className="login-subtitle">
            Sign in to continue
          </p>

          <Form onSubmit={submitHandler}>

            {/* USERNAME */}
            <Form.Group
              className="mb-4"
              controlId="username"
            >

              <Form.Label>
                Username
              </Form.Label>

              <Form.Control
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                className="custom-input"
              />

            </Form.Group>

            {/* PASSWORD */}
            <Form.Group
              className="mb-4"
              controlId="password"
            >

              <Form.Label>
                Password
              </Form.Label>

              <InputGroup>

                <Form.Control
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="custom-input"
                />

                <Button
                  onClick={showPasswordHandler}
                  className="password-btn"
                >
                  {showPassword
                    ? <FaEyeSlash />
                    : <FaEye />}
                </Button>

              </InputGroup>

            </Form.Group>

            {/* BUTTON */}
            <Button
              type="submit"
              className="login-btn"
            >
              Login
            </Button>

          </Form>

          {/* LOADER */}
          {loginReducer.loading && <Loader />}

          {/* REGISTER */}
          <Row className="mt-4">

            <Col className="text-center">

              <span className="register-text">
                New User?
              </span>

              <Link
                to="/register"
                className="register-link"
              >
                Register Here
              </Link>

            </Col>

          </Row>

        </div>

      </Card>

    </div>

  );

};

export default LoginPage;