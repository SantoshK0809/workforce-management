import { useState } from "react";
import { Link } from "react-router-dom";

const Signup = () => {

    const [email, setEmail] = useState("")
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")

  const handleForm = (e) => {
    e.preventDefault();
    console.log("Form submitted.")

    setEmail("");
    setPassword("");
    setUserName("")
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      
      {/* Card */}
      <div className="w-[350px] p-8 rounded-2xl shadow-lg bg-white/10 backdrop-blur-md border border-gray-700">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Signup
        </h2>

        <form onSubmit={handleForm} className="flex flex-col gap-4">

          {/* User name */}
          <div>
            <label className="text-gray-300 text-sm">Username</label>
            <input
              required
              type="text"
              name="username"
                value={userName}
                onChange={(e) => {
                    setUserName(e.target.value)
                }}
              placeholder="Enter username"
              className="w-full mt-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-600 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-gray-300 text-sm">Email</label>
            <input
              required
              type="email"
              name="email"
            value={email}
            onChange={() => {
                setEmail(e.target.value)
            }}
              placeholder="Enter your email"
              className="w-full mt-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-600 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-300 text-sm">Password</label>
            <input
              required
              type="password"
              name="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
              }}
              placeholder="Enter your password"
              className="w-full mt-1 p-3 rounded-lg bg-gray-800 text-white border border-gray-600 outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 transition"
            />
          </div>

          {/* Forgot Password */}
          <div className="text-right text-sm text-gray-400 hover:text-emerald-400 cursor-pointer">
            Forgot Password?
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-2 p-3 active:scale-95 cursor-pointer rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition duration-200"
          >
            Sign Up
          </button>

        </form>

        {/* Footer */}
        <p className="text-gray-400 text-sm text-center mt-6">
           Have an account?{" "}
          <span className="text-emerald-400 cursor-pointer hover:underline">
            <Link to='/login'>Log in</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Signup;
