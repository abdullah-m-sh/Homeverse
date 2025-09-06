import { Helmet } from "react-helmet-async";
import About from "../components/About/About";

export default function AboutPage() {
  return (
    <div>
      <Helmet>
        <title>Homeverse - About</title>
      </Helmet>
      <About />
    </div>
  );
}
