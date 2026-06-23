import { generateResumeAnalysis, generateJDMatch } from '../utils/mockData';

export function analyzeResume(targetRole, fileName) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateResumeAnalysis(targetRole, fileName));
    }, 1500);
  });
}

export function matchJobDescription(jobDescription, targetRole) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateJDMatch(jobDescription, targetRole));
    }, 1000);
  });
}
