import { api } from "../lib/axios";

export const authService = {
  async login(credentials) {
    const { data } = await api.post("/user/login", credentials);
    return data;
  },

  async getCurrentUser(config) {
    const { data } = await api.get("/user/me", config);
    return data;
  },

  async register(user) {
    const { data } = await api.post("/user", user);
    return data;
  },

  async updateUser(id, user) {
    const { data } = await api.put(`/user/${id}`, user);
    return data;
  },

  async updatePassword(id, passwords) {
    await api.patch(`/user/${id}/password`, passwords);
  },

  async addImage(id, image) {
    const formData = new FormData();
    formData.append("image", image);

    const { data } = await api.post(`/user/${id}/image`, formData);
    return data;
  },

  async deleteImage(id) {
    const { data } = await api.delete(`/user/${id}/image`);
    return data;
  }
};
