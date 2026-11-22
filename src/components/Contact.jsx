import React from "react";
import "./Contact.css";
import { profile } from "../data";

function Contact() {
  const contacts = [
    {
      icon: "✉",
      title: "Email",
      value: "j.priyaram2005@gmail.com",
      link: "mailto:j.priyaram2005@gmail.com",
    },
    {
      icon: "☎",
      title: "Phone",
      value: "8148847753",
      link: "tel:+918148847753",
    },
    {
      icon: "in",
      title: "LinkedIn",
      value: "Connect with me",
      link: "https://www.linkedin.com/in/priyadharshinijayaraman/",
    },
    {
      icon: "⌘",
      title: "GitHub",
      value: "Explore my projects",
      link: "https://github.com/priyadarshini-j",
    },
  ];

  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="reveal">Get In Touch</h2>

        <p className="contact-subtitle">
          Have an opportunity or a project in mind?
          I'd love to connect with you.
        </p>

        <div className="contact-grid reveal">
          {contacts.map((item) => (
            <a
              href={item.link}
              className="contact-card"
              key={item.title}
              target={
                item.title === "LinkedIn" || item.title === "GitHub"
                  ? "_blank"
                  : undefined
              }
              rel={
                item.title === "LinkedIn" || item.title === "GitHub"
                  ? "noreferrer"
                  : undefined
              }
            >
              <div className="contact-icon">{item.icon}</div>

              <div className="contact-info">
                <h3>{item.title}</h3>
                <p>{item.value}</p>
              </div>

              <span className="contact-arrow">↗</span>
            </a>
          ))}
        </div>

        <div className="contact-cta">
          <span className="availability-dot"></span>
          <p>Open to Fresher Opportunities</p>
        </div>

        <div className="contact-resume reveal">
          <a href={profile.resume} download="Priyadharshini_J_Resume.pdf">
            Download Resume
          </a>
        </div>

        <footer className="contact-footer">
          <p>© 2026 Priyadharshini J. Built with React.</p>
        </footer>

      </div>
    </section>
  );
}

export default Contact;