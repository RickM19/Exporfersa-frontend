import { Search } from "lucide-react";
import EventCard from "../../components/events/EventCard";
import Card from "../../components/UI/Card";
import Input from "../../components/UI/Input";
import GridContainer from "../../components/GridContainer";
import { useEffect, useState } from "react";
import { useApiRequest } from "../../hooks/useApiRequest";
import RequestState from "../../components/UI/RequestState";
import eventService from "../../services/eventService";

const { getEvents } = eventService;

const ViewEvents = () => {
  const [events, setEvents] = useState([]);

  const {
    execute: executeEvents,
    loading: eventsLoading,
    error: eventsError
  } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      const [eventsResult] = await Promise.allSettled([
        executeEvents(() => getEvents({}, controller.signal))
      ]);

      if (controller.signal.aborted) return;

      if (eventsResult.status === "fulfilled") {
        setEvents(eventsResult.value);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [executeEvents]);

  return (
    <>
      <main className="flex flex-col gap-6">
        <div className="flex gap-4 flex-col">
          <span className="text-sm text-muted block">Inicio / Eventos</span>
          <span className="text-secondary uppercase text-sm">Explorar</span>
          <h1 className="text-2xl font-bold">Mostra de Eventos</h1>
          <Card width="w-full">
            <div className="relative">
              <Search className="absolute bottom-2.5 right-2" />
              <Input
                label="Pesquisar"
                placeholder="Pesquisar pelo nome do evento"
              />
            </div>
          </Card>
        </div>
        <h2 className="text-xl font-bold">Eventos cadastrados</h2>
        <RequestState
          loading={eventsLoading}
          error={eventsError}
          empty={events.length === 0 && "Nenhum evento disponível no momento."}
        >
          <GridContainer>
            {events.map((event) => (
              <EventCard
                key={event.id}
                id={event.id}
                name={event.name}
                startDate={event.dates.startDate}
                endDate={event.dates.endDate}
                startTime={event.hours.startTime}
                closeTime={event.hours.closeTime}
                image={event.images[0]?.imageURL}
                {...event}
              />
            ))}
          </GridContainer>
        </RequestState>
      </main>
    </>
  );
};

export default ViewEvents;
