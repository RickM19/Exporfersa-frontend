import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { NavLink } from "react-router-dom";

import { formatDate } from "../../utils/formatDate";

import defaultEventImage from "../../assets/kids_science_fair.jpg"

const EventQuickCard = ({
  id,
  name,
  category,
  startDate,
  endDate,
  startTime,
  closeTime,
  place,
  image
}) => {
  const eventURL = `/eventos/${id}`;
  console.log(image)

  return(
    <div className="flex shadow-md rounded-xl max-w-150 bg-white overflow-hidden">
      <img
        src={image || defaultEventImage}
        alt={`Imagem do evento ${name}`}
        loading="lazy"
        className="w-50 shrink-0 object-cover object-center"
      />
        <div className="p-4 w-full">
          <h1 className="text-l font-bold mb-2">{name}</h1>
          <div className="w-full flex flex-row gap-4">
            <div className="text-xs mb-3 flex flex-col gap-2">
              <span className="flex mr-4 items-center">
                <CalendarDays className="mr-1 size-5" />
                {`${formatDate(startDate)} ${formatDate(endDate)}`}
              </span>
              <span className="flex items-center">
                <Clock className="mr-1 size-5" />
                {`${startTime} - ${closeTime}`}
              </span>
              <p className="flex mb-2 text-xs">
                <MapPin className="mr-1 size-5" />
                {place}
              </p>
            </div>
            <section className="flex flex-col gap-2 items-start">
              <span className="p-1 rounded-sm bg-blue-100 text-category-exatas text-xs">
                Evento
              </span>
              <span className="p-1 rounded-sm bg-teal-100 text-category-agrarian text-xs">
                {category}
              </span>
            </section>
          </div>
          <NavLink className={`w-fit text-sm text-secondary flex items-center cursor-pointer`} to={eventURL}>
            Visualizar evento
            <ArrowRight className="size-5 ml-1" />
          </NavLink>
        </div>
    </div>
  );
}

export default EventQuickCard;
