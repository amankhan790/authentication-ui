import React, { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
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

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", {
      email: formData.email,
      password: formData.password,
    });

    setFormData((prev) => ({
      ...prev,
      email: "",
      password: "",
    }));
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    console.log("Signup:", formData);

    setFormData((prev) => ({
      ...prev,
      username: "",
      email: "",
      password: "",
    }));
  };

  // const handleOnSubmit = (e) => {
  //   e.preventDefault();

  //   console.log("Form Submiited Successfully:", formData);

  //   setFormData({
  //     username: "",
  //     email: "",
  //     password: "",
  //   });
  // };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Login
            formData={formData}
            handleInputChange={handleInputChange}
            handleLoginSubmit={handleLoginSubmit}
          />
        }
      />
      <Route
        path="/signup"
        element={
          <SignUp
            formData={formData}
            handleInputChange={handleInputChange}
            handleSignupSubmit={handleSignupSubmit}
          />
        }
      />
    </Routes>
  );
};

export default App;
