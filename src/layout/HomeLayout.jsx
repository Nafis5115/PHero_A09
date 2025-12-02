import { Outlet } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Home from "../pages/Home";
import Spinner from "../components/Spinner";

const HomeLayout = () => {
  return (
    <div>
      <Header></Header>

      <Outlet></Outlet>

      <Footer></Footer>
    </div>
  );
};

export default HomeLayout;
