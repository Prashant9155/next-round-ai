"use client";

import { useParams } from "next/navigation";
import { useAppSelector } from "@/stores/hooks";

import HistoryDetails from "../history-details";

const HistoryDetailsPage = () => {
  const { id } = useParams();

  const session = useAppSelector(
    (state) =>
      state.history.sessions.find(
        (item) => item.id === id,
      ),
  );

  if (!session) {
    return (
      <div className="text-white">
        Session not found
      </div>
    );
  }

  return (
    <HistoryDetails session={session} />
  );
};

export default HistoryDetailsPage;