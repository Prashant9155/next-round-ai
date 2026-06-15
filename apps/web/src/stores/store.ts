import { configureStore } from "@reduxjs/toolkit";

import authReducer from "./features/auth/auth-slice";
import interviewReducer from "./features/interview/interview-slice";
import feedbackReducer from "./features/feedback/feedback-slice";
import historyReducer from "./features/history/history-slice";
import appReducer from "./features/app/app-slice";
import codingReducer from "./features/coding/coding-slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    interview: interviewReducer,
    feedback: feedbackReducer,
    history: historyReducer,
    app: appReducer,
    coding: codingReducer,
  },
});

if (typeof window !== "undefined") {
  store.subscribe(() => {
    const state = store.getState();

    localStorage.setItem(
      "feedback",
      JSON.stringify(state.feedback),
    );

    localStorage.setItem(
      "history",
      JSON.stringify(state.history),
    );
  });
}

export type RootState = ReturnType<
  typeof store.getState
>;

export type AppDispatch =
  typeof store.dispatch;