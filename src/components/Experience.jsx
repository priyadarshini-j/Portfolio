import { internships } from "../data";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="section-wrap">
        <h2 className="section-title reveal">Internships</h2>
        <ol className="timeline">
          {internships.map((x, i) => (
            <li className="timeline-item reveal" style={{ animationDelay: `${i * 140}ms` }} key={x.company}>
              <span className="timeline-dot" />
              <div className="timeline-card">
                <span className="timeline-period">{x.period}</span>
                <h3>{x.role}</h3>
                <h4>{x.company}</h4>
                <p>{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default Experience;
