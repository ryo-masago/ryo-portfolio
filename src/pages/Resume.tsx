import "./Resume.css";
import englishResume from "../assets/resumes/english-resume-preview.png";
import japaneseResume from "../assets/resumes/japanese-resume-preview.png";

function Resume() {
  return (
    <div className = "resume">
      <div className = "page-heading">
        <h1>Resume</h1>
        <p>View and download my resume in English or Japanese.</p>
      </div>
      <div className = "resume-grid">
        <div className = "resume-card">
          <h2>English Resume</h2>
          <img className = "resume-image" src = {englishResume} alt = "Preview of English resume"/>
          <div className = "resume-actions">
            <a href = {`${process.env.PUBLIC_URL}/resumes/ryo-masago-english-resume.pdf`} className = "secondary-btn">View Resume</a>
            <a href = {`${process.env.PUBLIC_URL}/resumes/ryo-masago-english-resume.pdf`} className = "primary-btn" download>Download PDF</a>
          </div>
        </div>
        <div className = "resume-card">
          <h2>履歴書</h2>
          <img className = "resume-image" src = {japaneseResume} alt = "Preview of Japanese Resume"/>
          <div className = "resume-actions">
            <a href = {`${process.env.PUBLIC_URL}/resumes/ryo-masago-japanese-resume.pdf`} className = "secondary-btn">View Resume</a>
            <a href = {`${process.env.PUBLIC_URL}/resumes/ryo-masago-japanese-resume.pdf`} className = "primary-btn" download>Download PDF</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
