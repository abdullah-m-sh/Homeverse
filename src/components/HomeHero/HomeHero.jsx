import hero from "../../assets/hero-banner.png";

import { LiaHomeSolid } from "react-icons/lia";
import { FaHome } from "react-icons/fa";
import { TiHome } from "react-icons/ti";

import "./HomeHero.css";

export default function HomeHero() {
  return (
    <div className="Hero">
      <div className="container">
        <div className="hero-text">
          <h3>
            {" "}
            <span>
              <FaHome />
            </span>{" "}
            Real Estate Agency
          </h3>
          <h1>Find Your Dream House By Us</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore.
          </p>
          <button>Make An Enquiry</button>
        </div>
        <div className="image">
          <img src={hero} alt="" />
        </div>
      </div>
    </div>
  );
}
