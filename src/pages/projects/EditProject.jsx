import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Form from "../../components/Form";
import Field from "../../components/UI/Field";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";

import projectService from "../../services/projectService";
import { useApiRequest } from "../../hooks/useApiRequest";
import { getApiError } from "../../utils/getApiError";
import { isValidYouTubeURL } from "../../utils/validators";

const categories = [
  { label: "Ciências Agrárias", value: "CIENCIAS_AGRARIAS" },
  { label: "Engenharia", value: "ENGENHARIA" },
  { label: "Ciências Humanas", value: "CIENCIAS_HUMANAS" },
  { label: "Ciências Exatas e da Terra", value: "CIENCIAS_EXATAS_E_DA_TERRA" },
  { label: "Ciências Biológicas", value: "CIENCIAS_BIOLOGICAS" },
  {
    label: "Ciências Sociais e Aplicadas",
    value: "CIENCIAS_SOCIAIS_E_APLICADAS"
  },
  { label: "Ciências da Saúde", value: "CIENCIAS_DA_SAUDE" }
];

const EditProject = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [formData, setFormData] = useState({
    projectName: "",
    category: "",
    summary: "",
    description: "",
    videoURL: ""
  });

  const [authors, setAuthors] = useState([]);
  const [authorName, setAuthorName] = useState("");
  const [authorsChanged, setAuthorsChanged] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const { execute: executeGet, loading: loadingProject } = useApiRequest();
  const { execute: executeUpdate, loading: updating } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const loadProject = async () => {
      try {
        const data = await executeGet(() =>
          projectService.getProjectById(id, controller.signal)
        );

        if (!controller.signal.aborted) {
          setProject(data);
          setAuthors(data.authors || []);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setSubmitError(getApiError(error).detail);
        }
      }
    };

    loadProject();

    return () => controller.abort();
  }, [id, executeGet]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddAuthor = () => {
    const name = authorName.trim();

    if (
      !name ||
      authors.some((author) => author.toLowerCase() === name.toLowerCase())
    )
      return;

    setAuthors((prev) => [...prev, name]);
    setAuthorsChanged(true);
    setAuthorName("");
  };

  const handleRemoveAuthor = (name) => {
    setAuthors((prev) => prev.filter((author) => author !== name));
    setAuthorsChanged(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const projectData = Object.fromEntries(
      Object.entries(formData).filter(([, value]) => value.trim() !== "")
    );

    if (projectData.videoURL && !isValidYouTubeURL(projectData.videoURL)) {
      setSubmitError("Informe uma URL válida do YouTube.");
      return;
    }

    if (authorsChanged) {
      projectData.authors = authors
        .map((author) => author.trim())
        .filter(Boolean);

      if (projectData.authors.length === 0) {
        setSubmitError("O projeto precisa ter pelo menos um autor.");
        return;
      }
    }

    if (Object.keys(projectData).length === 0) return;

    try {
      await executeUpdate(() => projectService.updateProject(id, projectData));

      navigate("/meus-projetos");
    } catch (error) {
      setSubmitError(getApiError(error).detail);
    }
  };

  if (loadingProject) {
    return <p className="text-muted">Carregando projeto...</p>;
  }

  if (!project) {
    return (
      <p className="text-danger">{submitError || "Projeto não encontrado."}</p>
    );
  }

  return (
    <div className="flex justify-center items-center h-full w-full">
      <Form
        width="xl:w-1/2 md:w-3/4 sm:w-[100%]"
        title="Editar projeto"
        description="Altere apenas as informações que deseja atualizar"
        action="Salvar alterações"
        onSubmit={handleSubmit}
        isSubmiting={updating}
      >
        <Field name="Informações do projeto">
          <div className="flex flex-col gap-2">
            <Input
              label="Nome do autor"
              name="authorName"
              placeholder="Digite o nome completo do autor"
              type="text"
              value={authorName}
              handleChange={(e) => setAuthorName(e.target.value)}
            />

            <Button
              type="secondary"
              value="Adicionar autor"
              onClick={handleAddAuthor}
            />

            {authors.map((author, index) => (
              <div
                key={`${author}-${index}`}
                className="flex items-center justify-between p-2 border rounded-md"
              >
                <span>{author}</span>
                <Button
                  type="ghost"
                  value="Remover"
                  onClick={() => handleRemoveAuthor(author)}
                />
              </div>
            ))}
          </div>

          <Input
            label="Nome"
            name="projectName"
            placeholder={project.projectName}
            type="text"
            value={formData.projectName}
            handleChange={handleChange}
          />

          <Input
            label="Categoria"
            name="category"
            placeholder={
              categories.find((item) => item.value === project.category)
                ?.label || "Selecione uma categoria"
            }
            type="select"
            options={categories}
            value={formData.category}
            handleChange={handleChange}
          />

          <Input
            label="Resumo"
            name="summary"
            placeholder={project.summary}
            type="textarea"
            value={formData.summary}
            handleChange={handleChange}
          />

          <Input
            label="Descrição"
            name="description"
            placeholder={project.description}
            type="textarea"
            value={formData.description}
            handleChange={handleChange}
          />
        </Field>

        <Field name="Mídias">
          <Input
            label="Apresentação em vídeo"
            name="videoURL"
            placeholder={project.videoURL}
            type="url"
            value={formData.videoURL}
            handleChange={handleChange}
          />
        </Field>

        {submitError && <p className="text-danger text-sm">{submitError}</p>}
      </Form>
    </div>
  );
};

export default EditProject;
