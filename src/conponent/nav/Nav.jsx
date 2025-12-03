import react_image from "../../assets/react.svg";
import { Link } from "react-router-dom";
import "./Nav.css";

const Nav = () => {
  return (
    <div>
      <nav>
        <img src={react_image} alt="" />
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/services">Services</Link>
          <Link to="/blog">Blog</Link>
        </div>
      </nav>
    </div>
  );
};

export default Nav;
