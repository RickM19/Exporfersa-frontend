import { Tag } from "lucide-react";
import { useEffect, useState } from "react";

import ProjectCard from "../../components/projects/ProjectCard";
import AdminLayout from "../../components/admin/AdmimLayout";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/UI/select";
import RequestState from "../../components/UI/RequestState";

import { useApiRequest } from "../../hooks/useApiRequest";
import { getProjectByStatus } from "../../services/adminService";


const ProjectOverview = () => {

  const options = ["Todos", "Aprovados", "Rejeitados", "Pendentes"];

  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState(null);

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
  }

  const {
    execute: executeProject,
    loading: projectsLoading,
    error: projectsError
  } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      const [projectResult] = await Promise.allSettled(
        [executeProject(() => getProjectByStatus(status, controller.signal))]
      );

      if (controller.signal.aborted) return;

      if (projectResult.status === "fulfilled") {
        setProjects(projectResult.value);
      }
    }

    fetchData();

    return () => controller.abort();

  }, [status, executeProject]);

  return(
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
              {options.map((option) => (<SelectItem key={option} value={option}>{option}</SelectItem>))}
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
                manage={true} 
              />
            ))}
          </RequestState>
        </div>
      </div>
    </AdminLayout>
  );
}

export default ProjectOverview;
