import React, {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import SidebarUser from "../../components/SidebarUser";

import "./UserQuizzesPage.css";

import {
  fetchQuizzes,
} from "../../actions/quizzesActions";

import {
  Card,
  Col,
  Row,
  Badge,
} from "react-bootstrap";

import {
  FaClock,
  FaQuestionCircle,
  FaTrophy,
  FaPlay,
} from "react-icons/fa";

const UserQuizzesPage = () => {

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const urlParams =
    new URLSearchParams(
      window.location.search
    );

  const catId =
    urlParams.get("catId");

  const token = JSON.parse(
    localStorage.getItem("jwtToken")
  );

  const quizzesReducer = useSelector(
    (state) => state.quizzesReducer
  );

  const [quizzes, setQuizzes] =
    useState(
      quizzesReducer.quizzes
    );

  useEffect(() => {

    if (quizzes.length === 0) {

      fetchQuizzes(
        dispatch,
        token
      ).then((data) => {

        setQuizzes(data.payload);

      });

    }

  }, [dispatch, token]);

  useEffect(() => {

    if (
      !localStorage.getItem(
        "jwtToken"
      )
    ) {
      navigate("/");
    }

  }, [navigate]);

  const filteredQuizzes =
    quizzes.filter((q) => {

      if (catId) {
        return (
          q.category.catId ==
          catId
        );
      }

      return true;

    });

  return (

    <div className="quizzes-layout">

      {/* SIDEBAR */}

      <SidebarUser />

      {/* CONTENT */}

      <div className="quizzes-page">

        {/* TOP */}

        <div className="quizzes-header">

          <div>

            <h2>
              Available Quizzes
            </h2>

            <p>
              Choose a quiz and
              start your exam
            </p>

          </div>

          <Badge
            bg="primary"
            className="quiz-count-badge"
          >
            {filteredQuizzes.length}
            {" "}Quizzes
          </Badge>

        </div>

        {/* QUIZ GRID */}

        {filteredQuizzes.length >
        0 ? (

          <Row className="quiz-grid">

            {filteredQuizzes.map(
              (q, index) => (

                <Col
                  key={index}
                  xl={4}
                  lg={6}
                  md={6}
                  xs={12}
                >

                  <Card className="quiz-card">

                    <Card.Body>

                      {/* CATEGORY */}

                      <div className="quiz-category">

                        {q.category.title}

                      </div>

                      {/* TITLE */}

                      <Card.Title className="quiz-title">

                        {q.title}

                      </Card.Title>

                      {/* DESCRIPTION */}

                      <Card.Text className="quiz-description">

                        {q.description}

                      </Card.Text>

                      {/* STATS */}

                      <div className="quiz-stats">

                        <div className="quiz-stat">

                          <FaClock />

                          <span>
                            {q.numOfQuestions * 2}
                            {" "}Min
                          </span>

                        </div>

                        <div className="quiz-stat">

                          <FaQuestionCircle />

                          <span>
                            {q.numOfQuestions}
                            {" "}Questions
                          </span>

                        </div>

                        <div className="quiz-stat">

                          <FaTrophy />

                          <span>
                            {q.numOfQuestions * 5}
                            {" "}Marks
                          </span>

                        </div>

                      </div>

                      {/* BUTTON */}

                      <button
                        className="start-quiz-btn"
                        onClick={() =>
                          navigate(
                            `/quizManual?quizId=${q.quizId}`
                          )
                        }
                      >

                        <FaPlay />

                        Start Quiz

                      </button>

                    </Card.Body>

                  </Card>

                </Col>

              )
            )}

          </Row>

        ) : (

          <div className="empty-state">

            <h3>
              No Quizzes Available
            </h3>

            <p>
              Please check again
              later.
            </p>

          </div>

        )}

      </div>

    </div>

  );

};

export default UserQuizzesPage;