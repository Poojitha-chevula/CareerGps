import { useState } from 'react';
import Card from '../common/Card';
import ProgressBar from '../common/ProgressBar';
import SkillTag from '../common/SkillTag';
import LoadingSpinner from '../common/LoadingSpinner';
import { matchJobDescription } from '../../services/analysisService';

export default function JDMatcher({ targetRole }) {
  const [jobDescription, setJobDescription] = useState('');
  const [matchResult, setMatchResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleMatch = async () => {
    if (!jobDescription.trim()) return;
    setLoading(true);
    try {
      const result = await matchJobDescription(jobDescription, targetRole);
      setMatchResult(result);
    } finally {
      setLoading(false);
    }
  };

  const matchColor =
    matchResult?.matchScore >= 70 ? 'success' : matchResult?.matchScore >= 40 ? 'warning' : 'danger';

  return (
    <div className="jd-matcher">
      <h2 className="section-title">📝 Resume vs Job Description</h2>
      <Card title="Paste Job Description" subtitle="Compare your profile against a real job posting">
        <textarea
          className="jd-textarea"
          rows={6}
          placeholder="Paste the full job description here..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={handleMatch}
          disabled={!jobDescription.trim() || loading}
        >
          {loading ? 'Analyzing...' : 'Analyze Match'}
        </button>
      </Card>

      {loading && <LoadingSpinner message="Comparing resume with job description..." />}

      {matchResult && !loading && (
        <div className="jd-results">
          <Card title="Match Score" icon="🎯">
            <ProgressBar value={matchResult.matchScore} label="Overall Match" color={matchColor} />
          </Card>

          <div className="jd-results-grid">
            <Card title="Keywords Found" icon="✅">
              <div className="skill-tags">
                {matchResult.foundKeywords.map((kw) => (
                  <SkillTag key={kw} skill={kw} variant="success" />
                ))}
              </div>
            </Card>

            <Card title="Missing Keywords" icon="❌">
              <div className="skill-tags">
                {matchResult.missingKeywords.map((kw) => (
                  <SkillTag key={kw} skill={kw} variant="danger" />
                ))}
              </div>
            </Card>
          </div>

          <Card title="Improvement Suggestions" icon="💡">
            <ul className="suggestions-list">
              {matchResult.suggestions.map((suggestion, i) => (
                <li key={i}>{suggestion}</li>
              ))}
            </ul>
          </Card>
        </div>
      )}
    </div>
  );
}
