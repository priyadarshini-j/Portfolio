import { skillGroups } from "../data";
import "./Skills.css";

const skillLogos = {
  HTML: "https://cdn.simpleicons.org/html5/E34F26",
  CSS: "https://cdn.simpleicons.org/css/663399",
  JavaScript: "https://cdn.simpleicons.org/javascript/F7DF1E",
  TypeScript: "https://cdn.simpleicons.org/typescript/3178C6",
  "React JS": "https://cdn.simpleicons.org/react/61DAFB",
  Bootstrap: "https://cdn.simpleicons.org/bootstrap/7952B3",
  "Material UI": "https://cdn.simpleicons.org/mui/007FFF",
  "Node.js": "https://cdn.simpleicons.org/nodedotjs/339933",
  "Express.js": "https://cdn.simpleicons.org/express/FFFFFF",
  Java: "https://cdn.simpleicons.org/openjdk/FFFFFF",
  MySQL: "https://cdn.simpleicons.org/mysql/4479A1",
  RDBMS: "https://cdn.simpleicons.org/mysql/4479A1",
  GitHub: "https://cdn.simpleicons.org/github/FFFFFF",
  Postman: "https://cdn.simpleicons.org/postman/FF6C37",
  Git: "https://cdn.simpleicons.org/git/F05032",
  "Visual Studio Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  "MySQL Workbench": "https://cdn.simpleicons.org/mysql/4479A1",
};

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
                  <span className="skill-tag" key={s}>
                    <img src={skillLogos[s]} alt="" loading="lazy" />
                    {s}
                  </span>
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
