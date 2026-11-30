import "./Journey.css";
import JourneyCard from "../components/JourneyCard";
import type {Journey as JourneyType} from "../Journey";
import journeyData from "../data/journey.json";
import {useState} from "react";


function Journey() {
  const journeys: JourneyType[] = journeyData;
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const filteredJourneys = journeys.filter((journey) => {
    if (selectedCategory === "All") {
      return true;
    }

    return journey.category === selectedCategory;
  });

  return (
    <div className = "journey">
      <div className = "page-heading">
        <h1>My Journey</h1>
        <p>My journey from recruitment to software development.</p>
      </div>
      <div className = "journey-filters">
        <button
          type = "button"
          className = {selectedCategory === "All" ? "active" : ""}
          onClick = {() => setSelectedCategory("All")}
        >
          All
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Education" ? "active" : ""}
          onClick = {() => setSelectedCategory("Education")}
        >
          Education
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Career" ? "active" : ""}
          onClick = {() => setSelectedCategory("Career")}
        >
          Career
        </button>
      </div>
      <div className = "journey-timeline">
        {filteredJourneys.map((journey) => (
          <div className = "timeline-item">
            <div className = "timeline-marker"></div>
            <div className = "timeline-content">
              <p className = "timeline-period">{journey.period}</p>
              <JourneyCard journey = {journey}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Journey;
