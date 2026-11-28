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

export {
    getEventStats,
    getEventsByStatus,
    getProjectStats,
    getProjectByStatus,
    getUsers
}
