import { Helmet } from "react-helmet-async";
import BlogCard from "../components/BlogCard/BlogCard";
import BlogHero from "../components/BlogHero/BlogHero";
import Blogs_Items from "../components/BlogsAll_Items/Blogs_Items";

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Homeverse - Blog</title>
      </Helmet>
      <BlogHero />
      <Blogs_Items />
    </>
  );
}
