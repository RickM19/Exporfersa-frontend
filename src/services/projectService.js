import { api } from "../lib/axios";

const createProject = async (eventId, projectData) => {
  const response = await api.post(`/events/${eventId}/projects`, projectData);

  return response.data;
};

const addProjectImage = async (projectId, formData) => {
  const response = await api.post(`/projects/${projectId}/image`, formData);

  return response.data;
};

const updateProject = async (id, projectData) => {
  const response = await api.patch(`/projects/${id}`, projectData);
  return response.data;
};

const updateProjectStatus = async (id, status) => {
  const response = await api.patch(`/projects/${id}/status`, { status });
  return response.data;
};

const getProjects = async (filters = {}, signal) => {
  const response = await api.get("/projects", {
    params: filters,
    signal
  });

  return response.data;
};

const getMyProjects = async (signal) => {
  const response = await api.get("/projects/mine", {
    signal
  });

  return response.data;
};

export const getProjectById = async (id, signal) => {
  const { data } = await api.get(`/projects/${id}`, {
    signal
  });

  return data;
};

const getProjectsByEventId = async (eventId, filters = {}, signal) => {
  const response = await api.get(`/events/${eventId}/projects`, {
    params: filters,
    signal
  });

  return response.data;
};

export const deleteProject = async (id) => {
  await api.delete(`/projects/${id}`);
};

const projectService = {
  createProject,
  addProjectImage,
  getProjects,
  getProjectById,
  getMyProjects,
  deleteProject,
  updateProject,
  updateProjectStatus,
  getProjectsByEventId
};

export default projectService;
