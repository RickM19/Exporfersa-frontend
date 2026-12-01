import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import GridContainer from "../../components/GridContainer";
import ProjectCard from "../../components/projects/ProjectCard";
import Button from "../../components/UI/Button";
import RequestState from "../../components/UI/RequestState";

import { useApiRequest } from "../../hooks/useApiRequest";
import projectService from "../../services/projectService";
import TabMenu from "../../components/UI/TabMenu/TabMenu";

const { getMyProjects, deleteProject } = projectService;

const API_BASE_URL = import.meta.env.VITE_API_URL;

const ManageProjects = () => {
  const [projects, setProjects] = useState([]);

  const { execute: executeGetProjects, loading, error } = useApiRequest();

  const {
    execute: executeDeleteProject,
    loading: deleting,
    error: deleteError
  } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      try {
        const data = await executeGetProjects(() =>
          getMyProjects(controller.signal)
        );

        if (!controller.signal.aborted) {
          setProjects(data);
        }
      } catch {}
    };

    fetchProjects();

    return () => controller.abort();
  }, [executeGetProjects]);

  const handleDelete = async (projectId) => {
    try {
      await executeDeleteProject(() => deleteProject(projectId));

      setProjects((prev) => prev.filter((project) => project.id !== projectId));

      return true;
    } catch {
      return false;
    }
  };

  const getProjectsByStatus = (status) =>
    projects.filter((project) => project.status === status);

  const renderProjects = (status) => {
    const filteredProjects = getProjectsByStatus(status);

    if (filteredProjects.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center text-center py-12 gap-2">
          <h2 className="text-lg font-semibold">Nenhum projeto encontrado</h2>

          <p className="text-sm text-muted max-w-md">
            Não existem projetos nesta categoria no momento.
          </p>
        </div>
      );
    }

    return (
      <GridContainer>
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            projectId={project.id}
            title={project.projectName}
            category={project.category}
            eventName="Evento"
            summary={project.summary}
            status={project.status}
            manage={status === "PENDING"}
            handleDelete={handleDelete}
            deleting={deleting}
            imageUrl={
              project?.images?.length &&
              `${API_BASE_URL}/images/${project.images[0].imageURL}`
            }
          />
        ))}
      </GridContainer>
    );
  };

  return (
    <div>
      <section className="flex flex-col gap-4 mb-5">
        <span className="text-sm text-muted block">Início / Meus projetos</span>

        <span className="text-secondary text-xs uppercase">
          Área do orientador
        </span>

        <h1 className="text-2xl font-bold">Meus projetos</h1>

        <NavLink to="cadastrar">
          <Button value="Cadastrar projeto" type="primary" />
        </NavLink>
      </section>

      {deleteError && (
        <p className="text-sm text-destructive mb-4">
          Não foi possível excluir o projeto. Tente novamente.
        </p>
      )}

      <RequestState
        loading={loading}
        error={error}
        empty={
          projects.length === 0 &&
          "Seus projetos cadastrados aparecerão aqui. Comece cadastrando seu primeiro projeto!"
        }
      >
        <TabMenu defaultValue="PENDING">
          <TabMenu.List className="mb-6">
            <TabMenu.Trigger value="PENDING">
              Pendentes
              <span className="text-xs text-muted">
                {getProjectsByStatus("PENDING").length}
              </span>
            </TabMenu.Trigger>

            <TabMenu.Trigger value="APPROVED">
              Aprovados
              <span className="text-xs text-muted">
                {getProjectsByStatus("APPROVED").length}
              </span>
            </TabMenu.Trigger>

            <TabMenu.Trigger value="REJECTED">
              Rejeitados
              <span className="text-xs text-muted">
                {getProjectsByStatus("REJECTED").length}
              </span>
            </TabMenu.Trigger>
          </TabMenu.List>

          <TabMenu.Content value="PENDING">
            {renderProjects("PENDING")}
          </TabMenu.Content>

          <TabMenu.Content value="APPROVED">
            {renderProjects("APPROVED")}
          </TabMenu.Content>

          <TabMenu.Content value="REJECTED">
            {renderProjects("REJECTED")}
          </TabMenu.Content>
        </TabMenu>
      </RequestState>
    </div>
  );
};

export default ManageProjects;
