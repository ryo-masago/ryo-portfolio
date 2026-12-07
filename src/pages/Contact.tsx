import "./Contact.css";
import {useState} from "react";
import type {FormEvent} from "react";
import emailIcon from "../assets/icons/email-icon.png";
import linkedinIcon from "../assets/icons/linkedin-icon.png";
import githubIcon from "../assets/icons/github-icon.png";
import locationIcon from "../assets/icons/location-icon.png";
import languagesIcon from "../assets/icons/languages-icon.png";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [messageError, setMessageError] = useState("");

  function validateForm() {
    setNameError("");
    setEmailError("");
    setMessageError("");

    let isValid = true;

    if (name === "") {
      setNameError("Please enter your name.");
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setEmailError("Please enter a valid email address.");
      isValid = false;
    }

    if (message === "") {
      setMessageError("Please enter a message.");
      isValid = false;
    }
    return isValid;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (!validateForm()) {
      event.preventDefault();
    }
  }

  return (
    <div className = "contact">
      <div className = "page-heading">
        <h1>Contact Me</h1>
        <p>Feel free to get in touch or connect with me online!</p>
      </div>
      <div className = "contact-container">
        <div className = "contact-form-card">
          <h2>Get in Touch</h2>
          <form className = "contact-form" onSubmit = {handleSubmit} action = "https://formspree.io/f/xzernggz" method = "POST">
            <div className = "form-group">
              <label htmlFor = "name">Name</label>
              <input
                type = "text"
                id = "name"
                name = "name"
                placeholder = "Your name"
                value = {name}
                onChange = {(ev) => setName(ev.target.value)}
                required
              />
              <span className = "error" id = "name-error">{nameError}</span>
            </div>
            <div className = "form-group">
              <label htmlFor = "email">Email</label>
              <input
                type = "email"
                id = "email"
                name = "email"
                placeholder = "Your email address"
                value = {email}
                onChange = {(ev) => setEmail(ev.target.value)}
                required
              />
              <span className = "error" id = "email-error">{emailError}</span>
            </div>
            <div className = "form-group">
              <label htmlFor = "message">Message</label>
              <textarea
                id = "message"
                name = "message"
                placeholder = "Your message..."
                rows = {6}
                value = {message}
                onChange = {(ev) => setMessage(ev.target.value)}
                required
              />
              <span className = "error" id = "message-error">{messageError}</span>
            </div>
            <button type = "submit" className = "primary-btn">Send Message</button>
          </form>
        </div>
        <div className = "contact-sidebar">
          <div className = "contact-info-card">
            <h2>Connect with Me</h2>
            <a className = "contact-detail contact-link" href = "mailto:ryo.masago.6@gmail.com">
              <img className = "contact-icon" src = {emailIcon} alt = ""/>
              <div className = "contact-text">
                <h3>Email</h3>
                <p>ryo.masago.6@gmail.com</p>
              </div>
            </a>
            <a className = "contact-detail contact-link" href = "https://www.linkedin.com/in/ryo-masago/" target = "_blank" rel = "noopener noreferrer">
              <img className = "contact-icon" src = {linkedinIcon} alt = ""/>
              <div className = "contact-text">
                <h3>LinkedIn</h3>
                <p>Connect with me on LinkedIn</p>
              </div>
            </a>
            <a className = "contact-detail contact-link" href = "https://github.com/ryo-masago/" target = "_blank" rel = "noopener noreferrer">
              <img className = "contact-icon" src = {githubIcon} alt = ""/>
              <div className = "contact-text">
                <h3>GitHub</h3>
                <p>Explore my repositories</p>
              </div>
            </a>
            <div className = "contact-detail">
              <img className = "contact-icon" src = {locationIcon} alt=""/>
              <div className = "contact-text">
                <h3>Location</h3>
                <p>Tokyo, Japan</p>
              </div>
            </div>
            <div className = "contact-detail">
              <img className = "contact-icon" src = {languagesIcon} alt=""/>
              <div className = "contact-text">
                <h3>Languages</h3>
                <div className = "contact-languages">
                  <span className = "english">English</span>
                  <span className = "japanese">Japanese</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
