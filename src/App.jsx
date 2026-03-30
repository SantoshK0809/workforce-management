import React from "react";
import Login from "./components/Auth/Login";
import { Route, Routes } from "react-router-dom";
import Signup from "./components/Auth/Signup";
import Home from "./pages/Home";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";

const App = () => {
  return (
    <>
      <div className="bg-black h-screen w-full text-white">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup/>}  />
          <Route path="/employeDashboard" element={<EmployeeDashboard/>} />
        </Routes>
        
      </div>
    </>
  );
};

export default App;
