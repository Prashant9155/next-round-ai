export const loadState = () => {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const serializedState =
      localStorage.getItem(
        "next-round-ai-state",
      );

    if (!serializedState) {
      return undefined;
    }

    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
};

export const saveState = (
  state: unknown,
) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const serializedState =
      JSON.stringify(state);

    localStorage.setItem(
      "next-round-ai-state",
      serializedState,
    );
  } catch {
    console.error(
      "Failed to save state",
    );
  }
};