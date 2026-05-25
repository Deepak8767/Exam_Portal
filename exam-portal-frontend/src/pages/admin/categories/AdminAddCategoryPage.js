import React, {
  useState,
} from "react";

import "./AdminAddCategoryPage.css";

import {
  Button,
  Form,
  Card,
} from "react-bootstrap";

import {
  useDispatch,
} from "react-redux";

import * as categoriesConstants from "../../../constants/categoriesConstants";

import Sidebar from "../../../components/Sidebar";

import {
  addCategory,
} from "../../../actions/categoriesActions";

import swal from "sweetalert";

import {
  useNavigate,
} from "react-router-dom";

import {
  FaLayerGroup,
  FaAlignLeft,
  FaPlusCircle,
} from "react-icons/fa";

const AdminAddCategoryPage = () => {

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const token = JSON.parse(
    localStorage.getItem("jwtToken")
  );

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const submitHandler = (e) => {

    e.preventDefault();

    const category = {
      title,
      description,
    };

    addCategory(
      dispatch,
      category,
      token
    ).then((data) => {

      if (
        data.type ===
        categoriesConstants.ADD_CATEGORY_SUCCESS
      ) {

        swal(
          "Category Added!",
          `${title} successfully added`,
          "success"
        );

        setTitle("");
        setDescription("");

      } else {

        swal(
          "Category Not Added!",
          `${title} not added`,
          "error"
        );

      }

    });

  };

  return (

    <div className="adminAddCategoryPage__container">

      {/* SIDEBAR */}

      <div className="adminAddCategoryPage__sidebar">

        <Sidebar />

      </div>

      {/* CONTENT */}

      <div className="adminAddCategoryPage__content">

        {/* HEADER */}

        <div className="adminAddCategoryPage__header">

          <h2>
            Add New Category
          </h2>

          <p>
            Create and manage quiz
            categories for your portal
          </p>

        </div>

        {/* FORM CARD */}

        <Card className="adminAddCategoryPage__card">

          <Card.Body>

            <Form onSubmit={submitHandler}>

              {/* TITLE */}

              <Form.Group
                className="mb-4"
                controlId="title"
              >

                <Form.Label>

                  <FaLayerGroup />

                  Category Title

                </Form.Label>

                <Form.Control
                  type="text"
                  placeholder="Enter category title"
                  value={title}
                  onChange={(e) =>
                    setTitle(
                      e.target.value
                    )
                  }
                  className="custom-input"
                />

              </Form.Group>

              {/* DESCRIPTION */}

              <Form.Group
                className="mb-4"
                controlId="description"
              >

                <Form.Label>

                  <FaAlignLeft />

                  Description

                </Form.Label>

                <Form.Control
                  as="textarea"
                  rows={6}
                  placeholder="Enter category description"
                  value={description}
                  onChange={(e) =>
                    setDescription(
                      e.target.value
                    )
                  }
                  className="custom-textarea"
                />

              </Form.Group>

              {/* BUTTONS */}

              <div className="button-group">

                <Button
                  type="submit"
                  className="adminAddCategoryPage__content--button"
                >

                  <FaPlusCircle />

                  Add Category

                </Button>

                <Button
                  type="button"
                  className="adminAddCategoryPage__content--button cancel"
                  onClick={() =>
                    navigate(
                      "/adminCategories"
                    )
                  }
                >
                  Cancel
                </Button>

              </div>

            </Form>

          </Card.Body>

        </Card>

      </div>

    </div>

  );

};

export default AdminAddCategoryPage;