export const TARGET_ROLES = [
  'Data Scientist',
  'Data Analyst',
  'ML Engineer',
  'Software Engineer',
  'Data Engineer',
];

const ROLE_SKILLS = {
  'Data Scientist': {
    required: [
      'Python',
      'Statistics',
      'Machine Learning',
      'SQL',
      'Data Visualization',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Deep Learning',
      'A/B Testing',
    ],
    certifications: [
      'Google Data Analytics Certificate',
      'IBM Data Science Professional',
      'AWS Machine Learning Specialty',
    ],
    projects: [
      'Customer Churn Prediction Model',
      'Sentiment Analysis Dashboard',
      'Time Series Forecasting for Sales',
      'Recommendation Engine POC',
    ],
  },
  'Data Analyst': {
    required: [
      'SQL',
      'Excel',
      'Python',
      'Tableau',
      'Power BI',
      'Statistics',
      'Data Cleaning',
      'ETL',
      'Dashboard Design',
      'Business Intelligence',
    ],
    certifications: [
      'Google Data Analytics Certificate',
      'Microsoft Power BI Data Analyst',
      'Tableau Desktop Specialist',
    ],
    projects: [
      'Sales Performance Dashboard',
      'Marketing Campaign ROI Analysis',
      'Customer Segmentation Report',
      'KPI Tracking Automation',
    ],
  },
  'ML Engineer': {
    required: [
      'Python',
      'TensorFlow',
      'PyTorch',
      'MLOps',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'Model Deployment',
      'Feature Engineering',
      'Cloud Platforms',
    ],
    certifications: [
      'AWS Machine Learning Specialty',
      'Google Professional ML Engineer',
      'TensorFlow Developer Certificate',
    ],
    projects: [
      'End-to-End ML Pipeline on AWS',
      'Real-time Inference API',
      'Model Monitoring & Drift Detection',
      'AutoML Experiment Platform',
    ],
  },
  'Software Engineer': {
    required: [
      'JavaScript',
      'React',
      'Node.js',
      'Git',
      'REST APIs',
      'Data Structures',
      'Algorithms',
      'System Design',
      'Testing',
      'Agile',
    ],
    certifications: [
      'AWS Certified Developer',
      'Meta Front-End Developer',
      'Oracle Java SE Certification',
    ],
    projects: [
      'Full-Stack E-Commerce App',
      'Real-time Chat Application',
      'Task Management SaaS',
      'Open Source Contribution',
    ],
  },
  'Data Engineer': {
    required: [
      'Python',
      'SQL',
      'Apache Spark',
      'Airflow',
      'ETL Pipelines',
      'Data Warehousing',
      'Kafka',
      'Cloud Storage',
      'BigQuery',
      'Data Modeling',
    ],
    certifications: [
      'Google Professional Data Engineer',
      'Databricks Data Engineer Associate',
      'AWS Data Analytics Specialty',
    ],
    projects: [
      'Batch ETL Pipeline with Airflow',
      'Real-time Streaming with Kafka',
      'Data Lake Architecture on Cloud',
      'Automated Data Quality Framework',
    ],
  },
};

const COMMON_RESUME_SKILLS = [
  'Python',
  'SQL',
  'JavaScript',
  'Git',
  'Excel',
  'Statistics',
  'Machine Learning',
  'React',
  'Pandas',
  'Data Visualization',
  'REST APIs',
  'Docker',
];

const JD_KEYWORDS = [
  'python',
  'sql',
  'machine learning',
  'data analysis',
  'communication',
  'teamwork',
  'problem solving',
  'agile',
  'cloud',
  'docker',
  'kubernetes',
  'tensorflow',
  'pytorch',
  'tableau',
  'power bi',
  'statistics',
  'deep learning',
  'nlp',
  'computer vision',
  'etl',
  'spark',
  'aws',
  'azure',
  'gcp',
  'ci/cd',
  'api',
  'react',
  'node.js',
  'data modeling',
  'a/b testing',
];

function pickRandom(arr, count) {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 16807 + 0) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateResumeAnalysis(targetRole, fileName = 'resume.pdf') {
  const roleData = ROLE_SKILLS[targetRole];
  const rand = seededRandom(fileName.length + targetRole.length);

  const detectedCount = Math.floor(rand() * 4) + 5;
  const detected = pickRandom(
    [...new Set([...COMMON_RESUME_SKILLS, ...roleData.required])],
    detectedCount
  );

  const missing = roleData.required.filter((skill) => !detected.includes(skill));
  const readinessScore = Math.round(
    ((roleData.required.length - missing.length) / roleData.required.length) * 100
  );
  const skillGapPercentage = 100 - readinessScore;

  const learningOrder = [...missing].slice(0, 6);

  return {
    fileName,
    targetRole,
    skillsDetected: detected,
    missingSkills: missing,
    readinessScore,
    skillGapPercentage,
    roadmap: {
      recommendedSkills: missing.slice(0, 8),
      learningOrder,
      suggestedProjects: roleData.projects,
      suggestedCertifications: roleData.certifications,
    },
    createdAt: new Date().toISOString(),
  };
}

export function generateJDMatch(jobDescription, targetRole) {
  const jdLower = jobDescription.toLowerCase();
  const foundKeywords = JD_KEYWORDS.filter((kw) => jdLower.includes(kw));
  const missingKeywords = JD_KEYWORDS.filter((kw) => !jdLower.includes(kw));

  const matchScore = Math.min(
    95,
    Math.round((foundKeywords.length / Math.min(JD_KEYWORDS.length, 15)) * 100) +
      Math.floor(Math.random() * 10)
  );

  const suggestions = [
    missingKeywords.length > 5
      ? 'Add more technical keywords from the job description to your resume skills section.'
      : 'Your resume aligns well with key JD terms — highlight quantifiable achievements.',
    `Emphasize ${targetRole}-specific projects that demonstrate hands-on experience.`,
    'Include metrics (%, $, time saved) for each major bullet point.',
    foundKeywords.includes('python')
      ? 'Expand your Python experience with specific libraries mentioned in the JD.'
      : 'Consider adding Python proficiency if relevant to this role.',
    'Tailor your professional summary to mirror the top 3 requirements in the job posting.',
  ];

  return {
    matchScore,
    foundKeywords: foundKeywords.slice(0, 12),
    missingKeywords: missingKeywords.slice(0, 10),
    suggestions,
  };
}
