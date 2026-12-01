import { createContext, useContext } from "react";

const ProjectCommentsContext = createContext(null);

function useProjectCommentsContext() {
  const context = useContext(ProjectCommentsContext);

  if (!context) {
    throw new Error(
      "ProjectComments components must be used within ProjectComments."
    );
  }

  return context;
}

export { ProjectCommentsContext, useProjectCommentsContext };
