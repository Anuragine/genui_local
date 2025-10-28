import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type GenIntent =
  | "billing"
  | "move_in"
  | "sustainability"
  | "support"
  | "none";

interface GenUIState {
  intent: GenIntent;
  recentTopics: string[];
  setIntent: (intent: GenIntent) => void;
  addTopic: (topic: string) => void;
}

const GenUIContext = createContext<GenUIState | null>(null);

export function GenUIProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<GenIntent>("none");
  const [recentTopics, setRecentTopics] = useState<string[]>([]);

  const addTopic = (topic: string) => {
    setRecentTopics((prev) => {
      const next = [topic, ...prev.filter((t) => t !== topic)];
      return next.slice(0, 8);
    });
  };

  const value = useMemo(
    () => ({ intent, recentTopics, setIntent, addTopic }),
    [intent, recentTopics],
  );

  return <GenUIContext.Provider value={value}>{children}</GenUIContext.Provider>;
}

export function useGenUI() {
  const ctx = useContext(GenUIContext);
  if (!ctx) throw new Error("useGenUI must be used within GenUIProvider");
  return ctx;
}
