import { api } from "../lib/axios";

const createEvent = async (eventData) => {
  const response = await api.post("/events", eventData);

  return response.data;
};

const addEventImage = async (eventId, formData) => {
  const response = await api.post(`/events/${eventId}/image`, formData);

  return response.data;
};

const getEvents = async (filters = {}, signal) => {
  const response = await api.get("/events", {
    params: filters,
    signal
  });

  return response.data;
};

const getEventById = async (id, signal) => {
  const response = await api.get(`/events/${id}`, {
    signal
  });

  return response.data;
};

const updateEvent = async (id, eventData) => {
  console.log(eventData);
  const response = await api.put(`/events/${id}`, eventData);
  return response.data;
};

export const deleteEvent = async (id) => {
  await api.delete(`/events/${id}`);
};

const eventService = {
  createEvent,
  addEventImage,
  getEvents,
  getEventById,
  updateEvent,
  deleteEvent
};

export default eventService;
