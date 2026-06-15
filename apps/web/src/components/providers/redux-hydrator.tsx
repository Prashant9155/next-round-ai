"use client";

import { useEffect } from "react";

import { useAppDispatch } from "@/stores/hooks";

import { setFeedback } from "@/stores/features/feedback/feedback-slice";
import { setHydrated } from "@/stores/features/app/app-slice";

const ReduxHydrator = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const feedback =
      localStorage.getItem("feedback");

    const history =
      localStorage.getItem("history");

    if (feedback) {
      dispatch(
        setFeedback(
          JSON.parse(feedback),
        ),
      );
    }

    if (history) {
      dispatch({
        type: "history/hydrate",
        payload: JSON.parse(history),
      });
    }

    dispatch(setHydrated(true));
  }, [dispatch]);

  return null;
};

export default ReduxHydrator;