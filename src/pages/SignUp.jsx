import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "firebase/auth";

const SignUp = () => {
  const { userCreate, googleSingIn, loading, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState([]);
  useEffect(() => {
    if (!loading && user) {
      navigate("/");
    }
  }, [user, loading, navigate]);
  if (loading) return <h1>Loading...</h1>;
  if (user) return null;

  const handleSignUp = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;

    userCreate(email, password)
      .then((result) => {
        const user = result.user;
        return updateProfile(user, {
          displayName: name,
          photoURL: photoURL,
        });
      })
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
      <section id="signup" className="container mx-auto px-6 lg:px-12 mt-12">
        <div className="max-w-3xl mx-auto bg-white rounded-lg shadow overflow-hidden grid grid-cols-1 md:grid-cols-2">
          <div className="p-8">
            <h3 className="text-2xl font-bold">Create Account</h3>
            <p className="mt-3 text-sm text-gray-600">
              Sign up to join your local learning community. No email
              verification required for this demo.
            </p>

            <form
              onSubmit={handleSignUp}
              className="mt-6 space-y-4"
              id="signup-form"
              noValidate
            >
              <div>
                <label className="text-sm text-gray-600">Full Name</label>
                <input
                  type="text"
                  id="signup-name"
                  name="name"
                  placeholder="Your name"
                  className="mt-1 w-full p-3 border rounded"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <input
                  type="email"
                  id="signup-email"
                  name="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full p-3 border rounded"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600">Photo URL</label>
                <input
                  type="url"
                  id="signup-photo"
                  name="photoURL"
                  placeholder="https://"
                  className="mt-1 w-full p-3 border rounded"
                />
              </div>

              <div>
                <label className="text-sm text-gray-600">Password</label>
                <div className="relative">
                  <input
                    type="password"
                    name="password"
                    id="signup-password"
                    placeholder="Create password"
                    className="mt-1 w-full p-3 border rounded pr-10"
                  />
                </div>
                <div
                  id="password-errors"
                  className="mt-2 text-xs text-red-500 hidden"
                ></div>
              </div>
              <span className="text-sm text-red-500">{error}</span>
              <div className="flex items-center justify-between">
                <div className="text-sm">
                  Already registered?{" "}
                  <Link to={"/login"} className="text-indigo-600">
                    Login
                  </Link>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded"
                >
                  {loading ? "Registering..." : "Register"}
                </button>
              </div>

              <div className="text-center text-sm text-gray-500">
                or sign up with
              </div>
              <div>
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
            </form>
          </div>

          <div className="p-8 bg-indigo-600 text-white flex flex-col justify-center">
            <div className="font-semibold">Join the community</div>
            <p className="mt-3 text-sm opacity-90">
              Share your skills, teach others, and attend local workshops.
              Protect your privacy and choose what you share.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SignUp;
