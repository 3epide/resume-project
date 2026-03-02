
import React from "react";
import project1 from "../images/project1.png";
import project2 from "../images/project2.png";
import project3 from "../images/project3.png";

function Projects() {
  const projects = [
    {
      image: project1,
      description: "طراحی یک فرم با  html , css ,js",
      tech: "html, CSS",
      status: "Local Project",
    },
    {
      title: " سایت فروشگاهی",
      image: project2,
      description: "پیاده‌سازی فروشگاه  با HTML، CSS ,bootsrap ",
      tech: "HTML, CSS , bootstrap, transition",
      status: "Local Project",
    },
    {
      title:"transition " ,
      image: project3,
      description: "لندینگ پیج واکنش‌گرا و ساده",
      tech: "transition , translate",
      status: "Local Project",
    },
  ];

  return (
    <div className="container page mt-5">
      <h2 className="text-center mb-4">پروژه‌های من</h2>

      <div className="row">
        {projects.map((project, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card h-100 shadow project-card">
              <img
                src={project.image}
                className="card-img-top project-img"
                alt={project.title}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{project.title}</h5>
                <p className="card-text">{project.description}</p>
                <span className="badge bg-secondary mb-2">{project.status}</span>
                <div className="text-muted small mt-2">{project.tech}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;