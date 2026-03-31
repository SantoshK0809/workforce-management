import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-emerald-400">
          EMS
        </h1>

        <button
          onClick={() => navigate("/login")}
          className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 rounded-lg transition"
        >
          Login
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-5xl font-bold leading-tight max-w-3xl">
          Manage Your Employees & Tasks Efficiently
        </h2>

        <p className="text-gray-400 mt-4 max-w-xl">
          A simple and powerful system to assign tasks, track progress,
          and manage teams — all in one place.
        </p>

        <button
          onClick={() => navigate("/login")}
          className="mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-lg font-semibold transition"
        >
          Get Started
        </button>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        <div className="bg-white/10 p-6 rounded-xl border border-gray-700">
          <h3 className="text-lg font-semibold mb-2">Task Management</h3>
          <p className="text-gray-400 text-sm">
            Create, assign, and track tasks for your employees in real-time.
          </p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl border border-gray-700">
          <h3 className="text-lg font-semibold mb-2">Progress Tracking</h3>
          <p className="text-gray-400 text-sm">
            Monitor task status like pending, in progress, or completed.
          </p>
        </div>

        <div className="bg-white/10 p-6 rounded-xl border border-gray-700">
          <h3 className="text-lg font-semibold mb-2">Role-Based Access</h3>
          <p className="text-gray-400 text-sm">
            Separate dashboards for Admin and Employees for better control.
          </p>
        </div>

      </section>

      {/* ROLE SECTION */}
      <section className="px-6 py-12 max-w-5xl mx-auto grid md:grid-cols-2 gap-6">

        {/* Admin */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <h3 className="text-xl font-semibold mb-2 text-emerald-400">
            Admin
          </h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>• Create and assign tasks</li>
            <li>• Monitor employee performance</li>
            <li>• Manage team workflow</li>
          </ul>
        </div>

        {/* Employee */}
        <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
          <h3 className="text-xl font-semibold mb-2 text-emerald-400">
            Employee
          </h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li>• View assigned tasks</li>
            <li>• Update task status</li>
            <li>• Track personal progress</li>
          </ul>
        </div>

      </section>

      {/* CTA SECTION */}
      <section className="text-center py-16 px-6">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Ready to streamline your workflow?
        </h2>

        <button
          onClick={() => navigate("/login")}
          className="mt-6 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 rounded-lg text-lg font-semibold transition"
        >
          Login to Continue
        </button>
      </section>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 text-sm py-6 border-t border-gray-700">
        © 2026 Employee Manager System
      </footer>

    </div>
  );
};

export default Home;