import React, { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

const ForgotPassword = () => {
  const { passwordReset } = useContext(AuthContext);
  const navigate = useNavigate();
  const handlePasswordReset = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    passwordReset(email)
      .then(() => navigate("/login"))
      .catch(() => {});
  };
  return (
    <div>
      <section
        id="forgot"
        className="container flex justify-center items-center h-screen  mx-auto px-6 lg:px-12 "
      >
        <div className="max-w-xl mx-auto bg-white rounded-lg shadow p-8">
          <h3 className="text-xl font-semibold">Reset Password</h3>
          <p className="text-sm text-gray-600 mt-2">
            Enter your email and we'll redirect you to your email provider with
            instructions (UI mock).
          </p>
          <form onSubmit={handlePasswordReset} className="mt-4 space-y-4">
            <div>
              <label className="text-sm text-gray-600">Email</label>
              <input
                type="email"
                name="email"
                id="forgot-email"
                placeholder="you@example.com"
                className="mt-1 w-full p-3 border rounded"
              />
            </div>
            <div className="flex items-center justify-between">
              <Link to={"/login"} className="text-sm text-indigo-600">
                Back to login
              </Link>
              <button
                type="submit"
                className="px-4 py-2 bg-indigo-600 text-white rounded"
              >
                Reset Password
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default ForgotPassword;
