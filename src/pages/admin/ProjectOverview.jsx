import { Tag } from "lucide-react";
import { useEffect, useState } from "react";

import ProjectCard from "../../components/projects/ProjectCard";
import AdminLayout from "../../components/admin/AdmimLayout";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "../../components/UI/select";
import RequestState from "../../components/UI/RequestState";

import { useApiRequest } from "../../hooks/useApiRequest";
import { getProjectByStatus } from "../../services/adminService";
import projectService from "../../services/projectService";

const API_BASE_URL = import.meta.env.VITE_API_URL;

const ProjectOverview = () => {
  const options = ["Todos", "Aprovados", "Rejeitados", "Pendentes"];

  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState(null);

  const {
    execute: executeProject,
    loading: projectsLoading,
    error: projectsError
  } = useApiRequest();

  const { execute: executeUpdateStatus, loading: updatingStatus } =
    useApiRequest();

  const handleChangeStatus = (value) => {
    const statusMap = {
      Todos: null,
      Aprovados: "APPROVED",
      Rejeitados: "REJECTED",
      Pendentes: "PENDING"
    };

    setStatus(statusMap[value]);
  };

  const handleUpdateStatus = async (projectId, newStatus) => {
    try {
      await executeUpdateStatus(() =>
        projectService.updateProjectStatus(projectId, newStatus)
      );

      setProjects((prevProjects) => {
        if (status === null) {
          return prevProjects.map((project) =>
            project.id === projectId
              ? { ...project, status: newStatus }
              : project
          );
        }

        return prevProjects.filter((project) => project.id !== projectId);
      });
    } catch (error) {
      console.error("Erro ao atualizar status do projeto:", error);
    }
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      try {
        const result = await executeProject(() =>
          getProjectByStatus(status, controller.signal)
        );

        if (!controller.signal.aborted) {
          setProjects(result);
        }
      } catch {}
    };

    fetchProjects();

    return () => controller.abort();
  }, [status, executeProject]);

  return (
    <AdminLayout
      breadcrumb="Gerenciar Projetos"
      title="Gerenciar Projetos"
      description="Consulte e gerencie os projetos da plataforma"
    >
      <div className="w-full h-fit overflow-auto p-4 rounded-xl bg-white flex flex-col">
        <div className="w-full p-4 flex flex-row">
          <Select
            items={options}
            onValueChange={handleChangeStatus}
            defaultValue={options[0]}
          >
            <SelectTrigger className="bg-accent-foreground text-white">
              <Tag />
              <SelectValue />
            </SelectTrigger>

            <SelectContent className="bg-white items-center">
              {options.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-full flex-1 grid grid-cols-2 gap-4">
          <RequestState
            loading={projectsLoading}
            error={projectsError}
            empty={projects.length === 0 && "Nenhum projeto cadastrado"}
          >
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                {...project}
                projectId={project.id}
                title={project.projectName}
                isAdmin={true}
                handleUpdateStatus={handleUpdateStatus}
                updating={updatingStatus}
                imageUrl={
                  project?.images?.length &&
                  `${API_BASE_URL}/images/${project.images[0].imageURL}`
                }
              />
            ))}
          </RequestState>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProjectOverview;
