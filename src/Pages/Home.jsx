import About from "../components/About/About";
import Aminities from "../components/Aminities/Aminities";
import Hero from "../components/HomeHero/HomeHero";
import Properties from "../components/Properties/Properties";
import Services from "../components/Services/Services";
import HomeBlogs from "../components/HomeBlogs/HomeBlogs";
import HomeHero from "../components/HomeHero/HomeHero";
import { Helmet } from "react-helmet-async";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Homeverse - Home</title>
      </Helmet>
      <HomeHero />
      <About />
      <Services />
      <Properties />
      <Aminities />
      <HomeBlogs />
    </>
  );
}
