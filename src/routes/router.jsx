import { createBrowserRouter } from "react-router";
import App from "../App";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import Home from "../pages/Home";
import Profile from "../components/Profile";
import SkillDetails from "../components/SkillDetails";
import ForgotPassword from "../pages/ForgotPassword";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
  {
    Component: App,
    children: [
      {
        path: "/",
        index: true,
        Component: Home,
        loader: async () => {
          const res = await fetch("/data.json");
          return res.json();
        },
      },
      {
        path: "myProfile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/signUp",
        Component: SignUp,
      },
      {
        path: "/forgotPassword",
        Component: ForgotPassword,
      },
      {
        path: "/details/:id",
        element: (
          <PrivateRoute>
            <SkillDetails></SkillDetails>
          </PrivateRoute>
        ),
      },
    ],
  },
]);

export default router;
