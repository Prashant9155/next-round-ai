import {
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import { InterviewSession } from "@/types/interview-session";

type HistoryState = {
  sessions: InterviewSession[];
};

const initialState: HistoryState = {
  sessions: [],
};

const historySlice = createSlice({
  name: "history",

  initialState,

  reducers: {
    addSession: (
      state,
      action: PayloadAction<InterviewSession>,
    ) => {
      state.sessions.unshift(
        action.payload,
      );
    },

    hydrate: (
      state,
      action: PayloadAction<HistoryState>,
    ) => {
      state.sessions =
        action.payload.sessions;
    },
  },
});

export const {
  addSession,
  hydrate,
} = historySlice.actions;

export default historySlice.reducer;