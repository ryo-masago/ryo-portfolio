import "./Skills.css";
import SkillCard from "../components/SkillCard";
import {Skill} from "../types/Skill";
import skillData from "../data/skills.json";
import {useState} from "react";

function Skills() {
  const skills: Skill[] = skillData;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["Programming Languages", "Frontend Development", "Backend & Database", "Developer Tools"]
  const filteredCategories = categories.filter((category) => {
    if (selectedCategory === "All") {
      return true;
    }
    return category === selectedCategory;
  });

  return (
    <div className = "skills">
      <div className = "page-heading">
        <h1>Skills</h1>
        <p>Technologies and tools I've worked with throughout my software development journey.</p>
      </div>
      <div className = "skill-filters">
        <button
          type = "button"
          className = {selectedCategory === "All" ? "active" : ""}
          onClick = {() => setSelectedCategory("All")}
        >
          All
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Programming Languages" ? "active" : ""}
          onClick = {() => setSelectedCategory("Programming Languages")}
        >
          Programming Languages
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Frontend Development" ? "active" : ""}
          onClick = {() => setSelectedCategory("Frontend Development")}
        >
          Frontend Development
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Backend & Database" ? "active" : ""}
          onClick = {() => setSelectedCategory("Backend & Database")}
        >
          Backend & Database
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Developer Tools" ? "active" : ""}
          onClick = {() => setSelectedCategory("Developer Tools")}
        >
          Developer Tools
        </button>
      </div>
      {filteredCategories.map((category) => {
        const categorySkills = skills.filter((skill) => {
          return skill.category === category;
        });
        return (
          <div className = "skill-section">
            <h2>{category}</h2>
            <div className = "skills-grid">
              {categorySkills.map((skill) => (
                <SkillCard skill = {skill}/>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Skills;
