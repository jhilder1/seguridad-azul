import api from "../api/api";
import { Session } from "../models/Session";

export const sessionService = {
  // Obtener todas las sesiones
  getAll: () => api.get<Session[]>("/sessions"),

  // Obtener una sesión por ID
  getById: (id: string) => api.get<Session>(`/sessions/${id}`),

  // Obtener sesiones por usuario
  getByUser: (userId: number) => api.get<Session[]>(`/sessions/user/${userId}`),

  // Crear sesión para usuario
  create: (userId: number, data: {
    token: string;
    expiracion: string; // ISO datetime
    facode: string;
    state: string;
  }) =>
    api.post(`/sessions/user/${userId}`, {
      token: data.token,
      expiration: data.expiracion,
      FACode: data.facode,
      state: data.state,
    }),

  // Actualizar sesión por ID
  update: (id: string, data: {
    state?: string;
    facode?: string;
    expiracion?: string;
  }) =>
    api.put(`/sessions/${id}`, {
      ...(data.state && { state: data.state }),
      ...(data.facode && { FACode: data.facode }),
      ...(data.expiracion && { expiration: data.expiracion }),
    }),

  // Eliminar sesión por ID
  delete: (id: string) => api.delete(`/sessions/${id}`),
};
