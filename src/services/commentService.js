import { api } from "../lib/axios";

export const getAll = async (projectId, signal) => {
  const { data } = await api.get(`/projects/${projectId}/comments`, {
    signal
  });

  return data;
};

export const create = async (projectId, commentMessage) => {
  const { data } = await api.post(`/projects/${projectId}/comments`, {
    commentMessage
  });

  return data;
};
