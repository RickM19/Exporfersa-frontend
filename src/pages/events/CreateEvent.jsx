import { useState } from "react";
import Form from "../../components/Form";
import Input from "../../components/UI/Input";
import { useNavigate } from "react-router-dom";
import { getApiError } from "../../utils/getApiError";
import eventService from "../../services/eventService";
import { useApiRequest } from "../../hooks/useApiRequest";

const defaultFormState = {
  eventName: "",
  eventPlace: "",
  category: "",
  startDate: "",
  endDate: "",
  startTime: "",
  endTime: ""
};

const categories = ["PESQUISA", "ENSINO", "EXTENSAO"]

const CreateEvent = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState(defaultFormState);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSubmitError("");
    setSubmitMessage("");
    // if (createdEventId) {
    //   await uploadEventImage(createdEventId);
    //   return;
    // }

    // const validationErrors = validateEventForm(
    //   formData,
    //   "",
    //   null,
    //   events,
    //   categories
    // );

    // setErrors(validationErrors);

    // if (Object.values(validationErrors).some(Boolean)) {
    //   return;
    // }

    try {
      const eventData = {
        name: formData.eventName.trim(),
        category: formData.category,
        dates: {
          startDate: formData.startDate,
          endDate: formData.endDate,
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

      // if (imageFiles.length === 0) {
      //   navigate("/admin/eventos");
      //   return;
      // }

      setCreatedEventId(eventId);

      // await uploadEventImage(eventId);
    } catch (error) {
      const apiError = getApiError(error);

      setSubmitError(apiError.detail);
      setErrors(apiError.errors);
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
          placeholder="Digite o local do evento"
          type="text"
          value={formData.category}
          handleChange={handleChange}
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
        <Input label="Imagem do evento" name="imageName" type="file" multiple={true} />
      </Form>
    </div>
  );
};

export default CreateEvent;
