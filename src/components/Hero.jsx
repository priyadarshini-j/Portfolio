import { useEffect, useState } from "react";
import { profile, roles } from "../data";
import "./Hero.css";

// types and deletes each word in turn
function useTyped(words) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, j = 0, deleting = false, timer;
    const tick = () => {
      const word = words[i];
      j += deleting ? -1 : 1;
      setText(word.slice(0, j));
      let delay = deleting ? 40 : 85;
      if (!deleting && j === word.length) { deleting = true; delay = 1600; }
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % words.length; delay = 350; }
      timer = setTimeout(tick, delay);
    };
    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
}

function Hero() {
  const typed = useTyped(roles);

  return (
    <section className="hero" id="top">
      <span className="orb orb-a" />
      <span className="orb orb-b" />
      <span className="orb orb-c" />

      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-hi">
            <span className="availability-dot" /> Hello, I’m
          </p>
          <h1>
            Priyadharshini <span className="grad">J</span>
          </h1>
          <p className="hero-role">
            {typed}
            <i className="caret" />
          </p>
          <p className="hero-lead">
              I design and build web apps with login, role-based access, shopping
                    carts and database features. I work with React and I have completed two internships in full stack and web development.
                        Ready to start my career as a developer.
</p>

          <div className="hero-btns">
            <a className="btn btn-primary" href={profile.resume} download="Priyadharshini_J_Resume.pdf">
              Download Resume
            </a>
            <a className="btn btn-ghost" href="#projects">View Projects</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>

        <div className="hero-photo">
          <div className="photo-stage">
            <span className="photo-glow" />
            <span className="photo-ring" />
            <div className="photo-frame">
              <img src="/profile.jpg" alt="Portrait of Priyadharshini J" />
            </div>
            <span className="chip chip-1">⚛ React.js</span>
            <span className="chip chip-2">🟢 Node.js</span>
            <span className="chip chip-3">🗄 MySQL</span>
            <span className="chip chip-4">⚡ JavaScript</span>
          </div>
        </div>
      </div>

    </section>
  );
}

export default Hero;
