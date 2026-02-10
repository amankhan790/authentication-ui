import React, { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

const App = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleOnSubmit = (e) => {
    e.preventDefault();

    console.log("Form Submiited Successfully:", formData);

    setFormData({
      username: "",
      email: "",
      password: "",
    });
  };

  return (
    <div>
      <Routes>
        <Route
          path="/"
          element={
            <Login
              formData={formData}
              handleInputChange={handleInputChange}
              handleOnSubmit={handleOnSubmit}
            />
          }
        />
        <Route
          path="/signup"
          element={
            <SignUp
              formData={formData}
              handleInputChange={handleInputChange}
              handleOnSubmit={handleOnSubmit}
            />
          }
        />
      </Routes>
    </div>
  );
};

export default App;
