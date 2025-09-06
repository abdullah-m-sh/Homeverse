import { FaBath, FaBed, FaRuler } from "react-icons/fa";
import "./PropertiesRentCard.css";

export default function PropertiesRentCard({ Propertie }) {
  return (
    <div className="PropertiesRentCard">
      <div className="card-image">
        <img src={Propertie.image} alt="" />
      </div>
      <div className="card-text">
        <div className="price">
          <span>{Propertie.salary}</span>/ Month
        </div>
        <h2>{Propertie.name}</h2>
        <p>{Propertie.detals}</p>
        <ul>
          <li>
            <span>
              {Propertie.bad}
              <FaBed />
            </span>
            <span>Bedrooms</span>
          </li>
          <li>
            <span>
              {Propertie.bath}
              <FaBath />
            </span>
            <span>Bathrooms</span>
          </li>
          <li>
            <span>
              {Propertie.ft}
              <FaRuler />
            </span>
            <span>Square Ft</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
