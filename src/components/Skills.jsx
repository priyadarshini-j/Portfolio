import { skillGroups } from "../data";
import "./Skills.css";

function Skills() {
  const strip = skillGroups.flatMap((g) => g.items);
  return (
    <section className="skills" id="skills">
      <div className="section-wrap">
        <h2 className="section-title reveal">Technical Skills</h2>

        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <div className="skill-card reveal" style={{ animationDelay: `${i * 120}ms` }} key={g.title}>
              <div className="skill-icon">{g.icon}</div>
              <h3>{g.title}</h3>
              <div className="skill-tags">
                {g.items.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="skill-marquee" aria-hidden="true">
        <div className="skill-track">
          {[...strip, ...strip, ...strip, ...strip].map((s, i) => (
            <span key={i}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
