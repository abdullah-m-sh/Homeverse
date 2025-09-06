import { blogHome } from "../../assets/homesApi";
import BlogCard from "../BlogCard/BlogCard";
import "./Blogs_Items.css";
export default function Blogs_Items() {
  return (
    <div className="Blogs_Items">
      <div className="container">
        <div className="Blogs_Items-titles">
          <h3>News & Blogs</h3>
          <h1>Leatest News Feeds</h1>
        </div>
        <div className="all-cards">
          {blogHome.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      </div>
    </div>
  );
}
