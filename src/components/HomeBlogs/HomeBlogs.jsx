import "./Homeblogs.css";

import blog_1 from "../../assets/blog-1.png";
import blog_2 from "../../assets/blog-2.jpg";
import blog_3 from "../../assets/blog-3.jpg";

import { FaUser } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa";

export default function HomeBlogs() {
  return (
    <div className="Blogs">
      <div className="container">
        <h3>News & Blogs</h3>
        <h1>Leatest News Feeds</h1>
        <div className="all-cards">
          <div className="card">
            <div className="card-image">
              <img src={blog_1} alt="" />
            </div>
            <div className="card-text">
              <div className="admin-info">
                <div className="name">
                  <FaUser />
                  by: User Name
                </div>
              </div>
              <h1 className="design-name">
                The Most Inspiring Interior Design Of 2021
              </h1>
              <div className="row-div">
                <div className="date">
                  <FaRegCalendarAlt />
                  <span>Apr 15, 2022</span>
                </div>
                <a href="" className="read-more">
                  Read More <FaArrowRight />{" "}
                </a>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-image">
              <img src={blog_2} alt="" />
            </div>
            <div className="card-text">
              <div className="admin-info">
                <div className="name">
                  <FaUser />
                  by: User Name
                </div>
              </div>
              <h1 className="design-name">
                The Most Inspiring Interior Design Of 2023
              </h1>
              <div className="row-div">
                <div className="date">
                  <FaRegCalendarAlt />
                  <span>Apr 27, 2023</span>
                </div>
                <a href="" className="read-more">
                  Read More <FaArrowRight />{" "}
                </a>
              </div>
            </div>
          </div>
          <div className="card">
            <div className="card-image">
              <img src={blog_3} alt="" />
            </div>
            <div className="card-text">
              <div className="admin-info">
                <div className="name">
                  <FaUser />
                  by: User Name
                </div>
              </div>
              <h1 className="design-name">
                The Most Inspiring Interior Design Of 2025
              </h1>
              <div className="row-div">
                <div className="date">
                  <FaRegCalendarAlt />
                  <span>Apr 1, 2025</span>
                </div>
                <a href="" className="read-more">
                  Read More <FaArrowRight />{" "}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
