import React, {
  useEffect,
  useState,
} from "react";

import "./UserQuestionsPage.css";

import {
  useDispatch,
  useSelector,
} from "react-redux";

import {
  useNavigate,
} from "react-router-dom";

import {
  Button,
} from "react-bootstrap";

import {
  fetchQuestionsByQuiz,
} from "../../actions/questionsActions";

import Question from "../../components/Question";

import Loader from "../../components/Loader";

import swal from "sweetalert";

import * as quizResultConstants from "../../constants/quizResultConstants";

import {
  submitQuiz,
} from "../../actions/quizResultActions";

import {
  fetchQuizzes,
} from "../../actions/quizzesActions";

const UserQuestionsPage = () => {

  Number.prototype.zeroPad = function () {
    return ("0" + this).slice(-2);
  };

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const urlParams =
    new URLSearchParams(window.location.search);

  const quizId = urlParams.get("quizId");

  const quizTitle =
    urlParams.get("quizTitle");

  const quizzesReducer = useSelector(
    (state) => state.quizzesReducer
  );

  const [quizzes, setQuizzes] =
    useState(quizzesReducer.quizzes);

  const [quiz, setQuiz] = useState(
    quizzes.filter(
      (q) => q.quizId === quizId
    )[0]
  );

  const questionsReducer = useSelector(
    (state) => state.questionsReducer
  );

  const [questions, setQuestions] =
    useState(questionsReducer.questions);

  const token = JSON.parse(
    localStorage.getItem("jwtToken")
  );

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const userId = user
    ? user.userId
    : null;

  const [timeRemaining, setTimeRemaining] =
    useState(0);

  const [currentQuestion, setCurrentQuestion] =
    useState(0);

  /* TIMER */

  useEffect(() => {

    if (timeRemaining <= 0) return;

    const interval = setInterval(() => {

      setTimeRemaining((prev) => {

        if (prev <= 1) {

          clearInterval(interval);

          submitQuizHandler(true);

          return 0;
        }

        return prev - 1;

      });

    }, 1000);

    return () => clearInterval(interval);

  }, [timeRemaining]);

  /* SUBMIT QUIZ */

  const submitQuizHandler = (
    isTimesUp = false
  ) => {

    const answers = JSON.parse(
      localStorage.getItem("answers")
    );

    if (isTimesUp) {

      submitQuiz(
        dispatch,
        userId,
        quizId,
        answers,
        token
      ).then((data) => {

        if (
          data.type ===
          quizResultConstants.ADD_QUIZ_RESULT_SUCCESS
        ) {

          swal(
            "Quiz Submitted!",
            `You scored ${data.payload.totalObtainedMarks} marks in ${quizTitle} quiz.`,
            "success"
          );

          navigate("/quizResults");

        }

      });

    } else {

      swal({
        title: "Submit Quiz?",
        text:
          "You will not be able to change answers after submission.",
        icon: "warning",
        buttons: true,
        dangerMode: false,
      }).then((willSubmit) => {

        if (willSubmit) {

          submitQuiz(
            dispatch,
            userId,
            quizId,
            answers,
            token
          ).then((data) => {

            if (
              data.type ===
              quizResultConstants.ADD_QUIZ_RESULT_SUCCESS
            ) {

              swal(
                "Quiz Submitted!",
                `You scored ${data.payload.totalObtainedMarks} marks.`,
                "success"
              );

              navigate("/quizResults");

            }

          });

        }

      });

    }

  };

  /* AUTH CHECK */

  useEffect(() => {

    if (
      !localStorage.getItem("jwtToken")
    ) {
      navigate("/");
    }

  }, [navigate]);

  /* FETCH QUIZZES */

  useEffect(() => {

    if (quizzes.length === 0) {

      fetchQuizzes(dispatch, token)
        .then((data) => {

          const temp = data.payload;

          setQuizzes(temp);

          setQuiz(
            temp.filter(
              (q) =>
                q.quizId === quizId
            )[0]
          );

        });

    }

  }, [
    dispatch,
    quizId,
    quizzes.length,
    token,
  ]);

  /* FETCH QUESTIONS */

  useEffect(() => {

    fetchQuestionsByQuiz(
      dispatch,
      quizId,
      token
    ).then((data) => {

      setQuestions(data.payload);

      setTimeRemaining(
        data.payload.length * 2 * 60
      );

    });

  }, [
    dispatch,
    quizId,
    token,
  ]);

  return (

    <div className="quiz-page">

      <div className="quiz-container">

        {/* HEADER */}

        <div className="quiz-top-section">

          <div>

            <h2 className="quiz-main-title">
              {quizTitle}
            </h2>

            <p className="question-counter">
              Question{" "}
              {currentQuestion + 1}
              {" "}of{" "}
              {questions?.length || 0}
            </p>

          </div>

          <div className="modern-timer">

            {`${parseInt(
              timeRemaining / 60
            ).zeroPad()} : ${(
              timeRemaining % 60
            ).zeroPad()}`}

          </div>

        </div>

        {/* QUESTION */}

        {questions &&
        questions.length > 0 ? (

          <div className="single-question-wrapper">

            <Question
              number={
                currentQuestion + 1
              }
              question={
                questions[currentQuestion]
              }
            />

            {/* NAVIGATION */}

            <div className="question-navigation-buttons">

              {currentQuestion > 0 && (

                <Button
                  className="quiz-btn previous-btn"
                  onClick={() =>
                    setCurrentQuestion(
                      currentQuestion - 1
                    )
                  }
                >
                  Previous
                </Button>

              )}

              {currentQuestion <
              questions.length - 1 ? (

                <Button
                  className="quiz-btn next-btn"
                  onClick={() =>
                    setCurrentQuestion(
                      currentQuestion + 1
                    )
                  }
                >
                  Next Question
                </Button>

              ) : (

                <Button
                  className="quiz-btn submit-btn"
                  onClick={() =>
                    submitQuizHandler()
                  }
                >
                  Submit Quiz
                </Button>

              )}

            </div>

          </div>

        ) : (
          <Loader />
        )}

      </div>

    </div>

  );

};

export default UserQuestionsPage;