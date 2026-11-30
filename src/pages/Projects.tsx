import "./Projects.css";
import ProjectCard from "../components/ProjectCard";
import type {Project} from "../Project";
import projectData from "../data/projects.json";
import {useState} from "react";

function Projects() {
  const projects: Project[] = projectData;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "All") {
      return true;
    }
    return project.category === selectedCategory;
  });

  return (
    <section className = "projects">
      <div className = "page-heading">
        <h1>My Projects</h1>
        <p>A collection of projects I've built throughout my software development journey.</p>
      </div>
      <div className = "project-filters">
        <button
          type = "button"
          className = {selectedCategory === "All" ? "active" : ""}
          onClick = {() => setSelectedCategory("All")}
        >
          All
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Personal" ? "active" : ""}
          onClick = {() => setSelectedCategory("Personal")}
        >
          Personal
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Academic" ? "active" : ""}
          onClick = {() => setSelectedCategory("Academic")}
        >
          Academic
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Bootcamp" ? "active" : ""}
          onClick = {() => setSelectedCategory("Bootcamp")}
        >
          Bootcamp
        </button>
      </div>
      <p className = "project-count">Showing {filteredProjects.length} of {projects.length} Projects</p>
      <div className = "projects-grid">
        {filteredProjects.map((project) => (
          <ProjectCard project = {project}/>
        ))}
      </div>
    </section>
  );
}

export default Projects;
