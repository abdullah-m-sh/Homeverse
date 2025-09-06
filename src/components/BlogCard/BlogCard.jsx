import { FaArrowRight, FaRegCalendarAlt, FaUser } from "react-icons/fa";
import "./BlogCard.css";
export default function BlogCard({ blog }) {
  return (
    <div className="BlogCard">
      <div className="card-image">
        <img src={blog.image} alt="" />
      </div>
      <div className="card-text">
        <div className="admin-info">
          <div className="name">
            <FaUser />
            by: {blog.user}
          </div>
        </div>
        <h1 className="design-name">{blog.name}</h1>
        <div className="row-div">
          <div className="date">
            <FaRegCalendarAlt />
            <span>{blog.dateAdd}</span>
          </div>
          <a href="" className="read-more">
            Read More <FaArrowRight />{" "}
          </a>
        </div>
      </div>
    </div>
  );
}
