import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const features = [
  {
    icon: '📄',
    title: 'Resume Analysis',
    description:
      'Upload your resume and get instant skill detection with AI-powered insights tailored to your target role.',
  },
  {
    icon: '🎯',
    title: 'Skill Gap Detection',
    description:
      'Identify missing skills and get a readiness score showing how prepared you are for your dream job.',
  },
  {
    icon: '🗺️',
    title: 'Career Roadmap',
    description:
      'Receive personalized learning paths, project suggestions, and certification recommendations.',
  },
  {
    icon: '📝',
    title: 'JD Matching',
    description:
      'Paste any job description and see how well your profile matches with actionable improvement tips.',
  },
  {
    icon: '📊',
    title: 'Progress Tracking',
    description:
      'Monitor your career readiness over time with stored analysis history and trend insights.',
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description:
      'Your data is protected with Firebase authentication and secure cloud storage.',
  },
];

const steps = [
  { step: '01', title: 'Sign Up', description: 'Create your free CareerGPS account in seconds.' },
  { step: '02', title: 'Upload Resume', description: 'Upload your PDF resume and select a target role.' },
  { step: '03', title: 'Get Insights', description: 'Receive skill analysis, readiness scores, and roadmaps.' },
  { step: '04', title: 'Land Your Role', description: 'Follow your personalized plan and track progress.' },
];

export default function LandingPage() {
  return (
    <div className="landing-page">
      <Navbar variant="landing" />

      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">AI-Powered Career Navigation</span>
          <h1 className="hero-title">
            Navigate Your Career with <span className="gradient-text">Confidence</span>
          </h1>
          <p className="hero-subtitle">
            CareerGPS analyzes your resume, identifies skill gaps, and generates personalized
            roadmaps to help you land your dream tech role.
          </p>
          <div className="hero-actions">
            <Link to="/signup" className="btn btn-primary btn-lg">Get Started Free</Link>
            <a href="#features" className="btn btn-outline btn-lg">Explore Features</a>
          </div>
          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-value">5+</span>
              <span className="hero-stat-label">Target Roles</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">AI</span>
              <span className="hero-stat-label">Powered Analysis</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">100%</span>
              <span className="hero-stat-label">Free to Use</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card hero-card--1">
            <span>📈 Readiness: 78%</span>
          </div>
          <div className="hero-card hero-card--2">
            <span>✅ Python, SQL, ML</span>
          </div>
          <div className="hero-card hero-card--3">
            <span>🗺️ Roadmap Ready</span>
          </div>
        </div>
      </section>

      <section id="features" className="features-section">
        <div className="section-header">
          <h2>Everything You Need to Succeed</h2>
          <p>Powerful tools designed for students and early-career professionals</p>
        </div>
        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.title} className="feature-card">
              <span className="feature-icon">{feature.icon}</span>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p>Four simple steps to career clarity</p>
        </div>
        <div className="steps-grid">
          {steps.map((item) => (
            <div key={item.step} className="step-card">
              <span className="step-number">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Map Your Career Path?</h2>
          <p>Join CareerGPS today and take the first step toward your dream role.</p>
          <Link to="/signup" className="btn btn-white btn-lg">Start Your Journey</Link>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 CareerGPS. Built for academic demonstration.</p>
      </footer>
    </div>
  );
}
