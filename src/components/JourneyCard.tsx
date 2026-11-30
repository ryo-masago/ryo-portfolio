import type {Journey} from "../Journey";
import "./JourneyCard.css";

interface JourneyCardProps {
  journey: Journey;
}

function JourneyCard(props: JourneyCardProps) {
  return (
    <div className = "journey-card">
      <div className = "journey-card-header">
        <div className = "journey-card-content">
          <h4>{props.journey.title}</h4>
          <h3>{props.journey.organization}</h3>
          <p>{props.journey.location}</p>
        </div>
        <span className = "journey-category">{props.journey.category}</span>
      </div>
      <p className = "journey-description">{props.journey.description}</p>
    </div>
  );
}

export default JourneyCard;
