import property_1 from "../../assets/property-1.jpg";
import property_2 from "../../assets/property-2.jpg";
import property_3 from "../../assets/property-3.jpg";
import "./properties.css";

import { FaBed } from "react-icons/fa";
import { FaBath } from "react-icons/fa6";
import { FaRuler } from "react-icons/fa";

export default function Properties() {
  return (
    <div className="Properties">
      <div className="container">
        <h3>Properties</h3>
        <h1>Featured Listings</h1>
        <div className="all-cards">
          <div className="card">
            <div className="card-image">
              <img src={property_1} alt="" />
            </div>
            <div className="card-text">
              <div className="price">
                <span>$34,900</span>/ Month
              </div>
              <h2>New Apartment Nice View</h2>
              <p>
                Beautiful Huge 1 Family House In Heart Of Westbury. Newly
                Renovated With New Wood
              </p>
              <ul>
                <li>
                  <span>
                    3<FaBed />
                  </span>
                  <span>Bedrooms</span>
                </li>
                <li>
                  <span>
                    2<FaBath />
                  </span>
                  <span>Bathrooms</span>
                </li>
                <li>
                  <span>
                    2<FaRuler />
                  </span>
                  <span>Square Ft</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="card">
            <div className="card-image">
              <img src={property_2} alt="" />
            </div>
            <div className="card-text">
              <div className="price">
                <span>$34,900</span>/ Month
              </div>
              <h2>New Apartment Nice View</h2>
              <p>
                Beautiful Huge 1 Family House In Heart Of Westbury. Newly
                Renovated With New Wood
              </p>
              <ul>
                <li>
                  <span>
                    3<FaBed />
                  </span>
                  <span>Bedrooms</span>
                </li>
                <li>
                  <span>
                    2<FaBath />
                  </span>
                  <span>Bathrooms</span>
                </li>
                <li>
                  <span>
                    2<FaRuler />
                  </span>
                  <span>Square Ft</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="card">
            <div className="card-image">
              <img src={property_3} alt="" />
            </div>
            <div className="card-text">
              <div className="price">
                <span>$34,900</span>/ Month
              </div>
              <h2>New Apartment Nice View</h2>
              <p>
                Beautiful Huge 1 Family House In Heart Of Westbury. Newly
                Renovated With New Wood
              </p>
              <ul>
                <li>
                  <span>
                    3<FaBed />
                  </span>
                  <span>Bedrooms</span>
                </li>
                <li>
                  <span>
                    2<FaBath />
                  </span>
                  <span>Bathrooms</span>
                </li>
                <li>
                  <span>
                    2<FaRuler />
                  </span>
                  <span>Square Ft</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
