import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import { Clock3, PlusCircle, Search, Tag } from "lucide-react";

import AdminLayout from "../../components/admin/AdmimLayout";
import Button from "../../components/UI/Button";
import Input from "../../components/UI/Input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/UI/select";
import RequestState from "../../components/UI/RequestState";

import { useApiRequest } from "../../hooks/useApiRequest";
import eventService from "../../services/eventService";
import EventCard from "../../components/events/EventCard";

const { getEvents, deleteEvent } = eventService;

const API_BASE_URL = import.meta.env.VITE_API_URL;

const initFilter = {
  status: null,
  categories: null,
  name: ""
}

const EventOverview = () => {

  const statusOptions = ["Todos", "Em breve", "Ocorrendo", "Finalizado"];
  const categoryOptions = ["Todos", "Extensão", "Ensino", "Pesquisa"];

  const [events, setEvents] = useState([]);

  const [status, setStatus] = useState(null);
  const [category, setCategory] = useState(null);
  const [eventName, setEventName] = useState("");

  const [filters, setFilters] = useState(initFilter);

  const handleFilter = () => {
    const name = eventName === "" ? null : eventName;
    setFilters({
      status,
      categories: category,
      name 
    });
  }

  const handleChangeStatus = (value) => {
    if (value === statusOptions[0]) {
      setStatus(null);
    } else if (value === statusOptions[1]) {
      setStatus("UPCOMING");
    } else if (value === statusOptions[2]) {
      setStatus("ONGOING");
    } else if (value === statusOptions[3]) {
      setStatus("FINISHED");
    } else {
      setStatus(value);
    }
  }

  const handleChangeCategory = (value) => {
    if (value === categoryOptions[0]) {
      setCategory(null);
    } else if (value === categoryOptions[1]) {
      setCategory("EXTENSAO");
    } else if (value === categoryOptions[2]) {
      setCategory("ENSINO");
    } else if (value === categoryOptions[3]) {
      setCategory("PESQUISA");
    } else {
      setCategory(value);
    }
  }

  const {
    execute: executeGetEvents,
    loading: eventsLoading,
    error: eventsError
  } = useApiRequest();

  const {
      execute: executeDeleteEvent,
      loading: deleting,
      error: deleteError
    } = useApiRequest();

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {

      const [eventsList] = await Promise.allSettled([
        executeGetEvents(() => eventService.getEvents({...filters}, controller.signal)),
      ]);

      if (controller.signal.aborted) return;

      if (eventsList.status == "fulfilled") {
        setEvents(eventsList.value);
      }
    }

    fetchData();
    return () => controller.abort();

  }, [filters, executeGetEvents]);

  const handleDelete = async (eventId) => {
    try {
      await executeDeleteEvent(() => deleteEvent(eventId));

      setEvents((prev) => prev.filter((event) => event.id !== eventId));

      return true;
    } catch {
      return false;
    }
  };
  
  return(
    <AdminLayout 
      breadcrumb="Gerenciar eventos" 
      title="Gerenciar eventos" 
      description="Consulte e gerencie os eventos da plataforma"
    >
      <div className="w-full bg-white rounded-xl p-4 flex flex-row items-center gap-8">
        <div className="w-1/2">
          <Input 
            label="Buscar eventos"
            placeholder="Pesquisar pelo nome do evento"
            handleChange={(e) => {setEventName(e.target.value)}}
          />
        </div>
        <div className="flex-1 flex flex-row justify-end items-center gap-4 pr-8">
          <Select 
            items={statusOptions} 
            onValueChange={handleChangeStatus} 
            defaultValue={statusOptions[0]}
          >
            <SelectTrigger className="bg-accent-foreground text-white">
              <Clock3 />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white items-center">
              {statusOptions.map((option) => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select 
            items={categoryOptions} 
            onValueChange={handleChangeCategory} 
            defaultValue={categoryOptions[0]}
          >
            <SelectTrigger className="bg-accent-foreground text-white">
              <Tag />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white items-center">
              {categoryOptions.map((option) => (
                <SelectItem key={option} value={option}>{option}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Search className="hover:cursor-pointer" onClick={handleFilter} />
        </div>
        <NavLink to="/admin/eventos/criar" className="h-3/4 self-center" >
          <Button
            type="ghost"
            value={
              <div className="flex flex-row gap-2 items-center">
                <PlusCircle />
                <p>Cadastrar</p>
              </div>
            }
          />
        </NavLink>
      </div>
      {deleteError && (
        <p className="text-sm text-danger mb-4">
          Não foi possível excluir o evento. Verifique se o evento já foi iniciado, ou se tem projetos vinculados.
        </p>
      )}
      <div className="w-full p-8 rounded-xl bg-white grid grid-cols-2 gap-4">
        <RequestState 
          loading={eventsLoading}
          error={eventsError}
          empty={events.length === 0 && "Nenhum evento encontrado."}
        >
          {events.map((event) => (
            <EventCard
              key={event.id}
              startDate={event.dates.startDate}
              endDate={event.dates.endDate}
              startTime={event.hours.startTime}
              closeTime={event.hours.closeTime}
              image={event.images[0]?.imageURL}
              handleDelete={handleDelete}
              deleting={deleting}
              {...event}
              manage={true}
            />
          ))}
        </RequestState>
      </div>
    </AdminLayout>
  );
}

export default EventOverview;
