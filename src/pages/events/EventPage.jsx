import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  FolderOpen,
  Images
} from "lucide-react";
import { useEffect, useState } from "react";

import Button from "../../components/UI/Button";
import RequestState from "../../components/UI/RequestState";

import {
  Carousel,
  CarouselContent,
  CarouselItem
} from "../../components/UI/carousel";

import { formatDate } from "../../utils/formatDate";
import { getImageUrl } from "../../utils/getImageUrl";
import { useApiRequest } from "../../hooks/useApiRequest";
import eventService from "../../services/eventService";

import defaultEventImage from "../../assets/kids_science_fair.jpg";

const { getEventById } = eventService;

const EventPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const {
    execute: executeEvent,
    loading: eventLoading,
    error: eventError
  } = useApiRequest();

  // Buscar evento
  useEffect(() => {
    const controller = new AbortController();

    const fetchEvent = async () => {
      try {
        const result = await executeEvent(() =>
          getEventById(id, controller.signal)
        );

        if (controller.signal.aborted) return;

        setEvent(result);

        setSelectedImage(
          result.images?.[0]
            ? getImageUrl(result.images[0].imageURL)
            : defaultEventImage
        );
      } catch {
        // Os erros são tratados pelo useApiRequest.
      }
    };

    fetchEvent();

    return () => controller.abort();
  }, [id, executeEvent]);

  const images = event?.images ?? [];

  // Formatar datas
  const formatDates = (dates) => {
    const { startDate, endDate } = dates;

    if (startDate === endDate) {
      return formatDate(startDate);
    }

    return `${formatDate(startDate)} até ${formatDate(endDate)}`;
  };
  const formatTime = (time) => time?.slice(0, 5) || "--:--";
  return (
    <RequestState
      loading={eventLoading}
      error={eventError}
      empty={
        !event && (
          <main className="flex flex-col items-center justify-center gap-3 py-16">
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
        <main className="flex flex-col gap-8">
          {/* Cabeçalho */}
          <section className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 w-fit text-sm font-semibold
                text-muted hover:text-secondary transition-colors cursor-pointer"
            >
              <ArrowLeft size={17} />
              Voltar
            </button>

            <div>
              <p className="text-sm text-muted mb-2">
                Início / Eventos / Detalhes
              </p>

              <h1 className="text-3xl font-bold text-text-primary">
                {event.name}
              </h1>
            </div>
          </section>

          {/* Imagem principal, galeria e informações */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Imagem principal e carrossel */}
            <div className="flex flex-col gap-4">
              {/* Imagem principal */}
              <div className="relative overflow-hidden rounded-2xl bg-surface-secondary aspect-16/10">
                <img
                  src={selectedImage || defaultEventImage}
                  alt={event.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Carrossel de imagens */}
              {images.length > 0 && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-sm text-muted">
                    <Images size={16} />
                    {images.length} {images.length === 1 ? "imagem" : "imagens"}
                  </div>

                  <div className="px-2">
                    <Carousel
                      opts={{
                        align: "start",
                        loop: images.length > 3
                      }}
                      className="w-full"
                    >
                      <CarouselContent className="-ml-3">
                        {images.map((image, index) => {
                          const imageUrl = getImageUrl(image.imageURL);
                          const isSelected = selectedImage === imageUrl;

                          return (
                            <CarouselItem
                              key={image.id ?? index}
                              className="pl-3 basis-1/2 sm:basis-1/3 lg:basis-1/4"
                            >
                              <button
                                type="button"
                                onClick={() => setSelectedImage(imageUrl)}
                                aria-label={`Visualizar imagem ${index + 1}`}
                                aria-pressed={isSelected}
                                className={`w-full overflow-hidden rounded-xl border-2
                                  transition-all cursor-pointer
                                  ${
                                    isSelected
                                      ? "border-secondary ring-2 ring-secondary/20"
                                      : "border-transparent hover:border-secondary/40"
                                  }`}
                              >
                                <div className="aspect-4/3 overflow-hidden bg-surface-secondary">
                                  <img
                                    src={imageUrl}
                                    alt={
                                      image.title ||
                                      `Imagem ${index + 1} do evento`
                                    }
                                    className="w-full h-full object-cover
                                      transition-transform duration-300 hover:scale-105"
                                  />
                                </div>
                              </button>
                            </CarouselItem>
                          );
                        })}
                      </CarouselContent>
                    </Carousel>
                  </div>
                </div>
              )}
            </div>

            {/* Sobre o evento */}
            <div className="flex flex-col gap-5 self-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  Conheça o evento
                </span>

                <h2 className="text-2xl font-bold mt-2">Sobre o evento</h2>
              </div>

              {/* Informações do evento */}
              <div className="flex flex-col gap-4">
                {/* Localização */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-secondary">
                  <div className="p-3 rounded-xl bg-white text-secondary">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-muted">Localização</p>

                    <p className="font-semibold">
                      {event.location || "UFERSA"}
                    </p>
                  </div>
                </div>

                {/* Data */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-secondary">
                  <div className="p-3 rounded-xl bg-white text-secondary">
                    <CalendarDays size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-muted">Data de realização</p>

                    <p className="font-semibold">{formatDates(event.dates)}</p>
                  </div>
                </div>

                {/* Horário */}
                <div className="flex items-center gap-3 p-3 rounded-xl bg-surface-secondary">
                  <div className="p-3 rounded-xl bg-white text-secondary">
                    <Clock size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-muted">Horário</p>

                    <p className="font-semibold">
                      {formatTime(event.hours.startTime)} às{" "}
                      {formatTime(event.hours.closeTime)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Projetos vinculados */}

              {/* Projetos vinculados */}
              <div
                className="relative overflow-hidden bg-secondary-100 border border-secondary-200
  rounded-2xl p-6 flex flex-col gap-5"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-white text-secondary shadow-sm">
                    <FolderOpen size={28} />
                  </div>

                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                      Explore
                    </span>

                    <h3 className="text-xl font-bold text-text-primary">
                      Projetos vinculados
                    </h3>
                  </div>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed">
                  Descubra os trabalhos acadêmicos apresentados neste evento,
                  conheça as pesquisas e explore os projetos desenvolvidos pelos
                  estudantes.
                </p>

                <Link to={`/eventos/${event.id}/projetos`} className="w-full">
                  <Button value="Visualizar projetos" type="primary" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      )}
    </RequestState>
  );
};

export default EventPage;
