import { useEffect, useState } from "react";
import Collapse from "../UI/Collapse";
import RequestState from "../UI/RequestState";
import EventQuickCard from "./EventQuickCard";

import { useApiRequest } from "../../hooks/useApiRequest";
import { getEventsByStatus } from "../../services/adminService";

const EventQuickView = () => {

  const options = ["Todos", "Em breve", "Ocorrendo", "Finalizado"];

  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState(null);

  const [isOpen, setIsOpen] = useState(false);

  const handleChangeStatus = (value) => {
    if (value === options[0]) {
      setStatus(null);
    } else if (value === options[1]) {
      setStatus("UPCOMING");
    } else if (value === options[2]) {
      setStatus("ONGOING");
    } else if (value === options[3]) {
      setStatus("FINISHED");
    } else {
      setStatus(value);
    }
  }

  const {
    execute: executeEventsByStatus,
    loading: eventsLoading,
    error: eventsError
  } = useApiRequest();

  useEffect(() => {

    if (!isOpen) return;

    const controller = new AbortController();

    const fetchData = async () => {
      const [eventResult] = await Promise.allSettled(
        [executeEventsByStatus(() => getEventsByStatus(status, controller.signal))]
      );

      if (controller.signal.aborted) return;

      if (eventResult.status === "fulfilled") {
        setEvents(eventResult.value);
      }
    }

    fetchData();

    return () => controller.abort();

  }, [isOpen, status, executeEventsByStatus]);


  return(
    <Collapse 
      title="Eventos" 
      description="Consulte os eventos da plataforma"
      selectOptions={options}
      setOption={handleChangeStatus}
      onToggle={setIsOpen}
    >
      <div className="w-full grid grid-cols-2 gap-6">
        <RequestState
          loading={eventsLoading}
          error={eventsError}
          empty={events.length === 0 && "Nenhum evento encontrado"}
        >
        {events.map((event) => (
          <EventQuickCard
            key={event.id}
            startDate={event.dates.startDate}
            endDate={event.dates.endDate}
            startTime={event.hours.startTime}
            closeTime={event.hours.closeTime}
            image={event.images.length !== 0 ? `http://localhost:8080/images/${event.images[0].imageURL}` : null}
            {...event}
          />
        ))}
        </RequestState>
      </div>
    </Collapse>
  );

}

export default EventQuickView;