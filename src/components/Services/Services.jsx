import service_1 from "../../assets/service-1.png";
import service_2 from "../../assets/service-2.png";
import service_3 from "../../assets/service-3.png";

import { FaArrowRight } from "react-icons/fa";

import "./services.css";
import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div className="Services">
      <div className="container">
        <h3>Our Services</h3>
        <h1>Our Main Focus</h1>
        <div className="all-cards">
          <div className="card">
            <div className="card-image">
              <img src={service_1} alt="" />
            </div>
            <div className="card-text">
              <h2>Buy a Home</h2>
              <p>
                over +1 million homes for sale available on the website, we can
                match you with a house you will want to call home.
              </p>
              <Link to="buy">
              <button>
                Find A Home
                <span>
                  <FaArrowRight />
                </span>
              </button>
              </Link>
            </div>
          </div>
          <div className="card">
            <div className="card-image">
              <img src={service_2} alt="" />
            </div>
            <div className="card-text">
              <h2>Rent a Home</h2>
              <p>
                over +1 million homes for rent available on the website, we can
                match you with a house you will want to call home.
              </p>
              <Link to="rent">
                <button>
                  Find A Home{" "}
                  <span>
                    <FaArrowRight />
                  </span>
                </button>
              </Link>
            </div>
          </div>
          <div className="card">
            <div className="card-image">
              <img src={service_3} alt="" />
            </div>
            <div className="card-text">
              <h2>Sell a Home</h2>
              <p>
                over +1 million homes for sale available on the website, we can
                match you with a house you will want to call home.
              </p>
              <Link to="sell">
              <button>
                Find A Home{" "}
                <span>
                  <FaArrowRight />
                </span>
              </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
