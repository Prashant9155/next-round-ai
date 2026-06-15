export const analyzeResume = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        atsScore: 89,

        keywordMatch: 84,

        suggestions: [
          "Improve measurable achievements",

          "Add more architecture experience",

          "Improve ATS keyword optimization",
        ],
      });
    }, 1500);
  });
};
