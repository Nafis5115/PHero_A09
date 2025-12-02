import Hero from "../components/Hero";
import Skills from "../components/Skills";
import TopRatedProviders from "../components/TopRatedProviders";
import HowItWorks from "../components/HowItWorks";
import LocalEvents from "../components/LocalEvents";
import { useLoaderData } from "react-router";

import { Suspense, useEffect, useState } from "react";

const Home = () => {
  const loaderData = useLoaderData();
  const [data, setData] = useState(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setData(loaderData);
    }, 500);
    return () => clearTimeout(timeout);
  }, [loaderData]);

  return (
    <div>
      <Hero></Hero>
      <Skills data={data}></Skills>

      <TopRatedProviders></TopRatedProviders>
      <HowItWorks></HowItWorks>
      <LocalEvents></LocalEvents>
    </div>
  );
};

export default Home;
