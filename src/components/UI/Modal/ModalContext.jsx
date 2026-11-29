import { createContext, useContext } from "react";

export const ModalContext = createContext(null);

export function useModalContext() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error(
      "Os componentes do Modal devem ser utilizados dentro de Modal."
    );
  }

  return context;
}
