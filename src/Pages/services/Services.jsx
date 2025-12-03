import Nav from "../../conponent/nav/Nav";

const Services = (props) => {
  console.log(props);
  return (
    <div class="services-container">
      <Nav />
      <h2>
        {props.profile.map((student) => {
          return <div key = {student.id}> <h1>My name is {student.first_name} {student.last_name} and i am a {student.occupation}</h1></div>;
        })}
      </h2>
    </div>
  );
};

export default Services;