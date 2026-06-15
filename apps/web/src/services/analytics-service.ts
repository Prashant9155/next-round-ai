export const fetchAnalytics = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        readinessScore: 92,

        interviewsCompleted: 24,

        codingProblems: 128,
      });
    }, 1000);
  });
};
