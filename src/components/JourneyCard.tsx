import type {Journey} from "../types/Journey";
import "./JourneyCard.css";

interface JourneyCardProps {
  journey: Journey;
}

function JourneyCard(props: JourneyCardProps) {
  return (
    <div className = {props.journey.current ? "journey-card-current" : "journey-card"}>
      <div className = "journey-card-header">
        {props.journey.logo && (<img className = "journey-logo" src = {`${process.env.PUBLIC_URL}/${props.journey.logo}`} alt = {`${props.journey.organization} Logo`}/>)}
        <div className = "journey-card-content">
          <h4>{props.journey.title}</h4>
          <h3>{props.journey.organization}</h3>
          <p>{props.journey.location}</p>
          {props.journey.current && (<span className = "current-status">Currently Studying</span>)}
        </div>
        <span className = {`journey-category-${props.journey.category.toLowerCase()}`}>{props.journey.category}</span>
      </div>
      <p className = "journey-description">{props.journey.description}</p>
    </div>
  );
}

export default JourneyCard;
