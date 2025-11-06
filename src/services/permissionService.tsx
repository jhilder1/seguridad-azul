import api from "../api/api";
import { Permission } from "../models/Permission";

export const permissionService = {
  getAll: () => api.get<Permission[]>("/permissions"),

  create: (data: { url: string; method: string }) =>
    api.post("/permissions", data),

  update: (id: number, data: { url: string; method: string }) =>
    api.put(`/permissions/${id}`, data),

  delete: (id: number) => api.delete(`/permissions/${id}`),
};
