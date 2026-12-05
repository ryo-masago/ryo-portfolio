import "./About.css";
import {Link} from "react-router-dom";
import aboutImage from "../assets/images/about-image.png";
import worldMap from "../assets/images/about-world-map.png";
import footballImage from "../assets/images/ryo-football.jpg";
import {useState} from "react";
import {Country} from "../types/Country";
import countryData from "../data/countries.json";

function About() {
  const countries: Country[] = countryData;
  const [selectedCountry, setSelectedCountry] = useState("Japan");
  const activeCountry = countries.find(country => country.name === selectedCountry);

  return (
    <div className = "about">
      <div className = "page-heading">
        <h1>About Me</h1>
        <p>Get to know me and my background.</p>
      </div>
      <div className = "about-intro">
        <div className = "about-content">
          <h2>My Story So Far...</h2>
          <p>
            Before getting into software development, I spent four years working in recruitment across
            Japan and Singapore. Working with tech companies gave me a glimpse into how different products
            and businesses operate, and I gradually became more interested in the technical side of the industry.
          </p>
          <p>
            I decided to experience that side for myself. I completed a web development bootcamp in Tokyo while
            continuing to pursue a master's degree in Software Development at Boston University Metropolitan College.
            I'm now learning an entirely different skill set and putting what I learn into practice through my coursework and my own projects.
          </p>
          <Link to = "/journey" className = "primary-btn">Explore My Journey</Link>
        </div>
        <div className = "about-image-container">
          <img className = "about-image" src = {aboutImage} alt = "Ryo Profile"/>
        </div>
      </div>
      <div className = "about-background">
        <h2>My Background</h2>
        <div className = "world-map-container">
          <img className = "world-map" src = {worldMap} alt = "World Map"/>
        </div>
        <div className = "country-buttons">
          {countries.map(country => (
            <button
              className = {selectedCountry === country.name ? "country-btn active" : "country-btn"}
              onClick = {() => setSelectedCountry(country.name)}
            >
              <span>{country.flag}</span>
              {country.name}
            </button>
          ))}
        </div>
        {activeCountry && (
          <div className = "country-details">
            <span>{activeCountry.label}</span>
            <h3>{activeCountry.title}</h3>
            <p>{activeCountry.description}</p>
          </div>
        )}
      </div>
      <div className = "about-hobby">
        <h2>Beyond the Code</h2>
        <p className = "hobby-subheading">A glimpse into who I am outside of software development.</p>
        <div className = "hobby-container">
          <div className = "hobby-section">
            <img className = "hobby-image" src = {footballImage} alt = "Ryo Playing Football"/>
          </div>
          <div className = "hobby-content">
            <h3>Football</h3>
            <p>
              Outside of writing code, you'll almost always find me on a football pitch or watching a match.
              I've played and followed the sport for as long as I can remember.
            </p>
            <p>
              Growing up and living in different countries has given me the opportunity to experience different
              football cultures and play alongside people from various backgrounds.
            </p>
            <p>
              I enjoy both the competitive and social aspects of the sport, and it's my favorite way to stay
              active and spend time with friends.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
