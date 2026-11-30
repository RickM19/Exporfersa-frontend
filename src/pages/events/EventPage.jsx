import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock, MapPin } from "lucide-react";
import Button from "../../components/UI/Button";
import Card from "../../components/UI/Card";
import { formatDate } from "../../utils/formatDate";
import { useEffect, useState } from "react";
import { useApiRequest } from "../../hooks/useApiRequest";
import RequestState from "../../components/UI/RequestState";
import eventService from "../../services/eventService";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "../../components/UI/carousel";
import defaultEventImage from "../../assets/kids_science_fair.jpg";
import { getImageUrl } from "../../utils/getImageUrl";

const { getEventById } = eventService;

const EventPage = () => {

  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  const {
    execute: executeEvent,
    loading: eventLoading,
    error: eventError
  } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      const [eventResult] = await Promise.allSettled([
        executeEvent(() => getEventById(id, controller.signal))
      ]);
      console.log(eventResult)
      if (controller.signal.aborted) return;

      if (eventResult.status === "fulfilled") {
        setEvent(eventResult.value);
      }
    };

    fetchData();

    return () => controller.abort();
  }, [id, executeEvent]);

  const formatDates = (dates) => {
    const { startDate, endDate } = dates;

    if (startDate === endDate) {
      return formatDate(startDate);
    }

    return `${formatDate(startDate)} até ${formatDate(endDate)}`;
  };

  return (
    <RequestState
      loading={eventLoading}
      error={eventError}
      empty={
        !event && (
          <main className="flex flex-col items-center justify-center gap-3 py-12">
            <h1 className="text-2xl font-bold">Evento não encontrado</h1>
            <p className="text-sm text-muted">
              O evento que você está procurando não existe.
            </p>
            <Link to="/eventos">
              <Button value="Voltar para eventos" type="primary" />
            </Link>
          </main>
        )
      }
    >
      {event && (
        <main className="flex gap-10 flex-col">
          <section className="flex flex-col gap-4">
            <span className="text-sm text-muted block">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-sm text-muted font-semibold hover:text-secondary transition-colors w-fit cursor-pointer"
              >
                <ArrowLeft size={16} />
                Voltar
              </button>
              Início / Detalhes do evento
            </span>

            <h1 className="text-2xl font-bold">{event.name}</h1>
          </section>

          <section className="flex gap-4">
            {event.images?.length > 0 ? (
              <img
                src={getImageUrl(event.images[0].imageURL)}
                alt={event.name}
                className="rounded-md w-[50%] object-cover h-80"
              />
            ) : (
              <img
                src={defaultEventImage}
                alt="Imagem do evento"
                className="rounded-md w-[50%] object-cover"
              />
            )}

            <div className="flex flex-col gap-4 flex-1">
              <h2 className="text-xl font-bold">Sobre o evento</h2>

              <div className="p-4 bg-secondary-100 rounded-md flex flex-col gap-2">
                <h2 className="text-xl font-bold">Projetos vinculados</h2>

                <p className="text-sm text-muted-foreground">
                  Confira os projetos cadastrados neste evento.
                </p>

                <Link to={`/eventos/${event.id}/projetos`}>
                  <Button value="Visualizar projetos" type="primary" />
                </Link>
              </div>
            </div>
          </section>
          <section className="flex justify-center">
            <Carousel
              opts={{
                align: "start"
              }}
              className="w-full md:max-w-md lg:max-w-[80%]"
            >
              <CarouselContent>
                {event.images.map((image, index) => (
                  <CarouselItem className="basis-1/2 lg:basis-1/3" key={index}>
                    <img className="w-80 h-40 object-cover" src={getImageUrl(image.imageURL)} alt={image.title} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </section>
          <Card width="full">
            <div className="flex flex-col gap-4">
              <span className="flex gap-4 text-muted-foreground">
                <MapPin />
                Local: {event.location || "UFERSA"}
              </span>

              <span className="flex gap-4 text-muted-foreground">
                <CalendarDays />
                Data: {formatDates(event.dates)}
              </span>

              <span className="flex gap-4 text-muted-foreground">
                <Clock />
                Horário: {event.hours.startTime} às {event.hours.closeTime}
              </span>
            </div>
          </Card>
        </main>
      )}
    </RequestState>
  );
};

export default EventPage;
