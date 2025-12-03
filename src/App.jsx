import About from "./Pages/about/About";
import Contact from "./Pages/contact/Contact";
import Home from "./Pages/home/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Services from "./Pages/services/Services";
import Blog from "./Pages/blog/Blog";

const profile = [
  {id:1, first_name: "Kadiri", last_name: "Jimoh", Occupation: "Software engineer"},
  {id:2, first_name: "Oluwatosin", last_name: "Ogunsola", Occupation: "Frontend engineer"},
  {id:3, first_name: "Aziz", last_name: "Oladunjoye", Occupation: "Backend engineer"}
];

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About last_name="Naafiu" age="22" />} />
          <Route path="/contact" element={<Contact gender="male" />} />
          <Route path="/services" element={<Services profile={profile} />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
