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

  const authData = useContext(AuthContext);

  const handleLogin = (email, password) => {
    if (email == "admin@me.com" && password == "123") {
      setUser("admin");
      return "admin";
    } else if (authData && authData.employees.find((e) => email == e.email && password == e.password)) {
      setUser("employee");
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
          <Route path="/employeDashboard" element={<EmployeeDashboard />} />
          <Route path="/adminDashboard" element={<AdminDashboard />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
