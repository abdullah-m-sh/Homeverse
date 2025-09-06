import "./header.css";
import logo from "../../assets/logo.png";

import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  let [barIcon, setBarIcon] = useState(false);
  return (
    <div className="Header">
      <div className="TopBar">
        <div className="container">
          <div className="contact leftLins ">
            <div className="emails">
              <span>
                <MdEmail />
              </span>
              <a href="">homeverse@gmail.com</a>
            </div>
            <div className="location">
              <span>
                <FaLocationDot />
              </span>
              <a href="">15/A, Nest Tower, NYC</a>
            </div>
          </div>
          <div className="rightLinks">
            <div className="social">
              <a href="">
                <FaInstagram />
              </a>
              <a href="">
                <FaFacebookF />
              </a>
              <a href="">
                <FaTwitter />
              </a>
              <a href="">
                <FaPinterestP />
              </a>
            </div>
            <div className="headerBtn">
              <a href="">Add Listing</a>
            </div>
          </div>
        </div>
      </div>
      <div className="navbar">
        <div className="container">
          <div className="logo">
            <Link to="/">
              <img src={logo} alt="logo" />
            </Link>
          </div>
          <div
            onClick={() => {
              setBarIcon(!barIcon);
            }}
            className={`BarIcon ${barIcon ? "active" : ""}`}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
          <nav className={` ${barIcon ? "active" : ""}`}>
            <ul>
              <Link to="/"> 
                <li onClick={()=>{
                  setBarIcon(false)
                }}>Home</li>
              </Link>
              <Link to="/blog">
                <li onClick={()=>{
                  setBarIcon(false)
                }}>Blog</li>
              </Link>
              <Link to="/buy">
                <li onClick={()=>{
                  setBarIcon(false)
                }}>Buy</li>
              </Link>
              <Link to="/rent">
                <li onClick={()=>{
                  setBarIcon(false)
                }}>Rent</li>
              </Link>
              <Link to="/about">
                <li onClick={()=>{
                  setBarIcon(false)
                }}>About</li>
              </Link>
              <Link to="/contact">
                <li onClick={()=>{
                  setBarIcon(false)
                }}>Contact</li>
              </Link>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
