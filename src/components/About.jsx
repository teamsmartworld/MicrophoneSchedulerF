import React from "react";
import { useGlobalContext } from "../components/context";

const About = () => {
  const { bgColor, setBgColor } = useGlobalContext();

  return (
    <>
      <div
        style={{
          backgroundColor: "#0A1C2E",
          width: "100vw",
          height: "100%",
          overflow: "hidden",
          textAlign: "center",
          paddingBottom: "120px"
        }}
      >
        <br />
        <h1>About</h1>
        <br />
        <br />
        <p style={{textAlign: "left", paddingRight: "10%", paddingLeft: "10%"}}>
        This application was created for Teaterstickorna in Jönköping by students from Lexicon Växjö as part of an educational project. The goal of the project is to support theater productions by providing an easy-to-use and reliable microphone scheduling system tailored to the needs of theater staff and performers.

Our Purpose

Managing microphones during theater productions can be complex and time-consuming. This application was developed to simplify that process by offering a clear overview of microphone usage, improving communication between team members, and reducing the risk of scheduling errors.
        </p>
        <p style={{textAlign: "left", paddingRight: "10%", paddingLeft: "10%"}}>
        User Roles and Functionality

        The system is designed around three main user roles, each with specific responsibilities and features:

        Administrator
        Administrators have full control over the application. They can create and manage theater productions, users, and user roles, ensuring that the system is structured and up to date.

        Director
        Directors have an overview of all productions and can make necessary modifications. They can review schedules, monitor comments, and ensure that each production runs smoothly.

        Actor
        Actors can view their personal microphone schedules for each production. They can also comment on individual scenes, with comments visible to both directors and administrators. In addition, actors can view the schedules of fellow performers to better coordinate rehearsals and performances.

        Technology Behind the Application

        The application is built using modern web technologies to ensure good performance and usability:

        Frontend: Developed with React JS as a Single Page Application (SPA) for a fast and responsive user experience.

        Backend: Built with Java Spring, providing a stable and secure server environment.

        Database: Uses MySQL to store and manage production data, schedules, and user information.
        </p>
        <p style={{textAlign: "left", paddingRight: "10%", paddingLeft: "10%"}}>
        Our Vision

        This project aims to demonstrate how thoughtful digital tools can support creative work. By combining practical theater needs with modern software development, the application helps Teaterstickorna focus more on storytelling and performance—and less on technical logistics. 
        </p>
      </div>
    </>
  );
};

export default About;
