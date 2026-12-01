import { useEffect, useState } from "react";
import Form from "../../components/Form";
import Field from "../../components/UI/Field";
import Input from "../../components/UI/Input";
import { useNavigate } from "react-router-dom";
import Button from "../../components/UI/Button";
import { validateProjectForm } from "../../utils/validators";
import eventService from "../../services/eventService";
import { useApiRequest } from "../../hooks/useApiRequest";
import { getApiError } from "../../utils/getApiError";
import projectService from "../../services/projectService";

const defaultFormState = {
  projectName: "",
  eventId: "",
  category: "",
  authors: [],
  summary: "",
  description: "",
  videoURL: ""
};
const categories = [
  { label: "Ciências Agrárias", value: "CIENCIAS_AGRARIAS" },
  { label: "Engenharia", value: "ENGENHARIA" },
  { label: "Ciências Humanas", value: "CIENCIAS_HUMANAS" },
  {
    label: "Ciências Exatas e da Terra",
    value: "CIENCIAS_EXATAS_E_DA_TERRA"
  },
  {
    label: "Ciências Biológicas",
    value: "CIENCIAS_BIOLOGICAS"
  },
  {
    label: "Ciências Sociais e Aplicadas",
    value: "CIENCIAS_SOCIAIS_E_APLICADAS"
  },
  {
    label: "Ciências da Saúde",
    value: "CIENCIAS_DA_SAUDE"
  }
];

const getImageKey = (file) =>
  `${file.name}-${file.size}-${file.lastModified}-${file.type}`;

