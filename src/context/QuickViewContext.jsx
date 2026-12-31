import { createContext, useContext } from "react";

const QuickViewContext = createContext(null);

export function QuickViewProvider({ onOpen, children }) {
  return (
    <QuickViewContext.Provider value={onOpen}>
      {children}
    </QuickViewContext.Provider>
  );
}

export function useQuickView() {
  const openQuickView = useContext(QuickViewContext);
  if (!openQuickView) {
    throw new Error("useQuickView must be used within a QuickViewProvider");
  }
  return openQuickView;
}
