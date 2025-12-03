import Nav from "../../conponent/nav/Nav"


const Contact = (props) => {
  return (
    <div className="contact-container">
        <Nav/>
        <h1>This is contact page</h1>
        <h2>{props.gender}</h2>
    </div>
  )
}

export default Contact