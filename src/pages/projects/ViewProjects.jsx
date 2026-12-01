import { Search } from "lucide-react";
import GridContainer from "../../components/GridContainer";
import ProjectCard from "../../components/projects/ProjectCard";
import Card from "../../components/UI/Card";
import Input from "../../components/UI/Input";
import RequestState from "../../components/UI/RequestState";
import { useEffect, useState } from "react";
import { useApiRequest } from "../../hooks/useApiRequest";
import projectService from "../../services/projectService";

const { getProjects } = projectService;
const API_BASE_URL = import.meta.env.VITE_API_URL;
const categories = [
  { value: "CIENCIAS_AGRARIAS", label: "Ciências Agrárias" },
  { value: "ENGENHARIA", label: "Engenharia" },
  { value: "CIENCIAS_HUMANAS", label: "Ciências Humanas" },
  {
    value: "CIENCIAS_EXATAS_E_DA_TERRA",
    label: "Ciências Exatas e da Terra"
  },
  { value: "CIENCIAS_BIOLOGICAS", label: "Ciências Biológicas" },
  {
    value: "CIENCIAS_SOCIAIS_E_APLICADAS",
    label: "Ciências Sociais e Aplicadas"
  },
  { value: "CIENCIAS_DA_SAUDE", label: "Ciências da Saúde" }
];

const ViewProjects = () => {
  const [projects, setProjects] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const { execute: executeProjects, loading, error } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchProjects = async () => {
      try {
        const result = await executeProjects(() =>
          getProjects(
            selectedCategory ? { category: selectedCategory } : {},
            controller.signal
          )
        );

        if (!controller.signal.aborted) {
          setProjects(result);
        }
      } catch {}
    };

    fetchProjects();

    return () => controller.abort();
  }, [selectedCategory, executeProjects]);

  const filteredProjects = projects.filter((project) =>
    project.projectName?.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  return (
    <main className="flex flex-col gap-6">
      <div className="flex gap-4 flex-col">
        <span className="text-sm text-muted block">Início / Projetos</span>

        <span className="text-secondary uppercase text-sm">Explorar</span>

        <h1 className="text-2xl font-bold">Mostra de Projetos</h1>
      </div>

      <Card width="w-full">
        <div className="flex flex-col gap-4">
          <div className="relative w-full max-w-2xl">
            <Search size={18} className="absolute right-3 top-9 text-muted" />

            <Input
              label="Pesquisar"
              placeholder="Pesquisar pelo nome do projeto"
              value={searchTerm}
              handleChange={(event) => setSearchTerm(event.target.value)}
            />
          </div>

          <p className="text-sm font-bold">Categorias</p>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("")}
              className={`border-2 p-2 w-max text-sm rounded-sm cursor-pointer ${
                selectedCategory === ""
                  ? "text-secondary border-secondary"
                  : "text-muted-foreground"
              }`}
            >
              Todas as categorias
            </button>

            {categories.map((category) => (
              <button
                key={category.value}
                type="button"
                onClick={() => setSelectedCategory(category.value)}
                className={`border-2 p-2 w-max text-sm rounded-sm cursor-pointer ${
                  selectedCategory === category.value
                    ? "text-secondary border-secondary"
                    : "text-muted-foreground"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </Card>

      <section>
        <h2 className="text-xl font-bold mb-4">
          Projetos cadastrados ({filteredProjects.length})
        </h2>

        <RequestState
          loading={loading}
          error={error}
          empty={filteredProjects.length === 0 && "Nenhum projeto encontrado."}
        >
          <GridContainer>
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                projectId={project.id}
                title={project.projectName}
                category={project.category}
                eventName={project.eventName}
                summary={project.summary}
                status={project.status || "APPROVED"}
                imageUrl={
                  project?.images?.length &&
                  `${API_BASE_URL}/images/${project.images[0].imageURL}`
                }
              />
            ))}
          </GridContainer>
        </RequestState>
      </section>
    </main>
  );
};

export default ViewProjects;
