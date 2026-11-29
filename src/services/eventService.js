import { api } from "../lib/axios";

const getEvents = async (filters = {}, signal) => {
  const { data } = await api.get("/events", {
    params: filters,
    signal
  });

  return data;
};

const getEventById = async (id, signal) => {
  const { data } = await api.get(`/events/${id}`, {
    signal
  });

  return data;
};

const eventService = {
  getEvents,
  getEventById
};

export default eventService;
