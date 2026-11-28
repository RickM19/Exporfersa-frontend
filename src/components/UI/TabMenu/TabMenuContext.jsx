import { createContext, useContext } from "react";

export const TabMenuContext = createContext(null);

export function useTabMenuContext() {
  const context = useContext(TabMenuContext);

  if (!context) {
    throw new Error(
      "Os componentes do TabMenu devem ser utilizados dentro de TabMenu."
    );
  }

  return context;
}
