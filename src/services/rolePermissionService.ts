import api from "../api/api";

export const rolePermissionService = {
  // Obtener permisos asignados a un rol
getByRole: (roleId: number) =>
  api.get(`/role-permissions/role/${roleId}`),

  // Asignar permiso a un rol
  assign: (data: { role_id: number; permission_id: number; startAt?: string; endAt?: string }) =>
    api.post(`/role-permissions/role/${data.role_id}/permission/${data.permission_id}`, {
      startAt: data.startAt,
      endAt: data.endAt,
    }),

  // Quitar permiso asignado
  remove: (roleId: number, permissionId: number) =>
    api.delete(`/role-permissions/role/${roleId}/permission/${permissionId}`),
};
