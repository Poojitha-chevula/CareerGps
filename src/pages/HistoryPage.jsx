import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import Card from '../components/common/Card';
import ProgressBar from '../components/common/ProgressBar';
import SkillTag from '../components/common/SkillTag';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { getUserAnalyses } from '../services/firestoreService';

export default function HistoryPage() {
  const { user } = useAuth();
  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    async function fetchHistory() {
      try {
        const data = await getUserAnalyses(user.uid);
        setAnalyses(data);
      } catch (err) {
        setError('Unable to load history. Make sure Firestore is configured correctly.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchHistory();
  }, [user.uid]);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <DashboardLayout>
      <div className="history-page">
        <div className="dashboard-header">
          <div>
            <h1>Analysis History 📜</h1>
            <p>Review your past resume analyses and track your progress</p>
          </div>
          <Link to="/dashboard" className="btn btn-primary btn-sm">New Analysis</Link>
        </div>

        {loading && <LoadingSpinner message="Loading your history..." />}

        {error && <div className="dashboard-error">{error}</div>}

        {!loading && !error && analyses.length === 0 && (
          <Card title="No analyses yet" icon="📭">
            <p>You haven&apos;t run any resume analyses yet.</p>
            <Link to="/dashboard" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Run Your First Analysis
            </Link>
          </Card>
        )}

        <div className="history-list">
          {analyses.map((item) => (
            <Card
              key={item.id}
              title={item.targetRole}
              subtitle={`${item.resumeFileName || item.fileName} • ${formatDate(item.createdAt)}`}
              className="history-card"
            >
              <div className="history-summary">
                <ProgressBar
                  value={item.readinessScore}
                  label="Readiness Score"
                  color={item.readinessScore >= 70 ? 'success' : 'warning'}
                />
                <div className="history-meta">
                  <span>{item.skillsDetected?.length || 0} skills detected</span>
                  <span>{item.missingSkills?.length || 0} missing skills</span>
                </div>
              </div>

              <button
                className="btn btn-outline btn-sm"
                onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
              >
                {expandedId === item.id ? 'Hide Details' : 'View Details'}
              </button>

              {expandedId === item.id && (
                <div className="history-details">
                  <div className="history-detail-section">
                    <h4>Skills Detected</h4>
                    <div className="skill-tags">
                      {(item.skillsDetected || []).map((s) => (
                        <SkillTag key={s} skill={s} variant="success" />
                      ))}
                    </div>
                  </div>
                  <div className="history-detail-section">
                    <h4>Missing Skills</h4>
                    <div className="skill-tags">
                      {(item.missingSkills || []).map((s) => (
                        <SkillTag key={s} skill={s} variant="danger" />
                      ))}
                    </div>
                  </div>
                  {item.roadmap && (
                    <div className="history-detail-section">
                      <h4>Top Recommended Skills</h4>
                      <div className="skill-tags">
                        {(item.roadmap.recommendedSkills || []).slice(0, 5).map((s) => (
                          <SkillTag key={s} skill={s} variant="default" />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
