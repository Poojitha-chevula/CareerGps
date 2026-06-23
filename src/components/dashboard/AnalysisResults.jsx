import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';
import SkillTag from '../common/SkillTag';
import StatWidget from '../common/StatWidget';

export default function AnalysisResults({ analysis }) {
  if (!analysis) return null;

  const scoreColor =
    analysis.readinessScore >= 70 ? 'success' : analysis.readinessScore >= 40 ? 'warning' : 'danger';

  return (
    <div className="analysis-results">
      <div className="stats-row">
        <StatWidget
          label="Readiness Score"
          value={`${analysis.readinessScore}%`}
          icon="📈"
          color={scoreColor}
        />
        <StatWidget
          label="Skills Detected"
          value={analysis.skillsDetected.length}
          icon="✅"
          color="primary"
        />
        <StatWidget
          label="Skill Gap"
          value={`${analysis.skillGapPercentage}%`}
          icon="⚠️"
          color="warning"
        />
        <StatWidget
          label="Missing Skills"
          value={analysis.missingSkills.length}
          icon="📋"
          color="danger"
        />
      </div>

      <div className="results-grid">
        <Card title="Readiness Overview" icon="📊">
          <ProgressBar
            value={analysis.readinessScore}
            label="Career Readiness"
            color={scoreColor}
          />
          <ProgressBar
            value={analysis.skillGapPercentage}
            label="Skill Gap"
            color="warning"
          />
        </Card>

        <Card title="Skills Detected" icon="✅">
          <div className="skill-tags">
            {analysis.skillsDetected.map((skill) => (
              <SkillTag key={skill} skill={skill} variant="success" />
            ))}
          </div>
        </Card>

        <Card title="Missing Skills" icon="❌">
          <div className="skill-tags">
            {analysis.missingSkills.length > 0 ? (
              analysis.missingSkills.map((skill) => (
                <SkillTag key={skill} skill={skill} variant="danger" />
              ))
            ) : (
              <p className="empty-message">Great! No major skill gaps detected.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
