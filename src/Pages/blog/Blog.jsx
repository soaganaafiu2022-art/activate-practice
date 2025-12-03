import Accordions from "../../conponent/accordions/Accordions";
import Nav from "../../conponent/nav/Nav";
import "./Blog.css";

const Blog = () => {
  return (
    <div className="Blog-container">
      <Nav />
      <h1>This is my blog page</h1>
      <div className="parentaccordion">
        <div className="blog-accordion">
          <Accordions />
        </div>
      </div>
    </div>
  );
};

export default Blog;
