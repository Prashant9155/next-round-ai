import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  technicalScore: 0,
  communicationScore: 0,
  readinessScore: 0,
  strengths: [],
  improvements: [],
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,

  reducers: {
    setFeedback: (state, action) => {
      state.technicalScore = action.payload.technicalScore;

      state.communicationScore = action.payload.communicationScore;

      state.readinessScore = action.payload.readinessScore;

      state.strengths = action.payload.strengths;

      state.improvements = action.payload.improvements;
    },
  },
});

export const { setFeedback } = feedbackSlice.actions;

export default feedbackSlice.reducer;
