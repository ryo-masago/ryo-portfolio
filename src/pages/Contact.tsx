import "./Contact.css";
import {useState} from "react";
import type {FormEvent} from "react";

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
    event.preventDefault();

    if (validateForm()) {
      alert("Message successfully sent!")
    }
  }

  return (
    <div className = "contact">
      <div className = "page-heading">
        <h1>Contact Me</h1>
        <p>Let's connect and explore opportunities to work together!</p>
      </div>
      <div className = "contact-container">
        <div className = "contact-form-card">
          <h2>Get in Touch</h2>
          <form className = "contact-form" onSubmit = {handleSubmit} noValidate>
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
                type = "text"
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
            <div className = "contact-detail">
              <h3>Email</h3>
              <a href = "mailto:ryo.masago.6@gmail.com">ryo.masago.6@gmail.com</a>
            </div>
            <div className = "contact-detail">
              <h3>LinkedIn</h3>
              <a href = "https://www.linkedin.com/in/ryo-masago/" target = "_blank">Connect with me on LinkedIn</a>
            </div>
            <div className = "contact-detail">
              <h3>GitHub</h3>
              <a href = "https://github/com/ryo-masago/">Explore my repositories</a>
            </div>
            <div className = "contact-detail">
              <h3>Location</h3>
              <p>Tokyo, Japan</p>
            </div>
            <div className = "contact-detail">
              <h3>Languages</h3>
              <p>English</p>
              <p>Japanese</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
