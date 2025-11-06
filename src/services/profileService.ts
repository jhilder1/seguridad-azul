import api from "../api/api";
import { Profile } from "../models/profile";

const toFormData = (data: { phone: string; photo: File | null }) => {
  const formData = new FormData();

  // Aseguramos que phone sea string válido
  const phoneValue = (data.phone || "").trim();
  if (phoneValue && phoneValue !== "undefined") {
    formData.append("phone", phoneValue);
  }

  // Solo si hay archivo válido
  if (data.photo && data.photo instanceof File && data.photo.size > 0) {
    formData.append("photo", data.photo, data.photo.name);
  }

  return formData;
};

export const profileService = {
  getByUser: (userId: number) =>
    api.get<Profile>(`/profiles/user/${userId}`),

  create: (userId: number, data: { phone: string; photo: File | null }) =>
    api.post(`/profiles/user/${userId}`, toFormData(data)),

  update: (profileId: number, data: { phone: string; photo: File | null }) =>
    api.put(`/profiles/${profileId}`, toFormData(data)),
};