import { useEffect, useState } from "react";
import Form from "../../components/Form";
import Input from "../../components/UI/Input";
import { useNavigate, useParams } from "react-router-dom";
import eventService from "../../services/eventService";
import { useApiRequest } from "../../hooks/useApiRequest";
import { getApiError } from "../../utils/getApiError";

const defaultFormState = {
  name: "",
  placelace: "",
  category: "",
  startDate: "",
  endDate: "",
  startTime: "",
  closeTime: ""
};

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [formData, setFormData] = useState(defaultFormState);
  const [submitError, setSubmitError] = useState("");

  const { execute: executeGet, loading: loadingEvent } = useApiRequest();
  const { execute: executeUpdate, loading: updating } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const loadEvent = async () => {
      try {
        const data = await executeGet(() =>
          eventService.getEventById(id, controller.signal)
        );

        if (!controller.signal.aborted) {
          setEvent(data);
        }

        setFormData({
          name: data.name,
          place: data.place,
          category: data.category,
          startDate: data.dates.startDate,
          endDate: data.dates.endDate,
          startTime: data.hours.startTime,
          closeTime: data.hours.closeTime
        });
      } catch (error) {
        if (!controller.signal.aborted) {
          setSubmitError(getApiError(error).detail);
        }
      }
    };

    loadEvent();

    return () => controller.abort();
  }, [id, executeGet]);

  const handleChange = (e) => {
    const {name, value} = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    const eventData = {
        name: formData.name.trim(),
        category: formData.category,
        dates: {
          startDate: formData.startDate,
          endDate: formData.endDate
        },
        hours: {
          startTime: formData.startTime,
          closeTime: formData.closeTime
        },
        place: formData.place.trim()
      };

    if (Object.keys(eventData).length === 0) return;

    try {
      await executeUpdate(() => eventService.updateEvent(id, eventData));

      navigate("/admin/eventos");
    } catch (error) {
      setSubmitError(getApiError(error).detail);
    }
  };

  if (loadingEvent) {
    return <p className="text-muted">Carregando evento...</p>;
  }

  if (!event) {
    return (
      <p className="text-danger">{submitError || "Evento não encontrado."}</p>
    );
  }

  return (
    <div className="flex justify-center items-center h-full w-full">
      <Form
        width="xl:w-1/2 md:w-3/4 sm:w-[100%]"
        title="Editar evento"
        description="Altere as informações do evento"
        action="Salvar alterações"
        onSubmit={handleSubmit}
        isSubmiting={updating}
      >
        <Input
          label="Nome"
          name="name"
          type="text"
          value={formData.name}
          handleChange={handleChange}
        />
        <Input
          label="Local"
          name="place"
          type="text"
          value={formData.place}
          handleChange={handleChange}
        />
        <Input
          label="Categoria"
          name="category"
          type="text"
          value={formData.category}
          handleChange={handleChange}
        />
        <div className="flex gap-[5%]">
          <Input 
            label="Data 
            inicial" 
            name="startDate" 
            type="date"
            value={formData.startDate}
            handleChange={handleChange}  
          />
          <Input 
            label="Data 
            final" 
            name="endDate" 
            type="date" 
            value={formData.endDate}
            handleChange={handleChange}
          />
        </div>
        <div className="flex gap-[5%]">
          <Input 
            label="Horário inicial" 
            name="startTime" 
            type="time" 
            value={formData.startTime}
            handleChange={handleChange}
          />
          <Input 
            label="Horário final" 
            name="closeTime" 
            type="time" 
            value={formData.closeTime}
            handleChange={handleChange}
          />
        </div>
        <Input label="Imagem do evento" name="imageName" type="file" multiple={true} />
        {submitError && <p className="text-danger text-sm">{submitError}</p>}
      </Form>
    </div>
  );
};

export default EditEvent;
