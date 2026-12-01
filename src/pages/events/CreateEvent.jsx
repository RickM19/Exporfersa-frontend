import { useState } from "react";
import Form from "../../components/Form";
import Input from "../../components/UI/Input";
import { useNavigate } from "react-router-dom";
import { getApiError } from "../../utils/getApiError";
import eventService from "../../services/eventService";
import { useApiRequest } from "../../hooks/useApiRequest";
import Button from "../../components/UI/Button";

const defaultFormState = {
  eventName: "",
  eventPlace: "",
  category: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: ""
};

const categories = ["PESQUISA", "ENSINO", "EXTENSAO"];

const getImageKey = (file) =>
  `${file.name}-${file.size}-${file.lastModified}-${file.type}`;

const CreateEvent = () => {
  const navigate = useNavigate();
  const [uploadedImages, setUploadedImages] = useState([]);

  const [formData, setFormData] = useState(defaultFormState);
  const [imageFiles, setImageFiles] = useState([]);

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  const [createdEventId, setCreatedEventId] = useState(null);

  const { execute: executeCreate, loading: creating } = useApiRequest();
  const { execute: executeImage, loading: uploading } = useApiRequest();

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
    if (createdEventId) {
      await uploadEventImage(createdEventId);
      return;
    }

    try {
      const eventData = {
        name: formData.eventName.trim(),
        category: formData.category,
        dates: {
          startDate: formData.startDate,
          endDate: formData.endDate
        },
        hours: {
          startTime: formData.startTime,
          closeTime: formData.endTime
        },
        place: formData.eventPlace.trim()
      };

      const createdEvent = await executeCreate(() =>
        eventService.createEvent(eventData)
      );

      const eventId = createdEvent.id;

      if (imageFiles.length === 0) {
        navigate("/admin/eventos");
        return;
      }

      setCreatedEventId(eventId);

      await uploadEventImage(eventId);
    } catch (error) {
      const apiError = getApiError(error);

      setSubmitError(apiError.detail);
      setErrors(apiError.errors);
    }
  };

  const uploadEventImage = async (eventId) => {
    const pendingImages = imageFiles.filter(
      (image) => !uploadedImages.includes(getImageKey(image))
    );

    if (pendingImages.length === 0) {
      navigate("/admin/eventos");
      return;
    }

    let hasFailures = false;

    for (const image of pendingImages) {
      try {
        const formDataImage = new FormData();

        formDataImage.append("imageTitle", image.name);
        formDataImage.append("image", image);

        await executeImage(() =>
          eventService.addEventImage(eventId, formDataImage)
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
      navigate("/admin/eventos");
    }
  };

  const isSubmitting = creating || uploading;

  return (
    <div className="flex justify-center items-center h-full w-full">
      <Form
        width="xl:w-1/2 md:w-3/4 sm:w-[100%]"
        title="Criar evento"
        description="Cadastre as informações do evento"
        action={
          createdEventId
            ? "Tentar enviar imagem novamente"
            : "Cadastrar e submeter"
        }
        onSubmit={handleSubmit}
        isSubmiting={isSubmitting}
      >
        <Input
          label="Nome"
          name="eventName"
          placeholder="Digite o nome do evento"
          type="text"
          value={formData.eventName}
          handleChange={handleChange}
          required
        />
        <Input
          label="Local"
          name="eventPlace"
          placeholder="Digite o local do evento"
          type="text"
          value={formData.eventPlace}
          handleChange={handleChange}
          required
        />
        <Input
          label="Categoria"
          name="category"
          type="select"
          placeholder="Selecione uma categoria"
          value={formData.category}
          handleChange={handleChange}
          options={categories.map((category) => ({
            value: category,
            label: category.charAt(0) + category.slice(1).toLowerCase()
          }))}
          required
        />
        <div className="flex gap-[5%]">
          <Input
            label="Data 
            inicial"
            name="startDate"
            type="date"
            value={formData.startDate}
            handleChange={handleChange}
            required
          />
          <Input
            label="Data 
            final"
            name="endDate"
            type="date"
            value={formData.endDate}
            handleChange={handleChange}
            required
          />
        </div>
        <div className="flex gap-[5%]">
          <Input
            label="Horário inicial"
            name="startTime"
            type="time"
            value={formData.startTime}
            handleChange={handleChange}
            required
          />
          <Input
            label="Horário final"
            name="endTime"
            type="time"
            value={formData.endTime}
            handleChange={handleChange}
            required
          />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Imagens do evento</span>

            <span className="text-xs text-muted">
              {imageFiles.length}/5 imagens
            </span>
          </div>

          <Input
            name="event-images"
            label="Adicionar imagens"
            type="file"
            handleChange={handleImageChange}
            multiple
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            disabled={
              isSubmitting || Boolean(createdEventId) || imageFiles.length >= 5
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

                {!createdEventId && (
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
      </Form>
    </div>
  );
};

export default CreateEvent;
