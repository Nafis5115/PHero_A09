import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const { userSignIn, googleSingIn, user, loading } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  useEffect(() => {
    if (!loading && user) {
      navigate("/");
    }
  }, [user, loading, navigate]);
  if (loading) return <h1>Loading...</h1>;
  if (user) return null;
  const handleSingIn = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    userSignIn(email, password)
      .then(() => navigate("/"))
      .catch((e) => setError(e.message));
  };
  const handleGoogleSignIn = () => {
    googleSingIn()
      .then(() => navigate("/"))
      .catch((e) => setError(e.message));
  };
  return (
    <div>
      <section
        id="login"
        className="container flex justify-center items-center h-screen mx-auto px-6 lg:px-12"
      >
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="p-8 bg-indigo-600 text-white">
            <h2 className="text-2xl font-bold">Welcome Back</h2>
            <p className="mt-4 text-sm opacity-90">
              Log in to book sessions, message providers, and manage your
              profile.
            </p>
            <div className="mt-6">
              <div className="text-xs">Don't have an account?</div>
              <Link
                to={"/signUp"}
                className="inline-block mt-2 px-4 py-2 bg-white text-indigo-600 rounded"
              >
                Create an account
              </Link>
            </div>
            <div className="mt-10 text-sm text-indigo-100">
              <div className="font-semibold">Why join SkillSwap?</div>
              <ul className="mt-3 list-disc list-inside space-y-1">
                <li>Find local experts</li>
                <li>Book one-on-one sessions</li>
                <li>Join community workshops</li>
              </ul>
            </div>
          </div>

          <div className="p-8">
            <h3 className="text-xl font-semibold">Login</h3>
            <form onSubmit={handleSingIn} className="mt-4 space-y-4">
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  name="email"
                  type="email"
                  id="login-email"
                  placeholder="you@example.com"
                  className="mt-1 w-full p-3 border rounded"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type="password"
                    id="login-password"
                    placeholder="Enter password"
                    className="mt-1 w-full p-3 border rounded pr-10"
                  />
                </div>
              </div>
              <span className="text-sm text-red-500">{error}</span>

              <div className="flex items-center justify-between text-sm">
                <Link to={"/forgotPassword"} className="text-indigo-600">
                  Forgot password?
                </Link>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  {loading ? "Login..." : "Login"}
                </button>
              </div>

              <div className="text-center text-sm text-gray-500">
                or continue with
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  className="w-full px-4 py-2 border rounded flex items-center justify-center gap-2"
                >
                  <img
                    src="https://www.svgrepo.com/show/355037/google.svg"
                    className="w-5 h-5"
                    alt="google"
                  />
                  Continue with Google
                </button>
              </div>

              <div className="text-xs text-gray-400">
                By logging in you agree to our{" "}
                <a className="text-indigo-600">Terms</a> and{" "}
                <a className="text-indigo-600">Privacy</a>.
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Login;
