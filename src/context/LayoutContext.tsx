import { createContext, useState } from "react";

export const LayoutContext = createContext({
  title: "Beefo",
  setTitle: (value: string) => {},
});

export const LayoutProvider = ({ children }: { children: React.ReactNode }) => {
  const [title, setTitle] = useState("Beefo");

  return (
    <LayoutContext.Provider value={{ title, setTitle }}>
      {children}
    </LayoutContext.Provider>
  );
};