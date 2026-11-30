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

export const update = async (projectId, commentId, commentMessage) => {
  const response = await api.put(
    `/projects/${projectId}/comments/${commentId}`,
    { commentMessage }
  );

  return response.data;
};

export const remove = async (projectId, commentId) => {
  await api.delete(`/projects/${projectId}/comments/${commentId}`);
};
