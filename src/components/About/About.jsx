import about_banner from "../../assets/about-banner-1.png";
import "./about.css";

import { TiHome } from "react-icons/ti";
import { FaTree } from "react-icons/fa";
import { GiTrophyCup } from "react-icons/gi";
import { FaShieldAlt } from "react-icons/fa";

export default function About() {
  return (
    <div className="About">
      <div className="container">
        <div className="image">
          <img src={about_banner} alt="" />
        </div>
        <div className="about-text">
          <h3>About Us</h3>
          <h1>The Leading Real Estate Rental Marketplace.</h1>
          <p>
            Over 39,000 people work for us in more than 70 countries all over
            the This breadth of global coverage, combined with specialist
            services
          </p>
          <ul>
            <li>
              {" "}
              <span className="icon">
                <TiHome />
              </span>
              <span>Smart Home Design</span>
            </li>
            <li>
              {" "}
              <span className="icon">
                <FaTree />
              </span>
              <span>Beautiful Scene Around</span>
            </li>
            <li>
              {" "}
              <span className="icon">
                <GiTrophyCup />
              </span>
              <span>Exceptional Lifestyle</span>
            </li>
            <li>
              {" "}
              <span className="icon">
                <FaShieldAlt />
              </span>
              <span>Complete 24/7 Security</span>
            </li>
          </ul>
          <p>
            "Enimad minim veniam quis nostrud exercitation llamco laboris. Lorem
            ipsum dolor sit amet"
          </p>
          <button>Make An Enquiry</button>
        </div>
      </div>
    </div>
  );
}
