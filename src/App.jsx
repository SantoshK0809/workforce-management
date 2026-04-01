import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import { Route, Routes } from "react-router-dom";
import Signup from "./components/Auth/Signup";
import Home from "./pages/Home";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/localStorage";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [user, setUser] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const authData = useContext(AuthContext);
  console.log(authData);

  // useEffect(() => {
  //   if (authData) {
  //     const loggedInUser = localStorage.getItem("loggedInUser");
  //     if (loggedInUser) {
  //       setUser(loggedInUser.role);
  //     }
  //   }
  // }, [authData]);

  useEffect(() => {
    setLocalStorage();
    const storedUser = JSON.parse(localStorage.getItem("loggedInUser"));

    if (storedUser) {
      setUser(storedUser.role);

      if (storedUser.role === "employee") {
        setLoggedInUserData(storedUser.data);
      }
    }
  }, []);

  const handleLogin = (email, password) => {
    // if (email == "admin@me.com" && password == "123") {
    if (email == "admin@me.com" && password == "123") {
      const admin = {
        firstname: "Santosh",
        email: "admin@me.com",
        password: "123",
      };
      setUser("admin");
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "admin", data: admin }),
      );
      return "admin";
    } else if (authData) {
      // } else if (authData && authData.employees) {
      const employee = authData.employees.find(
        (e) => email == e.email && password == e.password,
      );
      if (employee) {
        setUser("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee }),
        );
      }
      return "employee";
    } else {
      alert("Invalid credentials.");
      return null;
    }
  };

  return (
    <>
      <div className="bg-black h-screen w-full text-white">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login handleLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/employeDashboard"
            element={
              loggedInUserData ? (
                <EmployeeDashboard data={loggedInUserData} />
              ) : (
                <div>Loading...</div>
              )
            }
          />
          <Route path="/adminDashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
