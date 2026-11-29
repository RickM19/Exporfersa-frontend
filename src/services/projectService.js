import { api } from "../lib/axios";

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

export const deleteProject = async (id) => {
  await api.delete(`/projects/${id}`);
};

const projectService = {
  getProjects,
  getProjectById,
  getMyProjects,
  deleteProject
};

export default projectService;
