import React, { useState } from "react";

import {
  useNavigate,
  Link,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  Form,
  Button,
  InputGroup,
  Row,
  Col,
  Card,
} from "react-bootstrap";

import {
  FaEye,
  FaEyeSlash,
  FaUserGraduate,
} from "react-icons/fa";

import {
  register,
} from "../actions/authActions";

import Loader from "../components/Loader";

import * as authConstants from "../constants/authConstants";

import "./RegisterPage.css";

const RegisterPage = () => {

  const [firstName, setFirstName] =
    useState("");

  const [lastName, setLastName] =
    useState("");

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const [phoneNumber, setPhoneNumber] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const registerReducer = useSelector(
    (state) => state.registerReducer
  );

  const submitHandler = (e) => {

    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const user = {
      firstName,
      lastName,
      username,
      password,
      phoneNumber,
    };

    register(dispatch, user)
      .then((data) => {

        if (
          data.type ===
          authConstants.USER_REGISTER_SUCCESS
        ) {
          navigate("/login");
        }

      });

  };

  return (

    <div className="register-page">

      <Card className="register-card">

        {/* LEFT SIDE */}
        <div className="register-left">

          <div className="register-brand">

            <div className="brand-icon">
              <FaUserGraduate />
            </div>

            <h1>Campus Hire</h1>

            <p>
              Create your account and start
              your journey
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="register-right">

          <h2 className="register-title">
            Create Account
          </h2>

          <p className="register-subtitle">
            Register to continue
          </p>

          <Form onSubmit={submitHandler}>

            {/* FIRST + LAST NAME */}
            <Row>

              <Col md={6}>

                <Form.Group className="mb-4">

                  <Form.Label>
                    First Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) =>
                      setFirstName(
                        e.target.value
                      )
                    }
                    className="custom-input"
                  />

                </Form.Group>

              </Col>

              <Col md={6}>

                <Form.Group className="mb-4">

                  <Form.Label>
                    Last Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) =>
                      setLastName(
                        e.target.value
                      )
                    }
                    className="custom-input"
                  />

                </Form.Group>

              </Col>

            </Row>

            {/* USERNAME */}
            <Form.Group className="mb-4">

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
            <Form.Group className="mb-4">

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
                  className="password-btn"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                >
                  {showPassword
                    ? <FaEyeSlash />
                    : <FaEye />}
                </Button>

              </InputGroup>

            </Form.Group>

            {/* CONFIRM PASSWORD */}
            <Form.Group className="mb-4">

              <Form.Label>
                Confirm Password
              </Form.Label>

              <InputGroup>

                <Form.Control
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  className="custom-input"
                />

                <Button
                  className="password-btn"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                >
                  {showConfirmPassword
                    ? <FaEyeSlash />
                    : <FaEye />}
                </Button>

              </InputGroup>

            </Form.Group>

            {/* PHONE */}
            <Form.Group className="mb-4">

              <Form.Label>
                Phone Number
              </Form.Label>

              <Form.Control
                type="tel"
                placeholder="Enter phone number"
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(
                    e.target.value
                  )
                }
                className="custom-input"
              />

            </Form.Group>

            {/* BUTTON */}
            <Button
              type="submit"
              className="register-btn"
            >
              Register
            </Button>

          </Form>

          {/* LOADER */}
          {registerReducer.loading &&
            <Loader />}

          {/* LOGIN */}
          <Row className="mt-4">

            <Col className="text-center">

              <span className="login-text">
                Already have an account?
              </span>

              <Link
                to="/login"
                className="login-link"
              >
                Login
              </Link>

            </Col>

          </Row>

        </div>

      </Card>

    </div>

  );

};

export default RegisterPage;