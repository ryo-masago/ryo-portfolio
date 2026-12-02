import type {Skill} from "../types/Skill";
import "./SkillCard.css";

interface SkillCardProps {
  skill: Skill;
}

function SkillCard(props: SkillCardProps) {
  return (
    <div className = "skill-card">
      {props.skill.logo && (<img className = "skill-logo" src = {`${process.env.PUBLIC_URL}/${props.skill.logo}`} alt = ""/>)}
      <h3>{props.skill.name}</h3>
    </div>
  );
}

export default SkillCard;
