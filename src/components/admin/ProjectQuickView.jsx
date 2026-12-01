import { useEffect, useState } from "react";
import Collapse from "../UI/Collapse";
import RequestState from "../UI/RequestState";
import ProjectQuickCard from "./ProjectQuickCard";

import { useApiRequest } from "../../hooks/useApiRequest";
import { getProjectByStatus } from "../../services/adminService";
const API_BASE_URL = import.meta.env.VITE_API_URL;
const ProjectQuickView = () => {
  const options = ["Todos", "Aprovados", "Rejeitados", "Pendentes"];

  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleChangeStatus = (value) => {
    if (value === options[0]) {
      setStatus(null);
    } else if (value === options[1]) {
      setStatus("APPROVED");
    } else if (value === options[2]) {
      setStatus("REJECTED");
    } else if (value === options[3]) {
      setStatus("PENDING");
    } else {
      setStatus(value);
    }
  };

  const {
    execute: executeProjectByStatus,
    loading: projectsLoading,
    error: projectsError
  } = useApiRequest();

  useEffect(() => {
    if (!isOpen) return;

    const controller = new AbortController();

    const fetchData = async () => {
      const [projectResult] = await Promise.allSettled([
        executeProjectByStatus(() =>
          getProjectByStatus(status, controller.signal)
        )
      ]);

      if (controller.signal.aborted) return;

      if (projectResult.status === "fulfilled") {
        setProjects(projectResult.value);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [isOpen, status, executeProjectByStatus]);
  console.log(projects);
  return (
    <Collapse
      title="Projetos"
      description="Consulte os projetos da plataforma"
      selectOptions={options}
      setOption={handleChangeStatus}
      onToggle={setIsOpen}
    >
      <div className="w-full grid grid-cols-2 items-stretch gap-20 py-4 px-10">
        <RequestState
          loading={projectsLoading}
          error={projectsError}
          empty={projects.length === 0 && "Nenhum projeto encontrado"}
        >
          {projects.map((project) => (
            <ProjectQuickCard
              key={project.id}
              image={
                project.images.length
                  ? `${API_BASE_URL}/images/${project.images[0]?.imageURL}`
                  : null
              }
              {...project}
            />
          ))}
        </RequestState>
      </div>
    </Collapse>
  );
};

export default ProjectQuickView;
