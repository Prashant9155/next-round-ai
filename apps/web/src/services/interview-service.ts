export const fetchInterviewQuestions = async () => {
  return new Promise<string[]>((resolve) => {
    setTimeout(() => {
      resolve([
        "Explain React reconciliation.",

        "Difference between useMemo and useCallback.",

        "What are Server Components in Next.js?",

        "How does Redux Toolkit work?",

        "Explain hydration in React.",
      ]);
    }, 1000);
  });
};
