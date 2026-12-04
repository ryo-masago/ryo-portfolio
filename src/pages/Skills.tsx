import "./Skills.css";
import SkillCard from "../components/SkillCard";
import {Skill} from "../types/Skill";
import skillData from "../data/skills.json";
import {useState} from "react";

function Skills() {
  const skills: Skill[] = skillData;
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["Programming Languages", "Markup & Styling", "Frameworks & Libraries", "Databases", "Developer Tools"]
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
          className = {selectedCategory === "Markup & Styling" ? "active" : ""}
          onClick = {() => setSelectedCategory("Markup & Styling")}
        >
          Markup & Styling
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Frameworks & Libraries" ? "active" : ""}
          onClick = {() => setSelectedCategory("Frameworks & Libraries")}
        >
          Frameworks & Libraries
        </button>
        <button
          type = "button"
          className = {selectedCategory === "Databases" ? "active" : ""}
          onClick = {() => setSelectedCategory("Databases")}
        >
          Databases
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
