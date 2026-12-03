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
  <div className="resume-actions">
    <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noreferrer">
      View Resume
    </a>
    <a
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" />
      </svg>
    </a>
  </div>
            <a className="btn btn-ghost" href="#projects">View Projects</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
          </div>

          <div className="hero-social">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.47-.28-5.06-1.24-5.06-5.5 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.02.76 2.06v3.1c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.5H4.96V9h2.97v9.5ZM6.45 7.7a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44ZM19 18.5h-2.96v-4.62c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.2-1.76 2.43v4.7H9.8V9h2.84v1.3h.04c.4-.75 1.36-1.54 2.8-1.54 3 0 3.56 1.98 3.56 4.56v5.18Z" />
              </svg>
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email" title="Email">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M3 6.3v11.4h3.2V9.1L3 6.3Z" />
                <path fill="#34A853" d="M17.8 9.1v8.6H21V6.3l-3.2 2.8Z" />
                <path fill="#EA4335" d="m3 6.3 9 6.8 9-6.8-2.4-2.1L12 9.6 5.4 4.2 3 6.3Z" />
                <path fill="#FBBC04" d="M3 6.3v3.9l3.2 2.4V9.1L3 6.3Z" />
              </svg>
            </a>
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
