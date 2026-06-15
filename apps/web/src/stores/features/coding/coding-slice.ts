import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CodingProblem = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  status: "Solved" | "In Progress" | "Pending";

  description: string;
  examples: string[];
};

type CodingSubmission = {
  problemId: string;
  submittedAt: string;
  status: "Accepted";
};

type CodingState = {
  problems: CodingProblem[];
  submissions: CodingSubmission[];
};

const initialState: CodingState = {
  problems: [
    {
      id: "1",
      title: "Two Sum",

      difficulty: "Easy",

      category: "Arrays",

      status: "Solved",

      description:
        "Given an array of integers nums and a target, return indices of two numbers such that they add up to target.",

      examples: ["Input: [2,7,11,15], target=9", "Output: [0,1]"],
    },
    {
      id: "2",
      title: "Debounce Function",
      difficulty: "Medium",
      category: "JavaScript",
      status: "In Progress",
      description: "",
      examples: [],
    },
    {
      id: "3",
      title: "LRU Cache",
      difficulty: "Hard",
      category: "System Design",
      status: "Pending",
      description: "",
      examples: [],
    },
  ],
  submissions: [],
};

const codingSlice = createSlice({
  name: "coding",
  initialState,

  reducers: {
    updateProblemStatus: (
      state,
      action: PayloadAction<{
        id: string;
        status: "Solved" | "In Progress" | "Pending";
      }>,
    ) => {
      const problem = state.problems.find(
        (item) => item.id === action.payload.id,
      );

      if (problem) {
        problem.status = action.payload.status;
      }
    },

    addSubmission: (state, action: PayloadAction<CodingSubmission>) => {
      state.submissions.unshift(action.payload);
    },
  },
});

export const { updateProblemStatus, addSubmission } = codingSlice.actions;

export default codingSlice.reducer;
