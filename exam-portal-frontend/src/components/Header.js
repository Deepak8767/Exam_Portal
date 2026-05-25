import React, { useEffect, useState } from "react";

import {
  Navbar,
  Nav,
  Container,
} from "react-bootstrap";

import { useSelector } from "react-redux";

import { LinkContainer } from "react-router-bootstrap";

import { useNavigate } from "react-router-dom";

import {
  FaUserCircle,
} from "react-icons/fa";

import "./Header.css";

const Header = () => {

  const navigate = useNavigate();

  const loginReducer = useSelector(
    (state) => state.loginReducer
  );

  const [isLoggedIn, setIsLoggedIn] = useState(
    loginReducer.loggedIn
  );

  useEffect(() => {

    if (localStorage.getItem("jwtToken")) {
      setIsLoggedIn(true);
    }

  }, [navigate]);

  return (
    <header className="header">

      <Navbar
        expand="lg"
        className="custom-navbar"
      >

        <Container fluid>

          {/* LOGO */}
          <Navbar.Brand className="brand-logo">
            Campus Hire
          </Navbar.Brand>

          {/* MOBILE TOGGLE */}
          <Navbar.Toggle
            aria-controls="navbarScroll"
          />

          <Navbar.Collapse id="navbarScroll">

            <Nav className="ms-auto align-items-center">

              {isLoggedIn ? (

                <div className="user-profile">

                  <FaUserCircle className="user-icon" />

                  <span className="user-name">
                    {loginReducer?.user?.firstName}
                  </span>

                </div>

              ) : (
                <>

                  <LinkContainer to="/">
                    <Nav.Link className="nav-btn">
                      Login
                    </Nav.Link>
                  </LinkContainer>

                  <LinkContainer to="/register">
                    <Nav.Link className="nav-btn register-btn">
                      Register
                    </Nav.Link>
                  </LinkContainer>

                </>
              )}

            </Nav>

          </Navbar.Collapse>

        </Container>

      </Navbar>

    </header>
  );
};

export default Header;