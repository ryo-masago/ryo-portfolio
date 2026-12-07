import {Link} from "react-router-dom";
import "./Home.css";
import homeImage from "../assets/images/home-image.png";

function Home() {
  return (
    <div className = "home">
      <div className = "home-hero">
        <div className = "home-hero-content">
          <div className = "page-heading">
            <h1>Hi, I'm <span className = "home-name">Ryo</span>!</h1>
            <p>
              I'm a software development student based in Tokyo, with a background in recruitment.<br></br><br></br>
              My journey into coding has been an exciting change, and I'm enjoying the process of learning
              how things work behind the scenes. Whether it's building something useful for everyday life or experimenting
              with a new technology, I love seeing an idea gradually turn into something real.<br></br><br></br>
              This website is a small collection of my experiences, projects, and everything I've been learning along the way.
            </p>
          </div>
          <div className = "home-actions">
            <Link to = "/projects" className = "primary-btn">View My Projects →</Link>
            <Link to = "/about" className = "secondary-btn">About Me</Link>
          </div>
        </div>
        <div className = "home-image">
          <img className = "home-code-editor" src = {homeImage} alt = "Code Editor"/>
        </div>
      </div>
      <div className = "home-journey">
        <div className = "home-story">
          <p className = "home-story-label">A New Chapter</p>
          <h2>From connecting people with technology to building technology for people.</h2>
          <p className = "home-story-description">
            After four years in technology recruitment, I decided to explore the other side of the industry.
            I'm now developing the technical skills to build meaningful and practical applications.
          </p>
          <div className = "career-transition">
            <div className = "transition-step">
              <span>Recruitment</span>
              <p>Where I started</p>
            </div>
            <div className = "transition-step">
              <span>Education</span>
              <p>Making the change</p>
            </div>
            <div className = "transition-step">
              <span>Development</span>
              <p>Looking ahead</p>
            </div>
          </div>
          <div className = "my-journey-button">
            <Link to = "/journey" className = "secondary-btn">Explore My Journey</Link>
          </div>
        </div>
        <div className = "currently-card">
          <h2>Currently</h2>
          <div className = "currently-item">
            <div className = "currently-content">
              <span>{"// studying"}</span>
              <h3>Software Development</h3>
              <p>Master's degree at Boston University Metropolitan College</p>
            </div>
          </div>
          <div className = "currently-item">
            <div className = "currently-content">
              <span>{"// learning"}</span>
              <h3>Frontend Web Development</h3>
              <p>Building with React and TypeScript</p>
            </div>
          </div>
          <div className = "currently-item">
            <div className = "currently-content">
              <span>{"// building"}</span>
              <h3>Web Applications</h3>
              <p>Personal projects and coursework</p>
            </div>
          </div>
          <div className = "currently-item">
            <div className = "currently-content">
              <span>{"// based in"}</span>
              <h3>Tokyo, Japan</h3>
              <p>Back in Japan after years abroad</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
