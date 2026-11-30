import "./Projects.css";
import ProjectCard from "../components/ProjectCard";
import type {Project} from "../Project";
import projectData from "../data/projects.json";

function Projects() {
  const projects: Project[] = projectData;

  return (
    <section className = "projects">
      <div className = "page-heading">
        <h1>My Projects</h1>
        <p>The projects I've worked on.</p>
      </div>
      <div className = "projects-grid">
        {projects.map((project) => (
          <ProjectCard project = {project}/>
        ))}
      </div>
    </section>
  );
}

export default Projects;
