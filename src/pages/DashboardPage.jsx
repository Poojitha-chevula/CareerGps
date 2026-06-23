import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/layout/DashboardLayout';
import ResumeUpload from '../components/dashboard/ResumeUpload';
import RoleSelector from '../components/dashboard/RoleSelector';
import AnalysisResults from '../components/dashboard/AnalysisResults';
import CareerRoadmap from '../components/dashboard/CareerRoadmap';
import JDMatcher from '../components/dashboard/JDMatcher';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { analyzeResume } from '../services/analysisService';
import { uploadResume, saveAnalysis } from '../services/firestoreService';
import { TARGET_ROLES } from '../utils/mockData';

export default function DashboardPage() {
  const { user } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedRole, setSelectedRole] = useState(TARGET_ROLES[0]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setError('Please upload a resume PDF first.');
      return;
    }

    setError('');
    setLoading(true);
    setAnalysis(null);

    try {
      let resumeUrl = null;

      // Storage disabled for now
      console.log("Skipping Firebase Storage upload");

      console.log("STARTING ANALYSIS");
      const result = await analyzeResume(selectedRole, selectedFile.name);
      console.log("ANALYSIS FINISHED");

      const analysisRecord = {
        ...result,
        resumeUrl,
        resumeFileName: selectedFile.name,
      };

      try {
        await saveAnalysis(user.uid, analysisRecord);
      } catch (saveErr) {
        console.warn('Failed to save analysis to Firestore:', saveErr);
      }

      setAnalysis(analysisRecord);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="dashboard-page">
        <div className="dashboard-header">
          <div>
            <h1>Welcome, {user?.displayName || 'Explorer'} 👋</h1>
            <p>Upload your resume and discover your path to {selectedRole}</p>
          </div>
        </div>

        {error && <div className="dashboard-error">{error}</div>}

        <div className="dashboard-grid">
          <ResumeUpload
            selectedFile={selectedFile}
            onFileSelect={setSelectedFile}
          />
          <RoleSelector
            selectedRole={selectedRole}
            onRoleChange={setSelectedRole}
          />
        </div>

        <div className="analyze-action">
          <button
            className="btn btn-primary btn-lg"
            onClick={handleAnalyze}
            disabled={loading || !selectedFile}
          >
            {loading ? 'Analyzing Resume...' : 'Analyze Resume'}
          </button>
        </div>

        {loading && <LoadingSpinner message="Analyzing your resume with AI..." />}

        {analysis && !loading && (
          <>
            <AnalysisResults analysis={analysis} />
            <CareerRoadmap roadmap={analysis.roadmap} />
            <JDMatcher targetRole={selectedRole} />
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
