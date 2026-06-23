import Card from '../common/Card';

export default function CareerRoadmap({ roadmap }) {
  if (!roadmap) return null;

  return (
    <div className="roadmap-section">
      <h2 className="section-title">🗺️ Career Roadmap</h2>
      <div className="roadmap-grid">
        <Card title="Recommended Skills" icon="🎯">
          <ul className="roadmap-list">
            {roadmap.recommendedSkills.map((skill, i) => (
              <li key={skill}>
                <span className="roadmap-step">{i + 1}</span>
                {skill}
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Suggested Learning Order" icon="📚">
          <ol className="roadmap-list roadmap-list--ordered">
            {roadmap.learningOrder.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ol>
        </Card>

        <Card title="Suggested Projects" icon="🛠️">
          <ul className="roadmap-list">
            {roadmap.suggestedProjects.map((project) => (
              <li key={project}>{project}</li>
            ))}
          </ul>
        </Card>

        <Card title="Suggested Certifications" icon="🏆">
          <ul className="roadmap-list">
            {roadmap.suggestedCertifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
