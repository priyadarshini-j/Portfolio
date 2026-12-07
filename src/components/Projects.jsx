import { useRef } from "react";
import { projects } from "../data";
import "./Projects.css";

function Card({ p, i }) {
  const ref = useRef(null);
  // soft 3D tilt and a light that follows the cursor
  const move = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
  };
  const leave = () => {
    ref.current.style.setProperty("--rx", "0deg");
    ref.current.style.setProperty("--ry", "0deg");
  };

  return (
    <div className="project-slot reveal" style={{ animationDelay: `${i * 120}ms` }}>
      <article className="project-card" ref={ref} onMouseMove={move} onMouseLeave={leave}>
        {p.image && <img className="project-image" src={p.image} alt={`${p.title} banner`} />}
        <div className="project-top">
          <span className="project-num">0{i + 1}</span>
          <a href={p.repo} target="_blank" rel="noreferrer" className="project-link" aria-label={`${p.title} on GitHub`}>
            ↗
          </a>
        </div>
        <h3>{p.title}</h3>
        <p>{p.desc}</p>
        <div className="project-tech">
          {p.tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="project-actions">
  <a href={p.repo} target="_blank" rel="noreferrer" className="project-btn">
    View on GitHub
  </a>

  {/* only shows when the project has a "live" link */}
  {p.live && (
    <a href={p.live} target="_blank" rel="noreferrer" className="project-btn project-btn-alt">
      Live Demo ↗
    </a>
  )}
</div>
      </article>
    </div>
  );
}

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="section-wrap">
        <h2 className="section-title reveal">Projects</h2>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Card p={p} i={i} key={p.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
