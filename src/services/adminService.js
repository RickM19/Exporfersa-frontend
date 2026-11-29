import { api } from "../lib/axios";

const getEventStats = async (signal) => {
    const response = await api.get("/events/stats", {
        signal
    });

    return response.data;
}

const getEventsByStatus = async (status, signal) => {
    const response = await api.get("/events/date", {
        params: { status },
        signal
    });

    return response.data;
}

const addEventImage = async (eventId, form, signal) => {
    const response = await api.post(`/events/${eventId}/image`, form, {
        signal
    });

    return response.data;
}

const updateEvent = async (eventId, form, signal) => {
    const response = await api.put(`events/${eventId}`, form, {
        signal
    });

    return response.data;
}

const updateImage = async (eventId, imageId, form, signal) => {
    const response = await api.patch(`events/${eventId}/${imageId}`, form, {
        signal
    });

    return response.data;
}

const deleteEventImage = async (eventId, imageId, signal) => {
    const response = await api.delete(`/events/${eventId}/${imageId}`, {
        signal
    });

    return response.data;
}

const deleteEvent = async (eventId, signal) => {
    const response = await api.delete(`/events/${eventId}`, {
        signal
    });

    return response.status;
}

const getProjectStats = async (signal) => {
    const response = await api.get("/admin/projects/stats", {
        signal
    });

    return response.data;
}

const getProjectByStatus = async (status, signal) => {
    const response = await api.get("/admin/projects", {
        params: { status },
        signal
    });

    return response.data;
}

const getUsers = async (signal) => {
    const response = await api.get("/user", {
        signal
    });

    return response.data;
}

const addAdmin = async (form, signal) => {
    const response = await api.post(`/user/admin/register`, form, {
        signal
    });

    return response.data;
}

const deleteUser = async (userId, signal) => {
    const response = await api.delete(`/user/${userId}`, {
        signal
    });

    return response.status;
}

export {
    getEventStats,
    getEventsByStatus,
    getProjectStats,
    getProjectByStatus,
    addEventImage,
    updateEvent,
    updateImage,
    deleteEventImage,
    deleteEvent,
    getUsers,
    addAdmin,
    deleteUser
}
