import React, { useEffect, useState } from "react";
import { Typography, Box, Button } from "@mui/material";
import GenericTable from "../components/GenericTable";
import UserForm from "../components/UserForm";
import { userService } from "../services/userService";
import { permissionService } from "../services/permissionService";
import { User } from "../models/User";
import { Permission } from "../models/Permission";
import { useOutletContext } from "react-router-dom";

const columns = ["id", "name", "email", "permissionsLabel"];

const actions = [
  { name: "edit", label: "Editar", color: "primary" },
  { name: "delete", label: "Eliminar", color: "error" },
];

const UsuariosPage = () => {
  const { tableStyle } = useOutletContext<{ tableStyle: "material" | "bootstrap" | "tailwind" }>();
  const [data, setData] = useState<User[]>([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  const fetchUsers = async () => {
    const users = await userService.getUsers();

    const enrichedUsers = await Promise.all(
      users.map(async (user) => {
        try {
          const res = await permissionService.getByUser(user.id); // ✅ nuevo endpoint
          const permissions = res.data || [];
          const label = permissions.map((p: Permission) => p.name).join(", ");
          return { ...user, permissionsLabel: label || "Sin permisos" };
        } catch {
          return { ...user, permissionsLabel: "Sin permisos" };
        }
      })
    );

    setData(enrichedUsers);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleAction = async (name: string, item: User) => {
    if (name === "delete") {
      const success = await userService.deleteUser(item.id);
      if (success) {
        setData((prev) => prev.filter((u) => u.id !== item.id));
      }
    }

    if (name === "edit") {
      setEditingUser(item);
      setFormOpen(true);
    }
  };

  const handleCreate = () => {
    setEditingUser(null);
    setFormOpen(true);
  };

  const handleSubmit = async (formData: Omit<User, "id">) => {
    if (editingUser) {
      const updated = await userService.updateUser(editingUser.id, formData);
      if (updated) {
        await fetchUsers();
      }
    } else {
      const created = await userService.createUser(formData);
      if (created) {
        await fetchUsers();
      }
    }
    setFormOpen(false);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Gestión de Usuarios
      </Typography>

      <Button variant="contained" onClick={handleCreate} sx={{ mb: 2 }}>
        Nuevo Usuario
      </Button>

      <GenericTable
        data={data}
        columns={columns}
        actions={actions}
        onAction={handleAction}
        styleType={tableStyle}
      />

      <UserForm
        open={formOpen}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingUser}
      />
    </Box>
  );
};

export default UsuariosPage;
