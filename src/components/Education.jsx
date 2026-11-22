import { education, certifications } from "../data";
import "./Experience.css";

function Education() {
  return (
    <section className="education" id="education">
      <div className="section-wrap">
        <h2 className="section-title reveal">Education</h2>
        <div className="edu-list">
          {education.map((e, i) => (
            <div className="edu-card reveal" style={{ animationDelay: `${i * 120}ms` }} key={e.school}>
              <div>
                <h3>{e.school}</h3>
                <p>{e.detail}</p>
              </div>
              <div className="edu-meta">
                <strong>{e.years}</strong>
                <span>{e.place}</span>
              </div>
            </div>
          ))}
        </div>

        <h2 className="section-title cert-title reveal">Certifications</h2>
        <div className="cert-grid">
          {certifications.map((c, i) => (
            <div className="cert-card reveal" style={{ animationDelay: `${(i % 2) * 120}ms` }} key={c}>
              <span className="cert-badge">✓</span>
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
