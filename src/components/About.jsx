import React from "react";
import { stats } from "../data";
import "./About.css";
function About() {
  return (
    <section className="about" id="about">
      <h2 className="reveal">About Me</h2>

      <div className="about-content reveal">
        <p>
          I am a passionate Frontend Developer with a strong interest in
          creating responsive and user-friendly web applications.
        </p>

        <p>
          I have hands-on experience with React.js, JavaScript, HTML, CSS,
          MySQL and basic Node.js. I enjoy learning new technologies and
          improving my development skills through real-world projects.
        </p>

        <p>
          My goal is to grow as a professional React Developer and contribute
          to building useful and scalable web applications.
        </p>
      </div>

      <div className="about-stats">
        {stats.map((s, i) => (
          <div className="stat-card reveal" style={{ animationDelay: `${i * 100}ms` }} key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;