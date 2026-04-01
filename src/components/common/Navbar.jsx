import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-gray-900 text-white">
      <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
        {/* <h1 className="text-xl font-bold text-emerald-400">EMS</h1> */}
        <Link className="text-xl font-bold text-emerald-400 " to="/">
          EMS
        </Link>

        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 cursor-pointer active:scale-95 bg-emerald-500 hover:bg-emerald-600 rounded-lg transition"
        >
          Login
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
