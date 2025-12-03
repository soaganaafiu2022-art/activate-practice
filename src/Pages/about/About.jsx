import "./About.css";
import Nav from "../../conponent/nav/Nav";

import { useState } from "react";
import BasicModal from "../../conponent/modal/Modal";






const obj = {
  name: "Dayo"

  
}
//React HOOK

// USESTATE

// USEEFFECT

const About = ({ last_name, age }) => {
  // USESTATE
  const [name, setName] = useState("Bola");

  return (
    <div className="about-container">
      <Nav />
      This is about page
      <h1>{name}</h1>
      <h2>
        {last_name} is {age} years
      </h2>
      <BasicModal/>
    </div>
  );
};

export default About;
