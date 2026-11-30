import {Project} from "../Project";
import "./ProjectCard.css";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard(props: ProjectCardProps) {
  return (
    <div className = "project-card">
      {props.project.image && (<img className = "project-image" src = {`${process.env.PUBLIC_URL}/${props.project.image}`} alt = {props.project.imageAlt}/>)}
      <div className = "project-card-content">
        <span className = "project-category">{props.project.category}</span>
        <h3>{props.project.title}</h3>
        <p>{props.project.description}</p>
        <div className = "project-technologies">
          {props.project.technologies.map((technology) => (
            <span className = "technology-type">{technology}</span>
          ))}
        </div>
        <div className = "project-links">
          {props.project.githubUrl && (<a href = {props.project.githubUrl} target = "_blank">Source Code</a>)}
          {props.project.liveUrl && (<a href = {props.project.liveUrl} target = "_blank">Live Demo</a>)}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