const CreateProject = () => {
  const navigate = useNavigate();
  const [uploadedImages, setUploadedImages] = useState([]);

  const [formData, setFormData] = useState(defaultFormState);

  const [events, setEvents] = useState([]);

  const [authorName, setAuthorName] = useState("");
  const [imageFiles, setImageFiles] = useState([]);

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  const [createdProjectId, setCreatedProjectId] = useState(null);

  const {
    execute: executeEvents,
    loading: eventsLoading,
    error: eventsError
  } = useApiRequest();

  const { execute: executeCreate, loading: creating } = useApiRequest();

  const { execute: executeImage, loading: uploading } = useApiRequest();

  // Busca os eventos disponíveis.
  useEffect(() => {
    const controller = new AbortController();

    const loadEvents = async () => {
      try {
        const data = await executeEvents(() =>
          eventService.getEvents({}, controller.signal)
        );

        if (!controller.signal.aborted) {
          setEvents(data);
        }
      } catch {}
    };

    loadEvents();

    return () => controller.abort();
  }, [executeEvents]);

  const eventOptions = events.map((event) => ({
    label: event.name,
    value: String(event.id)
  }));

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));

    setSubmitError("");
  };

  const handleAddAuthor = () => {
    const name = authorName.trim();

    if (!name) {
      setErrors((prev) => ({
        ...prev,
        authors: "Digite o nome do autor."
      }));
      return;
    }

    const alreadyExists = formData.authors.some(
      (author) => author.toLowerCase() === name.toLowerCase()
    );

    if (alreadyExists) {
      setErrors((prev) => ({
        ...prev,
        authors: "Esse autor já foi adicionado."
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      authors: [...prev.authors, name]
    }));

    setAuthorName("");

    setErrors((prev) => ({
      ...prev,
      authors: ""
    }));
  };

  const handleRemoveAuthor = (name) => {
    setFormData((prev) => ({
      ...prev,
      authors: prev.authors.filter((author) => author !== name)
    }));

    setErrors((prev) => ({
      ...prev,
      authors: ""
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    setImageFiles((prev) => {
      const newFiles = files.filter(
        (file) =>
          !prev.some((existing) => getImageKey(existing) === getImageKey(file))
      );

      const remainingSlots = 5 - prev.length;
      const acceptedFiles = newFiles.slice(0, remainingSlots);

      if (newFiles.length > acceptedFiles.length) {
        setErrors((errors) => ({
          ...errors,
          imageFile: "Você pode adicionar no máximo 5 imagens."
        }));
      } else if (newFiles.length !== files.length) {
        setErrors((errors) => ({
          ...errors,
          imageFile: "Algumas imagens já foram adicionadas."
        }));
      } else {
        setErrors((errors) => ({
          ...errors,
          imageFile: ""
        }));
      }

      return [...prev, ...acceptedFiles];
    });

    e.target.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");
    setSubmitMessage("");
    if (createdProjectId) {
      await uploadProjectImage(createdProjectId);
      return;
    }

    const validationErrors = validateProjectForm(
      formData,
      "",
      null,
      events,
      categories
    );

    setErrors(validationErrors);

    if (Object.values(validationErrors).some(Boolean)) {
      return;
    }

    try {
      const projectData = {
        projectName: formData.projectName.trim(),
        authors: formData.authors.map((author) => author.trim()),
        videoURL: formData.videoURL.trim(),
        summary: formData.summary.trim(),
        description: formData.description.trim(),
        category: formData.category
      };

      const createdProject = await executeCreate(() =>
        projectService.createProject(formData.eventId, projectData)
      );

      const projectId = createdProject.id;

      if (imageFiles.length === 0) {
        navigate("/meus-projetos");
        return;
      }

      setCreatedProjectId(projectId);

      await uploadProjectImage(projectId);
    } catch (error) {
      const apiError = getApiError(error);

      setSubmitError(apiError.detail);
      setErrors(apiError.errors);
    }
  };

  const uploadProjectImage = async (projectId) => {
    const pendingImages = imageFiles.filter(
      (image) => !uploadedImages.includes(getImageKey(image))
    );

    if (pendingImages.length === 0) {
      navigate("/meus-projetos");
      return;
    }

    let hasFailures = false;

    for (const image of pendingImages) {
      try {
        const formDataImage = new FormData();

        formDataImage.append("imageTitle", image.name);
        formDataImage.append("image", image);

        await executeImage(() =>
          projectService.addProjectImage(projectId, formDataImage)
        );

        setUploadedImages((prev) => [...prev, getImageKey(image)]);
      } catch (error) {
        hasFailures = true;
        const apiError = getApiError(error);

        setSubmitMessage(
          `Não foi possível enviar todas as imagens. ${apiError.detail}`
        );
      }
    }

    if (!hasFailures) {
      navigate("/meus-projetos");
    }
  };

  const isSubmitting = creating || uploading;

  return (
    <div className="flex justify-center items-center h-full w-full">
      <Form
        width="xl:w-1/2 md:w-3/4 sm:w-[100%]"
        title="Criar projeto"
        description="Cadastre as informações do projeto"
        action={
          createdProjectId
            ? "Tentar enviar imagem novamente"
            : "Cadastrar e submeter"
        }
        onSubmit={handleSubmit}
        isSubmiting={isSubmitting}
      >
        {eventsLoading && (
          <p className="text-muted text-sm">Carregando eventos...</p>
        )}

        {eventsError && (
          <p className="text-danger text-sm">
            Não foi possível carregar os eventos.
          </p>
        )}

        {!eventsLoading && !eventsError && events.length === 0 && (
          <p className="text-muted text-sm">
            Não existem eventos disponíveis para cadastrar projetos.
          </p>
        )}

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

            {formData.authors.map((author, index) => (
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

            {errors.authors && (
              <p className="text-danger text-sm">{errors.authors}</p>
            )}
          </div>

          <Input
            label="Nome"
            name="projectName"
            placeholder="Digite o nome do projeto"
            type="text"
            value={formData.projectName}
            handleChange={handleChange}
            required
          />

          {errors.projectName && (
            <p className="text-danger text-sm">{errors.projectName}</p>
          )}

          <Input
            label="Evento"
            name="eventId"
            placeholder="Selecione um evento"
            type="select"
            options={eventOptions}
            value={formData.eventId}
            handleChange={handleChange}
            required
          />

          {errors.eventId && (
            <p className="text-danger text-sm">{errors.eventId}</p>
          )}

          <Input
            label="Categoria"
            name="category"
            placeholder="Selecione uma categoria"
            type="select"
            options={categories}
            value={formData.category}
            handleChange={handleChange}
            required
          />

          {errors.category && (
            <p className="text-danger text-sm">{errors.category}</p>
          )}

          <Input
            label="Resumo"
            name="summary"
            placeholder="Digite o resumo do projeto"
            type="textarea"
            value={formData.summary}
            handleChange={handleChange}
            required
          />

          <p className="text-muted text-xs">
            {formData.summary.length}/1000 caracteres
          </p>

          {errors.summary && (
            <p className="text-danger text-sm">{errors.summary}</p>
          )}

          <Input
            label="Descrição"
            name="description"
            placeholder="Digite o texto do projeto"
            type="textarea"
            value={formData.description}
            handleChange={handleChange}
            required
          />

          <p className="text-muted text-xs">
            {formData.description.length}/5000 caracteres
          </p>

          {errors.description && (
            <p className="text-danger text-sm">{errors.description}</p>
          )}
        </Field>

        <Field name="Mídias">
          <Input
            label="Apresentação em vídeo"
            name="videoURL"
            placeholder="Insira a URL do vídeo do YouTube"
            type="url"
            value={formData.videoURL}
            handleChange={handleChange}
            required
          />

          {errors.videoURL && (
            <p className="text-danger text-sm">{errors.videoURL}</p>
          )}

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Imagens do projeto</span>

              <span className="text-xs text-muted">
                {imageFiles.length}/5 imagens
              </span>
            </div>

            <Input
              name="project-images"
              label="Adicionar imagens"
              type="file"
              handleChange={handleImageChange}
              multiple
              accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
              disabled={
                isSubmitting ||
                Boolean(createdProjectId) ||
                imageFiles.length >= 5
              }
              className="border-2 border-dashed rounded-lg p-4 cursor-pointer
      hover:border-primary transition-colors
      disabled:opacity-50 disabled:cursor-not-allowed"
            />

            {imageFiles.map((image, index) => (
              <div
                key={getImageKey(image)}
                className="flex items-center justify-between gap-3 border rounded-md p-3"
              >
                <div className="flex flex-col min-w-0">
                  <span className="text-sm truncate">{image.name}</span>

                  <span className="text-xs text-muted">
                    {(image.size / 1024).toFixed(1)} KB
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {uploadedImages.includes(getImageKey(image)) && (
                    <span className="text-xs text-green-600">Enviada</span>
                  )}

                  {!createdProjectId && (
                    <Button
                      type="ghost"
                      value="Remover"
                      onClick={() =>
                        setImageFiles((prev) =>
                          prev.filter((_, i) => i !== index)
                        )
                      }
                    />
                  )}
                </div>
              </div>
            ))}

            {errors.imageFile && (
              <p className="text-danger text-sm">{errors.imageFile}</p>
            )}

            <p className="text-muted text-xs">
              JPG, JPEG, PNG ou WEBP. Máximo de 5 imagens.
            </p>
          </div>
        </Field>

        <div className="flex gap-2">
          <input type="checkbox" required />
          <span className="text-muted">
            Confirmo que os dados estão corretos.
          </span>
        </div>

        {submitError && <p className="text-danger text-sm">{submitError}</p>}

        {submitMessage && (
          <p className="text-danger text-sm">{submitMessage}</p>
        )}

        {isSubmitting && (
          <p className="text-muted text-sm">
            {uploading ? "Enviando imagem..." : "Cadastrando projeto..."}
          </p>
        )}
      </Form>
    </div>
  );
};

export default CreateProject;
