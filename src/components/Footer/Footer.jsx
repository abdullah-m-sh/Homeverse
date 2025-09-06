import {
  FaFacebookF,
  FaLinkedin,
  FaPhoneAlt,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
import "./Footer.css";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

import logo_light from "../../assets/logo-light.png";

export default function Footer() {
  return (
    <div className="Footer">
      <div className="container">
        <div className="column-1">
          <img src={logo_light} alt="" />
          <p>
            Lorem Ipsum is simply dummy text of the and typesetting industry.
            Lorem Ipsum is dummy text of the printing.
          </p>
          <ul>
            <li>
              <FaLocationDot />
              Brooklyn, New York, United States
            </li>
            <li>
              <FaPhoneAlt />
              +000-000-0000
            </li>
            <li>
              <MdEmail />
              info@homeverse.com
            </li>
          </ul>
          <div className="social">
            <span>
              <FaFacebookF />
            </span>
            <span>
              <FaTwitter />
            </span>
            <span>
              <FaLinkedin />
            </span>
            <span>
              <FaYoutube />
            </span>
          </div>
        </div>
        <div className="column-2">
          <h3>Company</h3>
          <ul>
            <li>About</li>
            <li>Blog</li>
            <li>All Products</li>
            <li>Locations Map</li>
            <li>FAQ</li>
            <li>Contact us</li>
          </ul>
        </div>
        <div className="column-3">
          <h3>Services</h3>
          <ul>
            <li>Order tracking</li>
            <li>Wish List</li>
            <li>Login</li>
            <li>My account</li>
            <li>Terms & Conditions</li>
            <li>Promotional Offers</li>
          </ul>
        </div>
        <div className="column-4">
          <h3>Customer Care</h3>
          <ul>
            <li>Login</li>
            <li>My account</li>
            <li>Wish List</li>
            <li>Order tracking</li>
            <li>FAQ</li>
            <li>Contact us</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
