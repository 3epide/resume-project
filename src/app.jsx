import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./component/header.jsx";
import About from "./pages/about.jsx";
import Navbar from "./component/navbar.jsx";
import Contact from "./pages/contact.jsx";
import Home from "./pages/home.jsx";
import Projects from "./pages/projects.jsx";
import Skills from "./pages/skills.jsx";
import "./index.css"; 


function App() {
  return (
    <>
      <Navbar />

      <section id="home">
        <Home />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="skills">
        <Skills/>
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
}


export default App;
