import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type InterviewState = {
  questions: string[];
  answers: string[];
  currentQuestionIndex: number;
};

const initialState: InterviewState = {
  questions: [],
  answers: [],
  currentQuestionIndex: 0,
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,

  reducers: {
    setQuestions: (
      state,
      action: PayloadAction<string[]>,
    ) => {
      state.questions = action.payload;
    },

    saveAnswer: (
      state,
      action: PayloadAction<string>,
    ) => {
      state.answers.push(action.payload);
    },

    nextQuestion: (state) => {
      state.currentQuestionIndex += 1;
    },

    resetInterview: () => initialState,
  },
});

export const {
  setQuestions,
  saveAnswer,
  nextQuestion,
  resetInterview,
} = interviewSlice.actions;

export default interviewSlice.reducer;