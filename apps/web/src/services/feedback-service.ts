export type FeedbackResult = {
  technicalScore: number;
  communicationScore: number;
  readinessScore: number;
  strengths: string[];
  improvements: string[];
};

export const generateFeedback = async (
  answers: string[],
): Promise<FeedbackResult> => {
  const totalWords = answers
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  let technicalScore = 60;
  let communicationScore = 60;
  let readinessScore = 60;

  if (totalWords >= 50) {
    technicalScore += 10;
    communicationScore += 10;
    readinessScore += 10;
  }

  if (totalWords >= 100) {
    technicalScore += 10;
    communicationScore += 8;
    readinessScore += 10;
  }

  if (totalWords >= 150) {
    technicalScore += 8;
    communicationScore += 8;
    readinessScore += 10;
  }

  const strengths: string[] = [];
  const improvements: string[] = [];

  if (totalWords > 100) {
    strengths.push(
      "Provided detailed answers",
      "Good response consistency",
      "Demonstrated technical knowledge",
    );
  } else {
    strengths.push(
      "Attempted all interview questions",
      "Maintained answer flow",
    );
  }

  if (totalWords < 100) {
    improvements.push(
      "Provide more detailed explanations",
      "Include real-world examples",
      "Add implementation details",
    );
  } else {
    improvements.push(
      "Improve communication clarity",
      "Use more structured examples",
      "Expand architecture discussions",
    );
  }

  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        technicalScore,
        communicationScore,
        readinessScore,
        strengths,
        improvements,
      });
    }, 1500);
  });
};